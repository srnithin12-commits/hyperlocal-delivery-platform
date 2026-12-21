import {NextRequest,NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {createSession,publicUser} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
import {checkRateLimit,requestIdentity} from "@/lib/rate-limit";
const body=z.object({name:z.string().trim().min(2).max(80),email:z.string().trim().email().max(190),phone:z.string().regex(/^[6-9]\d{9}$/),password:z.string().min(12).max(72)});
export async function POST(req:NextRequest){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const parsed=body.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Enter a valid name, email, mobile number and password (at least 12 characters)."}, {status:400});
 const data=parsed.data;
 try{const ipLimit=await checkRateLimit("register-ip",requestIdentity(req),20,3600000);const accountLimit=await checkRateLimit("register-account",data.email.toLowerCase(),4,3600000);if(!ipLimit.allowed||!accountLimit.allowed)return NextResponse.json({error:"Too many attempts. Please try again later."},{status:429});
  const existing=await prisma.user.findFirst({where:{OR:[{email:data.email.toLowerCase()},{phone:data.phone}]}});
  if(existing)return NextResponse.json({error:"An account with these details may already exist. Try signing in."},{status:409});
  const user=await prisma.user.create({data:{name:data.name,email:data.email.toLowerCase(),phone:data.phone,passwordHash:await bcrypt.hash(data.password,12),role:"CUSTOMER"}});
  await createSession(user.id);return NextResponse.json({user:publicUser(user)},{status:201});
 }catch{return NextResponse.json({error:"Could not create your account. Please try again."},{status:503});}
}
