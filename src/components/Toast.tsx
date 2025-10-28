"use client";

import { useEffect, useState } from "react";

interface ToastProps {
  message: string;
  type?: "error" | "success" | "info";
  duration?: number; // ms
  onClose?: () => void;
}

export default function Toast({ message, type = "info", duration = 3000, onClose }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onClose) setTimeout(onClose, 500); // let fade-out complete
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const colors =
    type === "error"
      ? "bg-red-600 text-white"
      : type === "success"
      ? "bg-green-600 text-white"
      : "bg-gray-800 text-white";

  return (
    <div
      className={`fixed top-5 right-5 z-[9999] px-4 py-2 rounded shadow-lg transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      } ${colors}`}
    >
      {message}
    </div>
  );
}
