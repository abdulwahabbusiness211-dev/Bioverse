import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BIOVERSE — Biology, Beyond the Textbook",
  description: "Explore Biology 9 through clear lessons, visual learning and interactive science experiences.",
  applicationName: "BIOVERSE",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}