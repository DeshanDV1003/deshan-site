import type { Metadata } from "next";
import Header from "@/components/Header";
import Effects from "@/components/Effects";
import "./globals.css";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://deshan-de-silva.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Deshan Vimukthi De Silva — Software Engineer", template: "%s · Deshan De Silva" },
  description: "Software Engineer building enterprise ERP, HRIS, POS and SFA systems with C#, .NET and SQL Server. First Class graduate in Software Engineering, Colombo, Sri Lanka.",
  keywords: ["Deshan De Silva", "Software Engineer", ".NET", "C#", "SQL Server", "ERP", "Sri Lanka", "Portfolio"],
  authors: [{ name: "Deshan Vimukthi De Silva" }],
  openGraph: {
    type: "website", url: site, siteName: "Deshan De Silva",
    title: "Deshan Vimukthi De Silva — Software Engineer",
    description: "Software Engineer at TechXdoz and Altus Vera. .NET, SQL Server, REST APIs, Azure & AWS.",
    images: [{ url: "/og.jpg", width: 1200, height: 627, alt: "Deshan Vimukthi De Silva — Software Engineer" }],
  },
  twitter: { card: "summary_large_image", title: "Deshan Vimukthi De Silva — Software Engineer", images: ["/og.jpg"] },
  icons: { icon: "/images/Deshan.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="bg-glow" aria-hidden="true" />
        <Header />
        {children}
        <footer className="footer">
          <p>© {new Date().getFullYear()} Deshan Vimukthi De Silva</p>
          <a href="#" className="to-top" aria-label="Back to top">↑</a>
        </footer>
        <Effects />
      </body>
    </html>
  );
}
