import {NextRequest,NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {hashToken} from "@/lib/auth";
import {checkRateLimit,requestIdentity} from "@/lib/rate-limit";

export const dynamic="force-dynamic";

export async function GET(_request:NextRequest,{params}:{params:Promise<{orderNumber:string}>}){
 const {orderNumber}=await params;
 if(!/^NE[0-9]{8}$/.test(orderNumber))return NextResponse.json({error:"Enter a valid order number."},{status:400});
 const token=_request.headers.get("authorization")?.replace(/^Bearer\s+/i,"");
 if(!token||!/^[a-f0-9]{64}$/.test(token))return NextResponse.json({error:"Enter the private tracking code issued with your order."},{status:401});
 if(process.env.NODE_ENV==="production"&&process.env.DEMO_MODE==="true")return NextResponse.json({error:"Demo mode is disabled in production."},{status:503});
 if(process.env.DEMO_MODE==="true")return NextResponse.json({error:"Database mode is required for order tracking."},{status:503});
 try{
  const throttle=await checkRateLimit("order-track",requestIdentity(_request)+":"+orderNumber,30,60000);if(!throttle.allowed)return NextResponse.json({error:"Too many tracking attempts. Try again shortly."},{status:429});
  const order=await prisma.order.findFirst({where:{orderNumber,trackingToken:hashToken(token)},include:{restaurant:true,events:{orderBy:{createdAt:"asc"}},delivery:true}});
  if(!order)return NextResponse.json({error:"Order not found."},{status:404});
  return NextResponse.json({order:{orderNumber:order.orderNumber,status:order.status,restaurant:order.restaurant.name,totalPaise:order.totalPaise,createdAt:order.createdAt,events:order.events.map(e=>({status:e.status,createdAt:e.createdAt})),deliveryLocation:order.delivery?.latitude!=null&&order.delivery?.longitude!=null?{latitude:order.delivery.latitude,longitude:order.delivery.longitude,updatedAt:order.delivery.locationUpdatedAt}:null}});
 }catch{return NextResponse.json({error:"Could not retrieve order status."},{status:503});}
}
