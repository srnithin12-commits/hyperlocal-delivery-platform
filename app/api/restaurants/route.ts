import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {demoRestaurants} from "@/lib/demo-data";
export const dynamic="force-dynamic";
export async function GET(){if(process.env.NODE_ENV==="production"&&process.env.DEMO_MODE==="true")return NextResponse.json({error:"Demo mode is disabled in production."},{status:503});if(process.env.DEMO_MODE==="true")return NextResponse.json({restaurants:demoRestaurants.filter(r=>r.isApproved&&r.isOpen)});try{const restaurants=await prisma.restaurant.findMany({where:{area:"Anna Nagar"},include:{menuItems:{orderBy:{category:"asc"}}},orderBy:{name:"asc"}});return NextResponse.json({restaurants:restaurants.map(r=>({...r,canOrder:r.isApproved&&r.isOpen}))});}catch{return NextResponse.json({error:"Restaurant catalogue temporarily unavailable."},{status:503});}}
