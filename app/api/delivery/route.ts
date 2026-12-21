import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {requireRole} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
export async function GET(){
 const user=await requireRole(["DELIVERY","ADMIN"]);if(!user)return NextResponse.json({error:"Delivery partner account required."},{status:401});
 const deliveries=await prisma.deliveryAssignment.findMany({where:user.role==="ADMIN"?{}:{assignedUserId:user.id},select:{id:true,orderId:true,partnerName:true,partnerPhone:true,assignedAt:true,pickedUpAt:true,deliveredAt:true,order:{select:{orderNumber:true,status:true,customerName:true,customerPhone:true,deliveryAddress:true,totalPaise:true,createdAt:true,restaurant:{select:{name:true,address:true}},items:true}}},orderBy:{assignedAt:"desc"},take:100});
 return NextResponse.json({deliveries});
}
const body=z.object({orderId:z.string().min(1),status:z.enum(["PICKED_UP","DELIVERED"]),note:z.string().trim().max(300).optional()});
export async function PATCH(req:NextRequest){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const user=await requireRole(["DELIVERY","ADMIN"]);if(!user)return NextResponse.json({error:"Delivery partner account required."},{status:401});
 const parsed=body.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid delivery update."},{status:400});
 const assignment=await prisma.deliveryAssignment.findFirst({where:{orderId:parsed.data.orderId,...(user.role==="ADMIN"?{}:{assignedUserId:user.id})},include:{order:true}});
 if(!assignment)return NextResponse.json({error:"Delivery assignment not found."},{status:404});
 const expected=parsed.data.status==="PICKED_UP"?"READY_FOR_PICKUP":"PICKED_UP";
 if(assignment.order.status!==expected)return NextResponse.json({error:"This delivery status change is not allowed."},{status:409});
 const changed=await prisma.$transaction(async tx=>{
  const result=await tx.order.updateMany({where:{id:assignment.orderId,status:expected},data:{status:parsed.data.status}});
  if(result.count!==1)return false;
  await tx.orderStatusEvent.create({data:{orderId:assignment.orderId,status:parsed.data.status,note:parsed.data.note||"Delivery partner updated status"}});
  await tx.deliveryAssignment.update({where:{id:assignment.id},data:parsed.data.status==="PICKED_UP"?{pickedUpAt:new Date(),statusNote:parsed.data.note}:{deliveredAt:new Date(),statusNote:parsed.data.note}});
  return true;
 });
 if(!changed)return NextResponse.json({error:"Delivery status changed elsewhere. Refresh and try again."},{status:409});
 return NextResponse.json({ok:true,status:parsed.data.status});
}
