import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Home Service Growth Scorecard | Key City Digital",
  description:
    "Find out how strong your online presence really is — and where you're losing leads. Get your free home service growth scorecard from Key City Digital.",
  openGraph: {
    title: "Home Service Growth Scorecard | Key City Digital",
    description:
      "Find out how strong your online presence really is — and where you're losing leads.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
