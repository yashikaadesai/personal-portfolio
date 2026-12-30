import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yashika Desai | Software Engineer",
  description: "Portfolio of Yashika Desai, software engineer and CS student at Michigan State University.",
};

const themeScript = `
try {
  var t = localStorage.getItem("theme");
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
} catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        {/* set the theme before first paint so there's no flash of the wrong one */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
