import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Shiva A Karthik | Developer Portfolio",
  description:
    "MCA student at CHRIST University and aspiring software developer with a keen interest in AI. Professional background in performance engineering at Accenture.",
  keywords: [
    "Shiva A Karthik",
    "Developer Portfolio",
    "Performance Engineer",
    "Full Stack Developer",
    "MCA Student",
    "CHRIST University",
    "Accenture",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Shiva A Karthik" }],
  openGraph: {
    title: "Shiva A Karthik | Developer Portfolio",
    description:
      "Aspiring Software Developer with a keen interest in AI. Building software with a performance-first mindset.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "var(--bg-primary)",
        }}
      >
        <Navbar />
        <main style={{ flex: 1, paddingTop: "64px" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
