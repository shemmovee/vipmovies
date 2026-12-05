import {PrismaClient} from '@prisma/client';import bcrypt from 'bcryptjs';
const db=new PrismaClient();
async function main(){for(const p of [{name:'Basic',description:'Starter membership',priceCents:299},{name:'Premium',description:'Popular membership',priceCents:499},{name:'VIP',description:'Full experience',priceCents:999}])await db.plan.upsert({where:{name:p.name},update:p,create:p});const email=process.env.ADMIN_EMAIL;const password=process.env.ADMIN_PASSWORD;if(email&&password){const passwordHash=await bcrypt.hash(password,12);await db.user.upsert({where:{email},update:{role:'ADMIN'},create:{name:'ShemFlix Admin',email,passwordHash,role:'ADMIN'}});}}
main().finally(()=>db.$disconnect());
