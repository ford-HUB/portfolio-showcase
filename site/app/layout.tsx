import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AdminShortcut } from "@/features/admin/components/admin-shortcut";
import { ViewerCounter } from "@/features/viewers/components/viewer-counter";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cris Dyford C. Bonghanoy — Software Developer",
  description:
    "Portfolio of Cris Dyford C. Bonghanoy — software developer in Cebu working on ERP systems, backend services and full-stack platforms.",
};

const themeScript = `(() => {
  try {
    const stored = localStorage.getItem("portfolio-theme");
    const dark =
      stored === "dark" ||
      ((!stored || stored === "system") &&
        matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  } catch {}
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <ViewerCounter />
        <AdminShortcut />
      </body>
    </html>
  );
}
