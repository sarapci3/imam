import Script from 'next/script'
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { StoreProvider } from "@/components/StoreProvider";

export const metadata: Metadata = {
  title: "İmam Çağdaş | Baklava",
  description: "İmam Çağdaş Baklava çeşitlerimizi resmi satış sitemizden alabilirsiniz. 1887'den günümüze kuşaktan kuşağa geçen, değişmeyen lezzet.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <head>
        
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <StoreProvider>
          <Header />
          <main style={{ minHeight: "60vh" }}>{children}</main>
          <Footer />
        </StoreProvider>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KT5ZV6DP"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
      </body>
    </html>
  );
}
