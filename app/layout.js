import { GoogleTagManager } from "@next/third-parties/google";
import { Fira_Code, Open_Sans } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import Providers from "./components/providers";
import "./css/globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});
const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});
const siteUrl = "https://muhammad-ali-gold.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Muhammad Ali | Full Stack Developer (React, Next.js, Node.js)",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
  },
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
  themeColor: "#121212",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${openSans.variable} ${firaCode.variable}`}>
      <body>
        <Providers>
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
