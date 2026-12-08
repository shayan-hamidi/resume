import type { Metadata } from "next";
import { Instrument_Serif, Outfit } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Shayan Hamidi — Frontend Lead",
  description:
    "Portfolio of Shayan Hamidi — Frontend Lead. National-scale React systems, BPMN platforms, international media products, and enterprise AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full bg-[#090909]`}>
      <body className="min-h-full bg-[#090909] antialiased">{children}</body>
    </html>
  );
}
