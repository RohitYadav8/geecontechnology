import { Inter, Manrope, Geist_Mono } from "next/font/google";

import { ThemeProvider } from "../../components/theme-provider";
import { ScrollProgress } from "../../components/scroll-progress";
import { SiteFloatingContact } from "../../components/site-floating-contact";
import { SiteHeader } from "../../components/geecon/site-header";
import { SiteFooter } from "../../components/geecon/site-footer";
import { MotionProvider } from "../../components/geecon/motion-provider";

import "./globals.css";

/* =========================================================
   FONTS
========================================================= */

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* =========================================================
   METADATA
========================================================= */

export const metadata = {
  title: "Geecon Technology",
  description: "Simple solutions engineered for extreme",
};

/* Applies the saved (or system) theme before first paint — no light/dark flicker */
const themeScript =
  "try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}";

/* =========================================================
   ROOT LAYOUT
========================================================= */

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>

      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <ScrollProgress />

          {/* One global navbar for every public page (hidden on /admin) */}
          <MotionProvider>
            <SiteHeader />
          </MotionProvider>

          {children}

          {/* One global footer for every public page (hidden on /admin) */}
          <MotionProvider>
            <SiteFooter />
          </MotionProvider>

          <SiteFloatingContact />
        </ThemeProvider>
      </body>
    </html>
  );
}
