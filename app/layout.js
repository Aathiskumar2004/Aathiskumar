import {
  Syne,
  Playfair_Display,
  Inter,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

// ==================== FONTS ====================

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

// ==================== WEBSITE CONFIG ====================

const siteUrl = "https://aathiskumar.vercel.app/";

const siteTitle = "AATHIS KUMAR G | Full Stack Developer";

const siteDescription =
  "Portfolio of AATHIS KUMAR G, a Full Stack Developer specializing in React.js, Next.js, Node.js, Laravel, and modern web application development.";

// ==================== SEO METADATA ====================

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: siteTitle,

  description: siteDescription,

  applicationName: "AATHIS KUMAR G Portfolio",

  // Canonical URL
  alternates: {
    canonical: siteUrl,
  },

  // Keywords
  keywords: [
    "AATHIS KUMAR G",
    "Aathis Kumar",
    "Aathiskumar",
    "Aathiskumar Portfolio",
    "Aathis Kumar Portfolio",
    "Aathis Kumar G Portfolio",
    "Aathis Kumar Full Stack Developer",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Laravel Developer",
    "Frontend Developer",
    "Backend Developer",
    "JavaScript Developer",
    "Web Developer India",
    "Full Stack Developer Pollachi",
    "Full Stack Developer Tamil Nadu",
    "Software Engineer",
    "Software Developer",
  ],

  // Author Information
  authors: [
    {
      name: "AATHIS KUMAR G",
      url: siteUrl,
    },
  ],

  creator: "AATHIS KUMAR G",

  publisher: "AATHIS KUMAR G",

  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: "AATHIS KUMAR G Portfolio",
  },

  // Twitter Metadata
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },

  // Search Engine Crawling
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

  // Website Favicon
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
  },

  category: "technology",
};

// ==================== VIEWPORT ====================

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// ==================== ROOT LAYOUT ====================

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${syne.variable} ${playfairDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#f2efe9] text-[#111111] font-sans antialiased selection:bg-[#e63926] selection:text-[#faf8f5]">
        {children}
      </body>
    </html>
  );
}