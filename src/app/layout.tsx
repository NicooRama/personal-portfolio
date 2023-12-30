import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Nicolas Rama',
  description: 'Nicolás Rama: Full Stack Developer & Frontend Pro crafting innovative web solutions with expertise in React, Typescript, Node, JS, HTML and CSS.',
  keywords: [
    "Nicolás Rama Full Stack Developer",
    "Frontend Developer Nicolás Rama",
    "Full Stack Web Development Nicolás Rama",
    "Nicolás Rama Frontend Programmer",
    "Experience in Frontend and Full Stack Development",
    "Nicolás Rama HTML CSS JavaScript",
    "Projects by Nicolás Rama",
    "Full Stack Portfolio Nicolás Rama",
    "Nicolás Rama GitHub",
    "Web Technologies Nicolá s Rama",
    "Professional Web Developer Nicolás Rama",
    "Nicolás Rama UI/UX Design",
    "Nicolás Rama JavaScript Frameworks",
    "Application Development by Nicolás Rama",
    "Nicolás Rama Responsive Design",
    "Nicolás Rama Modern Web Development",
    "Nicolás Rama Optimized Frontend",
    "Nicolás Rama Full Stack Portfolio",
    "Nicolás Rama Web Projects",
    "Nicolás Rama Backend and Frontend Development"
  ],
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
