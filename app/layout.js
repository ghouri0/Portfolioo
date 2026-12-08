import { GoogleTagManager } from "@next/third-parties/google";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import Providers from "./components/providers";
import "./css/globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const siteUrl = "https://muhammad-ali-gold.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Muhammad Ali | Full Stack Developer (React, Next.js, Node.js)",
  description:
    "Full stack developer building scalable web apps with React, Next.js, Node.js, GraphQL and payments. See projects like CraftNest, HireMate and TripMind.",
  openGraph: {
    title: "Muhammad Ali | Full Stack Developer",
    description:
      "Scalable web apps, payment integrations and AI-powered features with React, Next.js and Node.js.",
    url: siteUrl,
    siteName: "Muhammad Ali",
    type: "website",
  },
};

// viewport-fit=cover lets the mobile bottom bar respect the device safe area
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f4ec",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body>
        <Providers>
          {/* Ambient background */}
          <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="blob -left-24 -top-24 h-80 w-80 bg-sage-200" />
            <div className="blob -right-20 top-1/3 h-72 w-72 bg-clay-100" style={{ animationDelay: "-6s" }} />
            <div className="blob -bottom-24 left-1/4 h-80 w-80 bg-sage-100" style={{ animationDelay: "-12s" }} />
          </div>

          <ToastContainer />
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
          <ScrollToTop />
        </Providers>
      </body>
      {process.env.NEXT_PUBLIC_GTM ? (
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
      ) : null}
    </html>
  );
}
