import {createHash} from "node:crypto";
import {prisma} from "@/lib/prisma";
export async function checkRateLimit(scope:string,identity:string,limit:number,windowMs:number){
 const key=createHash("sha256").update(scope+":"+identity).digest("hex");
 const resetAt=new Date(Date.now()+windowMs);
 await prisma.$executeRaw`INSERT INTO "AuthRateLimit" ("key","count","resetAt","updatedAt") VALUES (${key},1,${resetAt},NOW()) ON CONFLICT ("key") DO UPDATE SET "count"=CASE WHEN "AuthRateLimit"."resetAt"<=NOW() THEN 1 ELSE "AuthRateLimit"."count"+1 END,"resetAt"=CASE WHEN "AuthRateLimit"."resetAt"<=NOW() THEN EXCLUDED."resetAt" ELSE "AuthRateLimit"."resetAt" END,"updatedAt"=NOW()`;
 const bucket=await prisma.authRateLimit.findUnique({where:{key}});
 return {allowed:(bucket?.count||0)<=limit,remaining:Math.max(0,limit-(bucket?.count||0)),resetAt:bucket?.resetAt||resetAt};
}
export function requestIdentity(req:Request){return req.headers.get("x-real-ip")||"unknown-ip";}
