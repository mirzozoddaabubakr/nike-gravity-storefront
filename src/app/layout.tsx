import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import GlobalPreloader from "@/components/GlobalPreloader";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Nike Gravity | Defy Physics",
  description: "Next Generation Athletic Footwear Concept - Engineered for the Unreasonable.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-outfit antialiased selection-accent`}>
        <ThemeProvider>
          <GlobalPreloader>
            <CustomCursor />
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
