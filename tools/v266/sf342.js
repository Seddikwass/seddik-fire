/* ===== v3.42 — Louages et klaxons : un klaxon trahit qu'un soldat bloque la route ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;let said=0,last=0;
setInterval(()=>{try{if(game.mode!=='play'||!player||!player.alive){if(game.mode!=='play')said=0;return}const T=self.SFTF;if(!T)return;
  for(const c of T.list){if(TIME-c.hk<.3&&c.hk>last){last=c.hk;const d=Math.hypot(player.x-c.x,player.y-c.y);let me=false;const fx=c.x+Math.cos(c.a)*40,fy=c.y+Math.sin(c.a)*40;if(Math.hypot(player.x-fx,player.y-fy)<40)me=true;
      if(me)sysFeed('📯 '+SL('Tu bloques la route : le conducteur klaxonne… tout le quartier t\'entend !','You are blocking the road: the driver honks… the whole block hears you!','راك سادّ الطريق: السايق يزمّر… الحومة الكل تسمعك!'),3,'alert');
      else if(!said&&d<650&&d>120){said=1;sysFeed('📯 '+SL('Un klaxon au loin… quelqu\'un bloque la route là-bas','A horn in the distance… someone is blocking the road over there','زمّارة بعيد… واحد سادّ الطريق غادي'),3.5,'tip')}}}}catch(e){}},150);
}
