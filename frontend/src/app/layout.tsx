import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LIBBOOK | Find your reading space",
  description: "Discover libraries, check available seats, and find the books you want to read.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
