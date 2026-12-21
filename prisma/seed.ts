import {PrismaClient} from "@prisma/client";
const prisma=new PrismaClient();
async function main(){
 const a=await prisma.restaurant.upsert({where:{slug:"anna-nagar-kitchen"},update:{},create:{name:"Anna Nagar Kitchen",slug:"anna-nagar-kitchen",description:"Sample South Indian restaurant for local development.",cuisine:"South Indian",address:"Anna Nagar, Chennai",area:"Anna Nagar",isOpen:true,isApproved:false}});
 const b=await prisma.restaurant.upsert({where:{slug:"neighbourhood-chettinad"},update:{},create:{name:"Neighbourhood Chettinad",slug:"neighbourhood-chettinad",description:"Sample Chettinad restaurant for local development.",cuisine:"Chettinad",address:"Anna Nagar West, Chennai",area:"Anna Nagar",isOpen:true,isApproved:false}});
 const entries=[{restaurantId:a.id,name:"Idli (2 pcs)",description:"Soft steamed idlis with sambar and chutney.",category:"Breakfast",pricePaise:4500,isVegetarian:true},{restaurantId:a.id,name:"Ghee Roast Dosa",description:"Crisp dosa served with sambar and chutney.",category:"Breakfast",pricePaise:9500,isVegetarian:true},{restaurantId:a.id,name:"South Indian Meals",description:"Traditional vegetarian lunch thali.",category:"Meals",pricePaise:15000,isVegetarian:true},{restaurantId:b.id,name:"Chicken Chettinad",description:"Peppery Chettinad curry.",category:"Mains",pricePaise:22000,isVegetarian:false},{restaurantId:b.id,name:"Chicken Biryani",description:"Aromatic rice with chicken and raita.",category:"Biryani",pricePaise:19000,isVegetarian:false}];
 for(const item of entries){const exists=await prisma.menuItem.findFirst({where:{restaurantId:item.restaurantId,name:item.name}});if(!exists)await prisma.menuItem.create({data:{...item,isAvailable:true}});}
 console.log("Seeded sample restaurants as unapproved. Approve only verified real partners.");
}
main().finally(async()=>prisma.$disconnect());
