import { Bricolage_Grotesque, Inter, Playfair_Display, Geist_Mono } from "next/font/google";
import "./globals.css";
import DarkNavbar from "@/components/page/Navbar";
import { NavProvider } from "@/components/contexts/NavigationContext";

// Primary Readable Sans for Body, UI, Navigation, Descriptions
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
  display: "swap",
  variable: "--font-geist-mono",
});

export const metadata = {
  metadataBase: new URL("https://nikhilyadav.dev"),
  title: "Nikhil Yadav — Full-Stack & Multi-Agent AI Engineer",
  description:
    "Portfolio of Nikhil Yadav — building full-stack web apps, multi-agent AI systems, and computer vision tools. Open for internships and collaborations.",
  keywords: [
    "full-stack developer",
    "AI engineer",
    "LangGraph",
    "Next.js",
    "multi-agent",
    "React",
    "portfolio",
    "Nikhil Yadav",
  ],
  authors: [{ name: "Nikhil Yadav", url: "https://nikhilyadav.dev" }],
  openGraph: {
    type: "website",
    url: "https://nikhilyadav.dev",
    title: "Nikhil Yadav — Full-Stack & Multi-Agent AI Engineer",
    description:
      "Building full-stack web apps, multi-agent AI systems, and computer vision tools. Prayagraj, India.",
    siteName: "Nikhil Yadav Portfolio",
    images: [
      {
        url: "/coder.webp",
        width: 1200,
        height: 630,
        alt: "Nikhil Yadav — Full-Stack & Multi-Agent AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Yadav — Full-Stack & Multi-Agent AI Engineer",
    description:
      "Building full-stack web apps, multi-agent AI systems, and computer vision tools.",
    images: ["/coder.webp"],
  },
};

export const viewport = {
  themeColor: "#060112",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${bricolageGrotesque.variable} ${playfair.variable} ${geistMono.variable} font-sans antialiased bg-[#060112] text-white selection:bg-violet-500/30 selection:text-violet-100`}
      >
        <a
          href="#main-content"
          className="skip-link rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-950 shadow-xl"
        >
          Skip to content
        </a>
        <NavProvider>
          <DarkNavbar />
          {children}
        </NavProvider>
      </body>
    </html>
  );
}
