import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "./components/providers/SmoothScrollProvider";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "DXM India | Diabolus Ex Machina",
  description:
    "DXM India — Extreme metal events, international tours, artist management and underground metal culture.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Global Navbar */}
        <Navbar />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
