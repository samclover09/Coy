import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const rows = [
['Aarohi',22,'Coffee enthusiast collecting little moments and big stories.','Delhi',['Coffee','Music','Photography','Travel']],
['Riya',23,'Weekend explorer, playlist curator, and amateur baker.','Gurugram',['Food','Travel','Books','Movies']],
['Ananya',21,'Design student who loves galleries and late-night conversations.','Noida',['Art','Design','Museums','Music']],
['Meera',24,'Always planning my next mountain escape.','Jaipur',['Hiking','Travel','Nature','Yoga']],
['Ishita',22,'Dog person, sunset chaser, and sitcom re-watcher.','Delhi',['Dogs','Movies','Fitness','Coffee']],
['Kavya',25,'Building things by day, finding new cafes by evening.','Bengaluru',['Technology','Coffee','Startups','Reading']],
['Sana',23,'A little spontaneous, a lot curious.','Mumbai',['Dance','Fashion','Travel','Food']],
['Tara',22,'Music festivals and meaningful conversations.','Pune',['Concerts','Music','Photography','Books']],
['Naina',24,'Trying every street-food spot in the city.','Chandigarh',['Food','Cooking','Travel','Comedy']],
['Diya',21,'I paint when words are not enough.','Delhi',['Painting','Art','Poetry','Nature']],
['Simran',25,'Fitness, good coffee, and better company.','Faridabad',['Fitness','Running','Coffee','Podcasts']],
['Myra',23,'Film photography and finding hidden places.','Mumbai',['Photography','Cinema','Travel','Art']],
['Aditi',22,'Curious mind with a soft spot for old bookstores.','Lucknow',['Books','History','Coffee','Museums']],
['Pihu',21,'Dance first, figure it out later.','Indore',['Dance','Music','Fitness','Food']],
['Zoya',24,'Here for good conversations and spontaneous plans.','Hyderabad',['Food','Travel','Movies','Pets']],
['Arjun',24,'Weekend cyclist and biryani enthusiast.','Delhi',['Cycling','Food','Travel','Cricket']],
['Kabir',25,'Engineer with a creative side and too many playlists.','Noida',['Music','Technology','Gaming','Coffee']],
['Vihaan',22,'Mountains over beaches, always.','Dehradun',['Hiking','Photography','Nature','Fitness']],
['Reyansh',23,'Trying to become a better cook, one recipe at a time.','Gurugram',['Cooking','Movies','Travel','Dogs']],
['Aditya',26,'Startup curious, football obsessed, chai loyalist.','Bengaluru',['Startups','Football','Reading','Food']],
['Ishaan',24,'I make playlists for people I like.','Pune',['Music','Art','Coffee','Concerts']],
['Dev',22,'A calm person with an adventurous bucket list.','Jaipur',['Travel','Hiking','Books','Photography']],
['Rohan',25,'Sports, street food, and exploring new cities.','Mumbai',['Football','Food','Fitness','Travel']],
['Ayaan',23,'Designing interfaces and collecting vinyl records.','Delhi',['Design','Music','Technology','Art']],
['Neil',24,'Nature trails and conversations beyond small talk.','Chandigarh',['Nature','Hiking','Podcasts','Coffee']],
['Siddharth',26,'Bookstores, indie films, and long drives.','Kolkata',['Books','Cinema','Driving','Coffee']],
['Dhruv',21,'Gamer, amateur photographer, and curious human.','Noida',['Gaming','Photography','Technology','Movies']],
['Manav',25,'Always up for a new restaurant recommendation.','Gurugram',['Food','Cooking','Travel','Comedy']],
['Karan',23,'Early morning runs and late-night ideas.','Delhi',['Running','Fitness','Startups','Music']],
['Yash',24,'Learning guitar and exploring the outdoors.','Pune',['Guitar','Music','Camping','Travel']],
['Aisha',23,'Poetry, chai, and spontaneous road trips.','Delhi',['Poetry','Travel','Coffee','Books']],
['Mira',22,'Curious about people, places, and everything between.','Bengaluru',['Art','Travel','Food','Reading']]
] as const;
async function main() {
  await prisma.user.upsert({where:{id:'coy-demo-user'},update:{},create:{id:'coy-demo-user',name:'You',age:23,photo:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500'}});
  // Seed only an empty database. Never erase existing swipes, matches, or profiles on redeploy.
  if (await prisma.profile.count() > 0) {
    console.log('Profiles already exist; skipping demo seed to preserve user activity.');
    return;
  }
  for (let i=0;i<rows.length;i++) { const p=rows[i]; const genderGroup=i<15?'women':'men'; const photoIndex=(i%15)+1; const photo=`https://randomuser.me/api/portraits/${genderGroup}/${photoIndex}.jpg`; const created=await prisma.profile.create({data:{name:p[0],age:p[1],bio:p[2],location:`${p[3]}, India`,interests:JSON.stringify(p[4]),photo}}); if(i<10) await prisma.incomingLike.create({data:{profileId:created.id}}); }
}
main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>prisma.$disconnect());
