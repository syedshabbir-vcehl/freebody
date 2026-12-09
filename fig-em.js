/* Purpose-built figures: Engineering Mechanics */
{
const M=FB.MINI,S=FB.SV,{L,A,T,P,PL,C,R,f,plot,dot,D}=S,RAD=Math.PI/180;
const B='var(--blue)',RD='var(--red)',TL='var(--teal)',AM='var(--amber)',INK='var(--ink)',MU='var(--mut)';

/* ---------- Resultant of forces ---------- */
M.forces=[
{after:4,id:'quad',title:'The calculator trap',cap:'Teal is the true resultant; the dashed red arrow is what tan⁻¹(R<sub>y</sub>/R<sub>x</sub>) points to. They agree only in the first and fourth quadrants.',h:[340,400],
 c:[{k:'x',l:'Rₓ',min:-80,max:80,st:1,v:-40,u:'N'},{k:'y',l:'Rᵧ',min:-80,max:80,st:1,v:30,u:'N'}],
 draw:({v,W,H})=>{const cx=W/2,cy=H/2,s=(Math.min(W,H)/2-40)/80;let g='';
  g+=L(cx-85*s,cy,cx+85*s,cy,MU,1.2)+L(cx,cy-85*s,cx,cy+85*s,MU,1.2)+T(cx+85*s,cy-6,'+x',{a:'end'})+T(cx+6,cy-80*s,'+y');
  [['I',1,-1],['II',-1,-1],['III',-1,1],['IV',1,1]].forEach(([q,a,b])=>g+=T(cx+a*60*s,cy+b*60*s,q,{a:'middle',s:18}));
  const tru=((Math.atan2(v.y,v.x)/RAD)+360)%360,raw=v.x?Math.atan(v.y/v.x)/RAD:90*Math.sign(v.y),len=Math.hypot(v.x,v.y);
  const ex=cx+len*s*Math.cos(raw*RAD),ey=cy-len*s*Math.sin(raw*RAD);
  if(v.x<0)g+=`<g ${D}>${A(cx,cy,ex,ey,RD,2)}</g>`+T(ex+8,ey,`tan⁻¹ gives ${f(raw,1)}°`,{c:RD});
  g+=A(cx,cy,cx+v.x*s,cy-v.y*s,TL,3)+T(cx+v.x*s+(v.x<0?-8:8),cy-v.y*s-8,`R at ${f(tru,1)}°`,{k:1,a:v.x<0?'end':'start'});
  if(len>3){const r=34,a1=0,a2=tru;let d='';for(let a=a1;a<=a2;a+=3)d+=`${cx+r*Math.cos(a*RAD)},${cy-r*Math.sin(a*RAD)} `;g+=`<polyline points="${d}" style="fill:none;stroke:var(--teal);stroke-width:1.5"/>`}
  const fix=v.x<0?'add 180°':v.y<0?'add 360° (or quote it as negative)':'none needed';
  return {svg:g,ro:[['tan⁻¹(Rᵧ/Rₓ)',f(raw,1)+'°'],['True direction',f(tru,1)+'°'],['Correction',fix]],msg:v.x<0?'<b>Rₓ is negative</b>, so R points left: the calculator\'s answer is off by exactly 180°.':''}}},
{after:6,id:'cables',title:'Two cables and a weight',cap:'Left: the knot and its cables. Right: the closed force triangle. Make the cables flatter and watch the tensions climb far above the weight.',h:[340,620],
 c:[{k:'a',l:'Right cable',min:5,max:85,st:1,v:30,u:'°'},{k:'b',l:'Left cable',min:5,max:85,st:1,v:45,u:'°'},{k:'W',l:'Weight',min:50,max:500,st:10,v:200,u:'N'}],
 draw:({v,W,H,nar})=>{const Ta=v.W*Math.cos(v.b*RAD)/Math.sin((v.a+v.b)*RAD),Tb=v.W*Math.cos(v.a*RAD)/Math.sin((v.a+v.b)*RAD);let g='';
  const kx=nar?W/2:230,ky=nar?170:180,len=nar?150:170,ceil=ky-Math.max(Math.sin(v.a*RAD),Math.sin(v.b*RAD))*len-10;
  const ra=[kx+len*Math.cos(v.a*RAD),ky-len*Math.sin(v.a*RAD)],lb=[kx-len*Math.cos(v.b*RAD),ky-len*Math.sin(v.b*RAD)];
  g+=L(Math.min(lb[0],kx-40)-20,ceil,Math.max(ra[0],kx+40)+20,ceil,INK,2);
  g+=L(kx,ky,ra[0],ceil<ra[1]?ra[1]:ra[1],INK,2.4)+L(kx,ky,lb[0],lb[1],INK,2.4);
  g+=L(ra[0],ra[1],ra[0],ceil,MU,1,D)+L(lb[0],lb[1],lb[0],ceil,MU,1,D);
  g+=L(kx,ky,kx,ky+50,INK,2)+R(kx-22,ky+50,44,36,AM,0.35)+T(kx,ky+74,f(v.W,0)+' N',{a:'middle',k:1});
  const sc=Math.min(0.5,(nar?120:110)/Math.max(Ta,Tb,v.W));
  g+=A(kx,ky,kx+Ta*sc*Math.cos(v.a*RAD),ky-Ta*sc*Math.sin(v.a*RAD),B,2.4)+A(kx,ky,kx-Tb*sc*Math.cos(v.b*RAD),ky-Tb*sc*Math.sin(v.b*RAD),B,2.4);
  g+=T(ra[0]-6,ra[1]+18,'T₁',{a:'end',k:1})+T(lb[0]+6,lb[1]+18,'T₂',{k:1});
  // force triangle
  const ox=nar?W/2-40:560,oy=nar?360:60,s2=(nar?200:240)/Math.max(v.W,Ta*Math.sin(v.a*RAD)+Tb*Math.sin(v.b*RAD))*0.9;
  const p0=[ox,oy],p1=[ox,oy+v.W*s2],p2=[p1[0]+Ta*s2*Math.cos(v.a*RAD),p1[1]-Ta*s2*Math.sin(v.a*RAD)];
  g+=T(ox-60,oy-14,'Force triangle (head to tail)',{k:1});
  g+=A(p0[0],p0[1],p1[0],p1[1],AM,2.6)+A(p1[0],p1[1],p2[0],p2[1],B,2.6)+A(p2[0],p2[1],p0[0],p0[1],B,2.6);
  g+=T(p0[0]-8,(p0[1]+p1[1])/2,'W',{a:'end',k:1})+T((p1[0]+p2[0])/2+8,(p1[1]+p2[1])/2+12,'T₁',{k:1})+T((p2[0]+p0[0])/2+8,(p2[1]+p0[1])/2-6,'T₂',{k:1});
  return {svg:g,ro:[['T₁ (right cable)',f(Ta,1)+' N'],['T₂ (left cable)',f(Tb,1)+' N'],['Largest tension / weight',f(Math.max(Ta,Tb)/v.W,2)]],msg:Math.max(Ta,Tb)>v.W?'<b>Each cable carries more than the whole weight.</b> Flat cables have small vertical components, so the tension must be large to hold the load up.':''}}}];

/* ---------- Moments ---------- */
M.moments=[
{after:3,id:'spanner',title:'The moment arm is the perpendicular distance',cap:'The amber line is the moment arm d: the perpendicular from the nut to the force\'s line of action. Tilt the force and d shrinks, even though the spanner is just as long.',h:[300,360],
 c:[{k:'F',l:'Force',min:50,max:300,st:10,v:150,u:'N'},{k:'t',l:'Angle to handle',min:10,max:170,st:1,v:70,u:'°'}],
 draw:({v,W,H,nar})=>{const r=0.25,nx=nar?70:200,ny=H/2+20,Lp=nar?260:420,ex=nx+Lp,ey=ny;let g='';
  g+=`<polygon points="${[0,60,120,180,240,300].map(a=>`${nx+24*Math.cos(a*RAD)},${ny+24*Math.sin(a*RAD)}`).join(' ')}" style="fill:var(--amber);fill-opacity:.35;stroke:var(--ink);stroke-width:1.5"/>`;
  g+=`<rect x="${nx}" y="${ny-9}" width="${Lp}" height="18" rx="9" style="fill:var(--line);stroke:var(--ink);stroke-width:1.5"/>`;
  const a=v.t*RAD,fl=Math.min(120,v.F*0.5),fx=ex+fl*Math.cos(a),fy=ey-fl*Math.sin(a);
  g+=L(ex-500*Math.cos(a),ey+500*Math.sin(a),ex+500*Math.cos(a),ey-500*Math.sin(a),MU,1,D);
  // foot of perpendicular from nut to line
  const ux=Math.cos(a),uy=-Math.sin(a),t=(nx-ex)*ux+(ny-ey)*uy,px=ex+t*ux,py=ey+t*uy;
  g+=L(nx,ny,px,py,AM,3)+T((nx+px)/2-10,(ny+py)/2,'d',{c:AM,k:1,s:16,a:'end'});
  g+=A(ex,ey,fx,fy,RD,3)+T(fx+6,fy-6,'F',{c:RD,k:1});
  const d=r*Math.sin(a),Mm=v.F*d;
  return {svg:g,ro:[['Moment arm d',f(d*1000,0)+' mm'],['Moment M = F d',f(Mm,1)+' N·m'],['Compared with pulling at 90°',f(100*Math.sin(a),0)+'%']]}}},
{after:7,id:'udl',title:'A distributed load acts like one force at its centroid',cap:'For the reactions, replace the load diagram by a single force equal to its area, acting through its centroid (red dashed). Switch between a uniform and a triangular load.',h:[300,330],
 c:[{k:'ty',l:'Load',opts:[['u','Uniform'],['t','Triangular']],v:'u'},{k:'w',l:'Peak w',min:1,max:20,st:1,v:10,u:'kN/m'},{k:'L',l:'Span',min:2,max:10,st:0.5,v:6,u:'m'}],
 draw:({v,W,H,nar})=>{const x0=nar?40:120,x1=W-(nar?40:120),by=H-90,sx=(x1-x0)/v.L,hmax=110;let g='';
  const tri=v.ty==='t',Rt=tri?v.w*v.L/2:v.w*v.L,xb=tri?2*v.L/3:v.L/2,RB=Rt*xb/v.L,RA=Rt-RB;
  const hh=x=>tri?hmax*x/v.L*(v.w/20):hmax*(v.w/20);
  let pts=[[x0,by-4]];for(let i=0;i<=40;i++){const x=v.L*i/40;pts.push([x0+x*sx,by-4-hh(x)])}pts.push([x1,by-4]);g+=P(pts,B,0.18,B);
  for(let i=1;i<10;i++){const x=v.L*i/10,h=hh(x);if(h>8)g+=A(x0+x*sx,by-4-h,x0+x*sx,by-6,B,1.4,7)}
  g+=`<rect x="${x0}" y="${by-4}" width="${x1-x0}" height="10" style="fill:var(--ink)"/>`+S.sup(x0,by+6,'pin')+S.sup(x1,by+6,'roller');
  const rx=x0+xb*sx;g+=`<g ${D}>${L(rx,by-hmax*1.2-30,rx,by-8,RD,2.6)}</g>`+A(rx,by-40,rx,by-8,RD,2.6)+T(rx,by-hmax*1.2-36,`${f(Rt,1)} kN at ${f(xb,2)} m`,{a:'middle',c:RD,k:1});
  g+=A(x0,by+70,x0,by+34,TL,2.4)+T(x0+8,by+66,`A: ${f(RA,1)} kN`,{k:1})+A(x1,by+70,x1,by+34,TL,2.4)+T(x1-8,by+66,`B: ${f(RB,1)} kN`,{a:'end',k:1});
  return {svg:g,ro:[['Resultant (area)',f(Rt,2)+' kN'],['Acts at',f(xb,2)+' m from A'],['Reactions at A, B',f(RA,2)+', '+f(RB,2)+' kN']]}}}];

/* ---------- Free-body diagrams ---------- */
M.fbd=[
{after:2,id:'sup',title:'What each support gives you',cap:'Choose the supports. Each arrow is an unknown reaction. Three unknowns can be found from statics; more cannot; fewer means the beam can move.',h:[260,300],
 c:[{k:'l',l:'Left',opts:[['pin','Pin'],['roller','Roller'],['fixed','Fixed']],v:'pin'},{k:'r',l:'Right',opts:[['none','Nothing'],['roller','Roller'],['pin','Pin']],v:'roller'}],
 draw:({v,W,H,nar})=>{const x0=nar?60:180,x1=W-(nar?60:180),y=H/2;let g='',n=0;
  g+=`<rect x="${x0}" y="${y-6}" width="${x1-x0}" height="12" style="fill:var(--line);stroke:var(--ink);stroke-width:1.5"/>`+A((x0+x1)/2,y-70,(x0+x1)/2,y-8,RD,2.6)+T((x0+x1)/2+8,y-56,'load',{c:RD});
  const re=(x,side,kind)=>{let s='';if(kind==='fixed'){s+=S.wall(x,y-40,y+40,-1);s+=A(x-50,y,x-4,y,B,2.4)+A(x+12,y+60,x+12,y+8,B,2.4);s+=`<path d="M${x+30},${y-26} A28,28 0 0 1 ${x+30},${y+26}" style="fill:none;stroke:var(--blue);stroke-width:2.4"/>`+T(x+44,y-24,'M',{c:B,k:1});return [s,3]}
   if(kind==='pin'){s+=S.sup(x,y+6,'pin');s+=A(x+side*60,y,x+side*4,y,B,2.4)+A(x,y+80,x,y+30,B,2.4);return [s,2]}
   if(kind==='roller'){s+=S.sup(x,y+6,'roller');s+=A(x,y+80,x,y+34,B,2.4);return [s,1]}return ['',0]};
  const [a,na]=re(x0,-1,v.l),[b,nb]=re(x1,1,v.r);g+=a+b;n=na+nb;
  const verdict=n===3?(v.l==='roller'&&v.r==='roller'?'mechanism':'ok'):n<3?'mechanism':'indet';
  const msg={ok:'<b>Three unknowns, three equations:</b> statically determinate. Solve it with statics alone.',mechanism:'<b>Not enough restraint:</b> the beam can slide or swing, so it is a mechanism, not a structure.',indet:`<b>${n} unknowns but only 3 equations:</b> statically indeterminate. You need the beam's stiffness (Deflection methods) to find the reactions.`}[verdict];
  return {svg:g,ro:[['Unknown reactions',String(n)],['Equilibrium equations','3']],msg}}},
{after:4,id:'shelf',title:'A hinged shelf held by a cable',cap:'Moments about the hinge give the cable tension in one line; then the hinge reactions follow from force balance. Raise the anchor and the tension falls.',h:[330,400],
 c:[{k:'h',l:'Anchor height',min:0.5,max:4,st:0.1,v:3,u:'m'},{k:'P',l:'Load at the tip',min:0,max:1000,st:50,v:0,u:'N'}],
 draw:({v,W,H,nar})=>{const Lb=4,Wb=500,phi=Math.atan(v.h/Lb),Tn=(Wb*Lb/2+v.P*Lb)/(Lb*Math.sin(phi)),Hx=Tn*Math.cos(phi),Hy=Wb+v.P-Tn*Math.sin(phi);
  const wx=nar?60:200,wy=H-110,sc=(W-wx-(nar?40:200))/Lb;let g='';
  g+=S.wall(wx,40,H-30,-1);const tip=[wx+Lb*sc,wy],anc=[wx,wy-v.h*sc];
  g+=`<rect x="${wx}" y="${wy-6}" width="${Lb*sc}" height="12" style="fill:var(--amber);fill-opacity:.35;stroke:var(--ink);stroke-width:1.5"/>`+C(wx,wy,6,INK,'var(--bg)');
  g+=L(anc[0],anc[1],tip[0],tip[1]-6,INK,2)+C(anc[0],anc[1],5,INK,'var(--bg)');
  g+=A(wx+Lb*sc/2,wy+6,wx+Lb*sc/2,wy+56,RD,2.4)+T(wx+Lb*sc/2+6,wy+52,'500 N',{c:RD});
  if(v.P)g+=A(tip[0]-8,wy+6,tip[0]-8,wy+56,RD,2.4)+T(tip[0]-14,wy+52,f(v.P,0)+' N',{c:RD,a:'end'});
  const ts=Math.min(0.12,120/Tn),ux=-Math.cos(phi),uy=-Math.sin(phi);
  g+=A(tip[0],tip[1],tip[0]+ux*Tn*ts,tip[1]+uy*Tn*ts,B,2.6)+T(tip[0]+ux*Tn*ts-6,tip[1]+uy*Tn*ts-8,'T',{c:B,k:1,a:'end'});
  g+=A(wx-2,wy+28,wx+Hx*ts,wy+28,TL,2.4)+T(wx+Hx*ts+6,wy+32,'H (horizontal)',{c:TL,k:1});
  if(Math.abs(Hy)>1)g+=A(wx+14,wy,wx+14,wy-Hy*ts,TL,2.4)+T(wx+20,wy-Hy*ts,'H (vertical)',{c:TL,k:1});
  return {svg:g,ro:[['Cable tension T',f(Tn,0)+' N'],['Hinge, horizontal',f(Hx,0)+' N'],['Hinge, vertical',f(Hy,0)+' N '+(Hy<0?'(down)':'(up)')]]}}}];

/* ---------- Friction ---------- */
M.friction=[
{after:1,id:'fvp',title:'Friction does only as much as it must',cap:'Push the block harder. Static friction rises to match the push exactly, until it reaches μ<sub>s</sub>N; then the block slides and friction drops to μ<sub>k</sub>N.',h:[320,560],
 c:[{k:'P',l:'Push',min:0,max:100,st:1,v:30,u:'N'},{k:'ms',l:'μs',min:0.1,max:0.9,st:0.05,v:0.5}],
 draw:({v,W,H,nar})=>{const m=10,N=m*9.81,mk=v.ms*0.8,lim=v.ms*N,slid=v.P>lim,fr=slid?mk*N:v.P;let g='';
  const bx=nar?W/2-40:100,by=nar?110:150;g+=L(bx-70,by+40,bx+150,by+40,INK,2);for(let x=bx-70;x<bx+150;x+=12)g+=L(x,by+40,x-8,by+50,MU,1);
  g+=R(bx,by-20,80,60,AM,0.35,INK);g+=A(bx-60,by+10,bx,by+10,RD,2.6)+T(bx-62,by+4,'P',{c:RD,k:1,a:'end'});
  g+=A(bx+80,by+34,bx+80+fr*0.9,by+34,B,2.6)+T(bx+86+fr*0.9,by+38,'f',{c:B,k:1});
  if(slid)g+=A(bx+90,by-30,bx+150,by-30,TL,2)+T(bx+120,by-38,'slides',{a:'middle',c:TL,k:1});
  const b=nar?{x:60,y:240,w:W-90,h:260}:{x:420,y:30,w:440,h:240};
  const pl=plot(b,[0,100],[0,Math.max(60,lim*1.15)],[{pts:[[0,0],[lim,lim]],c:B,w:2.4},{pts:[[lim,mk*N],[100,mk*N]],c:B,w:2.4,dash:1}],{xt:[0,25,50,75,100],yt:[0,20,40,60],xl:'push P (N)',yl:'friction f (N)'});
  g+=pl.s+L(pl.X(lim),pl.Y(0),pl.X(lim),pl.Y(lim),MU,1,D)+T(pl.X(lim)+4,pl.Y(lim)-8,'μsN',{});g+=dot(pl.X(v.P),pl.Y(fr));
  return {svg:g,ro:[['Normal force N',f(N,1)+' N'],['Limit μsN',f(lim,1)+' N'],['Friction now',f(fr,1)+' N'],['State',slid?'sliding (μk = '+f(mk,2)+')':'holding']]}}},
{after:6,id:'capstan',title:'Rope around a post',cap:'Tension falls exponentially around the wrap. Each extra turn multiplies the holding power; the line gets thinner as the tension drops.',h:[330,560],
 c:[{k:'n',l:'Turns',min:0.25,max:3,st:0.25,v:1.5},{k:'mu',l:'μ',min:0.1,max:0.5,st:0.05,v:0.3}],
 draw:({v,W,H,nar})=>{const T2=1000,be=v.n*2*Math.PI,ratio=Math.exp(v.mu*be),T1=T2/ratio;let g='';
  const cx=nar?W/2:200,cy=nar?140:H/2,r=60;g+=C(cx,cy,r-8,INK,'var(--line)',2);
  const segs=Math.ceil(be/0.08);for(let i=0;i<segs;i++){const a0=i/segs*be,a1=(i+1)/segs*be,Tt=T2*Math.exp(-v.mu*a0),rr=r+ (a0/(2*Math.PI))*4;g+=L(cx+rr*Math.cos(-Math.PI/2+a0),cy+rr*Math.sin(-Math.PI/2+a0),cx+rr*Math.cos(-Math.PI/2+a1),cy+rr*Math.sin(-Math.PI/2+a1),B,1+7*Tt/T2)}
  g+=A(cx,cy-r,cx-140,cy-r,RD,8)+T(cx-140,cy-r-14,'T₂ = 1000 N (load)',{c:RD,k:1});
  const ea=-Math.PI/2+be,rr=r+v.n*4,ex=cx+rr*Math.cos(ea),ey=cy+rr*Math.sin(ea),tx=-Math.sin(ea),ty=Math.cos(ea);
  g+=A(ex,ey,ex+tx*110,ey+ty*110,TL,1+7*T1/T2)+T(ex+tx*110+6,ey+ty*110+14,`T₁ = ${f(T1,0)} N`,{c:TL,k:1});
  const b=nar?{x:60,y:290,w:W-90,h:220}:{x:470,y:40,w:390,h:230};const pts=[];for(let i=0;i<=60;i++){const a=i/60*3*2*Math.PI;pts.push([a/(2*Math.PI),T2*Math.exp(-v.mu*a)])}
  const pl=plot(b,[0,3],[0,1000],[{pts,c:B,w:2.4}],{xt:[0,1,2,3],yt:[0,500,1000],xl:'turns',yl:'tension (N)'});g+=pl.s+dot(pl.X(v.n),pl.Y(T1));
  return {svg:g,ro:[['Wrap angle β',f(be,2)+' rad'],['e^{μβ}',f(ratio,2)],['Holding pull T₁',f(T1,1)+' N']]}}}];

/* ---------- Trusses ---------- */
M.truss=[
{after:3,id:'joint',title:'Joint A and its force triangle',cap:'At a support joint, three forces meet: the reaction, the rafter and the tie. Their head-to-tail triangle must close. A shallow truss gives a long, thin triangle: huge member forces.',h:[320,560],
 c:[{k:'h',l:'Rise',min:0.5,max:4,st:0.1,v:2,u:'m'},{k:'P',l:'Apex load',min:10,max:80,st:5,v:30,u:'kN'}],
 draw:({v,W,H,nar})=>{const Ls=8,a=Math.atan(v.h/(Ls/2)),Rr=v.P/2,Fr=Rr/Math.sin(a),Ft=Rr/Math.tan(a);let g='';
  const x0=nar?40:60,sc=(nar?W-80:360)/Ls,y0=nar?220:250,ap=[x0+Ls/2*sc,y0-v.h*sc],b2=[x0+Ls*sc,y0];
  g+=PL([[x0,y0],ap,b2],INK,3)+L(x0,y0,b2[0],y0,INK,3)+S.sup(x0,y0+4,'pin')+S.sup(b2[0],y0+4,'roller');
  g+=A(ap[0],ap[1]-50,ap[0],ap[1]-4,RD,2.6)+T(ap[0]+6,ap[1]-36,f(v.P,0)+' kN',{c:RD,k:1});
  g+=C(x0,y0,24,AM,'none',2)+T(x0+28,y0-24,'A',{k:1,c:AM});
  const ox=nar?W/2+60:700,oy=nar?320:90,s2=Math.min(4,(nar?150:150)/Math.max(Ft,Rr,1));
  const p0=[ox,oy],p1=[ox,oy+Rr*s2],p2=[p1[0]-Fr*Math.cos(a)*s2,p1[1]+Fr*Math.sin(a)*s2*0],pp2=[ox-Ft*s2,oy];
  g+=T(ox-170,oy-46,'Force triangle at A',{k:1});
  g+=A(ox,oy,ox,oy+Rr*s2,TL,2.6)+T(ox+8,oy+Rr*s2/2,'R = '+f(Rr,1),{c:TL,k:1});
  g+=A(ox,oy+Rr*s2,ox-Ft*s2,oy,RD,2.6)+T(ox-Ft*s2/2-8,oy+Rr*s2/2+18,'rafter (C)',{c:RD,k:1,a:'middle'});
  g+=A(ox-Ft*s2,oy,ox,oy,B,2.6)+T(ox-Ft*s2/2,oy-10,'tie (T)',{c:B,k:1,a:'middle'});
  return {svg:g,ro:[['Rafter angle α',f(a/RAD,1)+'°'],['Rafter force',f(Fr,1)+' kN compression'],['Tie force',f(Ft,1)+' kN tension']]}}},
{after:5,id:'depth',title:'Depth makes a truss efficient',cap:'Chord forces for an 8 m triangular truss carrying 40 kN at its apex. Halve the depth and the forces roughly double; at very small depths they run away.',h:[320,360],
 c:[{k:'h',l:'Rise',min:0.3,max:4,st:0.1,v:2,u:'m'}],
 draw:({v,W,H,nar})=>{const P=40,Ls=8,ft=h=>P/2*(Ls/2)/h,fr=h=>P/2/Math.sin(Math.atan(h/(Ls/2)));const b={x:nar?60:90,y:30,w:W-(nar?90:160),h:H-90};
  const t=[],r=[];for(let i=0;i<=80;i++){const h=0.3+3.7*i/80;t.push([h,ft(h)]);r.push([h,fr(h)])}
  const pl=plot(b,[0,4],[0,200],[{pts:t,c:B,w:2.4},{pts:r,c:RD,w:2.4}],{xt:[0,1,2,3,4],yt:[0,50,100,150,200],xl:'rise h (m)',yl:'member force (kN)'});
  let g=pl.s+dot(pl.X(v.h),pl.Y(Math.min(200,ft(v.h))),B)+dot(pl.X(v.h),pl.Y(Math.min(200,fr(v.h))),RD)+T(pl.X(3.2),pl.Y(ft(3.2))-10,'tie',{c:B,k:1})+T(pl.X(3.2),pl.Y(fr(3.2))-10,'rafter',{c:RD,k:1});
  return {svg:g,ro:[['Tie',f(ft(v.h),1)+' kN'],['Rafter',f(fr(v.h),1)+' kN'],['Span / rise',f(Ls/v.h,1)]]}}}];

/* ---------- Frames ---------- */
M.frames=[
{after:1,id:'twoforce',title:'Is it a two-force member?',cap:'A link pinned at both ends with nothing in between can only push or pull along the pin-to-pin line. Load it in the middle and the end forces tilt away from that line.',h:[300,340],
 c:[{k:'q',l:'Link',opts:[['none','No load between pins'],['mid','Load in the middle']],v:'none'},{k:'F',l:'End force',min:20,max:100,st:5,v:60,u:'N'}],
 draw:({v,W,H,nar})=>{const a=[nar?80:220,H-80],b=[W-(nar?80:220),80],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;let g='';
  g+=L(a[0],a[1],b[0],b[1],INK,10)+C(a[0],a[1],7,INK,'var(--bg)',2)+C(b[0],b[1],7,INK,'var(--bg)',2);g+=L(a[0],a[1],b[0],b[1],MU,1,D);
  const s=v.F*1.2;
  if(v.q==='none'){g+=A(a[0],a[1],a[0]-ux*s,a[1]-uy*s,B,3)+A(b[0],b[1],b[0]+ux*s,b[1]+uy*s,B,3)+T((a[0]+b[0])/2+10,(a[1]+b[1])/2+20,'forces lie along the link',{c:B,k:1})}
  else{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];g+=A(m[0],m[1]-80,m[0],m[1]-6,RD,3)+T(m[0]+8,m[1]-66,'load',{c:RD});
   g+=A(a[0],a[1],a[0]-ux*s*0.6,a[1]-uy*s*0.6+s*0.6,B,3)+A(b[0],b[1],b[0]+ux*s*0.6,b[1]+uy*s*0.6+s*0.6,B,3)+T(m[0]+10,m[1]+40,'end forces tilt: the link also bends',{c:B,k:1})}
  return {svg:g,ro:[['Member type',v.q==='none'?'two-force: pure tension/compression':'multi-force: bends as well']]}}},
{after:6,id:'pliers',title:'Pliers trade distance for force',cap:'Moments about the pivot on one handle: the hand force on the long arm balances a much larger jaw force on the short arm. The pin carries both.',h:[300,360],
 c:[{k:'a',l:'Handle length',min:50,max:200,st:5,v:90,u:'mm'},{k:'b',l:'Jaw length',min:10,max:60,st:1,v:25,u:'mm'},{k:'F',l:'Hand force',min:50,max:300,st:10,v:150,u:'N'}],
 draw:({v,W,H,nar})=>{const Fj=v.F*v.a/v.b,cx=nar?170:W/2-60,cy=H/2,s=nar?1.4:2;let g='';
  const ang=10*RAD;[1,-1].forEach(sg=>{const hx=cx+v.a*s*Math.cos(ang),hy=cy+sg*v.a*s*Math.sin(ang),jx=cx-v.b*s*Math.cos(ang),jy=cy-sg*v.b*s*Math.sin(ang);
   g+=L(jx,jy,hx,hy,INK,7);g+=A(hx,hy+sg*60,hx,hy+sg*6,RD,2.4);g+=A(jx,jy-sg*Math.min(110,Fj*0.12)-sg*4,jx,jy-sg*4,B,2.6)});
  g+=C(cx,cy,7,INK,'var(--bg)',2)+T(cx+v.a*s*Math.cos(ang)+8,cy-v.a*s*Math.sin(ang)-56,'hand '+f(v.F,0)+' N',{c:RD,k:1})+T(cx-v.b*s-10,cy-60,'grip '+f(Fj,0)+' N',{c:B,k:1,a:'end'});
  return {svg:g,ro:[['Grip force',f(Fj,0)+' N'],['Mechanical advantage',f(v.a/v.b,2)],['Pin force (one handle)',f(Fj+v.F,0)+' N']]}}}];

