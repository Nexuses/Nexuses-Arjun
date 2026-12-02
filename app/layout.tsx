import type { Metadata } from "next";
import { Baskervville, Hanken_Grotesk, Host_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./profiles.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const host = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const baskervville = Baskervville({
  subsets: ["latin"],
  variable: "--font-baskervville",
  weight: ["400"],
  style: ["italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nexuses Profiles | Browse verified B2B buyers. Extract only what you need.",
  description:
    "Nexuses Profiles is the data layer of the Nexuses platform. Filter verified B2B profiles by your ICP, select the buyers who fit, and extract exactly the quantity your team needs.",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Nexuses Profiles | Browse verified B2B buyers. Extract only what you need.",
    description:
      "Filter verified B2B profiles by your ICP, select the buyers who fit, and extract exactly the quantity your team needs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${host.variable} ${hanken.variable} ${baskervville.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
