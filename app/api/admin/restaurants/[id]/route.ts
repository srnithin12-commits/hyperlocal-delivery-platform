import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {requireRole} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
const body=z.object({isApproved:z.boolean().optional(),isOpen:z.boolean().optional()}).refine(v=>v.isApproved!==undefined||v.isOpen!==undefined);
export async function PATCH(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const admin=await requireRole(["ADMIN"]);if(!admin)return NextResponse.json({error:"Admin access required."},{status:401});
 const parsed=body.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid restaurant update."},{status:400});
 const {id}=await params;
 try{const restaurant=await prisma.restaurant.update({where:{id},data:parsed.data});return NextResponse.json({restaurant:{id:restaurant.id,name:restaurant.name,isApproved:restaurant.isApproved,isOpen:restaurant.isOpen}});}catch{return NextResponse.json({error:"Restaurant not found."},{status:404});}
}