/* ---------- Centroid & I ---------- */
M.section=[
{after:2,id:'strips',title:'I is a sum of strips',cap:'Each strip contributes its area times y². Strips far from the axis (darker) dominate. As the strips get thinner, the sum approaches bh³/12 exactly: that limit is the integral.',h:[330,560],
 c:[{k:'n',l:'Strips',min:2,max:40,st:1,v:6}],
 draw:({v,W,H,nar})=>{const b=100,h=200,n=v.n,dy=h/n;let g='',sum=0,cs=[];for(let i=0;i<n;i++){const y=-h/2+dy*(i+0.5),c=b*dy*y*y;cs.push([y,c]);sum+=c}
  const ex=b*h**3/12,cmax=Math.max(...cs.map(q=>q[1]));const sc=1.3,x0=nar?60:120,y0=nar?30:40;
  cs.forEach(([y,c],i)=>{g+=R(x0,y0+(h/2-y-dy/2)*sc,b*sc,dy*sc,B,0.1+0.7*c/cmax,INK,0.6)});
  g+=L(x0-20,y0+h/2*sc,x0+b*sc+20,y0+h/2*sc,TL,2,D)+T(x0+b*sc+24,y0+h/2*sc+4,'axis',{c:TL});
  const bx=nar?x0:x0+b*sc+90,by=nar?y0+h*sc+30:y0,bw=nar?W-bx-60:W-bx-80;
  g+=T(bx,by-8+(nar?0:0),'each strip\'s A·y²',{k:1});
  cs.forEach(([y,c],i)=>{const yy=nar?by+6+i*(200/n):y0+(h/2-y-dy/2)*sc;const hh=Math.max(1.5,(nar?200:h*sc)/n-2);g+=R(bx,yy,bw*c/cmax,hh,B,0.6,B,0.5)});
  return {svg:g,ro:[['Sum of strips',f(sum/1e6,2)+' × 10⁶ mm⁴'],['Exact bh³/12',f(ex/1e6,2)+' × 10⁶ mm⁴'],['Error',f(100*(ex-sum)/ex,2)+'%']]}}},
{after:3,id:'pax',title:'The parallel-axis theorem',cap:'A 100 mm wide rectangle sits a distance d from an axis. Its own I about its centroid (teal) stays fixed; the Ad² part (blue) grows with the square of the distance and soon dominates.',h:[300,520],
 c:[{k:'h',l:'Depth h',min:20,max:200,st:5,v:60,u:'mm'},{k:'d',l:'Distance d',min:0,max:200,st:5,v:100,u:'mm'}],
 draw:({v,W,H,nar})=>{const b=100,Ic=b*v.h**3/12,Ad=b*v.h*v.d*v.d,I=Ic+Ad;let g='';const sc=nar?0.8:1,ax=nar?20:60,ay=nar?260:H-40;
  g+=L(ax,ay,ax+(nar?W-40:340),ay,TL,2,D)+T(ax,ay+18,'axis',{c:TL});const cy=ay-v.d*sc;
  g+=R(ax+80,cy-v.h*sc/2,b*sc*1.2,v.h*sc,AM,0.35,INK)+C(ax+80+b*sc*0.6,cy,3,INK,'var(--ink)');
  g+=A(ax+70,ay,ax+70,cy,B,1.8,8)+T(ax+64,(ay+cy)/2,'d',{c:B,k:1,a:'end',s:15});
  const bx=nar?40:520,bw=nar?W-80:320,by=nar?300:60,bh=nar?150:200;const mx=Math.max(I,1);
  g+=T(bx,by-10,'contributions to I',{k:1});g+=R(bx,by+bh-bh*Ic/mx,60,bh*Ic/mx,TL,0.7,TL)+R(bx,by+bh-bh*I/mx,60,bh*Ad/mx,B,0.7,B);
  g+=T(bx+70,by+bh-bh*Ic/mx/2,'I_c = bh³/12',{c:TL,k:1})+T(bx+70,by+bh-bh*(Ic+Ad/2)/mx,'A d²',{c:B,k:1});
  return {svg:g,ro:[['I_c',f(Ic/1e6,3)+' × 10⁶ mm⁴'],['A d²',f(Ad/1e6,3)+' × 10⁶ mm⁴'],['I about the axis',f(I/1e6,3)+' × 10⁶ mm⁴'],['Share from A d²',f(100*Ad/I,0)+'%']]}}}];

