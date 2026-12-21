import {NextRequest,NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {createSession,publicUser} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
import {checkRateLimit,requestIdentity} from "@/lib/rate-limit";
const body=z.object({email:z.string().trim().email().max(190),password:z.string().min(1).max(72)});
export async function POST(req:NextRequest){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const parsed=body.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid email or password."},{status:400});
 try{const ipLimit=await checkRateLimit("login-ip",requestIdentity(req),40,900000);const accountLimit=await checkRateLimit("login-account",parsed.data.email.toLowerCase(),12,900000);if(!ipLimit.allowed||!accountLimit.allowed)return NextResponse.json({error:"Too many attempts. Please try again later."},{status:429});const user=await prisma.user.findUnique({where:{email:parsed.data.email.toLowerCase()}});
 if(!user||!user.isActive||!(await bcrypt.compare(parsed.data.password,user.passwordHash)))return NextResponse.json({error:"Invalid email or password."},{status:401});
 await createSession(user.id);return NextResponse.json({user:publicUser(user)});
 }catch{return NextResponse.json({error:"Sign-in is temporarily unavailable."},{status:503});}
}
