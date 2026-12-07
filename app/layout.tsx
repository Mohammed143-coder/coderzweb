// app/layout.tsx
import ClientLayout from "@/components/ClientLayout";
import Gtag from "@/components/Analytics/gtag";
import OrganizationSchema from "@/components/StructuredData";
import { Poppins } from "next/font/google";
import "@/styles/index.css";
import { Metadata } from "next";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coderzweb.in"),
  title: "CODERZWEB | Web Development & Marketing in Krishnagiri",
  description:
    "Custom Next.js websites, e-commerce, SEO & Meta Ads in Krishnagiri & Hosur. Fast, conversion-focused digital solutions starting at ₹4,999. Free consult!",
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#4A6CF7",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en" className={poppins.variable}>
      <head>
        <meta name="msvalidate.01" content="32C5DEAC9F08EA04B93087634246FECA" />
        <Gtag />
        <OrganizationSchema />
      </head>
      <body className={`bg-[#FCFCFC] dark:bg-black ${poppins.className}`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}