/* ---------- Virtual work ---------- */
M.virtual=[
{after:1,id:'vd',title:'A virtual displacement',cap:'Solid: the linkage at θ. Dashed: the same linkage after a small rotation δθ (drawn 10× larger than in the calculation). Only the points where forces act matter: B rises, C slides inwards.',h:[300,340],
 c:[{k:'t',l:'θ',min:10,max:80,st:1,v:40,u:'°'}],
 draw:({v,W,H,nar})=>{const Lp=nar?170:230,ax=nar?40:200,ay=H-60,dt=6*RAD,pos=t=>({B:[ax+Lp*Math.cos(t),ay-Lp*Math.sin(t)],C:[ax+2*Lp*Math.cos(t),ay]});const t=v.t*RAD,p=pos(t),q=pos(t+dt);let g='';
  g+=L(ax-20,ay+8,ax+2*Lp+40,ay+8,MU,1.4)+S.sup(ax,ay,'pin');
  g+=`<g ${D}>${PL([[ax,ay],q.B,q.C],MU,2)}</g>`+PL([[ax,ay],p.B,p.C],INK,4)+C(p.B[0],p.B[1],6,INK,'var(--bg)',2)+R(p.C[0]-16,ay-14,32,22,AM,0.4,INK);
  g+=A(p.B[0],p.B[1],p.B[0],q.B[1],B,2.4)+T(p.B[0]+8,(p.B[1]+q.B[1])/2,'δy at B',{c:B,k:1});
  g+=A(p.C[0],ay-22,q.C[0],ay-22,RD,2.4)+T((p.C[0]+q.C[0])/2,ay-30,'δx at C',{c:RD,k:1,a:'middle'});
  const L1=1,dyB=L1*Math.cos(t),dxC=-2*L1*Math.sin(t);
  return {svg:g,ro:[['δy at B per unit δθ',f(dyB,3)+' L'],['δx at C per unit δθ',f(dxC,3)+' L'],['So Q/P = |δy/δx|',f(Math.abs(dyB/dxC),3)]]}}},
{after:6,id:'toggle',title:'The toggle effect',cap:'Q/P = 1/(2 tan θ). As the linkage flattens, a small force Q holds a large load P, or a small push makes a huge clamping force. Toggle clamps and stone crushers use this.',h:[300,340],
 c:[{k:'t',l:'θ',min:3,max:80,st:1,v:40,u:'°'}],
 draw:({v,W,H,nar})=>{const b={x:nar?60:90,y:30,w:W-(nar?90:160),h:H-90},pts=[];for(let i=0;i<=120;i++){const t=3+77*i/120;pts.push([t,1/(2*Math.tan(t*RAD))])}
  const pl=plot(b,[0,80],[0,5],[{pts,c:B,w:2.6}],{xt:[0,20,40,60,80],yt:[0,1,2,3,4,5],xl:'θ (°)',yl:'Q / P'});
  let g=pl.s+P([[pl.X(0),pl.Y(1)],[pl.X(26.6),pl.Y(1)],[pl.X(26.6),pl.Y(5)],[pl.X(0),pl.Y(5)]],RD,0.08,'none',0)+T(pl.X(2),pl.Y(4.6),'Q > P',{c:RD,k:1})+L(pl.X(0),pl.Y(1),pl.X(80),pl.Y(1),MU,1,D);
  const q=1/(2*Math.tan(v.t*RAD));g+=dot(pl.X(v.t),pl.Y(Math.min(5,q)));
  return {svg:g,ro:[['Q / P',f(q,3)],['Force multiplication P/Q',f(1/q,2)]]}}}];

