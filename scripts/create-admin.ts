import "dotenv/config";
import bcrypt from "bcryptjs";
import {PrismaClient} from "@prisma/client";
const prisma=new PrismaClient();
async function main(){
 const name=process.env.ADMIN_NAME,email=process.env.ADMIN_EMAIL?.toLowerCase(),phone=process.env.ADMIN_PHONE,password=process.env.ADMIN_PASSWORD;
 if(!name||!email||!phone||!password||password.length<16)throw new Error("Set ADMIN_NAME, ADMIN_EMAIL, ADMIN_PHONE and ADMIN_PASSWORD (minimum 16 characters).");
 if(!/^[6-9]\\d{9}$/.test(phone))throw new Error("ADMIN_PHONE must be a valid 10-digit Indian mobile number.");
 const passwordHash=await bcrypt.hash(password,12);
 await prisma.user.upsert({where:{email},update:{name,phone,passwordHash,role:"ADMIN",isActive:true},create:{name,email,phone,passwordHash,role:"ADMIN",isActive:true}});
 console.log("Admin account provisioned. Remove ADMIN_PASSWORD from the environment after use.");
}
main().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>prisma.$disconnect());
