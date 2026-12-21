import {NextRequest,NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {demoOrders} from "@/lib/demo-data";

export const dynamic="force-dynamic";

export async function GET(_request:NextRequest,{params}:{params:Promise<{orderNumber:string}>}){
 const {orderNumber}=await params;
 if(!/^NE[0-9]{8}$/.test(orderNumber))return NextResponse.json({error:"Enter a valid order number."},{status:400});
 if(process.env.DEMO_MODE==="true"){
  const order=demoOrders.find(o=>o.orderNumber===orderNumber);
  if(!order)return NextResponse.json({error:"Order not found in this demo session. Demo orders reset when the server restarts."},{status:404});
  return NextResponse.json({order:{orderNumber:order.orderNumber,status:order.status,restaurant:order.restaurant,totalPaise:order.totalPaise,createdAt:order.createdAt},demo:true});
 }
 try{
  const order=await prisma.order.findUnique({where:{orderNumber},include:{restaurant:true,events:{orderBy:{createdAt:"asc"}}}});
  if(!order)return NextResponse.json({error:"Order not found."},{status:404});
  return NextResponse.json({order:{orderNumber:order.orderNumber,status:order.status,restaurant:order.restaurant.name,totalPaise:order.totalPaise,createdAt:order.createdAt,events:order.events.map(e=>({status:e.status,createdAt:e.createdAt}))}});
 }catch{return NextResponse.json({error:"Could not retrieve order status."},{status:503});}
}
