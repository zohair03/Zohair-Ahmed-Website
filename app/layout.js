import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata = {
  title: "Zohair Ahmed | Software & Web Developer & Designer",
  description:
    "Portfolio of Zohair Ahmed — a passionate software developer, web developer, and designer crafting modern digital experiences.",
  keywords: ["Zohair Ahmed", "Web Developer", "Software Developer", "Designer", "Portfolio", "Next.js", "React"],
  authors: [{ name: "Zohair Ahmed" }],
  openGraph: {
    title: "Zohair Ahmed | Software & Web Developer & Designer",
    description: "Portfolio of Zohair Ahmed — crafting modern digital experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
