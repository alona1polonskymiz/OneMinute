import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OneMinute - מומחים בהישג יד",
  description: "חיבור בין מומחים ללקוחות - שלם לפי דקה",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className="antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
