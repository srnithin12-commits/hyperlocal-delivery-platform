import {NextRequest,NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {requireRole} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
const body=z.object({name:z.string().trim().min(2).max(80),email:z.string().trim().email().max(190),phone:z.string().regex(/^[6-9]\\d{9}$/),password:z.string().min(16).max(72),role:z.enum(["RESTAURANT","DELIVERY"]),restaurantId:z.string().optional()});
export async function POST(req:NextRequest){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const admin=await requireRole(["ADMIN"]);if(!admin)return NextResponse.json({error:"Admin access required."},{status:401});
 const parsed=body.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid staff account details."},{status:400});
 const data=parsed.data;
 if(data.role==="RESTAURANT"&&!data.restaurantId)return NextResponse.json({error:"A restaurant must be selected for this account."},{status:400});
 if(data.role==="DELIVERY"&&data.restaurantId)return NextResponse.json({error:"Delivery accounts are not linked to one restaurant."},{status:400});
 try{
  if(data.restaurantId&&!await prisma.restaurant.findUnique({where:{id:data.restaurantId}}))return NextResponse.json({error:"Restaurant not found."},{status:404});
  const user=await prisma.user.create({data:{name:data.name,email:data.email.toLowerCase(),phone:data.phone,passwordHash:await bcrypt.hash(data.password,12),role:data.role,...(data.role==="RESTAURANT"&&data.restaurantId?{restaurantMemberships:{create:{restaurantId:data.restaurantId}}}:{})}});
  return NextResponse.json({user:{id:user.id,name:user.name,email:user.email,phone:user.phone,role:user.role}},{status:201});
 }catch{return NextResponse.json({error:"Could not create staff account. Email or phone may already be registered."},{status:409});}
}
