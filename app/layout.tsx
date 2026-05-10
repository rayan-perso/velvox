import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Velvox | Cybersecurity Consulting Dubai",
  description: "Professional cybersecurity consulting for Dubai businesses. Cloud security, penetration testing, AI security, and compliance (ISO 27001, NCA).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
