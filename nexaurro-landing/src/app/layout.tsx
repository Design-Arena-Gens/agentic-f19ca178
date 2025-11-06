import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nexaurro | Digital Service Partner",
    template: "%s | Nexaurro",
  },
  description:
    "Nexaurro delivers digital marketing, web development, and experience design that drive measurable growth for modern businesses.",
  keywords: [
    "digital agency",
    "digital marketing",
    "website development",
    "ui ux design",
    "business solutions",
    "Nexaurro",
  ],
  openGraph: {
    title: "Nexaurro | Digital Service Partner",
    description:
      "Nexaurro delivers digital marketing, web development, and experience design that drive measurable growth for modern businesses.",
    url: "https://agentic-f19ca178.vercel.app",
    siteName: "Nexaurro",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexaurro | Digital Service Partner",
    description:
      "Strategic digital marketing, high-converting websites, and exceptional product experiences for growing brands.",
  },
}; 

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} bg-background text-foreground antialiased`}>{children}</body>
    </html>
  );
}
