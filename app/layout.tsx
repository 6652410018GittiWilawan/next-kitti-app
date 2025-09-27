import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import "./globals.css";
import '@fortawesome/fontawesome-svg-core/styles.css'; 
import { config } from '@fortawesome/fontawesome-svg-core';
config.autoAddCss = false;


const libreFranklin = Libre_Franklin ({
  subsets: ["latin", ],
  weight: ["100","200","300","400","500","600", "700"],
  variable: "--font-libreFranklin",
});

export const metadata: Metadata = {
  title: "Kitti 2025 by Wilawan",
  description: "Kitti",
  keywords: ["Racha","Kitti","Skibidi","Fat","LookMaxx"],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${libreFranklin.variable} antialiased`} 
      >
        {children}
      </body>
    </html>
  );
}