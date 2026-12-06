import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "E-Arsip Premium",
  description: "Platform pengelolaan surat masuk, surat keluar, dan arsip digital yang aman, tertata, dan mudah ditelusuri."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" suppressHydrationWarning><body><ThemeProvider attribute="class" defaultTheme="system" enableSystem><main>{children}</main><Toaster /></ThemeProvider></body></html>;
}
