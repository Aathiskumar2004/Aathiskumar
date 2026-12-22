import { Syne, Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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

export const metadata = {
  title: "Aathis Kumar G. | Full Stack Developer",
  description:
    "Portfolio of Aathis Kumar G., a Full Stack Developer specializing in React.js, Next.js, Node.js, Laravel, and modern web application development.",
  keywords: [
    "Aathis Kumar G.",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Next.js",
    "Laravel",
    "Web Developer India",
    "Software Engineer",
  ],
  authors: [{ name: "Aathis Kumar G." }],
  creator: "Aathis Kumar G.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aathis.dev",
    title: "Aathis Kumar G. | Full Stack Developer",
    description:
      "Portfolio of Aathis Kumar G., a Full Stack Developer specializing in React.js, Next.js, Node.js, Laravel, and modern web application development.",
    siteName: "Aathis Kumar G. Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aathis Kumar G. | Full Stack Developer",
    description:
      "Portfolio of Aathis Kumar G., a Full Stack Developer specializing in React.js, Next.js, Node.js, Laravel, and modern web application development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${syne.variable} ${playfairDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon.png" type="image/svg+xml" />
      </head>
      <body className="min-h-screen bg-[#f2efe9] text-[#111111] font-sans antialiased selection:bg-[#e63926] selection:text-[#faf8f5]">
        {children}
      </body>
    </html>
  );
}
