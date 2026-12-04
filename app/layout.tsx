import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Form & Field — Objects for everyday",
  description:
    "Considered objects for the rituals that make a day yours. Made with care, chosen to stay.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
