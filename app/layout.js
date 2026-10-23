import { Bricolage_Grotesque, Inter, Playfair_Display, Geist_Mono } from "next/font/google";
import "./globals.css";
import DarkNavbar from '@/components/page/Navbar';
import { NavProvider } from "@/components/contexts/NavigationContext";

// Primary Geometric / Readable Sans for Body, UI, Navigation, Descriptions
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Primary Characterful Grotesque for Headings, Titles, Numbers, Badges
const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

// Editorial Italic Serif for curated emphasis accents
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

// Monospace for Technical Telemetry, Code Tags & Coordinates
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata = {
  title: "Nikhil Yadav — Full-Stack & Multi-Agent AI Engineer",
  description: "Portfolio of Nikhil Yadav — Architecting Scalable UX, Code & AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${bricolageGrotesque.variable} ${playfair.variable} ${geistMono.variable} font-sans antialiased bg-[#060112] text-white selection:bg-violet-500/30 selection:text-violet-200`}
      >
        <NavProvider>
          <DarkNavbar 
            desktopClassName="custom-desktop-styles"
            mobileClassName="custom-mobile-styles" 
          />
          {children}
        </NavProvider>
      </body>
    </html>
  );
}
