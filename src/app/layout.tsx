import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Pratik Kumar Suman | Software Developer", description: "Computer Science student at IIIT Nagpur. Building AI systems and full-stack applications. Four-time first-place hackathon winner." };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
