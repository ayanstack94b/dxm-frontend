import "./globals.css";

import SmoothScrollProvider from "./components/providers/SmoothScrollProvider";
import LoadingProvider from "./components/loaders/LoadingProvider";

import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";

export const metadata = {
  title: "DXM India | Diabolus Ex Machina",
  description:
    "DXM India — Extreme metal events, international tours, artist management and underground metal culture.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LoadingProvider>
          <Navbar />

          <SmoothScrollProvider>{children}</SmoothScrollProvider>

          <Footer />
        </LoadingProvider>
      </body>
    </html>
  );
}
