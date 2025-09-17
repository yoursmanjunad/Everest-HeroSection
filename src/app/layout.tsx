import type { Metadata } from "next";
import { DM_Sans, Geist_Mono, Inter, Lexend_Deca, Lora, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const lexendDeca = Montserrat({
  variable: "--font-lexend-deca",
  subsets: ["latin"],
});

const lora = Inter({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Everest - AI Native Support",
  description: "Everest - AI Native Support",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo-large.png" />
      </head>
      <body
        className={`${lexendDeca.variable} ${lora.variable} antialiased`}
      >
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
