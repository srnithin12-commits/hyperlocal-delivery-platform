import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"NeighbourEats | Anna Nagar", description:"Discover and order from restaurants around Anna Nagar, Chennai." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
