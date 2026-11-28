import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Lao } from "next/font/google";
import { SettingsProvider } from "@/providers/settings-provider";
import { SETTINGS_STORAGE_KEY } from "@/store/settings-store";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Geist has no Lao letters, so the browser falls back to this font for them.
const notoSansLao = Noto_Sans_Lao({
  variable: "--font-noto-sans-lao",
  subsets: ["lao"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Fake Store Admin",
    default: "Fake Store Admin",
  },
  description: "Next.js beginner course project",
};

// Runs before the page is painted so dark mode never flashes white.
const themeScript = `(function(){try{var s=JSON.parse(localStorage.getItem("${SETTINGS_STORAGE_KEY}"));if(s&&s.state&&s.state.theme==="dark")document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansLao.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full">
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
