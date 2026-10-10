import { Geist } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Default SEO metadata. Pages can set their own title, which fills the %s.
export const metadata = {
  title: {
    default: "Sole Supply",
    template: "%s | Sole Supply",
  },
  description: "Running, basketball, lifestyle and skate sneakers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
