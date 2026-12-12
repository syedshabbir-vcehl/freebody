/* Purpose-built figures: Vibrations */
{
const M=FB.MINI,S=FB.SV,{L,A,T,P,PL,C,R,f,plot,dot,D}=S,RAD=Math.PI/180,TAU=2*Math.PI;
const B='var(--blue)',RD='var(--red)',TL='var(--teal)',AM='var(--amber)',INK='var(--ink)',MU='var(--mut)';
const MF=(r,z)=>1/Math.sqrt((1-r*r)**2+(2*z*r)**2),TR=(r,z)=>Math.sqrt(1+(2*z*r)**2)*MF(r,z);
const box=(nar,W,H)=>({x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70});
const free=(z,t)=>{if(z<1){const wd=Math.sqrt(1-z*z);return Math.exp(-z*t)*(Math.cos(wd*t)+z/wd*Math.sin(wd*t))}if(z===1)return Math.exp(-t)*(1+t);const s=Math.sqrt(z*z-1),r1=-z+s,r2=-z-s;return (r2*Math.exp(r1*t)-r1*Math.exp(r2*t))/(r2-r1)};

/* ---------- Free vibration ---------- */
const zz=(x1,y1,x2,y2,c=INK,n=8,a=7)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,nx=-uy,ny=ux,pts=[[x1,y1],[x1+ux*l*0.12,y1+uy*l*0.12]];for(let i=0;i<n;i++){const s=0.12+0.76*(i+0.5)/n,sg=i%2?-1:1;pts.push([x1+ux*l*s+nx*a*sg,y1+uy*l*s+ny*a*sg])}pts.push([x1+ux*l*0.88,y1+uy*l*0.88],[x2,y2]);return PL(pts,c,1.8)};
const dpt=(x1,x2,y,c=INK,xr)=>{const c0=x1+12,c1=xr?x1+12+(xr-x1-12)*0.72:x1+56,rl=xr?xr-(c0+c1)/2:34,pz=Math.max(c0+8,Math.min(c1-5,x2-rl));return L(x1,y,c0,y,c,1.8)+L(c0,y-9,c0,y+9,c,1.8)+L(c0,y-9,c1,y-9,c,1.8)+L(c0,y+9,c1,y+9,c,1.8)+L(pz,y-6,pz,y+6,c,2.4)+L(pz,y,x2,y,c,1.8)};
const wl=(x,y1,y2)=>{let g=L(x,y1,x,y2,INK,3);for(let y=y1;y<y2;y+=9)g+=L(x,y,x-8,y+8,MU,1);return g};
const ceil=(x1,x2,y)=>{let g=L(x1,y,x2,y,INK,3);for(let x=x1;x<x2;x+=9)g+=L(x,y,x+8,y-8,MU,1);return g};
const dfree=(z,t)=>(free(z,t+1e-5)-free(z,t-1e-5))/2e-5;
const SAG=[[400,4],[1200,1],[80,10],[2500,2.5],[30,0.5]],MEAS=[[25,12,4],[40,10,6],[18,15,2],[30,6,8]];
let TS=null;const tsOf=(z,band)=>{let last=0;for(let t=0;t<=60;t+=0.01)if(Math.abs(free(z,t))>band)last=t;return last};
const DKC=[{z:0.05,n:'ζ = 0.05, a lightly damped steel frame'},{z:0,n:'ζ = 0, no damping at all'},{z:0.15,n:'ζ = 0.15, a car seat on its foam'},{z:1,n:'ζ = 1, a door closer (critical)'}];
const dkX=(z,t)=>{const w=TAU;if(z<1){const s=Math.sqrt(1-z*z);return 30*Math.exp(-z*w*t)*(Math.cos(w*s*t)+z/s*Math.sin(w*s*t))}return 30*(1+w*t)*Math.exp(-w*t)};
const dkT=(z,n)=>z<1?n/Math.sqrt(1-z*z):n,dkK=['p1','p2','p3','p4'];
const dkLay=(nar,W)=>({b:{x:nar?60:110,y:nar?70:60,w:W-(nar?80:160),h:nar?300:250}});
M.sdof=[
{after:-1,id:'pitch',gate:true,title:'Test your guess',cap:'Two identical 800 N/m springs. The left one carries 2 kg; add mass to the right one and compare how fast each bounces.',h:[330,560],
 c:[{k:'dm',l:'Extra mass on the right',min:0,max:14,st:0.5,v:6,u:'kg'}],
 draw:({v,W,H,nar})=>{const k=800,m1=2,m2=2+v.dm,w1=Math.sqrt(k/m1),w2=Math.sqrt(k/m2);let g='';const xs=nar?[W*0.3,W*0.7]:[90,230],y0=30;
  g+=ceil(xs[0]-50,xs[1]+50,y0);[[m1,B],[m2,RD]].forEach(([m,c],i)=>{const sz=24+7*Math.sqrt(m),ys=y0+100;g+=zz(xs[i],y0,xs[i],ys,INK,9,9)+R(xs[i]-sz/2,ys,sz,sz,c,0.35,c,1.6)+T(xs[i],ys+sz+18,f(m,1)+' kg',{a:'middle',k:1,c,s:13})});
  const b=nar?{x:50,y:230,w:W-70,h:H-280}:{x:360,y:20,w:W-400,h:H-70},p1=[],p2=[];for(let i=0;i<=600;i++){const t=1.5*i/600;p1.push([t,Math.cos(w1*t)]);p2.push([t,Math.cos(w2*t)])}
  g+=plot(b,[0,1.5],[-1.15,1.15],[{pts:p1,c:B,w:2.2},{pts:p2,c:RD,w:2.6}],{xt:[0,0.5,1,1.5],yt:[-1,0,1],xl:'t (s)',yl:'x / x₀'}).s;
  return {svg:g,ro:[['fₙ, 2 kg',f(w1/TAU,2)+' Hz'],['fₙ, '+f(m2,1)+' kg',f(w2/TAU,2)+' Hz'],['Frequency ratio',f(w2/w1,2)]],msg:v.dm>0?`<b>Slower.</b> ${f(m2/m1,1)}× the mass gives ${f(w2/w1,2)}× the frequency. Since ωn = √(k/m), four times the mass halves it.`:''}}},
{after:0,id:'springs',title:'Springs in parallel and in series',cap:'Two springs hold a 2 kg mass. Side by side (parallel) they stretch the same amount and their forces add. End to end (series) they carry the same force and their stretches add, so the pair is softer than either spring.',h:[260,320],
 c:[{k:'arr',l:'Arrangement',opts:[['one','One spring'],['par','Parallel'],['ser','Series']],v:'par'},{k:'k1',l:'k₁',min:200,max:2000,st:100,v:800,u:'N/m'},{k:'k2',l:'k₂',min:200,max:2000,st:100,v:400,u:'N/m'}],
 draw:({v,W,nar})=>{const x0=nar?40:70,xm=nar?300:430,yc=100;let g=wl(x0,yc-50,yc+50)+R(xm,yc-32,64,64,AM,0.45,AM,1.6)+T(xm+32,yc+5,'2 kg',{a:'middle',k:1,s:13});
  const keq=v.arr==='one'?v.k1:v.arr==='par'?v.k1+v.k2:v.k1*v.k2/(v.k1+v.k2);
  if(v.arr==='one')g+=zz(x0,yc,xm,yc,B)+T((x0+xm)/2,yc-18,'k₁',{a:'middle',c:B,k:1});
  else if(v.arr==='par')g+=zz(x0,yc-20,xm,yc-20,B)+zz(x0,yc+20,xm,yc+20,RD)+T((x0+xm)/2,yc-36,'k₁',{a:'middle',c:B,k:1})+T((x0+xm)/2,yc+46,'k₂',{a:'middle',c:RD,k:1});
  else{const xmid=(x0+xm)/2;g+=zz(x0,yc,xmid,yc,B,6)+zz(xmid,yc,xm,yc,RD,6)+dot(xmid,yc,INK,4)+T((x0+xmid)/2,yc-18,'k₁',{a:'middle',c:B,k:1})+T((xmid+xm)/2,yc-18,'k₂',{a:'middle',c:RD,k:1})}
  const fm=v.arr==='one'?'k_eq = k₁':v.arr==='par'?'k_eq = k₁ + k₂':'1/k_eq = 1/k₁ + 1/k₂',tx=nar?20:560,ty=nar?190:80;
  [fm,'= '+f(keq,0)+' N/m','fₙ = (1/2π)√(k_eq/m) = '+f(Math.sqrt(keq/2)/TAU,2)+' Hz'].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?14:15,k:i!==1}));
  return {svg:g,ro:[['Equivalent stiffness',f(keq,0)+' N/m'],['fₙ with 2 kg',f(Math.sqrt(keq/2)/TAU,2)+' Hz']],msg:v.arr==='par'?'Parallel: same stretch, forces add. Stiffer than either spring.':v.arr==='ser'?'Series: same force, stretches add. Softer than the softer spring.':''}}},
{after:1,id:'fbd',title:'The forces at one instant',cap:'A 2 kg mass on an 800 N/m spring, pulled 30 mm and released. Step through the cycle. The spring always pulls towards the centre; the damper always opposes the velocity; their sum is mass × acceleration.',h:[400,560],
 c:[{k:'th',l:'Time in the cycle ωₙt',min:0,max:720,st:5,v:60,u:'°'},{k:'z',l:'Damping ratio ζ',min:0,max:0.3,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const m=2,k=800,wn=20,c=v.z*80,tau=v.th*RAD,x=0.03*free(v.z,tau),vel=0.03*wn*dfree(v.z,tau),Fs=-k*x,Fd=-c*vel,ma=Fs+Fd;let g='';
  const x0=nar?30:60,yc=nar?70:80,xe=nar?200:300,sc=nar?1800:2400,xb=xe+x*sc;g+=wl(x0,yc-40,yc+40)+zz(x0,yc-16,xb,yc-16,B,8,6)+dpt(x0,xb,yc+18,AM,xe)+R(xb,yc-30,56,60,MU,0.2,INK,1.6)+L(xe,yc+38,xe,yc+52,MU,1)+A(xe,yc+46,xb,yc+46,TL,1.8,8)+T(xe,yc+66,'x = '+f(x*1000,1)+' mm',{s:12,c:TL,k:1});
  const fx=nar?W/2:700,fy=nar?200:80,s=3.2,bw=44;g+=R(fx-bw/2,fy-bw/2,bw,bw,MU,0.2,INK,1.6)+T(fx,fy+5,'m',{a:'middle',i:1,s:15});
  const arr=(F,y,col,lab)=>{if(Math.abs(F)<0.3)return T(fx-bw/2-8,y+4,lab+' ≈ 0',{a:'end',s:12,c:col});const x1=F>0?fx+bw/2:fx-bw/2,x2=x1+F*s;return A(x1,y,x2,y,col,2.8,10)+T(x2+(F>0?6:-6),y+4,lab+' '+f(Math.abs(F),1)+' N',{a:F>0?'start':'end',s:12,c:col,k:1})};
  g+=arr(Fs,fy-12,B,'kx')+arr(Fd,fy+12,AM,'cẋ')+arr(ma,fy+bw/2+22,RD,'mẍ');g+=T(fx,fy-bw/2-12,'free-body diagram',{a:'middle',s:12,c:MU});
  const pb=nar?{x:50,y:300,w:W-70,h:H-350}:{x:90,y:190,w:W-150,h:H-240},pts=[];for(let d=0;d<=720;d+=4)pts.push([d,30*free(v.z,d*RAD)]);const pl=plot(pb,[0,720],[-32,32],[{pts,c:TL,w:2}],{xt:[0,180,360,540,720],yt:[-30,0,30],xl:'ωₙt (°)',yl:'x (mm)'});
  g+=pl.s+dot(pl.X(v.th),pl.Y(x*1000),RD);
  return {svg:g,ro:[['Spring force −kx',f(Fs,1)+' N'],['Damper force −cẋ',f(Fd,1)+' N'],['m·ẍ = sum',f(ma,1)+' N']]}}},
{after:2,id:'phasor',title:'A rotating arm makes the sine wave',cap:'Simple harmonic motion is the shadow of a point going round a circle at ωₙ. The start (x₀, v₀) sets the circle\'s radius, which is the amplitude, and the starting angle, which is the phase. The time to go round, one period, never changes.',h:[300,300],
 c:[{k:'x0',l:'Initial displacement x₀',min:-30,max:30,st:1,v:20,u:'mm'},{k:'u0',l:'Initial velocity v₀/ωₙ',min:-30,max:30,st:1,v:15,u:'mm'},{k:'th',l:'ωₙt',min:0,max:720,st:5,v:0,u:'°'}],
 draw:({v,W,H,nar})=>{const amp=Math.hypot(v.x0,v.u0),phi=Math.atan2(v.u0,v.x0),Rr=nar?80:110,cx=nar?95:150,cy=H/2-10,s=Rr/42,ps=v.th*RAD-phi,xx=v.x0*Math.cos(v.th*RAD)+v.u0*Math.sin(v.th*RAD);let g='';
  g+=C(cx,cy,Rr,'var(--line)','none',1)+C(cx,cy,amp*s,B,'none',2)+L(cx-Rr-6,cy,cx+Rr+6,cy,MU,1)+L(cx,cy-Rr-6,cx,cy+Rr+6,MU,1);const px=cx-amp*s*Math.sin(ps),py=cy-xx*s;g+=L(cx,cy,px,py,RD,2.6)+dot(px,py,RD);
  const b={x:cx+Rr+(nar?30:60),y:cy-Rr,w:W-(cx+Rr+(nar?30:60))-(nar?16:40),h:2*Rr},pts=[];for(let d=0;d<=720;d+=4)pts.push([d,v.x0*Math.cos(d*RAD)+v.u0*Math.sin(d*RAD)]);const pl=plot(b,[0,720],[-42,42],[{pts,c:B,w:2.2}],{xt:nar?[0,360,720]:[0,180,360,540,720],yt:[-30,0,30],xl:'ωₙt (°)',yl:'x (mm)'});
  g+=pl.s+L(px,py,pl.X(v.th),py,MU,1.2,'stroke-dasharray="4 4"')+dot(pl.X(v.th),py,RD)+T(cx,cy+Rr+22,'A = '+f(amp,1)+' mm',{a:'middle',s:13,c:B,k:1});
  return {svg:g,ro:[['Amplitude √(x₀² + (v₀/ωₙ)²)',f(amp,1)+' mm'],['Phase φ',f(phi/RAD,0)+'°'],['One period','360° of ωₙt, whatever A']]}}},
{after:3,id:'sag',title:'Your turn: frequency from the sag',cap:'Machines are often set on rubber mounts. Measure how far a machine sinks when it is lowered onto them, and you know its natural frequency without knowing k or m: ωₙ = √(g/δ). Set your answer in hertz and check.',h:[260,340],
 c:[{k:'ans',l:'Your fₙ',min:1,max:30,st:0.1,v:5,u:'Hz'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New machine',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [m,dl]=SAG[(v.k||0)%SAG.length],fn=Math.sqrt(9.81/(dl/1000))/TAU;let g='';const x0=nar?40:70,yb=200,bw=nar?160:200,sh=Math.min(30,4+dl*2.6);
  g+=L(x0-10,yb,x0+bw+10,yb,INK,3);[x0+30,x0+bw-30].forEach(x=>g+=zz(x,yb,x,yb-50+sh,INK,6,8));g+=R(x0,yb-50+sh-70,bw,70,AM,0.45,AM,1.6)+R(x0,yb-50-70,bw,70,MU,0,MU,1.2).replace('stroke-width:1.2','stroke-width:1.2;stroke-dasharray:5 4')+T(x0+bw/2,yb-50+sh-30,m+' kg',{a:'middle',k:1,s:14});
  g+=A(x0+bw+18,yb-120,x0+bw+18,yb-120+sh,RD,2,7)+T(x0+bw+26,yb-114+sh/2,'δ = '+dl+' mm',{c:RD,k:1,s:13});
  const tx=nar?20:420,ty=nar?240:90;['A '+m+' kg machine sinks '+dl+' mm onto its mounts.','What is its vertical natural frequency?'].forEach((l,i)=>g+=T(tx,ty+i*26,l,{s:nar?13.5:15,k:i===0}));
  let msg='';if(v.chk){const ok=Math.abs(v.ans-fn)<=Math.max(0.1,0.03*fn);msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`fₙ = (1/2π)√(9.81 / ${f(dl/1000,4)}) = ${f(fn,2)} Hz. The ${m} kg never entered it: a heavier machine on proportionally stiffer mounts sinks just as far.`+(!ok&&Math.abs(v.ans-fn*TAU)<0.1*fn*TAU?' You gave ωₙ in rad/s; divide by 2π.':'')+(!ok&&Math.abs(v.ans-Math.sqrt(9.81/dl)/TAU)<0.05?' Put δ in metres, not millimetres.':'')}
  return {svg:g,ro:[['Your answer',f(v.ans,1)+' Hz']],msg}}},
{after:5,id:'settle',title:'Which damping settles fastest?',cap:'Released from x = 1 at rest. How long until the motion stays within 5% of zero? Critical damping never overshoots, but a little overshoot gets inside the band sooner. The right-hand curve shows the settling time for every ζ.',h:[320,580],
 c:[{k:'z',l:'Damping ratio ζ',min:0.1,max:2,st:0.01,v:1}],
 draw:({v,W,H,nar})=>{if(!TS){TS=[];for(let z=0.1;z<=2.0001;z+=0.02)TS.push([z,tsOf(+z.toFixed(2),0.05)])}const ts=tsOf(v.z,0.05);let os=0;const pts=[];for(let i=0;i<=600;i++){const t=20*i/600,x=free(v.z,t);pts.push([t,x]);os=Math.max(os,-x)}
  const b1=nar?{x:50,y:20,w:W-70,h:(H-120)/2}:{x:80,y:20,w:W/2-120,h:H-70},b2=nar?{x:50,y:(H-120)/2+80,w:W-70,h:(H-120)/2}:{x:W/2+60,y:20,w:W/2-100,h:H-70};
  const p1=plot(b1,[0,20],[-1,1],[{pts:[[0,0.05],[20,0.05]],c:MU,w:1,dash:1},{pts:[[0,-0.05],[20,-0.05]],c:MU,w:1,dash:1},{pts,c:B,w:2.4}],{xt:[0,5,10,15,20],yt:[-1,0,1],xl:'ωₙt',yl:'x'});
  const p2=plot(b2,[0,2],[0,20],[{pts:TS.filter(p=>p[1]<=20),c:TL,w:2.4}],{xt:[0,0.5,1,1.5,2],yt:[0,10,20],xl:'ζ',yl:'settling ωₙt'});
  let g=p1.s+L(p1.X(ts),b1.y,p1.X(ts),b1.y+b1.h,RD,1.6,'stroke-dasharray="4 4"')+p2.s+(ts<=20?dot(p2.X(v.z),p2.Y(ts),RD):'');
  const best=TS.reduce((a,b)=>b[1]<a[1]?b:a);g+=T(p2.X(best[0]),p2.Y(best[1])+20,'fastest ζ ≈ '+f(best[0],2),{a:'middle',s:12,c:TL,k:1});
  return {svg:g,ro:[['Settles within 5% at ωₙt',f(ts,1)],['= natural periods',f(ts/TAU,2)],['Overshoot',f(os*100,0)+'%']],msg:v.z>=0.6&&v.z<=0.8?'<b>Near the sweet spot.</b> A small overshoot lets the motion enter the 5% band sooner than critical damping does. Instruments and many control systems aim for ζ ≈ 0.7.':Math.abs(v.z-1)<0.015?'Critical damping: no overshoot at all, but not the quickest to settle within 5%.':''}}},
{after:7,id:'meas',title:'Your turn: damping from a record',cap:'A free-vibration record from a tap test. Read the two marked peaks, n cycles apart, work out δ = (1/n) ln(x₀/xₙ), then ζ = δ/√(4π² + δ²). Set your ζ and check.',h:[300,400],
 c:[{k:'ans',l:'Your ζ',min:0,max:0.15,st:0.001,v:0.05}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New record',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,H,nar})=>{const [a0,an,n]=MEAS[(v.k||0)%MEAS.length],dl=Math.log(a0/an)/n,z=dl/Math.sqrt(4*Math.PI**2+dl*dl),Td=TAU/Math.sqrt(1-z*z),tm=(n+0.6)*Td,pts=[];for(let i=0;i<=700;i++){const t=tm*i/700;pts.push([t,a0*free(z,t)])}
  const b={x:nar?55:90,y:30,w:W-(nar?75:150),h:H-90},pl=plot(b,[0,tm],[-a0*1.15,a0*1.15],[{pts,c:B,w:2}],{xt:[0],yt:[-a0,0,a0],xl:'time',yl:'x (mm)'});
  let g=pl.s+dot(pl.X(0),pl.Y(a0),RD)+dot(pl.X(n*Td),pl.Y(an),RD)+T(pl.X(0)+16,pl.Y(a0)+4,'x₀ = '+a0+' mm',{c:RD,k:1,s:13})+T(pl.X(n*Td),pl.Y(an)-12,'xₙ = '+an+' mm',{a:'middle',c:RD,k:1,s:13});
  const yb=b.y+b.h-8;g+=A(pl.X(n*Td/2),yb,pl.X(0),yb,MU,1.4,7)+A(pl.X(n*Td/2),yb,pl.X(n*Td),yb,MU,1.4,7)+T(pl.X(n*Td/2),yb-6,'n = '+n+' cycles',{a:'middle',s:12,c:MU,k:1});
  let msg='';if(v.chk){const ok=Math.abs(v.ans-z)<=Math.max(0.002,0.05*z);msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`δ = (1/${n}) ln(${a0}/${an}) = ${f(dl,4)}, so ζ = ${f(dl,4)}/√(4π² + δ²) = ${f(z,4)}.`+(!ok&&Math.abs(v.ans-dl)<0.1*dl?' You gave δ itself; divide by 2π.':'')+(!ok&&Math.abs(v.ans-Math.log(a0/an)/TAU)<0.1*Math.log(a0/an)/TAU&&n>1?' Divide the log by the number of cycles, n.':'')}
  return {svg:g,ro:[['Your ζ',f(v.ans,3)]],msg}}},
{after:4,id:'decay',drag:true,title:'Your turn: sketch the decay first',cap:'A mass is pulled 30 mm and released. Before the real motion appears, drag the four handles to how high you think the peak is after 1, 2, 3 and 4 cycles (or use the sliders). The rule to use: each cycle multiplies the amplitude by the same factor, e^(−2πζ), which is roughly 1 − 2πζ when ζ is small.',h:[380,460],
 c:dkK.map((k,i)=>({k,l:'After '+(i+1)+(i?' cycles':' cycle'),min:0,max:35,st:0.5,v:30,u:'mm'})),
 act:{chk:{l:'Check my sketch',pri:1,f:v=>{v.chk=1}},nx:{l:'Next system',br:1,f:v=>{v.k=(v.k||0)+1;v.chk=0;dkK.forEach(k=>v[k]=30)}}},
 drag:(v,p,ph)=>{if(ph==='end')return true;const cs=DKC[(v.k||0)%DKC.length],o=dkLay(p.nar,p.nar?460:900),b=o.b,X=t=>b.x+t/4.6*b.w,Y=x=>b.y+b.h-(x+35)/70*b.h;
  if(ph==='start'){let best=-1,bd=40;dkK.forEach((k,i)=>{const d=Math.hypot(p.x-X(dkT(cs.z,i+1)),p.y-Y(v[k]));if(d<bd){bd=d;best=i}});if(best<0)return false;v._h=best}
  if(v._h==null)return false;v[dkK[v._h]]=Math.max(0,Math.min(35,Math.round(((b.y+b.h-p.y)/b.h*70-35)*2)/2));v.chk=0;return true},
 draw:({v,W,nar})=>{const cs=DKC[(v.k||0)%DKC.length],o=dkLay(nar,W);let g=T(W/2,nar?30:32,cs.n,{a:'middle',k:1,s:14})+T(W/2,nar?50:50,'pulled to 30 mm and let go; time in natural periods',{a:'middle',s:12,c:MU});
  const tr=[];for(let i=0;i<=460;i++){const t=i/100;tr.push([t,dkX(cs.z,t)])}
  const pts=[[0,30],...dkK.map((k,i)=>[dkT(cs.z,i+1),v[k]])],ser=[{pts,c:AM,w:2.4,dash:1}];if(v.chk)ser.unshift({pts:tr,c:B,w:2.2});
  const pl=plot(o.b,[0,4.6],[-35,35],ser,{xt:[0,1,2,3,4],yt:[-30,0,30],xl:'t / Tₙ',yl:'x (mm)'});g+=pl.s+L(pl.X(0),pl.Y(0),pl.X(4.6),pl.Y(0),MU,1)+dot(pl.X(0),pl.Y(30),INK,5);
  const tru=dkK.map((k,i)=>Math.max(0,dkX(cs.z,dkT(cs.z,i+1)))),ok=dkK.map((k,i)=>Math.abs(v[k]-tru[i])<=Math.max(2,0.15*tru[i]));
  dkK.forEach((k,i)=>{g+=dot(pl.X(dkT(cs.z,i+1)),pl.Y(v[k]),v.chk?(ok[i]?TL:RD):AM,7)});
  let msg='';if(v.chk){const r=Math.exp(2*Math.PI*cs.z/Math.sqrt(Math.max(1e-9,1-cs.z*cs.z)));
   msg=ok.every(Boolean)?'<b>Spot on.</b> '+(cs.z===0?'With no damping nothing takes energy away, so every peak is 30 mm, forever.':cs.z>=1?'At critical damping there is no second peak at all: the mass is back to rest before one natural period is over.':`Each peak is the previous one divided by ${f(r,2)} (that is, e^(2πζ/√(1−ζ²))), so the peaks are ${tru.map(x=>f(x,1)).join(', ')} mm.`):`<b>Not quite.</b> The real peaks are ${tru.map(x=>f(x,1)).join(', ')} mm. `+(cs.z>=1?'At ζ = 1 there is no oscillation to have peaks: the motion just dies away.':cs.z===0?'With ζ = 0, no energy is lost, so the peaks never shrink.':`The decay is geometric: the same factor (${f(1/r,2)}) every cycle, not the same number of millimetres.`)}
  return {svg:g,ro:[['System',((v.k||0)%DKC.length+1)+' of '+DKC.length],['Your peaks',dkK.map(k=>v[k]).join(', ')+' mm']],msg}}},
{after:4,id:'phase',title:'The phase portrait',cap:'Position against velocity, released from rest at x = 1. Undamped motion goes round a closed circle forever; damping turns it into a spiral that winds into the origin. Critically damped and over-damped motion never circles at all.',h:[340,520],
 c:[{k:'z',l:'Damping ratio ζ',min:0,max:2,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const pts=[],tr=[];let x0=1;for(let i=0;i<=1600;i++){const t=i*0.02,x=free(v.z,t),dx=(free(v.z,t+1e-4)-x)/1e-4;pts.push([x,dx]);tr.push([t,x])}
  const sz=nar?W-60:Math.min(H-40,W/2-60),b1={x:nar?40:60,y:20,w:sz,h:sz},b2=nar?{x:50,y:sz+60,w:W-80,h:H-sz-100}:{x:W/2+40,y:30,w:W/2-80,h:H-80};
  const p1=plot(b1,[-1.2,1.2],[-1.2,1.2],[{pts,c:B,w:2}],{xt:[-1,0,1],yt:[-1,1],xl:'x',yl:'v / ωn'}),p2=plot(b2,[0,32],[-1,1],[{pts:tr,c:TL,w:2}],{xt:[0,10,20,30],yt:[-1,0,1],xl:'ωn t',yl:'x'});
  return {svg:p1.s+p2.s+dot(p1.X(1),p1.Y(0),RD),ro:[['Behaviour',v.z===0?'undamped: closed loop':v.z<1?'under-damped: spiral':v.z===1?'critically damped':'over-damped']]}}},
{after:7,id:'decrement',title:'Measuring damping from a record',cap:'Peaks of a free-vibration record shrink by the same ratio every cycle. Compare two peaks n cycles apart: δ = (1/n) ln(x₀/xₙ), and ζ ≈ δ/2π.',h:[300,340],
 c:[{k:'z',l:'True ζ',min:0.01,max:0.2,st:0.005,v:0.05},{k:'n',l:'Cycles apart',min:1,max:8,st:1,v:4}],
 draw:({v,W,H,nar})=>{const wd=Math.sqrt(1-v.z*v.z),pts=[];for(let i=0;i<=800;i++){const t=i*0.07;pts.push([t,free(v.z,t)])}const Td=TAU/wd,env=[];for(let i=0;i<=60;i++){const t=56*i/60;env.push([t,Math.exp(-v.z*t)])}
  const pl=plot(box(nar,W,H),[0,56],[-1,1],[{pts:env,c:MU,w:1.4,dash:1},{pts,c:B,w:2}],{xt:[0,14,28,42,56],yt:[-1,0,1],xl:'ωn t',yl:'x'});
  const pk=k=>{const t=k*Td;return [t,free(v.z,t)]},a=pk(0),b=pk(v.n);const dl=Math.log(a[1]/b[1])/v.n;
  let g=pl.s+dot(pl.X(a[0]),pl.Y(a[1]),RD)+(b[0]<=56?dot(pl.X(b[0]),pl.Y(b[1]),RD)+T(pl.X(b[0]),pl.Y(b[1])-10,'xₙ',{c:RD,k:1,a:'middle'}):'')+T(pl.X(a[0])+8,pl.Y(a[1])+4,'x₀',{c:RD,k:1});
  return {svg:g,ro:[['x₀ / xₙ',f(a[1]/b[1],3)],['δ',f(dl,4)],['ζ from δ',f(dl/Math.sqrt(4*Math.PI**2+dl*dl),4)]]}}}];

/* ---------- Forced vibration ---------- */
const simF=(r,z,tE,dt=0.02)=>{let x=0,u=0;const out=[[0,0]],acc=(t,x,u)=>Math.sin(r*t)-2*z*u-x;for(let t=0;t<tE;t+=dt){const k1x=u,k1u=acc(t,x,u),k2x=u+dt/2*k1u,k2u=acc(t+dt/2,x+dt/2*k1x,u+dt/2*k1u),k3x=u+dt/2*k2u,k3u=acc(t+dt/2,x+dt/2*k2x,u+dt/2*k2u),k4x=u+dt*k3u,k4u=acc(t+dt,x+dt*k3x,u+dt*k3u);x+=dt/6*(k1x+2*k2x+2*k3x+k4x);u+=dt/6*(k1u+2*k2u+2*k3u+k4u);out.push([t+dt,x])}return out};
const AMPC=[[50,200,0.1,500,1200],[500,2000,0.05,5000,1500],[100,400,0.08,300,600],[20,50,0.1,100,480]],ISO=[[200,1200,90],[500,1500,80],[80,3000,95],[1000,900,85]];
const rFor=(Tt,z)=>{let a=Math.SQRT2+1e-6,b=40;for(let i=0;i<80;i++){const m=(a+b)/2;if(TR(m,z)>Tt)a=m;else b=m}return (a+b)/2};
const RSC=[{z:0.1,b:0,n:'A machine on its mounts, ζ = 0.1'},{z:0.05,b:0,n:'A lightly damped steel frame, ζ = 0.05'},{z:0.3,b:0,n:'A well-damped suspension, ζ = 0.3'},{z:0.1,b:1,n:'Now the floor shakes (base excitation), ζ = 0.1'}];
const rsR=[0.5,1,1.414,2,3],rsK=['q0','q1','q2','q3','q4'],rsF=(c,r)=>c.b?TR(r,c.z):MF(r,c.z);
const rsLay=(nar,W)=>({b:{x:nar?56:110,y:nar?64:56,w:W-(nar?76:160),h:nar?300:250}});
M.forced=[
{after:-1,id:'tune',gate:true,title:'Test your guess',cap:'A system started from rest and pushed exactly at its natural frequency (r = 1). Each push adds a little energy. Without damping (grey) the swings grow without limit; with damping they grow until the energy lost per cycle equals the energy put in.',h:[320,420],
 c:[{k:'z',l:'Damping ratio ζ',min:0.01,max:0.3,st:0.01,v:0.05}],
 draw:({v,W,H,nar})=>{const tE=120,pts=simF(1,v.z,tE,0.05),lim=1/(2*v.z),ym=Math.max(lim*1.25,6),und=[],env=[[0,lim],[tE,lim]],env2=[[0,-lim],[tE,-lim]];for(let t=0;t<=tE;t+=1){if(t/2<=ym)und.push([t,t/2])}const und2=und.map(p=>[p[0],-p[1]]);
  const pl=plot(box(nar,W,H),[0,tE],[-ym,ym],[{pts:und,c:MU,w:1.4,dash:1},{pts:und2,c:MU,w:1.4,dash:1},{pts:env,c:RD,w:1.4,dash:1},{pts:env2,c:RD,w:1.4,dash:1},{pts,c:B,w:1.6}],{xt:[0,30,60,90,120],yt:[-+ym.toFixed(0),0,+ym.toFixed(0)],xl:'ωₙt',yl:'x / (F₀/k)'});
  return {svg:pl.s+T(pl.X(4),pl.Y(lim)-6,'limit 1/2ζ = '+f(lim,1),{s:12,c:RD,k:1}),ro:[['Steady amplitude 1/2ζ',f(lim,1)+' × static'],['Cycles to reach 95%',f(Math.log(20)/v.z/TAU,1)]],msg:`<b>Damping.</b> At resonance the spring and inertia forces cancel, so nothing but damping stops the growth. Here it caps the motion at ${f(lim,1)} times the static deflection; halve ζ and the cap doubles.`}}},
{after:0,id:'start',title:'Start-up: transient plus steady state',cap:'Switch the force on with the mass at rest. The motion (blue) is the steady response at the forcing frequency (dashed) plus a free vibration at ωₙ that damping gradually removes. Near r = 1 the two beat against each other before settling.',h:[300,360],
 c:[{k:'r',l:'r = ω/ωₙ',min:0.2,max:3,st:0.05,v:0.7},{k:'z',l:'ζ',min:0.02,max:0.3,st:0.01,v:0.05}],
 draw:({v,W,H,nar})=>{const tE=100,pts=simF(v.r,v.z,tE),mf=MF(v.r,v.z),ph=Math.atan2(2*v.z*v.r,1-v.r*v.r),ss=[];for(let i=0;i<=1000;i++){const t=tE*i/1000;ss.push([t,mf*Math.sin(v.r*t-ph)])}const ym=1.15*Math.max(...pts.map(p=>Math.abs(p[1])),mf);
  const pl=plot(box(nar,W,H),[0,tE],[-ym,ym],[{pts:ss,c:RD,w:1.4,dash:1},{pts,c:B,w:1.8}],{xt:[0,25,50,75,100],yt:[0],xl:'ωₙt',yl:'x'});
  return {svg:pl.s,ro:[['Steady magnification',f(mf,2)],['Transient gone (2%) by ωₙt ≈',f(4/v.z,0)],['Peak during start-up ÷ steady',f(Math.max(...pts.map(p=>Math.abs(p[1])))/mf,2)]]}}},
{after:1,id:'amp',title:'Your turn: how big is the vibration?',cap:'A machine on springs with a rotating unbalance force. Work out ωₙ and ω, then r, the magnification, and finally X = (F₀/k) × MF. Set your amplitude and check.',h:[260,340],
 c:[{k:'ans',l:'Your X',min:0,max:12,st:0.01,v:1,u:'mm'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New machine',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [m,kk,z,F0,N]=AMPC[(v.k||0)%AMPC.length],k=kk*1000,wn=Math.sqrt(k/m),w=N*TAU/60,r=w/wn,mf=MF(r,z),st=F0/k*1000,X=st*mf;let g='';const x0=nar?40:70,yb=200,bw=nar?150:190;
  g+=L(x0-10,yb,x0+bw+10,yb,INK,3);[x0+28,x0+bw-28].forEach(x=>g+=zz(x,yb,x,yb-46,INK,6,8));g+=R(x0,yb-116,bw,70,AM,0.45,AM,1.6)+C(x0+bw/2,yb-81,20,INK,'none',1.6)+L(x0+bw/2,yb-81,x0+bw/2+14,yb-95,RD,2.4)+dot(x0+bw/2+14,yb-95,RD,4);
  const tx=nar?20:390,ty=nar?236:70;[`m = ${m} kg,  k = ${kk} kN/m,  ζ = ${z}`,`F₀ = ${F0} N at ${N} rpm`].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?13.5:15,k:1}));
  let msg='';if(v.chk){const ok=Math.abs(v.ans-X)<=Math.max(0.02,0.04*X);msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`ωₙ = √(k/m) = ${f(wn,1)} rad/s, ω = ${f(w,1)} rad/s, r = ${f(r,3)}. MF = ${f(mf,3)}, static F₀/k = ${f(st,3)} mm, so X = ${f(X,3)} mm.`+(!ok&&Math.abs(v.ans-st)<0.05*st?' You gave the static deflection: multiply by the magnification.':'')+(ok&&Math.abs(r-1)<0.1?' This one runs almost at resonance: a small speed change would help a lot.':'')}
  return {svg:g,ro:[['Your answer',f(v.ans,2)+' mm']],msg}}},
{after:2,id:'peak',title:'Reading damping off the resonance peak',cap:'Sweep the frequency slowly and record the amplitude. Draw a line at peak ÷ √2 (the half-power points). The width of the peak there, Δr ≈ 2ζ, gives the damping: sharp peaks mean low damping. The quality factor is Q = 1/2ζ.',h:[300,360],
 c:[{k:'z',l:'Damping ratio ζ',min:0.02,max:0.25,st:0.005,v:0.05}],
 draw:({v,W,H,nar})=>{const pts=[];let pk=0;for(let i=0;i<=500;i++){const r=0.5+1*i/500,m=MF(r,v.z);pts.push([r,m]);pk=Math.max(pk,m)}const hp=pk/Math.SQRT2;let r1=0,r2=0;for(let i=1;i<pts.length;i++){if(pts[i-1][1]<hp&&pts[i][1]>=hp&&!r1)r1=pts[i][0];if(pts[i-1][1]>=hp&&pts[i][1]<hp)r2=pts[i][0]}
  const pl=plot(box(nar,W,H),[0.5,1.5],[0,pk*1.12],[{pts,c:B,w:2.4},{pts:[[0.5,hp],[1.5,hp]],c:RD,w:1.4,dash:1}],{xt:[0.5,0.75,1,1.25,1.5],yt:[0,+(pk).toFixed(1)],xl:'r = ω/ωₙ',yl:'X / (F₀/k)'});
  let g=pl.s+A(pl.X(1),pl.Y(hp)+16,pl.X(r1),pl.Y(hp)+16,TL,1.6,7)+A(pl.X(1),pl.Y(hp)+16,pl.X(r2),pl.Y(hp)+16,TL,1.6,7)+T(pl.X(r2)+8,pl.Y(hp)+20,'Δr = '+f(r2-r1,3),{s:12,c:TL,k:1})+T(pl.X(1.5)-4,pl.Y(hp)-6,'peak / √2',{a:'end',s:12,c:RD});
  return {svg:g,ro:[['Peak (Q)',f(pk,2)],['Bandwidth Δr',f(r2-r1,4)],['ζ ≈ Δr / 2',f((r2-r1)/2,4)]]}}},
{after:3,id:'forces',title:'The force balance behind the phase',cap:'Steady state, with every force divided by k and drawn as an arrow. Spring (blue) opposes the displacement, damping (amber) opposes the velocity, inertia (red) goes with the displacement, and the applied force (black) closes the loop. Which arrow is longest tells you who is in control.',h:[340,360],
 c:[{k:'r',l:'r = ω/ωₙ',min:0.2,max:3,st:0.05,v:0.6},{k:'z',l:'ζ',min:0.02,max:0.5,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const X=MF(v.r,v.z),sp=X,dm=2*v.z*v.r*X,ine=v.r*v.r*X,ext=Math.max(sp,ine,1,dm),cx=nar?W/2:W*0.42,cy=nar?150:H/2-20,sc=(nar?170:320)/ext;
  const p0=[cx+Math.max(0,(sp-ine))*sc/2,cy-dm*sc/2],p1=[p0[0]-sp*sc,p0[1]],p2=[p1[0],p1[1]+dm*sc],p3=[p2[0]+ine*sc,p2[1]];let g='';
  g+=A(p0[0],p0[1],p1[0],p1[1],B,3,11)+A(p1[0],p1[1],p2[0],p2[1],AM,3,11)+A(p2[0],p2[1],p3[0],p3[1],RD,3,11)+A(p3[0],p3[1],p0[0],p0[1],INK,3,11);
  g+=T((p0[0]+p1[0])/2,p0[1]-10,(nar?'kX ':'spring kX = ')+f(sp,2),{a:'middle',s:12,c:B,k:1})+T(p1[0]-8,(p1[1]+p2[1])/2+4,(nar?'cωX ':'damping cωX = ')+f(dm,2),{a:'end',s:12,c:AM,k:1})+T((p2[0]+p3[0])/2,p2[1]+20,(nar?'mω²X ':'inertia mω²X = ')+f(ine,2),{a:'middle',s:12,c:RD,k:1})+(()=>{const gx=(p0[0]+p1[0]+p2[0]+p3[0])/4,gy=(p0[1]+p1[1]+p2[1]+p3[1])/4,mx=(p3[0]+p0[0])/2,my=(p3[1]+p0[1])/2;let dx=mx-gx,dy=my-gy;const l=Math.hypot(dx,dy)||1;return T(mx+dx/l*18,my+dy/l*18+4,'F₀ = 1',{a:dx>=0?'start':'end',s:12,k:1})})();
  const reg=v.r<0.7?'Stiffness-controlled: the spring takes the force, motion in phase.':v.r>1.4?'Mass-controlled: inertia takes the force, motion opposite to it.':'Damping-controlled: spring and inertia cancel, damping alone balances F₀.';
  return {svg:g,ro:[['X / (F₀/k)',f(X,2)],['Phase lag',f(Math.atan2(2*v.z*v.r,1-v.r*v.r)/RAD,0)+'°']],msg:reg}}},
{after:3,id:'lag',title:'Force and response in time',cap:'Red: the force. Blue: the steady-state motion. Below resonance they move together; at resonance the motion lags by a quarter cycle; far above, it moves opposite to the force.',h:[300,340],
 c:[{k:'r',l:'r = ω/ωn',min:0.1,max:3,st:0.05,v:0.8},{k:'z',l:'ζ',min:0.02,max:0.6,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const mf=MF(v.r,v.z),ph=Math.atan2(2*v.z*v.r,1-v.r*v.r),p1=[],p2=[],mx=Math.max(1,mf);for(let i=0;i<=300;i++){const t=i/300*3*TAU;p1.push([t/TAU,Math.cos(t)]);p2.push([t/TAU,mf*Math.cos(t-ph)/mx])}
  const pl=plot(box(nar,W,H),[0,3],[-1.1,1.1],[{pts:p1,c:RD,w:2.2},{pts:p2,c:B,w:2.6}],{xt:[0,1,2,3],xl:'cycles',yl:'(scaled)'});
  return {svg:pl.s,ro:[['Magnification',f(mf,3)],['Phase lag',f(ph/RAD,1)+'°']]}}},
{after:5,id:'rsketch',drag:true,title:'Your turn: sketch the response curve first',cap:'Before the curve appears, drag the five handles to how big you think the steady vibration is (as a multiple of the static deflection, or of the floor’s motion in the last case) at r = 0.5, 1, 1.41, 2 and 3. Use the landmarks: 1 at very low speed, about 1/(2ζ) at resonance, and small far above it.',h:[380,460],
 c:rsK.map((k,i)=>({k,l:'r = '+(i===2?'1.41':rsR[i]),min:0,max:11,st:0.05,v:1,u:'×'})),
 act:{chk:{l:'Check my sketch',pri:1,f:v=>{v.chk=1}},nx:{l:'Next system',br:1,f:v=>{v.k=(v.k||0)+1;v.chk=0;rsK.forEach(k=>v[k]=1)}}},
 drag:(v,p,ph)=>{if(ph==='end')return true;const b=rsLay(p.nar,p.nar?460:900).b,X=r=>b.x+r/3.3*b.w,Y=q=>b.y+b.h-q/11*b.h;
  if(ph==='start'){let best=-1,bd=40;rsK.forEach((k,i)=>{const d=Math.hypot(p.x-X(rsR[i]),p.y-Y(v[k]));if(d<bd){bd=d;best=i}});if(best<0)return false;v._h=best}
  if(v._h==null)return false;v[rsK[v._h]]=Math.max(0,Math.min(11,Math.round((b.y+b.h-p.y)/b.h*11*20)/20));v.chk=0;return true},
 draw:({v,W,nar})=>{const cs=RSC[(v.k||0)%RSC.length],o=rsLay(nar,W);let g=T(W/2,nar?30:30,cs.n,{a:'middle',k:1,s:14})+T(W/2,nar?48:46,cs.b?'mass motion ÷ floor motion, against speed ratio r = ω/ωₙ':'amplitude ÷ static deflection, against speed ratio r = ω/ωₙ',{a:'middle',s:12,c:MU});
  const tr=[];for(let i=0;i<=330;i++){const r=i/100;tr.push([r,Math.min(11.5,rsF(cs,r))])}
  const pts=rsK.map((k,i)=>[rsR[i],v[k]]),ser=[{pts,c:AM,w:2.4,dash:1}];if(v.chk)ser.unshift({pts:tr,c:RD,w:2.4});
  const pl=plot(o.b,[0,3.3],[0,11],ser,{xt:[0,1,1.414,2,3],xf:t=>t===1.414?'√2':String(t),yt:[0,1,5,10],xl:'r',yl:cs.b?'TR':'X / (F₀/k)'});g+=pl.s+L(pl.X(0),pl.Y(1),pl.X(3.3),pl.Y(1),MU,1,D);
  const tru=rsR.map(r=>rsF(cs,r)),ok=rsK.map((k,i)=>Math.abs(v[k]-tru[i])<=Math.max(0.15,0.2*tru[i]));
  rsK.forEach((k,i)=>{g+=dot(pl.X(rsR[i]),pl.Y(v[k]),v.chk?(ok[i]?TL:RD):AM,7)});
  let msg='';if(v.chk){const vals=tru.map(x=>f(x,2)).join(', ');
   msg=ok.every(Boolean)?'<b>Spot on.</b> '+(cs.b?`Every transmissibility curve passes through 1 at r = √2; above it the mounts isolate. Here: ${vals}.`:`The peak is about 1/(2ζ) = ${f(1/(2*cs.z),1)}, and above r = √2 the motion is already smaller than the static deflection. Here: ${vals}.`):`<b>Not quite.</b> The real values are ${vals}. `+(ok[1]?'':`At resonance only damping limits the motion: about 1/(2ζ) = ${f(1/(2*cs.z),1)}. `)+(ok[3]&&ok[4]?'':'Far above resonance the mass can’t keep up, so the motion falls well below 1.')}
  return {svg:g,ro:[['System',((v.k||0)%RSC.length+1)+' of '+RSC.length],['Your values',rsK.map(k=>v[k]).join(', ')]],msg}}},
{after:5,id:'trans',title:'The isolation map',cap:'Transmissibility for several damping ratios. Every curve passes through T = 1 at r = √2; to the right (shaded) is isolation. Notice that above √2, more damping means more transmission.',h:[320,360],
 c:[{k:'r',l:'r',min:0.1,max:4,st:0.05,v:3},{k:'z',l:'ζ',min:0.02,max:0.5,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const b=box(nar,W,H),zs=[0.05,0.1,0.25,0.5],cs=[RD,AM,TL,B];const ser=zs.map((z,i)=>{const p=[];for(let k=0;k<=200;k++){const r=0.02+3.98*k/200;p.push([r,TR(r,z)])}return{pts:p,c:cs[i],w:1.8}});
  const pl=plot(b,[0,4],[0,5],ser,{xt:[0,1,Math.SQRT2,2,3,4],xf:t=>t===Math.SQRT2?'√2':String(t),yt:[0,1,2,3,4,5],xl:'r',yl:'T'});
  let g=P([[pl.X(Math.SQRT2),pl.Y(0)],[pl.X(4),pl.Y(0)],[pl.X(4),pl.Y(1)],[pl.X(Math.SQRT2),pl.Y(1)]],TL,0.12,'none',0)+pl.s+L(pl.X(0),pl.Y(1),pl.X(4),pl.Y(1),MU,1,D);
  g+=T(pl.X(1.25),pl.Y(4.6),'peaks: ζ = 0.05, 0.1, 0.25, 0.5',{k:1});
  const tv=TR(v.r,v.z);g+=dot(pl.X(v.r),pl.Y(Math.min(5,tv)));
  return {svg:g,ro:[['Transmissibility',f(tv,3)],['Isolation',v.r>Math.SQRT2?f(100*(1-tv),1)+'%':'none (amplified)']]}}},
{after:6,id:'iso',title:'Your turn: size the mounts',cap:'Choose the total mount stiffness so that the machine sends no more than the stated fraction of its shaking force to the floor (ζ = 0.05). Find the stiffest mounts that do it: softer ones also work, but they sag more and wobble more at start-up.',h:[270,340],
 c:[{k:'kk',l:'Your total stiffness',min:10,max:2500,st:1,v:500,u:'kN/m'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New machine',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [m,N,pc]=ISO[(v.k||0)%ISO.length],z=0.05,w=N*TAU/60,Tt=1-pc/100,rt=rFor(Tt,z),kmax=m*(w/rt)**2/1000,wn=Math.sqrt(v.kk*1000/m),r=w/wn,tr=TR(r,z),sag=9.81/wn**2*1000;let g='';const x0=nar?40:70,yb=190,bw=nar?150:190,hs=Math.max(18,Math.min(60,20+sag*1.2));
  g+=L(x0-10,yb,x0+bw+10,yb,INK,3);[x0+28,x0+bw-28].forEach(x=>g+=zz(x,yb,x,yb-hs,INK,6,8));g+=R(x0,yb-hs-64,bw,64,AM,0.45,AM,1.6)+T(x0+bw/2,yb-hs-28,m+' kg, '+N+' rpm',{a:'middle',s:13,k:1});
  const tx=nar?20:390,ty=nar?224:70;['Target: at least '+pc+'% isolation (T ≤ '+f(Tt,2)+')','Your mounts: r = '+f(r,2)+', T = '+f(tr,3)+', sag '+f(sag,1)+' mm'].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?13:15,k:i===0,c:i===1?(tr<=Tt&&r>Math.SQRT2?TL:RD):INK}));
  let msg='';if(v.chk){const ok=Math.abs(v.kk-kmax)<=0.05*kmax;msg=ok?`<b>Right.</b> T = ${f(Tt,2)} needs r = ${f(rt,2)}, so ωₙ = ω/r = ${f(w/rt,1)} rad/s and k = mωₙ² = ${f(kmax,0)} kN/m.`:v.kk<kmax?`<b>Works, but softer than needed.</b> The stiffest mounts that meet the target are ${f(kmax,0)} kN/m (r = ${f(rt,2)}).`:`<b>Too stiff:</b> T = ${f(tr,3)}${r<Math.SQRT2?', and r is below √2, so the mounts amplify':''}. Aim for r = ${f(rt,2)}: k = m(ω/r)² = ${f(kmax,0)} kN/m.`}
  return {svg:g,ro:[['Isolation',r>Math.SQRT2?f(100*(1-tr),1)+'%':'none (amplified)']],msg}}}];


/* ---------- Rayleigh ---------- */
const BL=1.8751,S1=(Math.cosh(BL)+Math.cos(BL))/(Math.sinh(BL)+Math.sin(BL)),emode=x=>{const k=BL*x;return (Math.cosh(k)-Math.cos(k)-S1*(Math.sinh(k)-Math.sin(k)))/2},EM1=emode(1);
const rq=p=>p*(p-1)*Math.sqrt((2*p+1)/(2*p-3));
const betaOf=rho=>{if(rho<=0)return 0;let a=0,b=Math.PI/2-1e-9;for(let i=0;i<80;i++){const m=(a+b)/2;if(m*Math.tan(m)<rho)a=m;else b=m}return (a+b)/2};
const TIPC=[[200,1,1,2],[500,0.8,0.5,3],[80,0.6,2,1],[1000,1.5,0.3,4]];
M.rayleigh=[
{after:-1,id:'bound',gate:true,title:'Test your guess',cap:'A uniform cantilever. Guess its vibration shape as y = (x/L)ᵖ and let Rayleigh\'s quotient turn the guess into a frequency (as a multiple of √(EI/mL⁴)). Every exponent here gives a shape that fits the clamp (no deflection, no slope), and the estimate never drops below the exact 3.516.',h:[320,560],
 c:[{k:'p',l:'Exponent p in the assumed shape',min:1.6,max:4,st:0.05,v:2}],
 draw:({v,W,H,nar})=>{const b1=nar?{x:50,y:20,w:W-70,h:(H-120)/2}:{x:80,y:20,w:W/2-120,h:H-70},b2=nar?{x:50,y:(H-120)/2+80,w:W-70,h:(H-120)/2}:{x:W/2+60,y:20,w:W/2-100,h:H-70};
  const p1=[],p2=[],c=[];for(let i=0;i<=60;i++){const x=i/60;p1.push([x,x**v.p]);p2.push([x,emode(x)/EM1])}for(let p=1.6;p<=4.0001;p+=0.02)c.push([p,rq(p)]);
  const pa=plot(b1,[0,1],[0,1.1],[{pts:p2,c:MU,w:5},{pts:p1,c:B,w:2.4,dash:1}],{xt:[0,0.5,1],yt:[0,1],xl:'x / L',yl:'shape'}),pb=plot(b2,[1.6,4],[0,17],[{pts:[[1.6,3.516],[4,3.516]],c:RD,w:1.6,dash:1},{pts:c,c:TL,w:2.4}],{xt:[2,3,4],yt:[0,3.516,8,16],yf:t=>t===3.516?'3.516':String(t),xl:'p',yl:'ω coefficient'});
  const w=rq(v.p);let g=pa.s+pb.s+dot(pb.X(v.p),pb.Y(w),RD)+T(pa.X(0.04),pa.Y(1.02),'grey: true mode',{s:12,c:MU})+T(pb.X(3.9),pb.Y(3.516)-8,'exact',{a:'end',s:12,c:RD,k:1});
  return {svg:g,ro:[['Rayleigh estimate',f(w,3)],['Exact','3.516'],['Too high by',f(100*(w/3.516-1),1)+'%']],msg:`<b>Always high.</b> A wrong shape forces the beam to bend in a way it would not choose, which acts like extra stiffness. So every guess overestimates the frequency; the best you can find here is about ${f(rq(1.72),2)}, ${f(100*(rq(1.72)/3.516-1),0)}% high.`}}},
{after:1,id:'apps',title:'One method, many systems',cap:'Write the peak kinetic energy and the peak potential energy, set them equal, and read off ω. No free-body diagram, no equation of motion.',h:[300,400],
 c:[{k:'sys',l:'System',opts:[['pen','Pendulum'],['disc','Rolling disc'],['tube','U-tube']],v:'pen'},{k:'L',l:'Length L (pendulum, U-tube)',min:0.2,max:2,st:0.05,v:1,u:'m'},{k:'m',l:'Disc mass m (k = 1000 N/m)',min:1,max:10,st:0.5,v:4,u:'kg'}],
 draw:({v,W,nar})=>{let g='',lines=[],w=0;const cx=nar?110:170;
  if(v.sys==='pen'){const len=60+v.L*55,th=0.35;g+=ceil(cx-40,cx+40,30)+L(cx,30,cx+len*Math.sin(th),30+len*Math.cos(th),INK,2)+C(cx+len*Math.sin(th),30+len*Math.cos(th),14,INK,'var(--amber)',1.6)+L(cx,30,cx,30+len,MU,1,'stroke-dasharray="4 4"')+T(cx+10,60,'θ',{i:1,s:14});w=Math.sqrt(9.81/v.L);lines=['T_max = ½ mL² θ̇²_max = ½ mL²ω²Θ²','U_max = mgL(1 − cos Θ) ≈ ½ mgL Θ²','ω = √(g/L) = '+f(w,2)+' rad/s']}
  else if(v.sys==='disc'){const yb=150,r0=40;g+=L(cx-130,yb,cx+90,yb,INK,3)+wl(cx-130,yb-80,yb)+zz(cx-130,yb-r0,cx,yb-r0,B,8,8)+C(cx,yb-r0,r0,INK,'var(--amber)',1.6)+dot(cx,yb-r0,INK,4)+A(cx+r0+10,yb-r0,cx+r0+50,yb-r0,TL,2,8)+T(cx+r0+14,yb-r0-10,'x',{i:1,s:14,c:TL});w=Math.sqrt(2*1000/(3*v.m));lines=['T_max = ½ mẋ² + ½ (½ mr²)(ẋ/r)² = ½ (3m/2) ω²X²','U_max = ½ kX²','ω = √(2k/3m) = '+f(w,2)+' rad/s']}
  else{const tw=26,ht=60+v.L*30,y0=40;g+=PL([[cx-70,y0],[cx-70,y0+ht+40],[cx+70,y0+ht+40],[cx+70,y0]],INK,2)+PL([[cx-70+tw,y0],[cx-70+tw,y0+ht+14],[cx+70-tw,y0+ht+14],[cx+70-tw,y0]],INK,2);const h1=y0+30,h2=y0+60;g+=P([[cx-70,h1],[cx-70+tw,h1],[cx-70+tw,y0+ht+14],[cx+70-tw,y0+ht+14],[cx+70-tw,h2],[cx+70,h2],[cx+70,y0+ht+40],[cx-70,y0+ht+40]],B,0.3,'none',0)+A(cx+70+14,(h1+h2)/2,cx+70+14,h2,TL,2,7)+T(cx+92,(h1+h2)/2+10,'x',{i:1,s:14,c:TL});w=Math.sqrt(2*9.81/v.L);lines=['column length L: T_max = ½ (ρAL) ω²X²','U_max = ρgA X² (one side up X, the other down X)','ω = √(2g/L) = '+f(w,2)+' rad/s']}
  const tx=nar?20:380,ty=nar?220:80;lines.forEach((l,i)=>g+=T(tx,ty+i*30,l,{s:nar?13:15,k:i===2,c:i===2?TL:INK}));
  return {svg:g,ro:[['ω',f(w,2)+' rad/s'],['fₙ',f(w/TAU,3)+' Hz']]}}},
{after:2,id:'coils',title:'How much of the spring counts?',cap:'The coils near the wall barely move; those near the mass move with it. Rayleigh, assuming the speed grows linearly along the spring, adds one third of the spring\'s mass. Compare with the exact wave solution and with ignoring the spring altogether.',h:[320,560],
 c:[{k:'rho',l:'Spring mass ÷ end mass',min:0,max:3,st:0.05,v:0.5}],
 draw:({v,W,H,nar})=>{const rho=v.rho,bt=betaOf(rho),ex=rho>0?bt/Math.sqrt(rho):1,ra=1/Math.sqrt(1+rho/3);let g='';const x0=nar?30:50,y0=60,xe=nar?W-90:380;
  g+=wl(x0,y0-30,y0+30)+zz(x0,y0,xe,y0,INK,12,10)+R(xe,y0-26,52,52,AM,0.45,AM,1.6);for(let i=1;i<=5;i++){const xs=x0+(xe-x0)*i/6;g+=A(xs,y0+34,xs+40*i/6,y0+34,TL,2,7)}g+=A(xe+26,y0+40,xe+26+40,y0+40,TL,2.4,8)+T(x0,y0+62,'coil speed ∝ distance from the wall',{s:12,c:TL});
  const b=nar?{x:50,y:150,w:W-70,h:H-200}:{x:480,y:20,w:W-520,h:H-70},s1=[],s2=[],s3=[];for(let r=0;r<=3.0001;r+=0.05){const bb=betaOf(r);s1.push([r,1]);s2.push([r,1/Math.sqrt(1+r/3)]);s3.push([r,r>0?bb/Math.sqrt(r):1])}
  const pl=plot(b,[0,3],[0.4,1.05],[{pts:s1,c:RD,w:1.6,dash:1},{pts:s3,c:MU,w:5},{pts:s2,c:B,w:2.2}],{xt:[0,1,2,3],yt:[0.5,0.75,1],xl:'spring mass ÷ end mass',yl:'ω / √(k/m)'});
  g+=pl.s+dot(pl.X(rho),pl.Y(ra),B)+T(pl.X(2.9),pl.Y(1)+16,'spring mass ignored',{a:'end',s:12,c:RD});
  return {svg:g,ro:[['Ignoring spring',f(100*(1/ex-1),1)+'% too high'],['Rayleigh (m + mₛ/3)',f(100*(ra/ex-1),2)+'% off'],['Exact ω / √(k/m)',f(ex,4)]]}}},
{after:3,id:'effm',title:'Where 33/140 comes from',cap:'Each slice of the beam moves in proportion to the assumed shape, and its kinetic energy goes as the square of that. The shaded area under shape² is the fraction of the beam\'s mass that acts at the point you measure.',h:[320,520],
 c:[{k:'bc',l:'Beam',opts:[['c','Cantilever, tip'],['s','Simply supported, centre']],v:'c'}],
 draw:({v,W,H,nar})=>{const sh=v.bc==='c'?x=>(3*x*x-x**3)/2:x=>{const u=x<=0.5?x:1-x;return 3*u-4*u**3};const frac=v.bc==='c'?33/140:17/35;let g='';const x0=nar?30:60,x1=nar?W-30:W/2-40,y0=70,amp=40;
  const pts=[];for(let i=0;i<=40;i++){const x=i/40;pts.push([x0+(x1-x0)*x,y0+amp*sh(x)])}g+=L(x0,y0,x1,y0,MU,1,'stroke-dasharray="4 4"')+PL(pts,B,5);
  if(v.bc==='c')g+=wl(x0,y0-30,y0+30);else g+=P([[x0,y0],[x0-10,y0+16],[x0+10,y0+16]],INK,0.2,INK)+P([[x1,y0],[x1-10,y0+16],[x1+10,y0+16]],INK,0.2,INK);
  for(let i=1;i<=8;i++){const x=i/8,xs=x0+(x1-x0)*x;g+=A(xs,y0+amp*sh(x)+6,xs,y0+amp*sh(x)+6+30*sh(x),TL,1.8,6)}
  const b=nar?{x:50,y:170,w:W-70,h:H-220}:{x:W/2+40,y:20,w:W/2-80,h:H-70},q=[];for(let i=0;i<=60;i++){const x=i/60;q.push([x,sh(x)**2])}const pl=plot(b,[0,1],[0,1.1],[{pts:q,c:TL,w:2.2,fill:1,op:0.2}],{xt:[0,0.5,1],yt:[0,1],xl:'x / L',yl:'shape²'});
  g+=pl.s+T(pl.X(0.5),pl.Y(0.95),'area = '+(v.bc==='c'?'33/140':'17/35'),{a:'middle',k:1,c:TL,s:14});
  return {svg:g,ro:[['Effective mass fraction',f(frac,4)],['Stiffness at that point',v.bc==='c'?'3EI/L³':'48EI/L³']],msg:v.bc==='c'?'Most of a cantilever barely moves, so under a quarter of its mass counts at the tip.':'The middle of a simply supported beam moves a lot, so nearly half its mass counts at mid-span.'}}},
{after:0,id:'slosh',title:'Energy sloshes back and forth',cap:'A mass on a spring, undamped. Kinetic (teal) and potential (blue) energy trade places twice per cycle; their sum never changes. Rayleigh\'s method only needs the two peaks.',h:[300,340],
 c:[{k:'t',l:'Time',min:0,max:100,st:1,v:15,u:'% of 2 cycles'}],
 draw:({v,W,H,nar})=>{const ph=v.t/100*2*TAU,x=Math.cos(ph);let g='';const mx=nar?60:120,cy=H/2,sx=nar?40:60;
  g+=S.wall(30,cy-40,cy+40,-1);let zz=[[30,cy]];const xm=mx+80+x*sx;for(let i=1;i<12;i++)zz.push([30+(xm-30)*i/12,cy+(i%2?-12:12)]);zz.push([xm,cy]);g+=PL(zz,INK,2)+R(xm,cy-25,50,50,AM,0.4,INK);
  const b=nar?{x:60,y:H*0.45,w:W-80,h:H*0.45}:{x:360,y:20,w:W-420,h:H-70},pe=[],ke=[];for(let i=0;i<=100;i++){const p=i/100*2*TAU;pe.push([i,Math.cos(p)**2]);ke.push([i,Math.sin(p)**2])}
  const pl=plot(b,[0,100],[0,1.1],[{pts:pe,c:B,w:2.2},{pts:ke,c:TL,w:2.2},{pts:[[0,1],[100,1]],c:MU,w:1.4,dash:1}],{xl:'time',yl:'energy'});
  g+=pl.s+dot(pl.X(v.t),pl.Y(x*x),B)+dot(pl.X(v.t),pl.Y(1-x*x),TL);if(nar)g='';if(nar){g+=pl.s+dot(pl.X(v.t),pl.Y(x*x),B)+dot(pl.X(v.t),pl.Y(1-x*x),TL);g+=S.wall(30,40,100,-1);let z2=[[30,70]];const xm2=150+x*sx;for(let i=1;i<12;i++)z2.push([30+(xm2-30)*i/12,70+(i%2?-10:10)]);z2.push([xm2,70]);g+=PL(z2,INK,2)+R(xm2,48,44,44,AM,0.4,INK)}
  return {svg:g,ro:[['Potential',f(100*x*x,0)+'%'],['Kinetic',f(100*(1-x*x),0)+'%']]}}},
{after:4,id:'shapes',title:'A good guess gives a good answer',cap:'A uniform cantilever vibrating in its first mode. Choose an assumed shape: Rayleigh\'s estimate of ω (as a multiple of √(EI/mL⁴)) is always at or above the exact 3.516, and the closer the shape, the closer the answer.',h:[300,340],
 c:[{k:'s',l:'Assumed shape',opts:[['q','x²'],['p','Tip-load deflection'],['u','Self-weight deflection']],v:'q'}],
 draw:({v,W,H,nar})=>{const sh={q:x=>x*x,p:x=>(3*x*x-x**3)/2,u:x=>(x**4-4*x**3+6*x*x)/3}[v.s],wv={q:4.472,p:3.568,u:3.530}[v.s];
  const bl=1.8751,s1=(Math.cosh(bl)+Math.cos(bl))/(Math.sinh(bl)+Math.sin(bl)),ex=x=>{const k=bl*x;return (Math.cosh(k)-Math.cos(k)-s1*(Math.sinh(k)-Math.sin(k)))/2};const ex1=ex(1);
  const p1=[],p2=[];for(let i=0;i<=60;i++){const x=i/60;p1.push([x,sh(x)]);p2.push([x,ex(x)/ex1])}
  const pl=plot(box(nar,W,H),[0,1],[0,1.1],[{pts:p2,c:MU,w:4},{pts:p1,c:B,w:2.4,dash:1}],{xt:[0,0.5,1],yt:[0,1],xl:'x / L',yl:'deflection'});
  return {svg:pl.s+T(pl.X(0.55),pl.Y(0.2),'grey: exact mode',{}),ro:[['Rayleigh ω coefficient',f(wv,3)],['Exact','3.516'],['Error',f(100*(wv-3.516)/3.516,2)+'%']]}}},
{after:5,id:'tipm',title:'Your turn: cantilever with a tip mass',cap:'Find the natural frequency with Rayleigh\'s method: k = 3EI/L³, effective mass M + (33/140)m_b. Set your fₙ and check.',h:[250,330],
 c:[{k:'ans',l:'Your fₙ',min:0,max:15,st:0.01,v:3,u:'Hz'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New beam',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [EI,Lb,Mt,mb]=TIPC[(v.k||0)%TIPC.length],k=3*EI/Lb**3,me=Mt+33/140*mb,fn=Math.sqrt(k/me)/TAU,f0=Math.sqrt(k/Mt)/TAU,ff=Math.sqrt(k/(Mt+mb))/TAU;let g='';const x0=nar?40:70,x1=nar?250:340,y0=90;
  g+=wl(x0,y0-36,y0+36)+L(x0,y0,x1,y0,B,6)+R(x1-14,y0-14,28,28,AM,0.6,AM,1.4)+T((x0+x1)/2,y0+30,'L = '+Lb+' m, beam '+mb+' kg',{a:'middle',s:13})+T(x1,y0-24,Mt+' kg',{a:'middle',s:13,k:1});
  const tx=nar?20:420;g+=T(tx,nar?160:80,'EI = '+EI+' N·m²',{s:15,k:1});
  let msg='';if(v.chk){const ok=Math.abs(v.ans-fn)<=Math.max(0.03,0.03*fn);msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`k = 3 × ${EI} / ${Lb}³ = ${f(k,1)} N/m; m_eff = ${Mt} + 0.2357 × ${mb} = ${f(me,3)} kg; fₙ = ${f(fn,2)} Hz.`+(!ok&&Math.abs(v.ans-f0)<0.03*f0?' You ignored the beam\'s mass.':'')+(!ok&&Math.abs(v.ans-ff)<0.03*ff?' You added the whole beam mass; only 33/140 of it acts at the tip.':'')+(ok?` Ignoring the beam would have given ${f(f0,2)} Hz.`:'')}
  return {svg:g,ro:[['Your answer',f(v.ans,2)+' Hz']],msg}}}];


/* ---------- Unbalance ---------- */
const UBf=(r,z)=>r*r*MF(r,z);
const UBT=[[50,20,50,1500,10,0.1],[200,50,100,600,12,0.05],[30,10,40,2900,50,0.08],[80,30,80,3000,8,0.1]];
const runUp=(al,z)=>{let x=0,u=0,t=0,th=0;const dt=0.05,out=[],acc=(t,x,u)=>{const w=al*t;return w*w*Math.sin(al*t*t/2)-2*z*u-x};let pk=0,rpk=0,lastR=0;
  while(al*t<3){const k1x=u,k1u=acc(t,x,u),k2x=u+dt/2*k1u,k2u=acc(t+dt/2,x+dt/2*k1x,u+dt/2*k1u),k3x=u+dt/2*k2u,k3u=acc(t+dt/2,x+dt/2*k2x,u+dt/2*k2u),k4x=u+dt*k3u,k4u=acc(t+dt,x+dt*k3x,u+dt*k3u);x+=dt/6*(k1x+2*k2x+2*k3x+k4x);u+=dt/6*(k1u+2*k2u+2*k3u+k4u);t+=dt;const r=al*t;if(Math.abs(x)>pk){pk=Math.abs(x);rpk=r}if(r-lastR>=0.004){out.push([r,x]);lastR=r}}return {out,pk,rpk}};
M.unbalance=[
{after:-1,id:'orbit',gate:true,title:'Test your guess',cap:'A machine (mass M) on springs with an off-centre rotor mass, drawn to scale with a very large unbalance, m₀/M = 0.4. Blue: the machine\'s vertical motion. Red ×: the centre of mass of machine plus rotor. Speed up and watch the red cross stop moving.',h:[420,640],
 c:[{k:'r',l:'Speed ratio r = ω/ωₙ',min:0.2,max:5,st:0.05,v:3},{k:'a',l:'Rotor angle ωt',min:0,max:360,st:5,v:90,u:'°'}],
 draw:({v,W,H,nar})=>{const z=0.1,mr=0.4,e=1,ph=Math.atan2(2*z*v.r,1-v.r*v.r),Xa=mr*e*UBf(v.r,z),th=v.a*RAD,xm=Xa*Math.sin(th-ph),cm=xm+mr*e*Math.sin(th);
  const sc=nar?36:45,cx=nar?W/2:170,cy=nar?110:H/2-60,yo=cy-xm*sc;let g=L(cx-110,cy,cx+110,cy,MU,1,'stroke-dasharray="4 4"');
  g+=R(cx-70,yo-55,140,110,AM,0.35,AM,1.6)+C(cx,yo,sc,INK,'none',1.6);const ux=cx+sc*Math.cos(th),uy=yo-sc*Math.sin(th);g+=L(cx,yo,ux,uy,INK,1.6)+C(ux,uy,8,INK,'var(--red)',1.4);
  [cx-50,cx+50].forEach(x=>g+=zz(x,yo+55,x,cy+190,INK,6,7));g+=L(cx-80,cy+190,cx+80,cy+190,INK,3);const cy2=cy-cm*sc,cx2=cx+mr*sc*Math.cos(th);g+=L(cx2-8,cy2-8,cx2+8,cy2+8,RD,3)+L(cx2-8,cy2+8,cx2+8,cy2-8,RD,3);
  const b=nar?{x:50,y:360,w:W-70,h:H-410}:{x:380,y:20,w:W-420,h:H-70},p1=[],p2=[];for(let d=0;d<=720;d+=5){const t=d*RAD,xx=Xa*Math.sin(t-ph);p1.push([d,xx/mr]);p2.push([d,(xx+mr*e*Math.sin(t))/mr])}
  const ym=Math.max(1.3,Xa/mr*1.15,...p2.map(p=>Math.abs(p[1]))),pl=plot(b,[0,720],[-ym,ym],[{pts:p2,c:RD,w:2},{pts:p1,c:B,w:2.4}],{xt:[0,180,360,540,720],yt:[-1,0,1],xl:'ωt (°)',yl:'÷ (m₀e/M)'});
  g+=pl.s+dot(pl.X(v.a),pl.Y(xm/mr),B)+dot(pl.X(v.a),pl.Y(cm/mr),RD);
  return {svg:g,ro:[['Machine amplitude MX/m₀e',f(UBf(v.r,z),3)],['Centre of mass swing',f(Math.max(...p2.map(p=>Math.abs(p[1]))),3)+' × m₀e/M']],msg:v.r>2.5?'<b>A constant, m₀e/M.</b> At high speed the machine swings opposite to the rotor mass so that their combined centre of mass stays still. The amplitude stops growing: MX → m₀e.':v.r<0.5?'Slow: tiny force, so the machine hardly moves and the centre of mass rides round with the rotor mass.':''}}},
{after:1,id:'force',title:'How big is m₀eω²?',cap:'A few grams off-centre seem harmless. But the force grows with the square of speed: double the speed and it is four times as big.',h:[300,460],
 c:[{k:'m0',l:'Unbalanced mass',min:1,max:100,st:1,v:10,u:'g'},{k:'e',l:'Radius',min:10,max:300,st:5,v:150,u:'mm'},{k:'N',l:'Speed',min:100,max:6000,st:50,v:1500,u:'rpm'}],
 draw:({v,W,H,nar})=>{const me=v.m0/1000*v.e/1000,w=v.N*TAU/60,F=me*w*w,pts=[];for(let n=0;n<=6000;n+=100){const ww=n*TAU/60;pts.push([n,me*ww*ww])}const Fm=me*(6000*TAU/60)**2;
  const pl=plot(box(nar,W,H),[0,6000],[0,Fm*1.08],[{pts,c:RD,w:2.4,fill:1,op:0.1}],{xt:[0,2000,4000,6000],yt:[0,+(Fm/2).toPrecision(2),+Fm.toPrecision(2)],xl:'speed (rpm)',yl:'force (N)'});
  return {svg:pl.s+dot(pl.X(v.N),pl.Y(F),RD),ro:[['m₀e',f(v.m0*v.e,0)+' g·mm'],['Force m₀eω²',f(F,0)+' N'],['Equivalent weight',f(F/9.81,1)+' kg'],['Force ÷ the mass\'s own weight',f(F/(v.m0/1000*9.81),0)+'×']]}}},
{after:3,id:'runup',title:'Passing through resonance',cap:'A machine speeding up from rest to r = 3 at a steady rate (ζ = 0.05). Grey: the steady-state curve. Blue: what actually happens. A quick run-up gives the vibration too little time to build, so the peak is lower and arrives late.',h:[320,400],
 c:[{k:'q',l:'Run-up time (cycles of ωₙ to reach r = 3)',min:10,max:300,st:10,v:60}],
 draw:({v,W,H,nar})=>{const z=0.05,al=3/(v.q*TAU),res=runUp(al,z),ss=[];for(let i=0;i<=300;i++){const r=3*i/300;ss.push([r,UBf(r,z)])}
  const pl=plot(box(nar,W,H),[0,3],[-11,11],[{pts:ss,c:MU,w:3},{pts:ss.map(p=>[p[0],-p[1]]),c:MU,w:3},{pts:res.out,c:B,w:1.2}],{xt:[0,1,2,3],yt:[-10,-5,0,5,10],xl:'r = ω/ωₙ (rising with time)',yl:'MX / m₀e'});
  return {svg:pl.s+dot(pl.X(res.rpk),pl.Y(Math.min(11,res.pk)),RD),ro:[['Peak during run-up',f(res.pk,2)],['Steady-state peak 1/2ζ',f(1/(2*z),2)],['Peak occurs at r =',f(res.rpk,2)]],msg:v.q<=40?'<b>Fast run-up:</b> the resonance is crossed before the vibration can build up. Large machines are driven through critical speeds as quickly as possible.':''}}},
{after:5,id:'ft',title:'What the floor feels',cap:'Divided by m₀eωₙ²: the unbalance force itself (dashed, growing as r²) and the force passed through the mounts to the floor (solid). Above r = √2 the mounts isolate, but the floor force still creeps up with speed, faster with more damping.',h:[300,360],
 c:[{k:'r',l:'r',min:0.1,max:4,st:0.05,v:2.5},{k:'z',l:'ζ',min:0.02,max:0.5,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const p1=[],p2=[];for(let i=0;i<=200;i++){const r=0.02+3.98*i/200;p1.push([r,r*r]);p2.push([r,Math.min(8,r*r*TR(r,v.z))])}const ft=v.r*v.r*TR(v.r,v.z);
  const pl=plot(box(nar,W,H),[0,4],[0,8],[{pts:p1.filter(p=>p[1]<=8),c:RD,w:1.6,dash:1},{pts:p2,c:B,w:2.6}],{xt:[0,1,Math.SQRT2,2,3,4],xf:t=>t===Math.SQRT2?'√2':String(t),yt:[0,2,4,6,8],xl:'r',yl:'force ÷ m₀eωₙ²'});
  return {svg:pl.s+dot(pl.X(v.r),pl.Y(Math.min(8,ft)),B)+(v.r*v.r<=8?dot(pl.X(v.r),pl.Y(v.r*v.r),RD):''),ro:[['Unbalance force',f(v.r*v.r,2)],['Floor force',f(ft,2)],['Floor ÷ unbalance',f(TR(v.r,v.z),3)]]}}},
{after:0,id:'rotor',title:'A rotating force',cap:'The unbalanced mass m₀ at radius e whirls round, pulling outward with m₀eω². Only its vertical component shakes the machine up and down: a sine wave at the running speed.',h:[300,520],
 c:[{k:'a',l:'Rotor angle',min:0,max:360,st:5,v:60,u:'°'}],
 draw:({v,W,H,nar})=>{const cx=nar?W/2:180,cy=nar?130:H/2,r=80,a=v.a*RAD;let g=C(cx,cy,r,INK,'var(--line)',2)+C(cx,cy,5,INK,'var(--ink)');
  const mx=cx+r*0.7*Math.cos(a),my=cy-r*0.7*Math.sin(a);g+=L(cx,cy,mx,my,MU,1.5)+C(mx,my,9,INK,'var(--red)');
  const fl=110;g+=A(mx,my,mx+fl*Math.cos(a)*0.8,my-fl*Math.sin(a)*0.8,RD,2.6)+A(mx,my,mx,my-fl*Math.sin(a)*0.8,B,2.2)+T(mx+6,my-fl*Math.sin(a)*0.8,'vertical part',{c:B});
  const b=nar?{x:60,y:270,w:W-90,h:200}:{x:360,y:30,w:W-420,h:H-80},pts=[];for(let i=0;i<=72;i++)pts.push([i*5,Math.sin(i*5*RAD)]);
  const pl=plot(b,[0,360],[-1.1,1.1],[{pts,c:B,w:2.4}],{xt:[0,90,180,270,360],xl:'angle (°)',yl:'F_vert / m₀eω²'});
  return {svg:g+pl.s+dot(pl.X(v.a),pl.Y(Math.sin(a)),B),ro:[['Vertical force',f(Math.sin(a),2)+' × m₀eω²']]}}},
{after:2,id:'mx',title:'The unbalance response curve',cap:'MX/(m₀e) against speed ratio, for several damping ratios. It starts at zero (no speed, no force), peaks near resonance, then settles at 1: the machine just orbits its combined centre of mass.',h:[320,360],
 c:[{k:'r',l:'r',min:0.1,max:4,st:0.05,v:0.8},{k:'z',l:'ζ',min:0.02,max:0.5,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const zs=[0.05,0.1,0.25,0.5],cs=[RD,AM,TL,B],ser=zs.map((z,i)=>{const p=[];for(let k=0;k<=200;k++){const r=0.02+3.98*k/200;p.push([r,r*r*MF(r,z)])}return{pts:p,c:cs[i],w:1.8}});
  const pl=plot(box(nar,W,H),[0,4],[0,5],ser,{xt:[0,1,2,3,4],yt:[0,1,2,3,4,5],xl:'r',yl:'MX / m₀e'});const y=v.r*v.r*MF(v.r,v.z);
  return {svg:pl.s+L(pl.X(0),pl.Y(1),pl.X(4),pl.Y(1),MU,1,D)+dot(pl.X(v.r),pl.Y(Math.min(5,y))),ro:[['MX / m₀e',f(y,3)]]}}},
{after:6,id:'ubx',title:'Your turn: how much does it shake?',cap:'Turn the unbalance into kg·m, find r from the running speed and fₙ, then X = (m₀e/M) × r²/√((1−r²)² + (2ζr)²). Give your answer in micrometres.',h:[260,340],
 c:[{k:'ans',l:'Your X',min:0,max:100,st:0.1,v:20,u:'µm'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New machine',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [Mm,m0,e,N,fn,z]=UBT[(v.k||0)%UBT.length],me=m0/1000*e/1000,r=N/60/fn,X=me/Mm*UBf(r,z)*1e6,lim=me/Mm*1e6;let g='';const x0=nar?40:70,yb=200,bw=nar?150:190;
  g+=L(x0-10,yb,x0+bw+10,yb,INK,3);[x0+28,x0+bw-28].forEach(x=>g+=zz(x,yb,x,yb-46,INK,6,8));g+=R(x0,yb-116,bw,70,AM,0.45,AM,1.6)+C(x0+bw/2,yb-81,20,INK,'none',1.6)+L(x0+bw/2,yb-81,x0+bw/2+14,yb-95,RD,2.4)+dot(x0+bw/2+14,yb-95,RD,4);
  const tx=nar?20:390,ty=nar?236:70;[`M = ${Mm} kg, ${m0} g at ${e} mm`,`${N} rpm, fₙ = ${fn} Hz, ζ = ${z}`].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?13.5:15,k:1}));
  let msg='';if(v.chk){const ok=Math.abs(v.ans-X)<=Math.max(0.2,0.04*X);msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`m₀e = ${f(me,4)} kg·m; r = ${f(N/60,2)}/${fn} = ${f(r,3)}; MX/m₀e = ${f(UBf(r,z),3)}; X = ${f(me,4)}/${Mm} × ${f(UBf(r,z),3)} = ${f(X,1)} µm.`+(r>3&&ok?` Far above resonance it is close to the limit m₀e/M = ${f(lim,1)} µm.`:'')+(Math.abs(r-1)<0.1&&ok?' Running this close to resonance is asking for trouble: change the mounts.':'')}
  return {svg:g,ro:[['Your answer',f(v.ans,1)+' µm']],msg}}}];


/* ---------- Two DOF ---------- */
const eig=(m1,m2,k1,k2)=>{const a=(k1+k2)/m1,b=k2/m1,c=k2/m2,d=k2/m2,tr=a+d,det=a*d-b*c,ds=Math.sqrt(tr*tr/4-det);return[tr/2-ds,tr/2+ds]};
const eig3=(m1,m2,k1,k2,k3)=>{const a=(k1+k2)/m1,b=-k2/m1,c=-k2/m2,d=(k2+k3)/m2,tr=a+d,dt=a*d-b*c,ds=Math.sqrt(Math.max(0,tr*tr/4-dt)),l=[tr/2-ds,tr/2+ds];return l.map(x=>({l:x,r:(k1+k2-x*m1)/k2}))};
const frf2=(w,m1,m2,k1,k2,bt)=>{const cr=(re,im)=>({re,im}),mul=(p,q)=>cr(p.re*q.re-p.im*q.im,p.re*q.im+p.im*q.re),sub=(p,q)=>cr(p.re-q.re,p.im-q.im),dv=(p,q)=>{const d=q.re*q.re+q.im*q.im;return cr((p.re*q.re+p.im*q.im)/d,(p.im*q.re-p.re*q.im)/d)};
  const a11=cr(k1+k2-w*w*m1,w*bt*(k1+k2)),a12=cr(-k2,-w*bt*k2),a22=cr(k2-w*w*m2,w*bt*k2),det=sub(mul(a11,a22),mul(a12,a12));return [dv(a22,det),dv(cr(-a12.re,-a12.im),det)]};
const EIGC=[[1,1,1000,200,1000],[2,1,1000,500,0],[3,1,2000,1000,0],[1,2,500,500,500]];
const chain2=(o,x1,x2,cfg)=>{const {x0,y,sc,w1,w2,mw}=cfg,p1=w1+x1*sc,p2=w2+x2*sc;let g=wl(x0,y-30,y+30)+zz(x0,y,p1-mw/2,y,INK,8,7)+zz(p1+mw/2,y,p2-mw/2,y,RD,8,7)+R(p1-mw/2,y-mw/2,mw,mw,B,0.3,B,1.6)+R(p2-mw/2,y-mw/2,mw,mw,AM,0.4,AM,1.6)+T(p1,y+5,'m₁',{a:'middle',s:13,k:1})+T(p2,y+5,'m₂',{a:'middle',s:13,k:1});if(o.k3)g+=zz(p2+mw/2,y,cfg.x3,y,INK,6,7)+(()=>{let q=L(cfg.x3,y-30,cfg.x3,y+30,INK,3);for(let yy=y-30;yy<y+30;yy+=9)q+=L(cfg.x3,yy,cfg.x3+8,yy+8,MU,1);return q})();return {g,p1,p2}};
M.twodof=[
{after:-1,id:'count',gate:true,title:'Test your guess',cap:'Shake mass 1 gently at a steady frequency (light damping) and record how far each mass moves. Sweep the frequency and count the peaks.',h:[360,600],
 c:[{k:'ff',l:'Shaking frequency',min:0.2,max:8,st:0.05,v:2.5,u:'Hz'}],
 draw:({v,W,H,nar})=>{const m1=2,m2=1,k1=1000,k2=500,bt=0.0015,pts1=[],pts2=[],lg=z=>Math.log10(Math.max(1e-3,z));for(let i=0;i<=400;i++){const fq=0.2+7.8*i/400,[a,b]=frf2(fq*TAU,m1,m2,k1,k2,bt);pts1.push([fq,lg(Math.hypot(a.re,a.im)*k1)]);pts2.push([fq,lg(Math.hypot(b.re,b.im)*k1)])}
  const [X1,X2]=frf2(v.ff*TAU,m1,m2,k1,k2,bt),a1=Math.hypot(X1.re,X1.im)*k1,a2=Math.hypot(X2.re,X2.im)*k1,s1=Math.sign(X1.re||1),s2=Math.sign(X2.re||1);
  const ch=chain2({},0,0,{x0:nar?30:50,y:60,sc:0,w1:nar?150:220,w2:nar?320:430,mw:44});let g=ch.g;const am=Math.max(a1,a2),sa=x=>40*x/am;g+=A(ch.p1,96,ch.p1+s1*sa(a1),96,B,2.6,9)+A(ch.p2,96,ch.p2+s2*sa(a2),96,AM,2.6,9)+T(nar?20:520,60,s1===s2?'moving together':'moving against each other',{s:14,k:1,c:s1===s2?TL:RD});
  const b=nar?{x:50,y:150,w:W-70,h:H-200}:{x:80,y:140,w:W-140,h:H-190},pl=plot(b,[0,8],[-1.5,2.5],[{pts:pts1,c:B,w:2.2},{pts:pts2,c:AM,w:2.2}],{xt:[0,2,4,6,8],yt:[-1,0,1,2],yf:t=>['0.1','1','10','100'][t+1],xl:'shaking frequency (Hz)',yl:'amplitude ÷ F/k₁'});
  g+=pl.s+L(pl.X(v.ff),b.y,pl.X(v.ff),b.y+b.h,RD,1.4,'stroke-dasharray="4 4"');
  return {svg:g,ro:[['m₁ amplitude',f(a1,2)+' × F/k₁'],['m₂ amplitude',f(a2,2)+' × F/k₁']],msg:'<b>Two peaks.</b> Two masses, two degrees of freedom, two natural frequencies (2.52 Hz and 5.03 Hz here). At the first the masses move together; at the second they move against each other. Notice the dip near 3.6 Hz where m₁ almost stops: that is the idea behind the vibration absorber.'}}},
{after:0,id:'fbd2',title:'The coupling spring',cap:'Push each mass to a position. Spring k₁ only cares where m₁ is, but the middle spring k₂ is stretched by x₂ − x₁ and pulls on both masses, equally and oppositely. That shared spring is what couples the two equations.',h:[260,340],
 c:[{k:'x1',l:'x₁',min:-20,max:20,st:1,v:10,u:'mm'},{k:'x2',l:'x₂',min:-20,max:20,st:1,v:-5,u:'mm'}],
 draw:({v,W,nar})=>{const k1=1000,k2=500,F1s=-k1*v.x1/1000,Fc=k2*(v.x2-v.x1)/1000,F1=F1s+Fc,F2=-Fc;const ch=chain2({},v.x1,v.x2,{x0:nar?30:60,y:80,sc:nar?2:3,w1:nar?160:260,w2:nar?330:520,mw:44});let g=ch.g;
  const ar=(x,y,F,c,lab)=>Math.abs(F)<0.05?'':A(x,y,x+F*(nar?6:8),y,c,2.6,9)+T(x+F*(nar?6:8)+(F>0?6:-6),y+4,lab+' '+f(Math.abs(F),1)+' N',{a:F>0?'start':'end',s:12,c,k:1});
  g+=ar(ch.p1,130,F1s,INK,'k₁')+ar(ch.p1,154,Fc,RD,'k₂')+ar(ch.p2,154,F2,RD,'k₂');g+=T(nar?20:60,nar?210:220,'stretch of k₂: x₂ − x₁ = '+(v.x2-v.x1)+' mm',{s:14,k:1,c:RD});
  return {svg:g,ro:[['Net force on m₁',f(F1,2)+' N'],['Net force on m₂',f(F2,2)+' N']]}}},
{after:2,id:'shapes',title:'Watch a mode',cap:'In a normal mode both masses move at the same frequency, in a fixed ratio. Step through one cycle. The stems below show the shape; in mode 2 the dashed line crosses zero at a node inside the coupling spring.',h:[340,460],
 c:[{k:'md',l:'Mode',opts:[['1','Mode 1'],['2','Mode 2']],v:'1'},{k:'th',l:'Phase in the cycle',min:0,max:360,st:5,v:0,u:'°'},{k:'m2',l:'m₂',min:0.5,max:5,st:0.1,v:1,u:'kg'},{k:'k2',l:'k₂',min:100,max:2000,st:50,v:500,u:'N/m'}],
 draw:({v,W,nar})=>{const ev=eig3(2,v.m2,1000,v.k2,0),md=ev[v.md==='1'?0:1],ph=[1,md.r],nm=Math.max(1,Math.abs(md.r)),c=Math.cos(v.th*RAD),A0=nar?24:34;
  const ch=chain2({},ph[0]/nm*c*A0/(nar?2:3),ph[1]/nm*c*A0/(nar?2:3),{x0:nar?30:60,y:70,sc:nar?2:3,w1:nar?160:260,w2:nar?330:520,mw:44});let g=ch.g;
  const sx=[nar?160:260,nar?330:520],y0=nar?220:230,sa=nar?60:70;g+=L(sx[0]-100,y0,sx[1]+60,y0,MU,1);const yy=ph.map(p=>y0-p/nm*sa);g+=L(sx[0],y0,sx[0],yy[0],B,3)+dot(sx[0],yy[0],B)+L(sx[1],y0,sx[1],yy[1],AM,3)+dot(sx[1],yy[1],AM)+L(sx[0],yy[0],sx[1],yy[1],MU,1.2,'stroke-dasharray="4 4"');
  if(md.r<0){const s=1/(1-md.r),xn=sx[0]+(sx[1]-sx[0])*s;g+=dot(xn,y0,RD)+T(xn,y0+22,'node',{a:'middle',s:12,c:RD,k:1})}
  g+=T(nar?20:620,nar?310:200,'f = '+f(Math.sqrt(md.l)/TAU,2)+' Hz',{s:15,k:1})+T(nar?20:620,nar?334:226,'shape x₂ : x₁ = '+f(md.r,2)+' : 1',{s:14});
  return {svg:g,ro:[['f₁ (together)',f(Math.sqrt(ev[0].l)/TAU,2)+' Hz'],['f₂ (opposed)',f(Math.sqrt(ev[1].l)/TAU,2)+' Hz']]}}},
{after:3,id:'eig2',title:'Your turn: both natural frequencies',cap:'Write K and M, solve det(K − ω²M) = 0 (a quadratic in ω²), and convert each root to hertz. Set both answers and check.',h:[250,340],
 c:[{k:'a1',l:'Your f₁',min:0,max:12,st:0.01,v:2,u:'Hz'},{k:'a2',l:'Your f₂',min:0,max:12,st:0.01,v:5,u:'Hz'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New system',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [m1,m2,k1,k2,k3]=EIGC[(v.k||0)%EIGC.length],ev=eig3(m1,m2,k1,k2,k3),fs=ev.map(e=>Math.sqrt(e.l)/TAU);const ch=chain2({k3},0,0,{x0:nar?30:50,y:60,sc:0,w1:nar?140:200,w2:nar?290:390,mw:40,x3:nar?420:520});let g=ch.g;
  g+=T(nar?60:120,104,'k₁ = '+k1,{s:12,a:'middle'})+T(nar?215:295,104,'k₂ = '+k2,{s:12,a:'middle',c:RD})+(k3?T(nar?360:455,104,'k₃ = '+k3,{s:12,a:'middle'}):'')+T(nar?20:50,nar?150:160,'m₁ = '+m1+' kg, m₂ = '+m2+' kg; springs in N/m',{s:14,k:1});
  let msg='';if(v.chk){const ok=[0,1].map(i=>Math.abs(v['a'+(i+1)]-fs[i])<=Math.max(0.02,0.02*fs[i]));msg=(ok[0]&&ok[1]?'<b>Both right.</b> ':ok[0]||ok[1]?'<b>One of two.</b> ':'<b>Not yet.</b> ')+`K = [${k1+k2}, −${k2}; −${k2}, ${k2+k3}], M = diag(${m1}, ${m2}). Roots ω² = ${f(ev[0].l,1)} and ${f(ev[1].l,1)}, so f₁ = ${f(fs[0],3)} Hz and f₂ = ${f(fs[1],3)} Hz.`+(!(ok[0]&&ok[1])&&Math.abs(v.a1-Math.sqrt(ev[0].l))<0.1?' You gave ω in rad/s: divide by 2π.':'')}
  return {svg:g,ro:[['Your f₁, f₂',f(v.a1,2)+', '+f(v.a2,2)+' Hz']],msg}}},
{after:5,id:'ortho',title:'Modal coordinates uncouple the motion',cap:'m₁ = 2 kg, m₂ = 1 kg, k₁ = 1000, k₂ = 500 N/m: mode shapes (1, 2) and (1, −1). Release the masses from any start. In physical coordinates (left) the motion is tangled; in modal coordinates (right) it is two independent, clean cosines.',h:[320,560],
 c:[{k:'x1',l:'Start x₁',min:-10,max:10,st:0.5,v:10,u:'mm'},{k:'x2',l:'Start x₂',min:-10,max:10,st:0.5,v:0,u:'mm'}],
 draw:({v,W,H,nar})=>{const w1=Math.sqrt(250),w2=Math.sqrt(1000),q1=(v.x1+v.x2)/3,q2=(2*v.x1-v.x2)/3,pa=[],pb=[],qa=[],qb=[];for(let i=0;i<=500;i++){const t=1.5*i/500,c1=q1*Math.cos(w1*t),c2=q2*Math.cos(w2*t);pa.push([t,c1+c2]);pb.push([t,2*c1-c2]);qa.push([t,c1]);qb.push([t,c2])}
  const ym=Math.max(1,...pa.map(p=>Math.abs(p[1])),...pb.map(p=>Math.abs(p[1])))*1.1,b1=nar?{x:50,y:20,w:W-70,h:(H-120)/2}:{x:80,y:20,w:W/2-120,h:H-70},b2=nar?{x:50,y:(H-120)/2+80,w:W-70,h:(H-120)/2}:{x:W/2+60,y:20,w:W/2-100,h:H-70};
  const p1=plot(b1,[0,1.5],[-ym,ym],[{pts:pa,c:B,w:2},{pts:pb,c:AM,w:2}],{xt:[0,0.5,1,1.5],yt:[0],xl:'t (s)',yl:'x₁ (blue), x₂ (amber)'}),p2=plot(b2,[0,1.5],[-ym,ym],[{pts:qa,c:TL,w:2.2},{pts:qb,c:RD,w:2.2}],{xt:[0,0.5,1,1.5],yt:[0],xl:'t (s)',yl:'q₁ (teal), q₂ (red)'});
  return {svg:p1.s+p2.s,ro:[['q₁ (mode 1 amount)',f(q1,2)+' mm'],['q₂ (mode 2 amount)',f(q2,2)+' mm'],['φ₁ᵀ M φ₂ = 2·1·1 + 1·2·(−1)','0']]}}},
{after:6,id:'chain',title:'More masses, more modes',cap:'A chain of n equal masses and springs, fixed at the left and free at the right. Each mass adds one mode. The low modes look like the bending shapes of a continuous rod; the highest has neighbours moving against each other.',h:[320,520],
 c:[{k:'n',l:'Number of masses n',min:2,max:10,st:1,v:5},{k:'j',l:'Mode number',min:1,max:10,st:1,v:1}],
 draw:({v,W,H,nar})=>{const n=v.n,j=Math.min(v.j,n),th=(2*j-1)*Math.PI/(2*n+1),sh=[];for(let s=1;s<=n;s++)sh.push(Math.sin(s*th));const mx=Math.max(...sh.map(Math.abs));let g='';const x0=nar?30:60,x1=nar?W-30:W/2-40,y0=nar?90:H/2-20,sa=nar?55:80,dx=(x1-x0)/n;
  g+=wl(x0,y0-30,y0+30)+L(x0,y0,x1,y0,MU,1);const pts=[[x0,y0]];sh.forEach((p,i)=>{const x=x0+dx*(i+1),y=y0-p/mx*sa;pts.push([x,y]);g+=L(x,y0,x,y,MU,1)});g+=PL(pts,B,1.8);sh.forEach((p,i)=>{const x=x0+dx*(i+1);g+=R(x-9,y0-p/mx*sa-9,18,18,AM,0.6,AM,1.2)});
  const b=nar?{x:50,y:190,w:W-70,h:H-240}:{x:W/2+40,y:20,w:W/2-80,h:H-70},bars=[];let gb='';const pl=plot(b,[0.5,n+0.5],[0,2.1],[],{xt:Array.from({length:n},(_,i)=>i+1),yt:[0,1,2],xl:'mode',yl:'ω / √(k/m)'});
  for(let i=1;i<=n;i++){const w=2*Math.sin((2*i-1)*Math.PI/(2*(2*n+1)));gb+=R(pl.X(i)-Math.min(16,b.w/n/3),pl.Y(w),2*Math.min(16,b.w/n/3),pl.Y(0)-pl.Y(w),i===j?RD:TL,i===j?0.7:0.35,i===j?RD:TL,1)}
  return {svg:g+pl.s+gb,ro:[['Mode '+j+' of '+n,'ω = '+f(2*Math.sin(th/2),3)+' √(k/m)'],['Sign changes (nodes)',String(j-1)]]}}},
{after:1,id:'det',title:'Where the determinant vanishes',cap:'det(K − ω²M) plotted against ω² for m₁ = 2 kg and k₁ = 1000 N/m. Each place it crosses zero is a natural frequency. Change the second mass or spring and watch the roots move.',h:[300,340],
 c:[{k:'m2',l:'m₂',min:0.5,max:5,st:0.1,v:1,u:'kg'},{k:'k2',l:'k₂',min:100,max:2000,st:50,v:500,u:'N/m'}],
 draw:({v,W,H,nar})=>{const m1=2,k1=1000,dt=w=>(k1+v.k2-m1*w)*(v.k2-v.m2*w)-v.k2*v.k2,[a,b]=eig(m1,v.m2,k1,v.k2),wx=b*1.25,pts=[];for(let i=0;i<=200;i++){const w=wx*i/200;pts.push([w,dt(w)/1e5])}
  const ys=pts.map(p=>p[1]),yr=Math.max(...ys.map(Math.abs));const pl=plot(box(nar,W,H),[0,wx],[-yr,yr],[{pts,c:B,w:2.6}],{xl:'ω² (rad²/s²)',yl:'det (× 10⁵)',xt:[0,Math.round(a),Math.round(b)]});
  return {svg:pl.s+dot(pl.X(a),pl.Y(0),RD)+dot(pl.X(b),pl.Y(0),RD),ro:[['f₁',f(Math.sqrt(a)/TAU,2)+' Hz'],['f₂',f(Math.sqrt(b)/TAU,2)+' Hz'],['Mode shapes x₂/x₁',f((k1+v.k2-a*m1)/v.k2,2)+' and '+f((k1+v.k2-b*m1)/v.k2,2)]]}}},
{after:4,id:'mix',title:'Any motion is a mix of modes',cap:'Release the chain with some of each mode. Pure mode 1 (slider at 0) or pure mode 2 (at 1) repeat cleanly; any mix produces a motion that never quite repeats, as energy appears to swap between the masses.',h:[320,360],
 c:[{k:'q',l:'Share of mode 2',min:0,max:1,st:0.05,v:0.4}],
 draw:({v,W,H,nar})=>{const m1=2,m2=1,k1=1000,k2=500,[a,b]=eig(m1,m2,k1,k2),w1=Math.sqrt(a),w2=Math.sqrt(b),r1=(k1+k2-a*m1)/k2,r2=(k1+k2-b*m1)/k2,p1=[],p2=[];
  for(let i=0;i<=400;i++){const t=i/400*3;const c1=(1-v.q)*Math.cos(w1*t),c2=v.q*Math.cos(w2*t);p1.push([t,c1+c2]);p2.push([t,r1*c1+r2*c2])}
  const pl=plot(box(nar,W,H),[0,3],[-2.5,2.5],[{pts:p1,c:B,w:2},{pts:p2,c:RD,w:2}],{xt:[0,1,2,3],xl:'t (s)',yl:'x₁ (blue), x₂ (red)'});
  return {svg:pl.s,ro:[['Mode 1',f(w1/TAU,2)+' Hz, shape 1 : '+f(r1,2)],['Mode 2',f(w2/TAU,2)+' Hz, shape 1 : '+f(r2,2)]]}}}];

/* ---------- Absorber ---------- */
const absX=(g,mu,fq,z)=>{const n=(2*z*g)**2+(g*g-fq*fq)**2,d=(2*z*g)**2*(g*g-1+mu*g*g)**2+(mu*fq*fq*g*g-(g*g-1)*(g*g-fq*fq))**2;return Math.sqrt(n/d)};
const ABSC=[[10,3000,200],[5,1500,100],[2,6000,50],[20,900,400]];
const ab2=(g,mu,fa)=>{const K=1,M=1,k=mu*fa*fa,m=mu,w2=g*g,d=(K+k-M*w2)*(k-m*w2)-k*k;return [(k-m*w2)/d,k/d]};
const absRig=(cx,y0,x1,x2,sc,nar)=>{let g=ceil(cx-60,cx+60,y0);const ym=y0+90+x1*sc;g+=zz(cx-30,y0,cx-30,ym-30,INK,6,7)+zz(cx+30,y0,cx+30,ym-30,INK,6,7)+R(cx-55,ym-30,110,60,B,0.3,B,1.6)+T(cx,ym+5,'M',{a:'middle',k:1,s:14,i:1});const ya=ym+30+60+x2*sc;g+=zz(cx,ym+30,cx,ya-14,RD,6,6)+R(cx-18,ya-14,36,28,AM,0.6,AM,1.4)+T(cx,ya+5,'m',{a:'middle',k:1,s:13,i:1});return {g,ym,ya}};
M.absorber=[
{after:-1,id:'still',gate:true,title:'Test your guess',cap:'A machine M forced at exactly its own natural frequency, with a small absorber m (μ = 0.1) hanging from it. Change the absorber\'s tuning and watch the machine\'s amplitude, and the two forces acting on it: the shaking force (red) and the absorber spring (amber).',h:[360,620],
 c:[{k:'fa',l:'Absorber tuning ωₐ / ω',min:0.7,max:1.3,st:0.01,v:1},{k:'th',l:'Moment in the cycle',min:0,max:360,st:10,v:0,u:'°'}],
 draw:({v,W,H,nar})=>{const mu=0.1,[X1,X2]=ab2(1,mu,v.fa),c=Math.cos(v.th*RAD),k=mu*v.fa*v.fa,Fa=k*(X2-X1)*c,F0=c,cx=nar?W/2:170;
  const sc=nar?2:2.5,rg=absRig(cx,20,Math.max(-12,Math.min(12,X1))*c,Math.max(-16,Math.min(16,X2))*c,sc,nar);let g=rg.g;const fs=nar?26:34;
  g+=A(cx+70,rg.ym,cx+70,rg.ym+F0*fs*1.6,RD,2.6,9)+T(cx+78,rg.ym+F0*fs*0.8+4,'F₀',{s:12,c:RD,k:1})+(Math.abs(Fa)>0.02?A(cx-70,rg.ym,cx-70,rg.ym+Fa*fs*1.6,AM,2.6,9)+T(cx-78,rg.ym+Fa*fs*0.8+4,'absorber',{a:'end',s:12,c:AM,k:1}):'');
  const b=nar?{x:50,y:330,w:W-70,h:H-380}:{x:400,y:20,w:W-440,h:H-70},p1=[],p2=[];for(let d=0;d<=720;d+=5){const cc=Math.cos(d*RAD);p1.push([d,X1*cc]);p2.push([d,X2*cc])}const ym=Math.max(12,Math.abs(X2)*1.1,Math.abs(X1)*1.1);
  const pl=plot(b,[0,720],[-ym,ym],[{pts:p2,c:AM,w:2},{pts:p1,c:B,w:2.8}],{xt:[0,180,360,540,720],yt:[-10,0,10],xl:'ωt (°)',yl:'÷ F₀/K'});g+=pl.s+dot(pl.X(v.th),pl.Y(X1*c),B);
  return {svg:g,ro:[['Machine amplitude',f(Math.abs(X1),2)+' × F₀/K'],['Absorber amplitude',f(Math.abs(X2),1)+' × F₀/K'],['Without absorber','limited only by damping (25× at ζ = 0.02)']],msg:Math.abs(v.fa-1)<0.005?'<b>Almost zero.</b> Tuned exactly, the absorber swings in anti-phase and its spring pushes on the machine with a force equal and opposite to F₀. The machine stands still; the absorber does all the moving.':`Detuned by ${f(100*(v.fa-1),0)}%: the cancellation is incomplete and the machine moves again.`}}},
{after:1,id:'kdes',title:'Your turn: design the absorber spring',cap:'The machine runs at constant speed, right at its resonance. Choose the absorber spring so that √(kₐ/mₐ) equals the running speed. Then the absorber stroke will be F₀/kₐ.',h:[260,340],
 c:[{k:'ans',l:'Your kₐ',min:10,max:1200,st:0.5,v:300,u:'kN/m'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New machine',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [ma,N,F0]=ABSC[(v.k||0)%ABSC.length],w=N*TAU/60,ka=ma*w*w/1000;const rg=absRig(nar?90:130,20,0,0,0,nar);let g=rg.g;
  const tx=nar?190:320,ty=70;[`Machine runs at ${N} rpm`,`Shaking force F₀ = ${F0} N`,`Absorber mass mₐ = ${ma} kg`].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?13.5:15,k:i<2}));
  let msg='';if(v.chk){const ok=Math.abs(v.ans-ka)<=0.02*ka;msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`ω = ${N} × 2π/60 = ${f(w,1)} rad/s, so kₐ = mₐω² = ${ma} × ${f(w,1)}² = ${f(ka,1)} kN/m. The absorber then swings ${f(F0/(ka*1000)*1000,3)} mm while the machine stays still.`+(!ok&&Math.abs(v.ans-ma*(N/60)**2/1000)<0.05*ma*(N/60)**2/1000?' You used rev/s instead of rad/s.':'')}
  return {svg:g,ro:[['Your kₐ',f(v.ans,1)+' kN/m']],msg}}},
{after:3,id:'band',title:'A bigger absorber, a wider calm band',cap:'Shaded: the speeds where the machine moves less than its static deflection. A heavier absorber widens the band, but adds mass, and at the tuned speed it still has to swing F₀/kₐ, which is 1/μ times the static deflection.',h:[320,380],
 c:[{k:'mu',l:'Mass ratio μ',min:0.02,max:0.5,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const pts=[];let lo=null,hi=null,prev=null;for(let i=0;i<=600;i++){const g=0.5+i/600,x=Math.abs(ab2(g,v.mu,1)[0]);pts.push([g,Math.min(8,x)]);const ok=x<1;if(ok&&prev===false&&lo===null&&g>0.8)lo=g;if(!ok&&prev===true&&lo!==null&&hi===null)hi=g;prev=ok}
  const pl=plot(box(nar,W,H),[0.5,1.5],[0,8],[{pts,c:B,w:2.4},{pts:[[0.5,1],[1.5,1]],c:MU,w:1,dash:1}],{xt:[0.5,0.75,1,1.25,1.5],yt:[0,1,4,8],xl:'r = ω/ωₙ',yl:'X₁ / (F₀/K)'});
  let g=(lo&&hi?P([[pl.X(lo),pl.Y(0)],[pl.X(hi),pl.Y(0)],[pl.X(hi),pl.Y(8)],[pl.X(lo),pl.Y(8)]],TL,0.12,'none',0):'')+pl.s;
  return {svg:g,ro:[['Calm band',lo&&hi?'r = '+f(lo,3)+' to '+f(hi,3):'—'],['Width',lo&&hi?f(hi-lo,3):'—'],['Absorber stroke at r = 1',f(1/v.mu,1)+' × F₀/K']]}}},
{after:5,id:'tmd',title:'A pendulum damper for a tower',cap:'A tall tower sways at 0.2 Hz. A heavy pendulum hung near the top acts as the absorber, and a pendulum is tuned by its length alone: ωₐ = √(g/L). For μ = 0.02, Den Hartog\'s optimum tuning is 1/(1 + μ) of the tower\'s frequency. Find the length.',h:[360,520],
 c:[{k:'L',l:'Pendulum length L',min:1,max:12,st:0.05,v:4,u:'m'}],
 draw:({v,W,H,nar})=>{const fb=0.2,mu=0.02,fa=Math.sqrt(9.81/v.L)/TAU,ratio=fa/fb,fo=1/(1+mu),Lopt=9.81/(TAU*fb*fo)**2;let g='';const bx=nar?W/2-40:200,bw=80,top=30,bot=H-(nar?160:40);
  g+=R(bx,top,bw,bot-top,MU,0.15,INK,1.6);for(let y=top+20;y<bot;y+=22)g+=L(bx+6,y,bx+bw-6,y,'var(--line)',1);const pl=(v.L/12)*(nar?120:160),py=top+14;g+=L(bx+bw/2,py,bx+bw/2+pl*0.25,py+pl,INK,2)+C(bx+bw/2+pl*0.25,py+pl,12,INK,'var(--amber)',1.4)+L(bx-30,bot,bx+bw+30,bot,INK,3);
  g+=A(bx+bw+16,py,bx+bw+16,py+pl,MU,1.2,6)+T(bx+bw+22,py+pl/2,'L',{s:13,i:1});
  const tx=nar?20:420,ty=nar?bot+30:80;['Tower: 0.2 Hz, μ = 0.02','Target ωₐ/ω = 1/(1 + μ) = '+f(fo,3),'Your pendulum: '+f(fa,4)+' Hz, ratio '+f(ratio,3)].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?13.5:15,k:i===2,c:i===2?(Math.abs(ratio-fo)<0.01?TL:RD):INK}));
  return {svg:g,ro:[['Pendulum frequency',f(fa,4)+' Hz'],['Tuning ratio',f(ratio,3)],['Optimum length',Math.abs(ratio-fo)<0.01?f(Lopt,2)+' m':'keep adjusting']],msg:Math.abs(ratio-fo)<0.01?`<b>Tuned.</b> L = g/(2π f_b × 0.980)² = ${f(Lopt,2)} m.`:''}}},
{after:2,id:'notch',title:'A notch and two new peaks',cap:'Main-mass response with (blue) and without (grey dashed) an undamped absorber tuned to r = 1. The motion at r = 1 drops to zero, but two new resonances appear either side. A bigger absorber pushes them further apart.',h:[320,360],
 c:[{k:'mu',l:'Mass ratio μ',min:0.02,max:0.5,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const p0=[],p1=[];for(let i=1;i<=400;i++){const g=0.4+1.2*i/400;p0.push([g,MF(g,0.02)]);p1.push([g,absX(g,v.mu,1,0.0005)])}
  const pl=plot(box(nar,W,H),[0.4,1.6],[0,12],[{pts:p0,c:MU,w:1.8,dash:1},{pts:p1,c:B,w:2.4}],{xt:[0.5,0.75,1,1.25,1.5],yt:[0,4,8,12],xl:'r = ω/ωn',yl:'X₁ / (F₀/k)'});
  const q=1+v.mu/2,s=Math.sqrt(v.mu+v.mu*v.mu/4),lo=Math.sqrt(q-s),hi=Math.sqrt(q+s);
  return {svg:pl.s+L(pl.X(lo),pl.Y(0),pl.X(lo),pl.Y(12),RD,1,D)+L(pl.X(hi),pl.Y(0),pl.X(hi),pl.Y(12),RD,1,D),ro:[['New peaks at r',f(lo,3)+' and '+f(hi,3)],['Spacing',f(hi-lo,3)]]}}},
{after:4,id:'fixed',title:'Den Hartog\'s fixed points',cap:'μ = 0.1, tuned to f = 1/(1+μ). Curves for no damping, light, optimum and very heavy absorber damping all pass through the same two points P and Q (red). The optimum makes the curve flat at both.',h:[320,360],
 c:[{k:'z',l:'Absorber ζ',min:0,max:0.6,st:0.01,v:0.168}],
 draw:({v,W,H,nar})=>{const mu=0.1,fq=1/(1+mu),zs=[0.0005,0.05,0.6],cs=[MU,AM,TL];const ser=zs.map((z,i)=>{const p=[];for(let k=1;k<=300;k++){const g=0.6+0.8*k/300;p.push([g,absX(g,mu,fq,z)])}return{pts:p,c:cs[i],w:1.4,dash:1}});
  const cur=[];for(let k=1;k<=300;k++){const g=0.6+0.8*k/300;cur.push([g,absX(g,mu,fq,v.z)])}ser.push({pts:cur,c:B,w:2.8});
  const pl=plot(box(nar,W,H),[0.6,1.4],[0,12],ser,{xt:[0.6,0.8,1,1.2,1.4],yt:[0,4,8,12],xl:'r',yl:'X₁ / (F₀/k)'});
  const pk=Math.max(...cur.map(p=>p[1]));const hp=Math.sqrt(1+2/mu);
  return {svg:pl.s+L(pl.X(0.6),pl.Y(hp),pl.X(1.4),pl.Y(hp),RD,1,D)+T(pl.X(0.62),pl.Y(hp)-6,'height of P and Q',{c:RD}),ro:[['Worst peak now',f(pk,2)],['Best possible (√(1 + 2/μ))',f(hp,2)],['Optimum ζ',f(Math.sqrt(3*mu/(8*(1+mu)**3)),3)]]}}}];

