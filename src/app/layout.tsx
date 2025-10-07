import type { Metadata } from "next";
import { Arimo, Geist, Geist_Mono, SUSE } from "next/font/google";
import "./globals.css";

const arimo = Arimo({
  variable: "--font-arimo",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Developer Najrul Islam Portfolio",
  description:
    "I'm Md. Najrul Islam, a dedicated Full Stack Web developer who enjoys transforming concepts into aesthetically pleasing, user-friendly, and effective online experiences.  I create scalable, effective solutions that look great and perform even better using contemporary JavaScript frameworks like React, Nextjs.  Always growing, always learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${arimo.variable} antialiased`}
        cz-shortcut-listen="true"
      >
        {children}
      </body>
    </html>
  );
}
