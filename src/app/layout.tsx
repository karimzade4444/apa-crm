import type { Metadata } from "next";
import "@/style/globals.css";
import ClientProviders from "@/lib/providers/clientProviders";

import "@fontsource-variable/manrope";
import "@fontsource-variable/playfair-display";

export const metadata: Metadata = {
  title: "APA | Административная система",
  description:
    "Административная система Академии государственного управления при Президенте Республики Таджикистан",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
