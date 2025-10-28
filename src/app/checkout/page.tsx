// src/app/checkout/page.tsx
"use client";

import { useCart } from "@/context/CartContext";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useState } from "react";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string
);

function generateTrackingNumber() {
  const prefix = "TRK";
  const random = Math.floor(100000000 + Math.random() * 900000000);
  return `${prefix}-${random}`;
}

function PaymentForm() {
  const { items, totalPrice, clearCart } = useCart();
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    country: "CA",
    postalCode: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);

    try {
      const res = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });

      const { clientSecret } = await res.json();

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
          billing_details: {
            name: formData.name,
            email: formData.email,
            address: {
              line1: formData.address,
              country: formData.country,
              postal_code: formData.postalCode,
            },
          },
        },
      });

      if (result.error) {
        alert("❌ " + result.error.message);
      } else if (result.paymentIntent?.status === "succeeded") {
        const trackingNumber = generateTrackingNumber();

        await fetch("/api/save-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tracking: trackingNumber,
            items,
            total: totalPrice,
            customer: formData,
          }),
        });

        await fetch("/api/send-receipt", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            name: formData.name,
            items,
            total: totalPrice,
            tracking: trackingNumber,
          }),
        });

        clearCart();
        window.location.href = `/success?tracking=${trackingNumber}`;
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong during checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Full Name"
        required
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="w-full px-4 py-2 rounded-lg border"
      />

      <input
        type="email"
        placeholder="Email Address"
        required
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        className="w-full px-4 py-2 rounded-lg border"
      />

      <textarea
        placeholder="Shipping Address"
        rows={3}
        required
        value={formData.address}
        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        className="w-full px-4 py-2 rounded-lg border"
      ></textarea>

      <select
        value={formData.country}
        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
        className="w-full px-4 py-2 rounded-lg border bg-white"
      >
        <option value="CA">Canada</option>
        <option value="US">United States</option>
      </select>

      <input
        type="text"
        placeholder="Postal Code"
        required
        value={formData.postalCode}
        onChange={(e) =>
          setFormData({ ...formData, postalCode: e.target.value })
        }
        className="w-full px-4 py-2 rounded-lg border"
      />

      <div className="border rounded-lg p-4">
        <CardElement
          options={{
            hidePostalCode: true,
            style: {
              base: {
                fontSize: "16px",
                color: "#32325d",
                "::placeholder": { color: "#a0aec0" },
              },
              invalid: { color: "#e53e3e" },
            },
          }}
        />
      </div>

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full px-6 py-3 bg-green-700 text-white font-semibold rounded-lg hover:bg-green-800 disabled:opacity-50"
      >
        {loading ? "Processing..." : `Pay $${totalPrice.toFixed(2)}`}
      </button>
    </form>
  );
}

export default function CheckoutPage() {
  const { items, totalPrice } = useCart();

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="bg-[var(--card-bg)] border border-amber-200 rounded-lg shadow-md px-6 py-3 text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-[var(--foreground)]">
          Checkout
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-[var(--card-bg)] border border-amber-200 rounded-lg shadow-md p-8">
          <h2 className="text-xl font-serif font-bold text-[var(--foreground)] mb-6">
            Order Summary
          </h2>
          {items.length === 0 ? (
            <p className="text-gray-600">Your cart is empty.</p>
          ) : (
            <>
              <ul className="divide-y divide-gray-200 mb-6">
                {items.map((item) => (
                  <li key={item.id} className="flex justify-between py-3">
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-12 h-16 object-cover rounded"
                        />
                      )}
                      <span>
                        {item.title} × {item.quantity}
                      </span>
                    </div>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <p className="text-lg font-bold text-green-700 text-right">
                Total: ${totalPrice.toFixed(2)}
              </p>
            </>
          )}
        </div>

        <div className="bg-[var(--card-bg)] border border-amber-200 rounded-lg shadow-md p-8">
          <h2 className="text-xl font-serif font-bold text-[var(--foreground)] mb-6">
            Your Details
          </h2>
          <Elements stripe={stripePromise}>
            <PaymentForm />
          </Elements>
        </div>
      </div>
    </section>
  );
}