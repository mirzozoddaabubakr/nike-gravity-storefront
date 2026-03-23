import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import GlobalPreloader from "@/components/GlobalPreloader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nike Gravity",
  description: "Next Generation Athletic Footwear Concept",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased selection:bg-accent selection:text-white`}>
        <ThemeProvider>
          <GlobalPreloader>
            <SmoothScroll>
              <Header />
              {children}
            </SmoothScroll>
          </GlobalPreloader>
        </ThemeProvider>
      </body>
    </html>
  );
}
