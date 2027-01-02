// Rounds of nine by hand at some odds, for players of different timing: node tools/cup-bot.js ODDS ROUNDS,
// and how much of the wind they aim off for, from 0 to 1. Add sea for the seaside course
const fs=require('fs');(async()=>{const{instance}=await WebAssembly.instantiate(fs.readFileSync(__dirname+'/../dist/range.wasm'),{});const e=instance.exports;e.__wasm_call_ctors?.();const ptr=e.blood_alloc(480000,16)>>>0;const h=e.g_new(5);
const info=p=>{e.g_p_info(p,ptr,30);return new Float64Array(e.memory.buffer,ptr,30).slice()};
const READ=+(process.argv[4]??.7),odds=+process.argv[2]||50,N=+process.argv[3]||60;const gs=()=>{let s=0;for(let i=0;i<12;i++)s+=Math.random();return s-6};const SEA=process.argv[5]==='sea'?9:0,LY=[[340,150,500,390,420,185,310,540,430],[350,145,480,330,430,190,350,545,400]][SEA/9],LB=[[60,0,-110,130,-50,20,-80,105,90],[-70,0,115,40,-125,-15,85,-95,70]][SEA/9],WET=SEA?{2:[.66,66],8:[.8,61]}:{},PAR=[4,3,5,4,4,3,4,5,4];const out=[];
for(const [name,sd,read,ae] of [['alone',9,0,.05],['careless',.13,0,.05],['ok',.07,.5,.03],['good',.04,.8,.02]]){const per=[],all=[];let putts=0;
for(let H=0;H<9;H++){const Y=LY[H]*3,B=LB[H],tw=H===(SEA?6:7)?2:1,place=t=>[380+B*Math.sin(Math.PI*tw*t),-Y*t];let sum=0;const L=[];all.push(L);
for(let n=0;n<N;n++){const p=e.g_p_new(h,H+SEA,(Math.random()*2**32)>>>0,odds);for(let g=0;g<5e4;g++){const v=info(p);if(v[0]===4||v[3]-PAR[H]>=4){const q=v[0]===4&&v[19]!==1?4:Math.min(4,v[3]-PAR[H]);sum+=q;L.push(q);break}
 if(v[0]===0){let [tx,ty]=place(1);const d=Math.hypot(tx-v[8],ty-v[9]);if(v[1]===4){putts++;const lean=.7+(H+SEA)*2.4,st=.0045+(H%3)*.0008,sx=Math.cos(lean)*st,sy=Math.sin(lean)*st*.6;tx-=sx*d*d*read;ty-=sy*d*d*read;tx+=gs()*d*ae;ty+=gs()*d*ae}
  else if(d>v[11]){let b=null;const t=Math.min(1,Math.max(0,-v[9]/Y));for(let u=t;u<=1;u+=.01){const q=place(u);if(WET[H]&&Math.abs(u-WET[H][0])*Y<WET[H][1]+45)continue;if(Math.hypot(q[0]-v[8],q[1]-v[9])<v[11]*.97)b=u}
   [tx,ty]=place(b??1)}
  if(v[1]!==4){const d=Math.hypot(tx-v[8],ty-v[9])*READ;tx-=v[27]*d;ty-=v[28]*d}
  e.g_p_do(p,0,(v[8]-tx)/v[11],(v[9]-ty)/v[11]);e.g_p_do(p,2,0,0);if(sd<9){const at=v[15]+gs()*sd;let t=0;while(t<at-.005){e.g_p_step(p,.01);t+=.01}e.g_p_do(p,3,0,0)}}
 e.g_p_step(p,.03)}e.g_p_free(p)}per.push(sum/N)}
const hard=[0,3,4,8,10,14,2,8,16],rv=()=>{let t=0;for(const d of hard){const x=Math.random()*100+d*.5;t+=x<1?-2:x<25?-1:x<75?0:x<96?1:2}return t};let w=0;for(let i=0;i<20000;i++){let t=0;for(const L of all)t+=L[Math.random()*L.length|0];const r=Math.min(rv(),rv(),rv());w+=t<r?1:t===r?.5:0}
console.log(odds+'%',name.padEnd(9),'wins',(w/200).toFixed(0)+'%',per.reduce((a,b)=>a+b).toFixed(1),'putts a hole',(putts/N/9).toFixed(2),per.map(x=>x.toFixed(1)).join(' '))}})()
