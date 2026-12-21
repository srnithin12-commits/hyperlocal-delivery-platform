import {cookies} from "next/headers";
import {createHash,randomBytes} from "node:crypto";
import {prisma} from "@/lib/prisma";
import type {UserRole} from "@prisma/client";

const COOKIE="ne_session";
const SESSION_DAYS=7;
export function hashToken(token:string){return createHash("sha256").update(token).digest("hex");}
export async function createSession(userId:string){
 const token=randomBytes(32).toString("hex");
 const expiresAt=new Date(Date.now()+SESSION_DAYS*24*60*60*1000);
 await prisma.session.create({data:{tokenHash:hashToken(token),userId,expiresAt}});
 const jar=await cookies();
 jar.set(COOKIE,token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",expires:expiresAt});
}
export async function destroySession(){
 const jar=await cookies();const token=jar.get(COOKIE)?.value;
 if(token)await prisma.session.deleteMany({where:{tokenHash:hashToken(token)}});
 jar.delete(COOKIE);
}
export async function getCurrentUser(){
 const jar=await cookies();const token=jar.get(COOKIE)?.value;
 if(!token||!/^[a-f0-9]{64}$/.test(token))return null;
 const session=await prisma.session.findUnique({where:{tokenHash:hashToken(token)},include:{user:true}});
 if(!session)return null;
 if(session.expiresAt<=new Date()||!session.user.isActive){await prisma.session.deleteMany({where:{id:session.id}});return null;}
 return session.user;
}
export async function requireRole(roles:UserRole[]){
 const user=await getCurrentUser();
 if(!user||!roles.includes(user.role))return null;
 return user;
}
export const publicUser=(user:{id:string;name:string;email:string;phone:string;role:UserRole})=>({id:user.id,name:user.name,email:user.email,phone:user.phone,role:user.role});