/* ---------- Strings & beams ---------- */
const BLs=[1.87510,4.69409,7.85476,10.99554],cmode=(n,x)=>{const b=BLs[n-1],s=(Math.cosh(b)+Math.cos(b))/(Math.sinh(b)+Math.sin(b)),k=b*x;return (Math.cosh(k)-Math.cos(k)-s*(Math.sinh(k)-Math.sin(k)))/2};
const CANT=[[0.3,25,3],[0.5,20,5],[0.2,15,2],[1,50,10]];
const fracs={'2':[1,2],'3':[1,3],'4':[1,4],'5':[1,5],'25':[2,5]};
M.modes=[
{after:-1,id:'clang',gate:true,title:'Test your guess',cap:'A cantilever in its first four modes, compared with a string. Step through the modes: the cantilever\'s frequencies race away from the string\'s neat 1, 2, 3, 4.',h:[340,560],
 c:[{k:'n',l:'Mode number',min:1,max:4,st:1,v:2},{k:'th',l:'Phase in the cycle',min:0,max:360,st:10,v:0,u:'°'}],
 draw:({v,W,H,nar})=>{const n=v.n,c=Math.cos(v.th*RAD),x0=nar?30:60,x1=nar?W-30:W/2-30,y0=nar?90:H/2-10,sa=nar?50:70,pts=[];let mx=0;for(let i=0;i<=80;i++)mx=Math.max(mx,Math.abs(cmode(n,i/80)));for(let i=0;i<=80;i++){const x=i/80;pts.push([x0+(x1-x0)*x,y0-cmode(n,x)/mx*sa*c])}
  let g=wl(x0,y0-50,y0+50)+L(x0,y0,x1,y0,MU,1,'stroke-dasharray="4 4"')+PL(pts,B,5);for(let i=1;i<80;i++){const a=cmode(n,(i-1)/80),b=cmode(n,i/80);if(a*b<0)g+=dot(x0+(x1-x0)*(i-0.5)/80,y0,TL,5)}
  const ca=BLs.map(b=>(b/BLs[0])**2),b=nar?{x:50,y:200,w:W-70,h:H-250}:{x:W/2+40,y:20,w:W/2-80,h:H-70},pl=plot(b,[0.5,4.5],[0,65],[{pts:[1,2,3,4].map(i=>[i,i]),c:RD,w:2},{pts:ca.map((y,i)=>[i+1,y]),c:B,w:2.4}],{xt:[1,2,3,4],yt:[0,20,40,60],xl:'mode n',yl:'fₙ / f₁'});
  g+=pl.s+dot(pl.X(n),pl.Y(ca[n-1]),B)+dot(pl.X(n),pl.Y(n),RD)+T(pl.X(4)-6,pl.Y(4)-10,'string',{a:'end',c:RD,s:12,k:1})+T(pl.X(3.6),pl.Y(50),'cantilever',{a:'end',c:B,s:12,k:1});
  return {svg:g,ro:[['Cantilever fₙ/f₁',f(ca[n-1],2)],['String fₙ/f₁',String(n)],['βₙL',f(BLs[n-1],3)]],msg:'<b>About 6.3 times.</b> Beam frequencies go with (βₙL)²: (4.694/1.875)² = 6.27. The overtones are not whole-number multiples, so a struck bar clangs instead of ringing a clean note.'}}},
{after:0,id:'pulse',title:'A pulse runs and reflects',cap:'Flick a 1 m string. The bump travels at c = √(T/μ), and at the fixed end it comes back upside down. Tighter or lighter strings carry it faster.',h:[280,340],
 c:[{k:'T',l:'Tension T',min:10,max:500,st:10,v:100,u:'N'},{k:'mu',l:'Mass per length μ',min:1,max:50,st:1,v:10,u:'g/m'},{k:'s',l:'Distance travelled',min:0,max:1.6,st:0.02,v:0.5,u:'× L'}],
 draw:({v,W,H,nar})=>{const c=Math.sqrt(v.T/(v.mu/1000)),gs=x=>Math.exp(-(((x)/0.05)**2)),x0=0.15,pts=[];for(let i=0;i<=300;i++){const x=i/300;pts.push([x,gs(x-x0-v.s)-gs(2-x-x0-v.s)])}
  const pl=plot(box(nar,W,H),[0,1],[-1.2,1.2],[{pts,c:B,w:3}],{xt:[0,0.5,1],yt:[-1,0,1],xl:'x (m)',yl:'y'});
  return {svg:pl.s+L(pl.X(1),pl.Y(-1.2),pl.X(1),pl.Y(1.2),INK,3)+L(pl.X(0),pl.Y(-1.2),pl.X(0),pl.Y(1.2),INK,3),ro:[['Wave speed c',f(c,1)+' m/s'],['Time elapsed',f(v.s/c*1000,2)+' ms'],['Fundamental c/2L',f(c/2,1)+' Hz']]}}},
{after:2,id:'touch',title:'Touch a node, play a harmonic',cap:'Pluck an open string and touch it lightly at one point. Only the modes with a node there survive; the rest are damped by your finger. Guitarists call these natural harmonics.',h:[300,420],
 c:[{k:'p',l:'Touch at',opts:[['2','L/2'],['3','L/3'],['4','L/4'],['5','L/5'],['25','2L/5']],v:'3'}],
 draw:({v,W,H,nar})=>{const [a,b]=fracs[v.p],xa=a/b,alive=[];for(let n=1;n<=10;n++)alive.push(Math.abs(Math.sin(n*Math.PI*xa))<1e-6);const first=alive.indexOf(true)+1;let g='';const x0=nar?30:60,x1=nar?W-30:W-60,y0=70,sa=34;
  const pts=[];for(let i=0;i<=200;i++){const x=i/200;pts.push([x0+(x1-x0)*x,y0-Math.sin(first*Math.PI*x)*sa])}g+=L(x0,y0-40,x0,y0+40,INK,3)+L(x1,y0-40,x1,y0+40,INK,3)+L(x0,y0,x1,y0,MU,1,'stroke-dasharray="4 4"')+PL(pts,B,3)+C(x0+(x1-x0)*xa,y0-44,7,RD,'var(--red)')+L(x0+(x1-x0)*xa,y0-37,x0+(x1-x0)*xa,y0-4,RD,1.6)+T(x0+(x1-x0)*xa,y0-56,'finger',{a:'middle',s:12,c:RD,k:1});
  const bb={x:nar?50:90,y:150,w:(nar?W-70:W-150),h:H-200},pl=plot(bb,[0.5,10.5],[0,1.1],[],{xt:[1,2,3,4,5,6,7,8,9,10],yt:[],xl:'harmonic n',yl:'survives?'});let gb='';alive.forEach((ok,i)=>{const bw=Math.min(22,bb.w/30);gb+=R(pl.X(i+1)-bw,pl.Y(ok?1:0.12),2*bw,pl.Y(0)-pl.Y(ok?1:0.12),ok?TL:MU,ok?0.6:0.2,ok?TL:MU,1)});
  return {svg:g+pl.s+gb,ro:[['Lowest surviving mode',String(first)],['Pitch',first+' × fundamental']],msg:`Touching at ${a===1?'':a}L/${b} leaves only harmonics ${first}, ${2*first}, ${3*first}… The note jumps to ${first} times the open-string pitch.`}}},
{after:4,id:'cantf',title:'Your turn: frequency of a steel strip',cap:'A steel strip (E = 200 GPa, ρ = 7850 kg/m³) clamped as a cantilever, bending through its thickness h. Work out I = bh³/12 and m = ρbh, then f₁ = (1.875²/2π)√(EI/mL⁴). Set your answer and check.',h:[250,330],
 c:[{k:'ans',l:'Your f₁',min:0,max:50,st:0.05,v:10,u:'Hz'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New strip',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [Lb,bm,hm]=CANT[(v.k||0)%CANT.length],I=bm*hm**3/12*1e-12,m=7850*bm*hm*1e-6,EI=200e9*I,f1=BLs[0]**2/TAU*Math.sqrt(EI/(m*Lb**4));let g='';const x0=nar?40:70,x1=nar?250:340,y0=90;
  g+=wl(x0,y0-36,y0+36)+R(x0,y0-Math.max(3,hm),x1-x0,2*Math.max(3,hm),B,0.35,B,1.4)+T((x0+x1)/2,y0+30,'L = '+Lb+' m',{a:'middle',s:13});const tx=nar?20:420;g+=T(tx,nar?160:80,'b = '+bm+' mm, h = '+hm+' mm',{s:15,k:1});
  let msg='';if(v.chk){const ok=Math.abs(v.ans-f1)<=Math.max(0.1,0.03*f1),fw=BLs[0]**2/TAU*Math.sqrt(200e9*hm*bm**3/12*1e-12/(m*Lb**4));msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`I = ${bm} × ${hm}³/12 = ${f(I*1e12,1)} mm⁴, EI = ${f(EI,2)} N·m², m = ${f(m,3)} kg/m, f₁ = 0.5596 × √(${f(EI,2)}/(${f(m,3)} × ${Lb}⁴)) = ${f(f1,2)} Hz.`+(!ok&&Math.abs(v.ans-fw)<0.05*fw?' You bent it the stiff way (h and b swapped).':'')+(!ok&&Math.abs(v.ans-f1*TAU)<0.05*f1*TAU?' That is ω in rad/s.':'')}
  return {svg:g,ro:[['Your answer',f(v.ans,2)+' Hz']],msg}}},
{after:5,id:'sensor',title:'Where to put the accelerometer',cap:'One sensor on a cantilever. How strongly each of the first four modes shows up depends on where it sits: at a node a mode is invisible. Slide the sensor and watch the bars. The tip sees every mode; that is why it is a favourite spot.',h:[320,520],
 c:[{k:'x',l:'Sensor position x/L',min:0.05,max:1,st:0.01,v:0.78}],
 draw:({v,W,H,nar})=>{let g='';const x0=nar?40:70,x1=nar?W-30:W/2-30,y0=40,dy=nar?40:52,cs=[B,TL,AM,RD];for(let n=1;n<=4;n++){const yc=y0+(n-1)*dy+18,pts=[];let mx=0;for(let i=0;i<=80;i++)mx=Math.max(mx,Math.abs(cmode(n,i/80)));for(let i=0;i<=80;i++){const x=i/80;pts.push([x0+(x1-x0)*x,yc-cmode(n,x)/mx*(dy*0.38)])}g+=L(x0,yc,x1,yc,'var(--line)',1)+PL(pts,cs[n-1],2)+T(x0-14,yc+4,String(n),{a:'end',s:12,c:cs[n-1],k:1})}
  const sx=x0+(x1-x0)*v.x;g+=L(sx,y0-6,sx,y0+4*dy+4,RD,1.6,'stroke-dasharray="4 4"')+R(sx-7,y0-18,14,12,RD,0.8,RD,1)+wl(x0,y0,y0+4*dy);
  const amps=[1,2,3,4].map(n=>{let mx=0;for(let i=0;i<=200;i++)mx=Math.max(mx,Math.abs(cmode(n,i/200)));return Math.abs(cmode(n,v.x))/mx});
  const b=nar?{x:50,y:4*dy+70,w:W-70,h:H-4*dy-120}:{x:W/2+40,y:20,w:W/2-80,h:H-70},pl=plot(b,[0.5,4.5],[0,1.05],[],{xt:[1,2,3,4],yt:[0,0.5,1],xl:'mode',yl:'relative signal'});let gb='';amps.forEach((a,i)=>{const bw=Math.min(26,b.w/12);gb+=R(pl.X(i+1)-bw,pl.Y(a),2*bw,pl.Y(0)-pl.Y(a),cs[i],0.55,cs[i],1)});
  const weak=amps.map((a,i)=>[a,i+1]).filter(p=>p[0]<0.1).map(p=>p[1]);
  return {svg:g+pl.s+gb,ro:[['Signal, modes 1–4',amps.map(a=>f(a,2)).join(', ')]],msg:weak.length?`<b>Blind spot:</b> mode ${weak.join(' and ')} is almost invisible here (near a node). Move the sensor, or add a second one.`:''}}},
{after:6,id:'scale',title:'What changes the pitch?',cap:'Scale the length, the stiffness (tension for a string, EI for a beam) and the mass per length, and compare the new fundamental with the old. Strings go as (1/L)√(T/μ); beams as (1/L²)√(EI/m).',h:[300,360],
 c:[{k:'sys',l:'System',opts:[['s','String'],['b','Beam']],v:'b'},{k:'L',l:'Length ×',min:0.5,max:2,st:0.05,v:0.5},{k:'K',l:'Stiffness ×',min:0.25,max:4,st:0.05,v:1},{k:'m',l:'Mass per length ×',min:0.25,max:4,st:0.05,v:1}],
 draw:({v,W,H,nar})=>{const fr=(v.sys==='s'?1/v.L:1/(v.L*v.L))*Math.sqrt(v.K/v.m);const b={x:nar?60:140,y:30,w:(nar?W-90:W-300),h:H-100},mx=Math.max(4,fr*1.1);let g='';
  [['before',1,MU],['after',fr,v.sys==='s'?B:TL]].forEach(([n,val,c],i)=>{const y=b.y+20+i*70;g+=T(b.x-10,y+22,n,{a:'end',k:1,s:14})+R(b.x,y,b.w*val/mx,36,c,0.5,c,1.2)+T(b.x+b.w*val/mx+8,y+24,f(val,2)+' × f₁',{s:14,k:1})});
  return {svg:g,ro:[['New fundamental',f(fr,3)+' × old'],['Rule',v.sys==='s'?'f ∝ (1/L)√(T/μ)':'f ∝ (1/L²)√(EI/m)']],msg:v.sys==='b'&&Math.abs(v.L-0.5)<0.01&&v.K===1&&v.m===1?'Halving a beam\'s length quadruples its frequency; for a string it would only double.':''}}},
{after:1,id:'standing',title:'Two travelling waves make a standing wave',cap:'Dashed: identical waves running left and right. Solid: their sum. It never travels: some points (nodes) stay still forever while the loops between them swell and shrink.',h:[300,340],
 c:[{k:'t',l:'Time',min:0,max:100,st:1,v:12,u:'%'},{k:'n',l:'Mode',min:1,max:4,st:1,v:2}],
 draw:({v,W,H,nar})=>{const k=v.n*Math.PI,wt=v.t/100*TAU,p1=[],p2=[],ps=[];for(let i=0;i<=200;i++){const x=i/200;p1.push([x,0.5*Math.sin(k*x-wt)]);p2.push([x,0.5*Math.sin(k*x+wt)]);ps.push([x,Math.sin(k*x)*Math.cos(wt)])}
  const pl=plot(box(nar,W,H),[0,1],[-1.15,1.15],[{pts:p1,c:RD,w:1.4,dash:1},{pts:p2,c:AM,w:1.4,dash:1},{pts:ps,c:B,w:3}],{xt:[0,0.5,1],xl:'x / L'});
  let g=pl.s;for(let j=0;j<=v.n;j++)g+=dot(pl.X(j/v.n),pl.Y(0),TL,5);
  return {svg:g,ro:[['Nodes inside the span',String(v.n-1)],['Wavelength',f(2/v.n,3)+' L']]}}},
{after:3,id:'ladder',title:'Strings ring in harmony; beams don\'t',cap:'Natural frequencies relative to the fundamental for the first five modes. A string\'s are whole-number multiples (musical); a simply supported beam\'s go as n²; a cantilever\'s are spaced even more irregularly.',h:[320,360],
 c:[],
 draw:({v,W,H,nar})=>{const st=[1,2,3,4,5],ss=[1,4,9,16,25],ca=[1,6.267,17.547,34.386,56.84];const b=box(nar,W,H);
  const pl=plot(b,[0.5,5.5],[0,60],[{pts:st.map((y,i)=>[i+1,y]),c:B,w:2.4},{pts:ss.map((y,i)=>[i+1,y]),c:RD,w:2.4},{pts:ca.map((y,i)=>[i+1,y]),c:TL,w:2.4}],{xt:[1,2,3,4,5],yt:[0,20,40,60],xl:'mode n',yl:'fₙ / f₁'});
  let g=pl.s;[[st,B],[ss,RD],[ca,TL]].forEach(([a,c])=>a.forEach((y,i)=>g+=dot(pl.X(i+1),pl.Y(y),c,4)));g+=T(pl.X(5)-4,pl.Y(5)-10,'string',{c:B,k:1,a:'end'})+T(pl.X(5)-4,pl.Y(25)-10,'SS beam',{c:RD,k:1,a:'end'})+T(pl.X(4.6),pl.Y(50),'cantilever',{c:TL,k:1,a:'end'});
  return {svg:g,ro:[['Cantilever f₂/f₁','6.27'],['SS beam f₂/f₁','4'],['String f₂/f₁','2']]}}}];

/* ---------- FFT ---------- */
const dft=x=>{const N=x.length,out=[];for(let k=0;k<=N/2;k++){let re=0,im=0;for(let n=0;n<N;n++){re+=x[n]*Math.cos(TAU*k*n/N);im-=x[n]*Math.sin(TAU*k*n/N)}out.push(2*Math.hypot(re,im)/N)}return out};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
const gauss=r=>Math.sqrt(-2*Math.log(r()+1e-12))*Math.cos(TAU*r());
const FSC=[[50,0.5],[200,1],[1000,0.25],[20,0.1]];
const dftH=(x,fs)=>{const N=x.length,w=x.map((v,n)=>v*0.5*(1-Math.cos(TAU*n/N))),out=[];for(let k=0;k<=N/2;k++){let re=0,im=0;for(let n=0;n<N;n++){re+=w[n]*Math.cos(TAU*k*n/N);im-=w[n]*Math.sin(TAU*k*n/N)}out.push([k*fs/N,4*Math.hypot(re,im)/N])}return out};
M.fft=[
{after:-1,id:'fold',gate:true,title:'Test your guess',cap:'A vibration sampled 200 times a second. Top: the true signal (grey), the samples (red) and the wave the analyser reconstructs (blue). Bottom: the frequency axis folds like paper at the Nyquist frequency, 100 Hz.',h:[380,600],
 c:[{k:'fq',l:'True frequency',min:5,max:195,st:5,v:130,u:'Hz'}],
 draw:({v,W,H,nar})=>{const fs=200,fa=v.fq<=100?v.fq:fs-v.fq,sg=v.fq<=100?1:-1,Tm=0.05,p1=[],p2=[];let smax=0;for(let n=0;n<40;n++)smax=Math.max(smax,Math.abs(Math.sin(TAU*v.fq*n/fs)));const zero=smax<1e-6;for(let i=0;i<=800;i++){const t=Tm*i/800;p1.push([t,Math.sin(TAU*v.fq*t)]);p2.push([t,sg*Math.sin(TAU*fa*t)])}
  const b1=nar?{x:50,y:20,w:W-70,h:(H-170)*0.55}:{x:80,y:20,w:W-140,h:H-190},pl=plot(b1,[0,Tm],[-1.2,1.2],zero?[{pts:p1,c:MU,w:1.2}]:[{pts:p1,c:MU,w:1.2},{pts:p2,c:B,w:2.4}],{xt:[0,0.025,0.05],xl:'t (s)'});let g=pl.s;for(let n=0;n/fs<=Tm;n++){const t=n/fs;g+=dot(pl.X(t),pl.Y(Math.sin(TAU*v.fq*t)),RD,4)}
  const y=b1.y+b1.h+(nar?80:85),x0=nar?40:100,x1=nar?W-30:W-80,X=fq=>x0+(x1-x0)*fq/200;g+=L(x0,y,x1,y,INK,2)+P([[X(100),y-14],[X(200),y-14],[X(200),y+14],[X(100),y+14]],RD,0.08,'none',0)+L(X(100),y-24,X(100),y+24,RD,2,'stroke-dasharray="4 4"');
  [0,50,100,150,200].forEach(t=>g+=L(X(t),y-5,X(t),y+5,INK,1.4)+T(X(t),y+22,String(t),{a:'middle',s:12}));g+=T(X(100),y-30,'Nyquist 100 Hz',{a:'middle',s:12,c:RD,k:1})+dot(X(v.fq),y,MU,6);
  if(v.fq>100)g+=`<path d="M${X(v.fq)},${y-8} Q${X(100)},${y-92} ${X(fa)},${y-8}" style="fill:none;stroke:var(--blue);stroke-width:2"/>`+dot(X(fa),y,B,6);
  if(zero)return {svg:g,ro:[['True',v.fq+' Hz'],['Analyser shows','no tone']],msg:'<b>Nothing to see.</b> Exactly at Nyquist, every sample lands on a zero crossing. The original signal is 100 Hz, but these samples contain no detectable tone. With a different phase the samples would alternate up and down, but even then the amplitude and phase could not be recovered separately. Try 95 or 105 Hz.'};
  return {svg:g,ro:[['True',v.fq+' Hz'],['Analyser shows',fa+' Hz']],msg:v.fq>100?`<b>At ${fa} Hz.</b> Above Nyquist the frequency folds back: 200 − ${v.fq} = ${fa} Hz. The samples (red) fit the slow blue wave perfectly, so after sampling there is no way to tell. Only an anti-alias filter <i>before</i> sampling prevents it.`:'Below Nyquist: reported correctly.'}}},
{after:0,id:'build',title:'Building a square wave from sines',cap:'A square wave is the sum of odd harmonics, 1, 3, 5, 7…, with amplitudes 1, 1/3, 1/5, 1/7… Add terms and the sum hugs the square more closely, except for a stubborn 9% overshoot at each jump (the Gibbs phenomenon).',h:[320,560],
 c:[{k:'n',l:'Number of sine terms',min:1,max:25,st:1,v:3}],
 draw:({v,W,H,nar})=>{const sq=[],sm=[];for(let i=0;i<=600;i++){const t=2*i/600;sq.push([t,Math.sign(Math.sin(Math.PI*t))||0]);let s=0;for(let k=0;k<v.n;k++){const h=2*k+1;s+=4/Math.PI*Math.sin(h*Math.PI*t)/h}sm.push([t,s])}
  const b1=nar?{x:50,y:20,w:W-70,h:(H-120)*0.55}:{x:70,y:20,w:W*0.6-100,h:H-70},b2=nar?{x:50,y:(H-120)*0.55+80,w:W-70,h:(H-120)*0.45}:{x:W*0.6+30,y:20,w:W*0.4-60,h:H-70};
  const p1=plot(b1,[0,2],[-1.4,1.4],[{pts:sq,c:MU,w:1.4,dash:1},{pts:sm,c:B,w:2.2}],{xt:[0,1,2],yt:[-1,0,1],xl:'cycles'});const hm=2*v.n-1,p2=plot(b2,[0,Math.max(10,hm+1)],[0,1.4],[],{xt:[1,3,5,7,9].filter(x=>x<=Math.max(10,hm+1)),yt:[0,0.5,1],xl:'harmonic',yl:'amplitude'});let gb='';
  for(let k=0;k<v.n;k++){const h=2*k+1,a=4/Math.PI/h,bw=Math.max(2,Math.min(8,b2.w/(Math.max(10,hm+1))/2.5));gb+=R(p2.X(h)-bw,p2.Y(a),2*bw,p2.Y(0)-p2.Y(a),TL,0.6,TL,1)}
  const os=Math.max(...sm.map(p=>p[1]));return {svg:p1.s+p2.s+gb,ro:[['Highest harmonic',String(hm)],['Peak of the sum',f(os,3)+' (square = 1)']]}}},
{after:2,id:'fsc',title:'Your turn: set up the logger',cap:'Choose a sampling rate and record length for the job. Rules: fs must exceed 2 × f_max, and in practice should be at least 2.5 × f_max to leave room for the anti-alias filter; the resolution 1/T must be no coarser than the spacing you need.',h:[250,330],
 c:[{k:'fs',l:'Sampling rate fs',min:10,max:5000,st:10,v:100,u:'Hz'},{k:'T',l:'Record length T',min:0.5,max:20,st:0.5,v:1,u:'s'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New job',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [fm,df]=FSC[(v.k||0)%FSC.length];let g='';const tx=nar?20:60;['Highest frequency of interest: '+fm+' Hz','Need to separate peaks '+df+' Hz apart'].forEach((l,i)=>g+=T(tx,60+i*30,l,{s:nar?14:16,k:1}));
  const ny=v.fs/2,res=1/v.T,okF=v.fs>=2.5*fm,okT=res<=df+1e-9;g+=T(tx,140,'Nyquist '+f(ny,0)+' Hz, resolution '+f(res,3)+' Hz, '+f(v.fs*v.T,0)+' samples',{s:nar?13:15,c:okF&&okT?TL:RD,k:1});
  let msg='';if(v.chk){msg=(okF&&okT?'<b>Good set-up.</b> ':'<b>Not yet.</b> ')+(v.fs<=2*fm?`fs = ${v.fs} Hz is below 2 × ${fm} = ${2*fm} Hz: the top frequencies will alias. `:!okF?`fs = ${v.fs} Hz passes Nyquist but leaves no room for the filter; use at least ${2.5*fm} Hz. `:`fs ≥ ${2.5*fm} Hz ✓. `)+(okT?`T ≥ 1/${df} = ${f(1/df,1)} s ✓.`:`T must be at least 1/${df} = ${f(1/df,1)} s to separate the peaks.`)+(okF&&okT&&v.fs>20*fm?' (Much faster than needed: more data, no better resolution.)':'')}
  return {svg:g,ro:[['Nyquist',f(ny,0)+' Hz'],['Resolution Δf',f(res,3)+' Hz']],msg}}},
{after:4,id:'res',title:'Record longer to split close peaks',cap:'Two equal tones at 10 Hz and 11 Hz, sampled at 50 Hz, Hann window. The record length sets the bin spacing, 1/T. Too short and they merge into one lump; long enough and a clear dip appears between them.',h:[300,360],
 c:[{k:'T',l:'Record length T',min:0.5,max:8,st:0.25,v:1}],
 draw:({v,W,H,nar})=>{const fs=50,N=Math.round(fs*v.T),x=[];for(let n=0;n<N;n++){const t=n/fs;x.push(Math.sin(TAU*10*t)+Math.sin(TAU*11*t+0.7))}const sp=dftH(x,fs).filter(p=>p[0]>=5&&p[0]<=16);
  const pl=plot(box(nar,W,H),[5,16],[0,1.3],[{pts:sp,c:B,w:2.4}],{xt:[6,8,10,11,12,14,16],yt:[0,0.5,1],xl:'frequency (Hz)',yl:'amplitude'});let g=pl.s;sp.forEach(p=>g+=dot(pl.X(p[0]),pl.Y(Math.min(1.3,p[1])),B,2.5));
  const near=f0=>sp.reduce((a,b)=>Math.abs(b[0]-f0)<Math.abs(a[0]-f0)?b:a);const p10=near(10)[1],p11=near(11)[1],mid=near(10.5)[1],ok=mid<0.8*Math.min(p10,p11)&&near(10.5)[0]!==near(10)[0];
  return {svg:g,ro:[['Bin spacing 1/T',f(1/v.T,3)+' Hz'],['Peaks resolved?',ok?'yes':'no, one lump']],msg:ok?'':'Bins are too coarse for a 1 Hz gap (and the Hann window widens each peak by about two bins). Try T ≥ 3 s.'}}},
{after:6,id:'avg',title:'Pulling a tone out of noise',cap:'A weak 12 Hz vibration (amplitude 0.4) buried in random noise three times bigger. One spectrum is a ragged mess. Average many spectra from fresh records: the noise floor smooths out to a flat level, and the true peak stands clear.',h:[320,560],
 c:[{k:'n',l:'Number of averages',min:1,max:64,st:1,v:1}],
 draw:({v,W,H,nar})=>{const fs=64,N=128,r=rng(7);let acc=null,last=null;for(let a=0;a<v.n;a++){const x=[],ph0=r()*TAU;for(let n=0;n<N;n++)x.push(0.4*Math.sin(TAU*12*n/fs+ph0)+1.2*gauss(r));const sp=dftH(x,fs);last=x;acc=acc?acc.map((p,i)=>[p[0],p[1]+sp[i][1]]):sp}acc=acc.map(p=>[p[0],p[1]/v.n]);
  const b1=nar?{x:50,y:20,w:W-70,h:(H-120)*0.35}:{x:70,y:20,w:W*0.4-90,h:H-70},b2=nar?{x:50,y:(H-120)*0.35+80,w:W-70,h:(H-120)*0.65}:{x:W*0.4+30,y:20,w:W*0.6-70,h:H-70};
  const p1=plot(b1,[0,N/fs],[-4,4],[{pts:last.map((y,i)=>[i/fs,y]),c:MU,w:1}],{xt:[0,1,2],yt:[0],xl:'t (s)'}),ym=Math.max(...acc.map(p=>p[1]))*1.15,p2=plot(b2,[0,32],[0,ym],[{pts:acc,c:B,w:2}],{xt:[0,8,12,16,24,32],yt:[0],xl:'frequency (Hz)',yl:'avg amplitude'});
  const pk=acc.reduce((a,b)=>Math.abs(b[0]-12)<Math.abs(a[0]-12)?b:a)[1],fl=acc.filter(p=>Math.abs(p[0]-12)>2),mean=fl.reduce((s,p)=>s+p[1],0)/fl.length,mxn=Math.max(...fl.map(p=>p[1]));
  return {svg:p1.s+p2.s+dot(p2.X(12),p2.Y(pk),RD),ro:[['Peak ÷ average noise',f(pk/mean,2)],['Peak ÷ tallest noise spike',f(pk/mxn,2)]],msg:pk>1.5*mxn?'<b>Found it.</b> Averaging does not lower the noise level, it makes it smooth, so a real peak stands out from it.':''}}},
{after:3,id:'alias',title:'Seeing aliasing',cap:'Grey: the real vibration. Red dots: the samples. Blue dashed: the slowest sine that passes through the same dots, which is what the analyser reports. Push the signal past fs/2 and the blue wave slows down.',h:[300,340],
 c:[{k:'fq',l:'Signal',min:1,max:45,st:0.5,v:18,u:'Hz'},{k:'fs',l:'Sampling rate',min:10,max:100,st:1,v:24,u:'Hz'}],
 draw:({v,W,H,nar})=>{let fa=v.fq%v.fs;if(fa>v.fs/2)fa=v.fs-fa;const sg=(v.fq%v.fs)>v.fs/2?-1:1;const Tm=0.5,p1=[],p2=[],dots=[];for(let i=0;i<=600;i++){const t=Tm*i/600;p1.push([t,Math.sin(TAU*v.fq*t)]);p2.push([t,sg*Math.sin(TAU*fa*t)])}
  let smax=0;for(let n=0;n*1/v.fs<=Tm;n++)smax=Math.max(smax,Math.abs(Math.sin(TAU*v.fq*n/v.fs)));const zero=smax<1e-6;
  const pl=plot(box(nar,W,H),[0,Tm],[-1.2,1.2],zero?[{pts:p1,c:MU,w:1.2}]:[{pts:p1,c:MU,w:1.2},{pts:p2,c:B,w:2.4,dash:1}],{xt:[0,0.25,0.5],xl:'t (s)'});let g=pl.s;
  for(let n=0;n*1/v.fs<=Tm;n++){const t=n/v.fs;g+=dot(pl.X(t),pl.Y(Math.sin(TAU*v.fq*t)),RD,4)}
  if(zero)return {svg:g,ro:[['Nyquist fs/2',f(v.fs/2,1)+' Hz'],['Reported frequency','none'],['Status','NO TONE']],msg:v.fq%v.fs===0?'Sampled exactly once per cycle (or a whole number of times), every sample catches the wave at the same point, here zero. The analyser sees a flat line.':'Exactly at fs/2, every sample lands on a zero crossing: no tone is detectable. Nudge either slider.'};
  return {svg:g,ro:[['Nyquist fs/2',f(v.fs/2,1)+' Hz'],['Reported frequency',f(fa,2)+' Hz'],['Status',v.fq<v.fs/2?'correct':'ALIASED']]}}},
{after:5,id:'leak',title:'Leakage and the window',cap:'A 64-sample record of a pure tone. With a whole number of cycles the spectrum is one clean line. Make it 8.5 cycles and the energy leaks into neighbouring bins; a Hann window tames the leakage at the cost of a slightly wider peak.',h:[340,560],
 c:[{k:'cyc',l:'Cycles in record',min:6,max:10,st:0.1,v:8.5},{k:'w',l:'Window',opts:[['rect','Rectangular'],['hann','Hann']],v:'rect'}],
 draw:({v,W,H,nar})=>{const N=64,x=[];for(let n=0;n<N;n++){const w=v.w==='hann'?0.5*(1-Math.cos(TAU*n/N)):1;x.push(w*Math.sin(TAU*v.cyc*n/N))}const X=dft(x).map(a=>v.w==='hann'?a*2:a);
  const b1=nar?{x:50,y:20,w:W-70,h:(H-100)/2}:{x:60,y:20,w:W/2-90,h:H-70},b2=nar?{x:50,y:(H-100)/2+70,w:W-70,h:(H-100)/2}:{x:W/2+40,y:20,w:W/2-80,h:H-70};
  const p1=plot(b1,[0,63],[-1.1,1.1],[{pts:x.map((y,i)=>[i,y]),c:B,w:1.8}],{xt:[0,32,63],xl:'sample'});
  const p2=plot(b2,[0,20],[0,1.1],[],{xt:[0,5,10,15,20],yt:[0,0.5,1],xl:'bin',yl:'amplitude'});let g=p1.s+p2.s;
  for(let k=0;k<=20;k++)g+=R(p2.X(k)-5,p2.Y(Math.min(1.1,X[k])),10,p2.Y(0)-p2.Y(Math.min(1.1,X[k])),k===Math.round(v.cyc)?RD:B,0.7,k===Math.round(v.cyc)?RD:B,0.5);
  const pk=Math.max(...X);const spread=X.filter(a=>a>0.05*pk).length;
  return {svg:g,ro:[['Peak amplitude (true 1.0)',f(pk,3)],['Bins above 5% of peak',String(spread)]]}}}];
}
