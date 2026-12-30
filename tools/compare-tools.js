// What each tool earns in 10 minutes for the same player, on a full range with three golfers extra and two helpers.
const fs=require('fs');(async()=>{const {instance}=await WebAssembly.instantiate(fs.readFileSync(__dirname+'/../dist/range.wasm'));const e=instance.exports;e.__wasm_call_ctors?.();const p=e.blood_alloc(480000,16)>>>0;
for(const tool of [1,2,3,4]){new Float64Array(e.memory.buffer,p,17).set([3,0,0,0,200,tool,3,3,3,6,0,0,0,0,0,0,0]);const h=e.g_load(5,p,17);let next=0,far=0;
for(let t=0;t<600;t+=1/20){e.g_step(h,1/20,0,0);if(t<next)continue;next=t+.4;e.g_info(h,p,40);const v=[...new Float64Array(e.memory.buffer,p,40)],x=e.g_px(h),y=e.g_py(h);far=Math.max(far,(2316-y)/8);
const n=e.g_draw(h,-9,-9,-1e6,1e6,p,120000),f=new Float32Array(e.memory.buffer,p,n);let b=null,d=1e9;for(let i=0;i<n;i+=9)if(f[i]==2&&Math.abs(f[i+3]-4.9)<.01){const q=[f[i+1]+1,f[i+2]+1.2],r=Math.hypot(q[0]-x,q[1]-y);if(r<d){d=r;b=q}}
if(v[1]>=v[2]||!b)e.g_click(h,672,2340);else e.g_click(h,...b)}
e.g_info(h,p,40);const v=new Float64Array(e.memory.buffer,p,40);console.log(['','basket','tube','roller','cart'][tool],'earned',v[0],'balls',v[3],'worth/ball',(v[0]/v[3]/4).toFixed(2),'furthest',far.toFixed(0)+'yd')}})()
