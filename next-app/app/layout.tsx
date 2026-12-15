import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://growthxarabia.com";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "GrowthX Arabia | AI Readiness & Transformation", template: "%s | GrowthX Arabia" },
  description: "Make your business AI-ready. GrowthX Arabia designs, implements and manages AI agents, intelligent workflows and automation for businesses across Saudi Arabia and the GCC.",
  applicationName: "GrowthX Arabia",
  alternates: { canonical: "/", languages: { "en": "/", "ar": "/ar" } },
  openGraph: { type: "website", url: siteUrl, siteName: "GrowthX Arabia", title: "GrowthX Arabia | AI Readiness & Transformation", description: "Practical AI transformation for ambitious businesses across Saudi Arabia and the GCC." },
  twitter: { card: "summary_large_image", title: "GrowthX Arabia | AI Readiness & Transformation", description: "Make your business AI-ready." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
};

const organization = { "@context":"https://schema.org", "@type":"Organization", name:"GrowthX Arabia", url:siteUrl, email:"hello@growthxarabia.com", description:"AI readiness, transformation consulting, AI agents and workflow automation for businesses across Saudi Arabia and the GCC.", areaServed:["Saudi Arabia","United Arab Emirates","Bahrain","Kuwait","Oman","Qatar"], knowsAbout:["AI readiness","AI transformation","AI agents","Business process automation","WhatsApp automation","AI customer service"] };
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
 return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization)}} />{children}</body></html>;
}
