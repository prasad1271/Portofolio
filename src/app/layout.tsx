import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SchemaOrg } from "@/components/SchemaOrg";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DINNEPATI SINDHU PRASAD | Full Stack Developer & Software Engineer",
  description:
    "Production portfolio of Dinnepati Sindhu Prasad - Computer Science Engineer specializing in Full Stack Web Development (React/Next.js/FastAPI), Native Android (Kotlin), and Scalable Cloud Systems.",
  keywords: [
    "Dinnepati Sindhu Prasad",
    "Full Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "FastAPI Developer",
    "Android Developer",
    "Cloud Developer",
    "SIMATS Engineering",
    "Chennai Software Developer",
  ],
  authors: [{ name: "Dinnepati Sindhu Prasad" }],
  creator: "Dinnepati Sindhu Prasad",
  metadataBase: new URL("https://github.com/prasad1271"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/prasad1271",
    title: "DINNEPATI SINDHU PRASAD | Full Stack Developer & Software Engineer",
    description:
      "Full Stack Development, Web & Mobile Applications, and Scalable Cloud Solutions. CGPA 8.89 B.E CSE Student.",
    siteName: "Dinnepati Sindhu Prasad Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "DINNEPATI SINDHU PRASAD | Full Stack Developer & Software Engineer",
    description:
      "Full Stack Development, Web & Mobile Applications, and Scalable Cloud Solutions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <SchemaOrg />
      </head>
      <body className={`${inter.variable} font-sans bg-[#09090B] text-[#F8FAFC] antialiased selection:bg-cyan-500 selection:text-slate-950`}>
        {children}
      </body>
    </html>
  );
}
