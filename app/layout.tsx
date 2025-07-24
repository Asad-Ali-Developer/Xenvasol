import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Tenvasol - We Create Digital Magic",
  description:
    "Transforming ambitious ideas into extraordinary digital experiences through innovative technology and creative excellence. Custom software development, web & mobile apps, UI/UX design, cloud solutions.",
  keywords:
    "digital agency, software development, web development, mobile apps, UI/UX design, cloud solutions, DevOps, technical consulting, creative technology",
  authors: [{ name: "Tenvasol" }],
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    title: "Tenvasol - We Create Digital Magic",
    description: "Transforming ambitious ideas into extraordinary digital experiences",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
