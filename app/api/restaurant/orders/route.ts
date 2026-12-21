import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {requireRole} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
export async function GET(){
 const user=await requireRole(["RESTAURANT","ADMIN"]);if(!user)return NextResponse.json({error:"Restaurant account required."},{status:401});
 const memberships=await prisma.restaurantMember.findMany({where:user.role==="ADMIN"?{}:{userId:user.id},select:{restaurantId:true}});
 const ids=memberships.map(x=>x.restaurantId);
 const orders=await prisma.order.findMany({where:{restaurantId:{in:ids}},select:{id:true,orderNumber:true,customerName:true,customerPhone:true,deliveryAddress:true,status:true,subtotalPaise:true,deliveryFeePaise:true,totalPaise:true,createdAt:true,restaurant:{select:{name:true}},items:true,delivery:true},orderBy:{createdAt:"desc"},take:100});
 return NextResponse.json({orders});
}
const body=z.object({orderId:z.string().min(1),status:z.enum(["ACCEPTED","REJECTED","PREPARING","READY_FOR_PICKUP"]),note:z.string().trim().max(300).optional()});
export async function PATCH(req:NextRequest){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const user=await requireRole(["RESTAURANT","ADMIN"]);if(!user)return NextResponse.json({error:"Restaurant account required."},{status:401});
 const parsed=body.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid order update."},{status:400});
 const memberships=await prisma.restaurantMember.findMany({where:user.role==="ADMIN"?{}:{userId:user.id},select:{restaurantId:true}});
 const order=await prisma.order.findFirst({where:{id:parsed.data.orderId,restaurantId:{in:memberships.map(x=>x.restaurantId)}}});
 if(!order)return NextResponse.json({error:"Order not found for this restaurant."},{status:404});
 const allowed:Record<string,string[]>={PLACED:["ACCEPTED","REJECTED"],ACCEPTED:["PREPARING"],PREPARING:["READY_FOR_PICKUP"]};
 if(!allowed[order.status]?.includes(parsed.data.status))return NextResponse.json({error:"This order status change is not allowed."},{status:409});
 const updated=await prisma.$transaction(async tx=>{
  const changed=await tx.order.updateMany({where:{id:order.id,status:order.status,restaurantId:{in:memberships.map(x=>x.restaurantId)}},data:{status:parsed.data.status}});
  if(changed.count!==1)return null;
  await tx.orderStatusEvent.create({data:{orderId:order.id,status:parsed.data.status,note:parsed.data.note||"Restaurant updated order"}});
  return tx.order.findUnique({where:{id:order.id}});
 });
 if(!updated)return NextResponse.json({error:"Order changed elsewhere. Refresh and try again."},{status:409});
 return NextResponse.json({order:{id:updated.id,orderNumber:updated.orderNumber,status:updated.status}});
}
