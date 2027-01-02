const fs=require('fs');const seed=+process.argv[2];
(async()=>{
 const {instance}=await WebAssembly.instantiate(fs.readFileSync(__dirname+'/../dist/range.wasm'));const e=instance.exports;e.__wasm_call_ctors?.();
 const p=e.blood_alloc(480000,16)>>>0,h=e.g_new(seed);const N=['tool','shoes','wash','golfer','HELPER','train','ROBOT','soft','HCART','FUNNEL'];
 let tourAt=0,toured=0,roadAt=0,t=0,next=0,log=[],run0=0,runs=0,cupsWon=0,scouts=0,tp=0,tries=0,nextTry=0,lostAt=0,shiny=0,dt=1/15;
 const info=()=>{e.g_info(h,p,165);return [...new Float64Array(e.memory.buffer,p,165)]};
 const near=(x,y)=>{const n=e.g_draw(h,-9,-9,-1e6,1e6,p,120000),f=new Float32Array(e.memory.buffer,p,n);let b=null,d=1e9;for(let i=0;i<n;i+=9)if(f[i]==2&&Math.abs(f[i+3]-4.9)<.01){const q=[f[i+1]+1,f[i+2]+1.2],r=Math.hypot(q[0]-x,q[1]-y);if(r<d){d=r;b=q}}return b&&[b,d]};
 const team=()=>{e.g_golfers(h,p,460);const v=[...new Float64Array(e.memory.buffer,p,460)];return{v,guest:v.slice(11,39),list:Array.from({length:v[0]},(_,i)=>{const g=v.slice(39+i*28,67+i*28);g[25]%=1000;return g})}};
 // The trophy tree: BUILD lists skills to head for, in order, then directions (e0 to e4) to put the rest into. Without it
 // the bot opens what the agent would.
 const plan=(process.env.BUILD||'').split(',').filter(Boolean),goals=plan.filter(x=>x[0]!='e').map(Number),ends=plan.filter(x=>x[0]=='e').map(x=>+x.slice(1)*29+28);
 const perks=()=>{const has=()=>{e.g_tree(h,p,170);return [...new Float64Array(e.memory.buffer,p,170)]};for(let k=0;k<300;k++){const q=has();if(!q[1])return;const go=goals.find(i=>q[14+i]!=3);if(go!=null){if(q[5]!=go+1)e.g_tree_do(h,2,go);if(!e.g_tree_do(h,6,0))return;continue}if(q[5])e.g_tree_do(h,2,q[5]-1);if(ends.length){const i=ends.slice().sort((a,b)=>q[159+(a-28)/29]-q[159+(b-28)/29])[0];if(q[14+i]==0){e.g_tree_do(h,2,i);if(!e.g_tree_do(h,6,0))return;e.g_tree_do(h,2,i);continue}if(!e.g_tree_do(h,0,i))return;continue}if(!e.g_tree_do(h,6,0))return}};
 const m=()=>((t-run0)/60).toFixed(1);
 while(t<+(process.argv[3]||8000)){e.g_step(h,dt,0,0);t+=dt;
  if(t>=next){next=t+.4;if(process.argv[5]&&t>+process.argv[6])next=t+1;const v=info(),x=e.g_px(h),y=e.g_py(h);
   let c=[];const A=i=>i<6?21+i*3:i<8?38+i*3:i<9?70:115;for(let i=0;i<10;i++)if(v[A(i)+2]>=0&&!(i==9&&v[118])&&!(i==5&&v[33]==0)&&!(i==7&&v[56]==0)&&!(i==8&&v[70]>=v[33])&&!(i==0&&v[73])&&!(i==6&&v[74]))c.push([v[A(i)+2],i]);for(let i=0;i<2;i++)if(!v[52+i*2]&&!v[75+i])c.push([v[53+i*2],'J',i]);
   const G=team();G.list.forEach((g,i)=>{if(g[11]<g[12]&&!g[19]){if(g[8]<3)c.push([G.v[6+g[8]+1],'C',i,g[8]+1]);if(g[9]<5)c.push([g[10],'L',i,g[9]+1])}});
   if(G.v[10]<v[0]*.12)if(G.list.length>=5&&G.list.some(g=>g[4]<3))c.push([G.v[10],'S']);
   {const o=v[10],L=[v[11],v[12],v[45],v[46]],N=[0,0,v[49],v[50]];if(o<5&&v[108]>=(o<4?N[o]:v[153]))c.push([(o<4?L[o]:v[152])*.6,'A',o<4?L[o]:v[152]])};c.sort((a,b)=>a[0]-b[0]);
   if(!v[88]){let b=0;G.list.forEach((g,i)=>{if(g[14]>G.list[b][14])b=i});if(G.list[b][14]>=50&&v[0]>=v[90]*2)e.g_enter(h,b)}
   {const all=v[87]+8*v[127];if(all>cupsWon){cupsWon=all;log.push('CUP'+cupsWon+'@'+(t/60).toFixed(0)+'total')}}
   G.list.forEach((g,i)=>{if(g[24]){const b=[0,1,2,3].filter(k=>g[20+k]%10000>=1000).sort((a,b)=>g[20+b]%100-g[20+a]%100);if(b.length)e.g_train(h,i,b[0])}if(g[27]==2&&process.env.FOLK&&g[4]==1);else if(g[27]==2){e.g_promote(h,i);log.push('PROMOTE'+g[4]+'>'+(g[4]+1)+'@'+(t/60).toFixed(0)+'total')}else if(g[27]&&e.g_prestige(h,i,g[25]%4))log.push('PRESTIGE'+(g[25]+1)+'@'+(t/60).toFixed(0)+'total');if(g[26]&&!shiny){shiny=1;log.push('SHINY@'+(t/60).toFixed(0)+'total')}});
   // Keep the best golfers: highest tier, then most XP.
   G.list.map((g,i)=>[(process.env.FOLK&&g[4]<2?900:0)+g[4]*100+g[15]+g[25]*30+g[26]*200,i,g[2]+1]).sort((a,b)=>b[0]-a[0]).slice(0,v[82]).forEach(b=>{if(![v[80],v[81],v[109],v[110],v[111]].includes(b[2]))e.g_star(h,b[1])});
   // Turning pro: PRO is the career and PICKS its skills, in order.
   if(process.env.PRO&&t>=tourAt){tourAt=t+30;e.g_pro(h,p,12);const q=[...new Float64Array(e.memory.buffer,p,12)];if(q[4]&&!q[0]){e.g_pro_do(h,0,+process.env.PRO);log.push('PRO@'+(t/60).toFixed(0)+'total')}for(const k of (process.env.PICKS||'0,1,2,3').split(','))e.g_pro_do(h,1,+k)}
   // Retire as soon as possible: the weakest golfer goes, and the rules change in this order.
   if(v[139]>=v[156]&&!v[88]){const rule=[1,3,0,4,2,5,6].find(r=>!(v[158]>>r&1))??0;let lo=0;G.list.forEach((g,i)=>{if(g[4]*100+g[25]<G.list[lo][4]*100+G.list[lo][25])lo=i});if(e.g_retire(h,lo,rule)){log.push(`\n\n RETIRE${v[155]+1} rule ${rule} stop ${v[139]} (total ${(t/3600).toFixed(1)}h)`);runs=0;run0=t;tp=0;perks();continue}}
   if(v[9]==5){if(!roadAt){roadAt=t;log.push(`ROAD1 (total ${(t/60).toFixed(0)}m)`)}if(v[147]<=v[0]/2)e.g_buy(h,10);
    if(v[150]&&!v[142]&&v[144]>0&&t>nextTry){if(v[144]>=3){log.push(`\n [${(t/60).toFixed(0)}m] stop ${v[138]} in ${m()}m, balls ${v[145]}, ${v[13]}+${v[148]}+${v[149]} trophies`);e.g_restart(h);runs++;run0=t;tries++;perks();continue}
     nextTry=t+25;e.g_race(h)}}
   // Gear, when played with GEAR=1: wear the best, melt what nobody wants, and upgrade the cheapest worn piece.
   if(process.env.GEAR&&t>=(globalThis.gearAt||0)){globalThis.gearAt=t+60;e.g_gear_do(h,8,0,0);const list=()=>{const n=e.g_gear(h,p,1300),q=[...new Float64Array(e.memory.buffer,p,3+18*n)];return{scrap:q[0],make:q[2],list:Array.from({length:n},(_,i)=>q.slice(3+18*i,21+18*i))}};let L=list();for(let i=L.list.length;i--;)if(!L.list[i][6]&&!L.list[i][11])e.g_gear_do(h,5,i,0);for(let k=0;k<400;k++){L=list();const o=L.list.map((x,i)=>[x[9],i,x[6]]).filter(x=>x[2]).sort((a,b)=>a[0]-b[0])[0];if(!o||o[0]>L.scrap)break;e.g_gear_do(h,2,o[1],0)}globalThis.worn=list()}
   // While a cup is on, someone who plays by hand goes on picking.
   if(v[88]){if(process.argv[4]!='idle'){const b=near(x,y);if(v[1]>=v[2]||v[1]>=(process.env.BAG||1e9))e.g_click(h,672,2340);else if(b)e.g_click(h,...b[0])}continue}const ready=v[14],want=[2,4,8,14,25,40,65,100,150,220][runs]||300;
   if(!v[139]&&v[13]<300&&!(v[155]&&v[13]>=900)&&v[13]+ready>=want*(v[92]>=100?3:1)*.98&&ready>=want*.5){log.push(`\n RESTART${++runs} levels ${G.list.map(g=>g[15])} +${ready} @${m()}m (total ${(t/60).toFixed(0)}m)`);e.g_restart(h);perks();run0=t;continue}
   if(c.length&&v[0]>=(c[0][1]=='A'?c[0][2]:c[0][0])){const k=c[0][1];if(k=='C'){e.g_club(h,c[0][2],c[0][3]);if(!log.join().includes('CLUB'+c[0][3]+'r'+runs))log.push('CLUB'+c[0][3]+'r'+runs+'@'+m())}else if(k=='J'){e.g_employ(h,c[0][2]);log.push(['COACH','MANAGER'][c[0][2]]+'@'+m())}else if(k=='L')e.g_teach(h,c[0][2]);
    else if(k=='S'){e.g_scout(h);scouts++;const g=team();let lo=0;g.list.forEach((x,i)=>{if(x[4]<g.list[lo][4])lo=i});if(process.env.FOLK?0:g.guest[4]>g.list[lo][4]){e.g_swap(h,lo);log.push('swap'+g.list[lo][4]+'>'+g.guest[4]+'@'+m())}}
    else if(k=='A'){e.g_go(h,v[10]+1);log.push('AREA'+(v[10]+1)+'@'+m())}else{e.g_buy(h,k);if(k==0||k==4||k==6||k==8||k==9||k==3||(k==2&&v[27]>12))log.push(N[k]+(v[A(k)]+1)+'@'+m())}continue}
   if(v[21]>=5||process.argv[4]=='idle'&&v[21]>=5)continue;
   const b=near(x,y);
   if(v[1]>=v[2]||v[1]>=(process.env.BAG||1e9)||(v[1]>=v[2]*.5&&(!b||b[1]>(v[21]>2?420:180))))e.g_click(h,672,2340);else if(b)e.g_click(h,...b[0]);
  }}
 console.log(process.argv[4]||'active',seed,log.join(' '),'\n end',team().list.map(g=>'t'+g[4]+'c'+g[8]+'l'+g[9]+'L'+g[15]).join(' '),info().slice(0,21).join(),globalThis.worn?'\n scrap '+worn.scrap+' finds '+worn.list.filter(x=>x[6]).map(x=>'p'+x[0]+'t'+x[1]+'L'+x[2]+'+'+x[3]).join(' '):'')})()
