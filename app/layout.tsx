import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Restaurant Finance OS",
  description: "Финансовая модель ресторана: P&L, Cash Flow, KPI, детекторы"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
