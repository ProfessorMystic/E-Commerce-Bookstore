// src/app/providers.tsx
"use client";

import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      {children}
      {/* 🔔 Global toast portal (top-right, fades in/out) */}
      <Toaster position="top-right" />
    </SessionProvider>
  );
}
