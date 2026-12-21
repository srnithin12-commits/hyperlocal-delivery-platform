import type { Metadata, Viewport } from "next";
import "./globals.css";
import PWARegister from "@/components/PWARegister";
export const metadata: Metadata = {
 title:"NeighbourEats | Food around Anna Nagar",
 description:"Discover neighbourhood restaurants and follow your delivery live around Anna Nagar, Chennai.",
 applicationName:"NeighbourEats",
 manifest:"/manifest.json",
 appleWebApp:{capable:true,statusBarStyle:"default",title:"NeighbourEats"},
};
export const viewport: Viewport={themeColor:"#145c3d",width:"device-width",initialScale:1,viewportFit:"cover"};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><PWARegister/>{children}</body></html>;
}