/* ---------- Kinematics ---------- */
const traj=(v0,th,c=0,h0=0)=>{let x=0,y=h0,vx=v0*Math.cos(th*RAD),vy=v0*Math.sin(th*RAD);const dt=0.005,pts=[[0,h0]];for(let i=0;i<20000;i++){const ax=-c*vx,ay=-9.81-c*vy;vx+=ax*dt;vy+=ay*dt;x+=vx*dt;y+=vy*dt;if(y<0){pts.push([x,0]);break}if(i%6===0)pts.push([x,y])}return pts};
M.kinematics=[
{after:4,id:'comp',title:'Complementary angles land together',cap:'Launched at the same speed, θ and 90° − θ reach the same distance: the steep one flies higher and longer, the flat one moves faster horizontally. 45° (dashed) goes furthest.',h:[320,340],
 c:[{k:'v',l:'Speed',min:10,max:40,st:1,v:25,u:'m/s'},{k:'t',l:'Angle',min:5,max:85,st:1,v:30,u:'°'}],
 draw:({v,W,H,nar})=>{const Rm=v.v*v.v/9.81,Hm=v.v*v.v/(2*9.81);const b={x:nar?40:60,y:20,w:W-(nar?60:100),h:H-60};
  const a=traj(v.v,v.t),c2=traj(v.v,90-v.t),m=traj(v.v,45);const pl=plot(b,[0,Rm*1.05],[0,Math.max(Hm*1.05,Rm*0.3)],[{pts:m,c:MU,w:1.6,dash:1},{pts:a,c:B,w:2.6},{pts:c2,c:RD,w:2.6}],{xt:[0,Math.round(Rm/2),Math.round(Rm)],xl:'x (m)',yl:'y (m)'});
  const R1=v.v*v.v*Math.sin(2*v.t*RAD)/9.81;
  return {svg:pl.s+dot(pl.X(R1),pl.Y(0),TL,6)+T(pl.X(a[Math.floor(a.length/2)][0]),pl.Y(a[Math.floor(a.length/2)][1])-8,v.t+'°',{c:B,k:1})+T(pl.X(c2[Math.floor(c2.length/2)][0]),pl.Y(c2[Math.floor(c2.length/2)][1])-8,(90-v.t)+'°',{c:RD,k:1}),
   ro:[['Range (both)',f(R1,1)+' m'],['Heights',f((v.v*Math.sin(v.t*RAD))**2/19.62,1)+' and '+f((v.v*Math.cos(v.t*RAD))**2/19.62,1)+' m'],['Flight times',f(2*v.v*Math.sin(v.t*RAD)/9.81,2)+' and '+f(2*v.v*Math.cos(v.t*RAD)/9.81,2)+' s']]}}},
{after:6,id:'drag',title:'What air drag does',cap:'Dashed: no air. Solid: with linear drag (deceleration proportional to speed). Drag cuts the range, makes the path lopsided, and moves the best launch angle below 45°.',h:[320,340],
 c:[{k:'c',l:'Drag',min:0,max:0.5,st:0.01,v:0.15,u:'1/s'},{k:'t',l:'Angle',min:10,max:80,st:1,v:45,u:'°'}],
 draw:({v,W,H,nar})=>{const v0=30,a=traj(v0,v.t,0),d=traj(v0,v.t,v.c);let best=45,bR=0;for(let t=15;t<=60;t+=1){const p=traj(v0,t,v.c),r=p[p.length-1][0];if(r>bR){bR=r;best=t}}
  const Rv=a[a.length-1][0],Rd=d[d.length-1][0];const b={x:nar?40:60,y:20,w:W-(nar?60:100),h:H-60};
  const pl=plot(b,[0,95],[0,40],[{pts:a,c:MU,w:2,dash:1},{pts:d,c:B,w:2.8}],{xt:[0,25,50,75],yt:[0,20,40],xl:'x (m)',yl:'y (m)'});
  return {svg:pl.s+dot(pl.X(Rd),pl.Y(0),B),ro:[['Range without air',f(Rv,1)+' m'],['Range with drag',f(Rd,1)+' m'],['Best angle with this drag',best+'°']]}}}];

