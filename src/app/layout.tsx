import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yashika Desai — Software Engineer",
  description: "Portfolio of Yashika Desai, software engineer and CS student at Michigan State University.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
