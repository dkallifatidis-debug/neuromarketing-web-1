import type { Metadata } from "next";
import { Space_Grotesk, Inter, Syne_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const syneMono = Syne_Mono({
  variable: "--font-syne-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Neuromarketing Intelligence | We Read Minds. Then Write Them.",
  description:
    "Precision marketing grounded in neuroscience. Attention mapping, emotional response analysis, and decision architecture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${syneMono.variable}`}
    >
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
          style={{
            backgroundColor: 'var(--color-signal)',
            color: 'var(--color-void)',
            borderRadius: '4px',
          }}
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
