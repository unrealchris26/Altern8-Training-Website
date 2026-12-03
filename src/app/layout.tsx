import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Poppins } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--ff-anton",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--ff-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Altern8 Training | Small-group training in St Ives, Sydney",
  description:
    "Small-group coaching in St Ives, adapted to your level. Flexible start times, indoor and outdoor sessions and nutrition support built in. Start the 4-Week Intro Program for $159.",
};

export const viewport: Viewport = {
  themeColor: "#0f0f0f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${archivo.variable} ${anton.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
