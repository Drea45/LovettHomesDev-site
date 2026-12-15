import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lovett Homes | Places with a future",
  description:
    "Lovett Homes brings thoughtful planning, responsible development, and enduring communities together.",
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
