import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B192C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.companyName} | Boiler, Heating, Gas & Electrical Maintenance UK`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description:
    "24/7 UK boiler repair, central heating, unvented hot water cylinders, Gas Safe CP12 certificates, and NICEIC electrical maintenance (EICR) for homes, landlords & commercial premises.",
  keywords: [
    "boiler repair UK",
    "central heating maintenance",
    "Gas Safe engineer",
    "landlord gas safety certificate CP12",
    "NICEIC electrician EICR",
    "unvented hot water cylinder servicing",
    "24/7 emergency heating engineer",
    "property maintenance UK",
  ],
  alternates: {
    canonical: siteConfig.domain,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.domain,
    siteName: siteConfig.companyName,
    title: `${siteConfig.companyName} | Certified Boiler, Gas & Electrical Specialists`,
    description:
      "Fast-response boiler repairs, central heating, hot water cylinders, CP12 gas compliance & NICEIC electrical testing across the UK.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.companyName} | UK Heating, Gas & Electrical Maintenance`,
    description:
      "24/7 emergency call-outs and planned maintenance for boilers, heating, gas safety (CP12) & electrical testing (EICR).",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${plusJakarta.variable} ${inter.variable}`}>
      <head>
        {/* Zero-latency Netlify badge & drawer suppression script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var netlifySelectors = [
                  '#nl-badge-frame',
                  'iframe#nl-badge-frame',
                  'iframe[title*="Powered by Netlify" i]',
                  'iframe[title*="Netlify" i]',
                  'iframe[src*="netlify" i]',
                  'netlify-drawer',
                  '#netlify-drawer',
                  '.netlify-badge',
                  '[data-netlify-deploy-preview]',
                  'div[class*="netlify-badge"]'
                ];
                function purgeNetlifyBadges() {
                  try {
                    netlifySelectors.forEach(function(sel) {
                      var nodes = document.querySelectorAll(sel);
                      for (var i = 0; i < nodes.length; i++) {
                        var node = nodes[i];
                        node.style.setProperty('display', 'none', 'important');
                        node.style.setProperty('visibility', 'hidden', 'important');
                        node.style.setProperty('opacity', '0', 'important');
                        if (node.parentNode) {
                          node.parentNode.removeChild(node);
                        }
                      }
                    });
                  } catch (e) {}
                }
                if (typeof document !== 'undefined') {
                  purgeNetlifyBadges();
                  if (typeof MutationObserver !== 'undefined' && document.documentElement) {
                    var obs = new MutationObserver(purgeNetlifyBadges);
                    obs.observe(document.documentElement, { childList: true, subtree: true });
                  }
                  window.addEventListener('DOMContentLoaded', purgeNetlifyBadges);
                  window.addEventListener('load', purgeNetlifyBadges);
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-white text-[#0B192C] antialiased">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
