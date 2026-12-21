import {NextRequest,NextResponse} from "next/server";
import {randomBytes,randomInt} from "node:crypto";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {getCurrentUser,hashToken} from "@/lib/auth";
import {checkRateLimit} from "@/lib/rate-limit";
import {isSameOrigin} from "@/lib/request-security";
const schema=z.object({restaurantId:z.string().min(1),deliveryAddress:z.string().trim().min(8).max(500),items:z.array(z.object({menuItemId:z.string().min(1),quantity:z.number().int().min(1).max(20)})).min(1).max(30)});
const fee=3000;const orderNo=()=>"NE"+randomInt(0,100000000).toString().padStart(8,"0");const newTrackingToken=()=>randomBytes(32).toString("hex");
export async function POST(req:NextRequest){
 if(process.env.NODE_ENV==="production"&&process.env.DEMO_MODE==="true")return NextResponse.json({error:"Demo mode is disabled in production."},{status:503});
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 if(process.env.DEMO_MODE==="true")return NextResponse.json({error:"Database mode is required to place orders."},{status:503});
 const user=await getCurrentUser();if(!user||user.role!=="CUSTOMER")return NextResponse.json({error:"Sign in with a customer account before placing an order."},{status:401});
 const limit=await checkRateLimit("orders",user.id,5,600000);if(!limit.allowed)return NextResponse.json({error:"Order limit reached. Please wait before placing another order."},{status:429});
 const parsed=schema.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Please check your delivery address and selected dishes."},{status:400});
 const input=parsed.data;
 try{
  const restaurant=await prisma.restaurant.findFirst({where:{id:input.restaurantId,isApproved:true,isOpen:true,area:"Anna Nagar"}});
  if(!restaurant)return NextResponse.json({error:"Restaurant not accepting orders."},{status:409});
  const menu=await prisma.menuItem.findMany({where:{id:{in:input.items.map(i=>i.menuItemId)},restaurantId:restaurant.id,isAvailable:true}});
  if(menu.length!==new Set(input.items.map(i=>i.menuItemId)).size||menu.length!==input.items.length)return NextResponse.json({error:"A dish is unavailable or belongs to another restaurant."},{status:409});
  const byId=new Map(menu.map(i=>[i.id,i] as const));const subtotal=input.items.reduce((sum,line)=>sum+byId.get(line.menuItemId)!.pricePaise*line.quantity,0);
  const token=newTrackingToken();const order=await prisma.order.create({data:{orderNumber:orderNo(),trackingToken:hashToken(token),restaurantId:restaurant.id,customerId:user.id,customerName:user.name,customerPhone:user.phone,deliveryAddress:input.deliveryAddress,subtotalPaise:subtotal,deliveryFeePaise:fee,totalPaise:subtotal+fee,items:{create:input.items.map(line=>({menuItemId:line.menuItemId,itemName:byId.get(line.menuItemId)!.name,unitPricePaise:byId.get(line.menuItemId)!.pricePaise,quantity:line.quantity}))},events:{create:{status:"PLACED",note:"Order placed"}}}});
  return NextResponse.json({order:{orderNumber:order.orderNumber,trackingToken:token,status:order.status,subtotalPaise:order.subtotalPaise,deliveryFeePaise:order.deliveryFeePaise,totalPaise:order.totalPaise,createdAt:order.createdAt}},{status:201});
 }catch{return NextResponse.json({error:"Could not save order. Please try again."},{status:503});}
}
