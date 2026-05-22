import type { Metadata } from "next";
import { Inter, Playfair_Display, Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});


const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});


export const metadata: Metadata = {
  title: "IdeaCheck Pro | Validate Your Business Idea",
  description: "Get a 48-hour business validation report before you waste money.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full antialiased", "font-sans", geist.variable)}>
      <body className={`${inter.variable} ${playfair.variable} min-h-full flex flex-col bg-deep-navy text-foreground`}>
        
        <Header />
        

        <main className="flex-1">
          {children}
        </main>
        
        <Footer />
        
      </body>
    </html>
  );
}