/* ---------- Energy ---------- */
M.energy=[
{after:3,id:'ledger',title:'An energy ledger',cap:'A 1 kg ball released from 5 m rolls down a smooth curve onto a rough floor. At every point, potential + kinetic + heat adds up to the starting 49 J. Friction slowly converts kinetic energy into heat until the ball stops.',h:[330,520],
 c:[{k:'s',l:'Position',min:0,max:100,st:1,v:40,u:'%'},{k:'mu',l:'Floor μ',min:0.05,max:0.5,st:0.01,v:0.2}],
 draw:({v,W,H,nar})=>{const m=1,g0=9.81,h0=5,a=6,E=m*g0*h0,fl=E/(v.mu*m*g0),Xmax=a+Math.min(fl,14);const X=v.s/100*Xmax;
  const y=x=>x<a?h0*(1-x/a)**2:0;const PE=m*g0*y(X),heat=X<a?0:Math.min(E,v.mu*m*g0*(X-a)),KE=Math.max(0,E-PE-heat);let g='';
  const tw=nar?W-60:560,sx=tw/(a+14),sy=nar?22:28,x0=30,y0=nar?170:H-60;
  const pts=[];for(let i=0;i<=60;i++){const x=(a+14)*i/60;pts.push([x0+x*sx,y0-y(x)*sy])}g+=PL(pts,INK,2.4);for(let x=a;x<a+14;x+=0.7)g+=L(x0+x*sx,y0+2,x0+x*sx-6,y0+9,MU,1);
  g+=C(x0+X*sx,y0-y(X)*sy-8,8,INK,'var(--amber)',1.5);if(X>=a+fl)g+=T(x0+X*sx,y0-24,'stops',{a:'middle',k:1});
  const bx=nar?40:640,by=nar?230:40,bh=nar?220:220,bw=50;[['PE',PE,B],['KE',KE,TL],['heat',heat,RD]].forEach(([n,val,c],i)=>{const xx=bx+i*(bw+20);g+=R(xx,by+bh-bh*val/E,bw,bh*val/E,c,0.7,c)+T(xx+bw/2,by+bh+16,n,{a:'middle',k:1})+T(xx+bw/2,by+bh-bh*val/E-6,f(val,1),{a:'middle'})});
  g+=L(bx-6,by,bx+3*(bw+20),by,MU,1,D)+T(bx+3*(bw+20),by-6,'49 J total',{a:'end'});
  return {svg:g,ro:[['Speed',f(Math.sqrt(2*KE/m),2)+' m/s'],['Distance on the floor before stopping',f(fl,2)+' m']]}}},
{after:6,id:'impulse',title:'Same impulse, different forces',cap:'A 0.4 kg ball reverses from 15 m/s to 25 m/s: the impulse (area under the force curve) is fixed at 16 N·s. Shorten the contact time and the peak force soars; padding and crumple zones work the other way.',h:[300,340],
 c:[{k:'dt',l:'Contact time',min:1,max:50,st:1,v:5,u:'ms'}],
 draw:({v,W,H,nar})=>{const J=16,peak=J*Math.PI/(2*v.dt/1000),ref=50,pkr=J*Math.PI/(2*ref/1000);const b={x:nar?70:100,y:20,w:W-(nar?90:160),h:H-60};
  const pulse=(d,pk)=>{const p=[];for(let i=0;i<=60;i++){const t=d*i/60;p.push([t,pk*Math.sin(Math.PI*t/d)])}p.push([60,0]);return p};
  const ymax=Math.max(peak,pkr)*1.1;const pl=plot(b,[0,60],[0,ymax],[{pts:pulse(ref,pkr),c:MU,w:1.8,dash:1,fill:1,op:0.06},{pts:pulse(v.dt,peak),c:RD,w:2.6,fill:1,op:0.15}],{xt:[0,10,20,30,40,50,60],yt:[0,Math.round(ymax/2/100)*100,Math.round(ymax/100)*100],xl:'time (ms)',yl:'force (N)'});
  return {svg:pl.s,ro:[['Peak force',f(peak,0)+' N'],['Average force',f(J/(v.dt/1000),0)+' N'],['Grey reference (50 ms) peak',f(pkr,0)+' N']]}}}];
}
