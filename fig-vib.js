/* Purpose-built figures: Vibrations */
{
const M=FB.MINI,S=FB.SV,{L,A,T,P,PL,C,R,f,plot,dot,D}=S,RAD=Math.PI/180,TAU=2*Math.PI;
const B='var(--blue)',RD='var(--red)',TL='var(--teal)',AM='var(--amber)',INK='var(--ink)',MU='var(--mut)';
const MF=(r,z)=>1/Math.sqrt((1-r*r)**2+(2*z*r)**2),TR=(r,z)=>Math.sqrt(1+(2*z*r)**2)*MF(r,z);
const box=(nar,W,H)=>({x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70});
const free=(z,t)=>{if(z<1){const wd=Math.sqrt(1-z*z);return Math.exp(-z*t)*(Math.cos(wd*t)+z/wd*Math.sin(wd*t))}if(z===1)return Math.exp(-t)*(1+t);const s=Math.sqrt(z*z-1),r1=-z+s,r2=-z-s;return (r2*Math.exp(r1*t)-r1*Math.exp(r2*t))/(r2-r1)};

/* ---------- Free vibration ---------- */
M.sdof=[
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
M.forced=[
{after:3,id:'lag',title:'Force and response in time',cap:'Red: the force. Blue: the steady-state motion. Below resonance they move together; at resonance the motion lags by a quarter cycle; far above, it moves opposite to the force.',h:[300,340],
 c:[{k:'r',l:'r = ω/ωn',min:0.1,max:3,st:0.05,v:0.8},{k:'z',l:'ζ',min:0.02,max:0.6,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const mf=MF(v.r,v.z),ph=Math.atan2(2*v.z*v.r,1-v.r*v.r),p1=[],p2=[],mx=Math.max(1,mf);for(let i=0;i<=300;i++){const t=i/300*3*TAU;p1.push([t/TAU,Math.cos(t)]);p2.push([t/TAU,mf*Math.cos(t-ph)/mx])}
  const pl=plot(box(nar,W,H),[0,3],[-1.1,1.1],[{pts:p1,c:RD,w:2.2},{pts:p2,c:B,w:2.6}],{xt:[0,1,2,3],xl:'cycles',yl:'(scaled)'});
  return {svg:pl.s,ro:[['Magnification',f(mf,3)],['Phase lag',f(ph/RAD,1)+'°']]}}},
{after:5,id:'trans',title:'The isolation map',cap:'Transmissibility for several damping ratios. Every curve passes through T = 1 at r = √2; to the right (shaded) is isolation. Notice that above √2, more damping means more transmission.',h:[320,360],
 c:[{k:'r',l:'r',min:0.1,max:4,st:0.05,v:3},{k:'z',l:'ζ',min:0.02,max:0.5,st:0.01,v:0.1}],
 draw:({v,W,H,nar})=>{const b=box(nar,W,H),zs=[0.05,0.1,0.25,0.5],cs=[RD,AM,TL,B];const ser=zs.map((z,i)=>{const p=[];for(let k=0;k<=200;k++){const r=0.02+3.98*k/200;p.push([r,TR(r,z)])}return{pts:p,c:cs[i],w:1.8}});
  const pl=plot(b,[0,4],[0,5],ser,{xt:[0,1,Math.SQRT2,2,3,4],xf:t=>t===Math.SQRT2?'√2':String(t),yt:[0,1,2,3,4,5],xl:'r',yl:'T'});
  let g=P([[pl.X(Math.SQRT2),pl.Y(0)],[pl.X(4),pl.Y(0)],[pl.X(4),pl.Y(1)],[pl.X(Math.SQRT2),pl.Y(1)]],TL,0.12,'none',0)+pl.s+L(pl.X(0),pl.Y(1),pl.X(4),pl.Y(1),MU,1,D);
  g+=T(pl.X(1.25),pl.Y(4.6),'peaks: ζ = 0.05, 0.1, 0.2, 0.5',{k:1});
  const tv=TR(v.r,v.z);g+=dot(pl.X(v.r),pl.Y(Math.min(5,tv)));
  return {svg:g,ro:[['Transmissibility',f(tv,3)],['Isolation',v.r>Math.SQRT2?f(100*(1-tv),1)+'%':'none (amplified)']]}}}];

/* ---------- Rayleigh ---------- */
M.rayleigh=[
{after:0,id:'slosh',title:'Energy sloshes back and forth',cap:'A mass on a spring, undamped. Kinetic (teal) and potential (blue) energy trade places twice per cycle; their sum never changes. Rayleigh\'s method only needs the two peaks.',h:[300,340],
 c:[{k:'t',l:'Time',min:0,max:100,st:1,v:15,u:'% of 2 cycles'}],
 draw:({v,W,H,nar})=>{const ph=v.t/100*2*TAU,x=Math.cos(ph);let g='';const mx=nar?60:120,cy=H/2,sx=nar?40:60;
  g+=S.wall(30,cy-40,cy+40,-1);let zz=[[30,cy]];const xm=mx+80+x*sx;for(let i=1;i<12;i++)zz.push([30+(xm-30)*i/12,cy+(i%2?-12:12)]);zz.push([xm,cy]);g+=PL(zz,INK,2)+R(xm,cy-25,50,50,AM,0.4,INK);
  const b=nar?{x:60,y:H*0.45,w:W-80,h:H*0.45}:{x:360,y:20,w:W-420,h:H-70},pe=[],ke=[];for(let i=0;i<=100;i++){const p=i/100*2*TAU;pe.push([i,Math.cos(p)**2]);ke.push([i,Math.sin(p)**2])}
  const pl=plot(b,[0,100],[0,1.1],[{pts:pe,c:B,w:2.2},{pts:ke,c:TL,w:2.2},{pts:[[0,1],[100,1]],c:MU,w:1.4,dash:1}],{xl:'time',yl:'energy'});
  g+=pl.s+dot(pl.X(v.t),pl.Y(x*x),B)+dot(pl.X(v.t),pl.Y(1-x*x),TL);if(nar)g='';if(nar){g+=pl.s+dot(pl.X(v.t),pl.Y(x*x),B)+dot(pl.X(v.t),pl.Y(1-x*x),TL);g+=S.wall(30,40,100,-1);let z2=[[30,70]];const xm2=150+x*sx;for(let i=1;i<12;i++)z2.push([30+(xm2-30)*i/12,70+(i%2?-10:10)]);z2.push([xm2,70]);g+=PL(z2,INK,2)+R(xm2,48,44,44,AM,0.4,INK)}
  return {svg:g,ro:[['Potential',f(100*x*x,0)+'%'],['Kinetic',f(100*(1-x*x),0)+'%']]}}},
{after:3,id:'shapes',title:'A good guess gives a good answer',cap:'A uniform cantilever vibrating in its first mode. Choose an assumed shape: Rayleigh\'s estimate of ω (as a multiple of √(EI/mL⁴)) is always at or above the exact 3.516, and the closer the shape, the closer the answer.',h:[300,340],
 c:[{k:'s',l:'Assumed shape',opts:[['q','x²'],['p','Tip-load deflection'],['u','Self-weight deflection']],v:'q'}],
 draw:({v,W,H,nar})=>{const sh={q:x=>x*x,p:x=>(3*x*x-x**3)/2,u:x=>(x**4-4*x**3+6*x*x)/3}[v.s],wv={q:4.472,p:3.568,u:3.530}[v.s];
  const bl=1.8751,s1=(Math.cosh(bl)+Math.cos(bl))/(Math.sinh(bl)+Math.sin(bl)),ex=x=>{const k=bl*x;return (Math.cosh(k)-Math.cos(k)-s1*(Math.sinh(k)-Math.sin(k)))/2};const ex1=ex(1);
  const p1=[],p2=[];for(let i=0;i<=60;i++){const x=i/60;p1.push([x,sh(x)]);p2.push([x,ex(x)/ex1])}
  const pl=plot(box(nar,W,H),[0,1],[0,1.1],[{pts:p2,c:MU,w:4},{pts:p1,c:B,w:2.4,dash:1}],{xt:[0,0.5,1],yt:[0,1],xl:'x / L',yl:'deflection'});
  return {svg:pl.s+T(pl.X(0.55),pl.Y(0.2),'grey: exact mode',{}),ro:[['Rayleigh ω coefficient',f(wv,3)],['Exact','3.516'],['Error',f(100*(wv-3.516)/3.516,2)+'%']]}}}];

/* ---------- Unbalance ---------- */
M.unbalance=[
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
  return {svg:pl.s+L(pl.X(0),pl.Y(1),pl.X(4),pl.Y(1),MU,1,D)+dot(pl.X(v.r),pl.Y(Math.min(5,y))),ro:[['MX / m₀e',f(y,3)]]}}}];

/* ---------- Two DOF ---------- */
const eig=(m1,m2,k1,k2)=>{const a=(k1+k2)/m1,b=k2/m1,c=k2/m2,d=k2/m2,tr=a+d,det=a*d-b*c,ds=Math.sqrt(tr*tr/4-det);return[tr/2-ds,tr/2+ds]};
M.twodof=[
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
M.absorber=[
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
M.modes=[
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
M.fft=[
{after:3,id:'alias',title:'Seeing aliasing',cap:'Grey: the real vibration. Red dots: the samples. Blue dashed: the slowest sine that passes through the same dots, which is what the analyser reports. Push the signal past fs/2 and the blue wave slows down.',h:[300,340],
 c:[{k:'fq',l:'Signal',min:1,max:45,st:0.5,v:18,u:'Hz'},{k:'fs',l:'Sampling rate',min:10,max:100,st:1,v:24,u:'Hz'}],
 draw:({v,W,H,nar})=>{let fa=v.fq%v.fs;if(fa>v.fs/2)fa=v.fs-fa;const sg=(v.fq%v.fs)>v.fs/2?-1:1;const Tm=0.5,p1=[],p2=[],dots=[];for(let i=0;i<=600;i++){const t=Tm*i/600;p1.push([t,Math.sin(TAU*v.fq*t)]);p2.push([t,sg*Math.sin(TAU*fa*t)])}
  const pl=plot(box(nar,W,H),[0,Tm],[-1.2,1.2],[{pts:p1,c:MU,w:1.2},{pts:p2,c:B,w:2.4,dash:1}],{xt:[0,0.25,0.5],xl:'t (s)'});let g=pl.s;
  for(let n=0;n*1/v.fs<=Tm;n++){const t=n/v.fs;g+=dot(pl.X(t),pl.Y(Math.sin(TAU*v.fq*t)),RD,4)}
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
