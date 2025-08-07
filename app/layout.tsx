import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import "./globals.css";
import { MainLayout } from "@/components/atoms";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Xenvasol - We Create Digital Magic",
  description:
    "Transforming ambitious ideas into extraordinary digital experiences through innovative technology and creative excellence. Custom software development, web & mobile apps, UI/UX design, cloud solutions.",
  keywords:
    "digital agency, software development, web development, mobile apps, UI/UX design, cloud solutions, DevOps, technical consulting, creative technology",
  authors: [{ name: "Xenvasol" }],
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    title: "Xenvasol - We Create Digital Magic",
    description:
      "Transforming ambitious ideas into extraordinary digital experiences",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
