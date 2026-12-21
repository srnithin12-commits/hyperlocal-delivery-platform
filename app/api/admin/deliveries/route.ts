import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {requireRole} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
const body=z.object({orderId:z.string().min(1),deliveryUserId:z.string().min(1)});
export async function POST(req:NextRequest){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const admin=await requireRole(["ADMIN"]);if(!admin)return NextResponse.json({error:"Admin access required."},{status:401});
 const parsed=body.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid delivery assignment."},{status:400});
 const [order,partner]=await Promise.all([prisma.order.findUnique({where:{id:parsed.data.orderId}}),prisma.user.findFirst({where:{id:parsed.data.deliveryUserId,role:"DELIVERY",isActive:true}})]);
 if(!order||!partner)return NextResponse.json({error:"Order or active delivery partner not found."},{status:404});
 if(order.status!=="READY_FOR_PICKUP")return NextResponse.json({error:"Only orders marked ready for pickup can be assigned."},{status:409});
 const assignment=await prisma.deliveryAssignment.upsert({where:{orderId:order.id},create:{orderId:order.id,assignedUserId:partner.id,partnerName:partner.name,partnerPhone:partner.phone},update:{assignedUserId:partner.id,partnerName:partner.name,partnerPhone:partner.phone,assignedAt:new Date()}});
 return NextResponse.json({assignment:{id:assignment.id,orderId:assignment.orderId,partnerName:assignment.partnerName}});
}
