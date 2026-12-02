import type { Metadata } from "next";
import { Noto_Sans_Bengali, Poppins } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Evergreen International College | Knowledge • Excellence • Future",
    template: "%s | Evergreen International College",
  },
  description:
    "Evergreen International College (EIC), Bangladesh — Empowering future leaders through academic excellence, STEM innovation, character building, and bilingual education.",
  keywords: [
    "Evergreen International College",
    "EIC Bangladesh",
    "HSC College Dhaka",
    "International College Bangladesh",
    "College Admission",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${notoBengali.variable}`}>
      <body className="min-h-screen antialiased selection:bg-[#7650D8] selection:text-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
