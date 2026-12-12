/* Purpose-built figures: Engineering Mechanics */
{
const M=FB.MINI,S=FB.SV,{L,A,T,P,PL,C,R,f,plot,dot,D}=S,RAD=Math.PI/180;
const B='var(--blue)',RD='var(--red)',TL='var(--teal)',AM='var(--amber)',INK='var(--ink)',MU='var(--mut)';

/* ---------- Resultant of forces ---------- */
const arc=(cx,cy,r,a1,a2,c=MU,w=1.5)=>{const n=Math.max(2,Math.ceil(Math.abs(a2-a1)/4)),p=[];for(let i=0;i<=n;i++){const a=(a1+(a2-a1)*i/n)*RAD;p.push([cx+r*Math.cos(a),cy-r*Math.sin(a)])}return PL(p,c,w)};
const angS=(p,q)=>Math.atan2(-(q[1]-p[1]),q[0]-p[0])/RAD; /* screen points -> math angle in degrees */
const inner=(v,a,b,r,c,w)=>{let a1=angS(v,a),a2=angS(v,b);let d=((a2-a1)%360+360)%360;if(d>180){d=360-d;[a1,a2]=[a2,a1]}return {s:arc(v[0],v[1],r,a1,a1+d,c,w),mid:a1+d/2,d}};
const FSETS=[[[40,0],[30,90],[20,250]],[[50,30],[35,150],[30,270]],[[45,60],[40,180],[25,300]],[[30,15],[45,135],[35,250]]];
const fsum=F=>{let x=0,y=0;F.forEach(([m,a])=>{x+=m*Math.cos(a*RAD);y+=m*Math.sin(a*RAD)});return [x,y]};
const closeLay=(v,nar,W)=>{const F=FSETS[v.set%FSETS.length],mx=Math.max(...F.map(q=>q[0]),45);const s=(nar?150:150)/mx;return {F,s,cx:nar?W/2:230,cy:nar?190:200}};
M.forces=[
{after:-1,id:'two',gate:true,title:'Test your guess',cap:'Two 10 N forces pull on one point. Change the angle between them and watch the resultant (amber). The graph tracks R for every angle.',h:[330,570],
 c:[{k:'al',l:'Angle between them',min:0,max:180,st:5,v:0,u:'°'}],
 draw:({v,W,nar})=>{const R=20*Math.cos(v.al/2*RAD),s=nar?13:11.5,ox=nar?165:200,oy=nar?250:240;let g='';
  const t1=[ox+10*s,oy],t2=[ox+10*s*Math.cos(v.al*RAD),oy-10*s*Math.sin(v.al*RAD)],tr=[ox+R*s*Math.cos(v.al/2*RAD),oy-R*s*Math.sin(v.al/2*RAD)];
  g+=L(ox-130,oy,ox+250,oy,'var(--line)',1);
  g+=L(t1[0],t1[1],tr[0],tr[1],MU,1.2,D)+L(t2[0],t2[1],tr[0],tr[1],MU,1.2,D);
  if(v.al>4)g+=arc(ox,oy,34,0,v.al,MU)+T(ox+44*Math.cos(v.al/2*RAD)+4,oy-44*Math.sin(v.al/2*RAD)+4,f(v.al,0)+'°',{s:13});
  g+=A(ox,oy,t1[0],t1[1],B,2.6)+A(ox,oy,t2[0],t2[1],RD,2.6);
  if(R>0.3)g+=A(ox,oy,tr[0],tr[1],AM,4,13)+T(tr[0]+8,tr[1]-8,'R = '+f(R,1)+' N',{k:1});
  g+=T(t1[0]-4,oy+20,'F₁ = 10 N',{a:'middle',c:B})+T(t2[0]+(v.al>100?-8:v.al<20?-60:6),t2[1]+(v.al<20?-14:-8),'F₂ = 10 N',{a:v.al>100?'end':'start',c:RD});
  g+=C(ox,oy,4,INK,INK);
  const b=nar?{x:60,y:330,w:370,h:200}:{x:500,y:30,w:370,h:240};
  const pts=[];for(let a=0;a<=180;a+=2)pts.push([a,20*Math.cos(a/2*RAD)]);
  const pl=plot(b,[0,180],[0,22],[{pts,c:AM,w:2.5}],{xt:[0,45,90,135,180],yt:[0,5,10,15,20],xl:'angle between (°)',yl:'R (N)'});
  g+=pl.s+L(pl.X(0),pl.Y(20),pl.X(180),pl.Y(20),MU,1,D)+T(pl.X(178),pl.Y(20)-6,'adding sizes as numbers: 20 N',{a:'end',s:12})+dot(pl.X(v.al),pl.Y(R),AM,6);
  const msg=v.al===90?'<b>At 90°, R = √(10² + 10²) ≈ 14.1 N</b>, not 20 N. The two forces are partly pulling in different directions, so some of each is "spent" sideways.':v.al===0?'<b>Strongest when side by side.</b> Pointing the same way, and only then, the pulls simply add: 20 N. Open the angle and watch the total shrink.':v.al===180?'Equal and opposite: they cancel completely. R = 0.':'';
  return {svg:g,ro:[['Resultant R',f(R,1)+' N'],['Plain sum of sizes','20 N'],['R as a share of 20 N',Math.round(R/20*100)+'%']],msg}}},
{after:1,id:'resolve',title:'From one force to two components',cap:'Click through the four steps. Then switch the angle to be measured from the y-axis: sine and cosine swap places, which is the single most common slip in exams.',h:[340,470],
 c:[{k:'st',l:'Step',opts:[[1,'1 · The force'],[2,'2 · Project'],[3,'3 · Replace'],[4,'4 · Formulas']],v:1},{k:'F',l:'F',min:10,max:100,st:5,v:60,u:'N'},{k:'th',l:'θ',min:5,max:85,st:1,v:35,u:'°'},{k:'ref',l:'θ measured from',opts:[['x','x-axis'],['y','y-axis']],v:'x'}],
 draw:({v,W,nar})=>{const phi=v.ref==='x'?v.th:90-v.th,Fx=v.F*Math.cos(phi*RAD),Fy=v.F*Math.sin(phi*RAD),s=nar?2.5:2.6,ox=nar?70:90,oy=nar?290:300;let g='';
  const tp=[ox+Fx*s,oy-Fy*s];g+=A(ox-20,oy,ox+290,oy,MU,1.2,8)+A(ox,oy+20,ox,oy-285,MU,1.2,8)+T(ox+292,oy+16,'x',{a:'end'})+T(ox+8,oy-278,'y');
  const fc=v.st>=3?'var(--line)':INK;
  if(v.st>=2){g+=L(tp[0],tp[1],tp[0],oy,MU,1.2,D)+L(tp[0],tp[1],ox,tp[1],MU,1.2,D)+C(tp[0],oy,3.5,MU,MU)+C(ox,tp[1],3.5,MU,MU)}
  g+=A(ox,oy,tp[0],tp[1],fc,v.st>=3?2:3.2,12);
  if(v.st<3)g+=T(ox+Fx*s*0.55-10,oy-Fy*s*0.55-10,'F = '+f(v.F,0)+' N',{k:1,a:'end'});
  if(v.ref==='x')g+=arc(ox,oy,40,0,phi,TL,2)+T(ox+50*Math.cos(phi/2*RAD),oy-50*Math.sin(phi/2*RAD)+5,'θ',{c:TL,k:1});
  else g+=arc(ox,oy,40,phi,90,TL,2)+T(ox+52*Math.cos((phi+90)/2*RAD),oy-52*Math.sin((phi+90)/2*RAD)+5,'θ',{c:TL,k:1});
  if(v.st>=3){g+=A(ox,oy,tp[0],oy,B,3.2,12)+A(tp[0],oy,tp[0],tp[1],RD,3.2,12)+A(ox,oy,ox,tp[1],RD,1.4,8);
   g+=T((ox+tp[0])/2,oy+20,'Fₓ',{a:'middle',c:B,k:1})+T(tp[0]+8,(oy+tp[1])/2,'Fᵧ',{c:RD,k:1})}
  if(v.st>=4){const cx=v.ref==='x'?'F cos θ':'F sin θ',cy=v.ref==='x'?'F sin θ':'F cos θ';g+=T((ox+tp[0])/2,oy+38,cx,{a:'middle',c:B,s:13})+T(tp[0]+8,(oy+tp[1])/2+18,cy,{c:RD,s:13})}
  const X=v.ref==='x'?['cos','sin']:['sin','cos'];
  const txt={1:['A force has a size and a direction.','Here F = '+f(v.F,0)+' N, at θ = '+f(v.th,0)+'° from the '+v.ref+'-axis.','Next: find how much of it acts along each axis.'],
   2:['Drop a perpendicular from the tip','onto each axis. Where it lands','is the size of the component.'],
   3:['Two perpendicular arrows, Fₓ and Fᵧ,','placed head to tail, end exactly where F did.','They can replace F completely.'],
   4:['Fₓ = F '+X[0]+' θ = '+f(v.F,0)+' '+X[0]+' '+f(v.th,0)+'° = '+f(Fx,1)+' N','Fᵧ = F '+X[1]+' θ = '+f(v.F,0)+' '+X[1]+' '+f(v.th,0)+'° = '+f(Fy,1)+' N','Check: √(Fₓ² + Fᵧ²) = '+f(Math.hypot(Fx,Fy),1)+' N = F ✓']}[v.st];
  const tx=nar?24:430,ty=nar?350:90;txt.forEach((l,i)=>g+=T(tx,ty+i*(nar?24:30),l,{s:nar?14.5:16,k:i===0}));
  if(v.ref==='y'&&!nar)g+=T(tx,ty+120,'θ is now taken from the y-axis, so the side',{s:14,c:RD})+T(tx,ty+142,'next to θ is Fᵧ: cos goes with y, sin with x.',{s:14,c:RD});
  if(v.ref==='y'&&nar)g+=T(tx,ty+90,'θ from the y-axis: cos now goes with y.',{s:14,c:RD});
  return {svg:g,ro:[['Fₓ',f(Fx,1)+' N'],['Fᵧ',f(Fy,1)+' N']]}}},
{after:2,id:'para',title:'Parallelogram or triangle: the same arrow',cap:'F₁ = 60 N and F₂ = 40 N, or use the button for the two 10 N forces from the text. Slide F₂ along F₁ until its tail sits on F₁\'s tip. The resultant never moves: the parallelogram rule and head-to-tail addition are the same thing.',h:[330,400],
 c:[{k:'t',l:'Slide F₂',min:0,max:100,st:1,v:0,u:'%'},{k:'al',l:'Angle α between them',min:0,max:180,st:5,v:60,u:'°'}],
 act:{ex1:{l:'Example in the text: two 10 N at 90°',f:v=>{v.ex=1;v.al=90;v.t=0}},ex0:{l:'60 N and 40 N',f:v=>{v.ex=0;v.al=60;v.t=0}}},
 draw:({v,W,nar})=>{const eq=v.ex===1,F1=eq?10:60,F2=eq?10:40,s=(nar?2.4:2.9)*(eq?4.5:1),ox=nar?125:270,oy=nar?280:250,a=v.al*RAD,tt=v.t/100;let g='';
  const P1=[ox+F1*s,oy],d2=[F2*s*Math.cos(a),-F2*s*Math.sin(a)],Rt=[P1[0]+d2[0],P1[1]+d2[1]],R=Math.sqrt(F1*F1+F2*F2+2*F1*F2*Math.cos(a));
  g+=L(ox-120,oy,ox+330,oy,'var(--line)',1);
  g+=`<g opacity=".35">${A(ox,oy,ox+d2[0],oy+d2[1],RD,2)}</g>`+L(ox+d2[0],oy+d2[1],Rt[0],Rt[1],MU,1,D)+L(P1[0],P1[1],Rt[0],Rt[1],MU,1,D);
  g+=A(ox,oy,Rt[0],Rt[1],AM,4,13);{const rl=Math.hypot(Rt[0]-ox,Rt[1]-oy)||1,ux=(Rt[0]-ox)/rl,uy=(Rt[1]-oy)/rl;g+=T(ox+(Rt[0]-ox)*0.62-uy*16,oy+(Rt[1]-oy)*0.62+ux*16+4,'R = '+f(R,eq?2:1)+' N',{k:1})}
  g+=A(ox,oy,P1[0],P1[1],B,2.8)+T((ox+P1[0])/2,oy+20,'F₁ = '+F1+' N',{a:'middle',c:B,k:1});
  const tl=[ox+tt*F1*s,oy];g+=A(tl[0],tl[1],tl[0]+d2[0],tl[1]+d2[1],RD,2.8);{const dl=Math.hypot(d2[0],d2[1])||1,vx=d2[0]/dl,vy=d2[1]/dl;g+=T(tl[0]+d2[0]*0.5+vy*14,tl[1]+d2[1]*0.5-vx*14+4,'F₂ = '+F2+' N',{c:RD,k:1,a:vy<-0.3?'end':'middle'})}
  if(v.al>4)g+=arc(ox,oy,30,0,v.al,MU)+T(ox+40*Math.cos(a/2)+2,oy-40*Math.sin(a/2)+4,'α',{s:14});
  if(tt>0.98&&v.al>4&&v.al<176)g+=arc(P1[0],P1[1],26,v.al,180,TL,2)+T(P1[0]+38*Math.cos((v.al+180)/2*RAD)-4,P1[1]-38*Math.sin((v.al+180)/2*RAD)+4,'180° − α',{c:TL,s:13,a:'end'});
  g+=C(ox,oy,4,INK,INK);
  return {svg:g,ro:[['R from the cosine rule',f(R,eq?2:1)+' N'],['Interior angle at the join',f(180-v.al,0)+'°']],msg:tt>0.98?'Inside the triangle the angle at the join is <b>180° − α</b>. The school cosine rule with that angle, R² = F₁² + F₂² − 2F₁F₂ cos(180° − α), becomes R² = F₁² + F₂² <b>+</b> 2F₁F₂ cos α, because cos(180° − α) = −cos α.':''}}},
{after:3,id:'order',title:'The order doesn\'t matter',cap:'The same four forces chained in different orders. The path changes; the end point, and so R, never does.',h:[400,460],
 c:[{k:'o',l:'Order',opts:[[0,'1 → 2 → 3 → 4'],[1,'3 → 1 → 4 → 2'],[2,'4 → 3 → 2 → 1'],[3,'2 → 4 → 1 → 3']],v:0},{k:'all',l:'Other orders',opts:[[0,'Hide'],[1,'Show']],v:0}],
 draw:({v,W,H})=>{const F=[[50,20],[40,110],[35,200],[30,300]],OR=[[0,1,2,3],[2,0,3,1],[3,2,1,0],[1,3,0,2]],cols=[B,RD,INK,TL];
  const chain=o=>{const p=[[0,0]];o.forEach(i=>{const l=p[p.length-1];p.push([l[0]+F[i][0]*Math.cos(F[i][1]*RAD),l[1]+F[i][0]*Math.sin(F[i][1]*RAD)])});return p};
  const all=OR.map(chain).flat(),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const s=Math.min((W-120)/(x1-x0),(H-80)/(y1-y0)),ox=W/2-(x0+x1)/2*s,oy=H/2+(y0+y1)/2*s+10,S2=p=>[ox+p[0]*s,oy-p[1]*s];let g='';
  if(v.all)OR.forEach((o,k)=>{if(k===v.o)return;const p=chain(o).map(S2);g+=`<g opacity=".25">${PL(p,MU,1.6,D)}</g>`});
  const o=OR[v.o],p=chain(o).map(S2);o.forEach((i,j)=>{g+=A(p[j][0],p[j][1],p[j+1][0],p[j+1][1],cols[i],2.6);const m=[(p[j][0]+p[j+1][0])/2,(p[j][1]+p[j+1][1])/2],L2=Math.hypot(p[j+1][0]-p[j][0],p[j+1][1]-p[j][1]),nx=(p[j+1][1]-p[j][1])/L2,ny=-(p[j+1][0]-p[j][0])/L2;g+=T(m[0]+nx*15,m[1]+ny*15+5,'F'+'₁₂₃₄'[i],{a:'middle',c:cols[i],k:1})});
  const e=p[4];g+=A(p[0][0],p[0][1],e[0],e[1],AM,4,13)+T((p[0][0]+e[0])/2+12,(p[0][1]+e[1])/2+16,'R',{k:1})+C(p[0][0],p[0][1],4,INK,INK)+C(e[0],e[1],6,AM,'none',2);
  const [Rx,Ry]=fsum(F);return {svg:g,ro:[['R',f(Math.hypot(Rx,Ry),1)+' N'],['Direction',f((Math.atan2(Ry,Rx)/RAD+360)%360,1)+'°']],msg:v.all?'Every chain ends on the same point. In numbers this is obvious: Rₓ = ΣFₓ is a sum, and a sum doesn\'t care about order.':''}}},
{after:4,id:'quad',title:'The calculator trap',cap:'Teal is the true resultant; the dashed red arrow is what tan⁻¹(R<sub>y</sub>/R<sub>x</sub>) points to. They agree only in the first and fourth quadrants.',h:[340,400],
 c:[{k:'x',l:'Rₓ',min:-80,max:80,st:1,v:-40,u:'N'},{k:'y',l:'Rᵧ',min:-80,max:80,st:1,v:30,u:'N'}],
 draw:({v,W,H})=>{const cx=W/2,cy=H/2,s=(Math.min(W,H)/2-40)/80;let g='';
  g+=L(cx-85*s,cy,cx+85*s,cy,MU,1.2)+L(cx,cy-85*s,cx,cy+85*s,MU,1.2)+T(cx+85*s,cy-6,'+x',{a:'end'})+T(cx+6,cy-80*s,'+y');
  [['I',1,-1],['II',-1,-1],['III',-1,1],['IV',1,1]].forEach(([q,a,b])=>g+=T(cx+a*60*s,cy+b*60*s,q,{a:'middle',s:18}));
  const tru=((Math.atan2(v.y,v.x)/RAD)+360)%360,raw=v.x?Math.atan(v.y/v.x)/RAD:90*Math.sign(v.y),len=Math.hypot(v.x,v.y);
  const ex=cx+len*s*Math.cos(raw*RAD),ey=cy-len*s*Math.sin(raw*RAD);
  if(v.x<0)g+=`<g ${D}>${A(cx,cy,ex,ey,RD,2)}</g>`+T(ex+8,ey,`tan⁻¹ gives ${f(raw,1)}°`,{c:RD});
  g+=A(cx,cy,cx+v.x*s,cy-v.y*s,TL,3)+T(cx+v.x*s+(v.x<0?-8:8),cy-v.y*s-8,`R at ${f(tru,1)}°`,{k:1,a:v.x<0?'end':'start'});
  if(len>3)g+=arc(cx,cy,34,0,tru,TL);
  const fix=v.x<0?'add 180°':v.y<0?'add 360° (or quote it as negative)':'none needed';
  return {svg:g,ro:[['tan⁻¹(Rᵧ/Rₓ)',f(raw,1)+'°'],['True direction',f(tru,1)+'°'],['Correction',fix]],msg:v.x<0?'<b>Rₓ is negative</b>, so R points left: the calculator\'s answer is off by exactly 180°.':''}}},
{after:5,id:'close',drag:true,title:'Your turn: balance the point',cap:'Three forces act on a ring. Drag the teal handle to draw the one extra force that holds the ring still. Work it out from components first, then check. The polygon appears once you check.',h:[400,720],
 c:[],
 act:{chk:{l:'Check my arrow',f:v=>{v.chk=1}},ans:{l:'Show the answer',f:v=>{const [x,y]=fsum(FSETS[v.set%FSETS.length]);v.ux=-x;v.uy=-y;v.chk=1;v.shown=1}},nw:{l:'New forces',f:v=>{v.set++;v.ux=10;v.uy=-10;v.chk=0;v.shown=0}}},
 drag:(v,p,ph)=>{if(ph==='end')return true;const W=p.nar?460:900,o=closeLay(v,p.nar,W);if(ph==='start'){const hx=o.cx+v.ux*o.s,hy=o.cy-v.uy*o.s;if(Math.hypot(p.x-hx,p.y-hy)>34)return false}
  let ux=(p.x-o.cx)/o.s,uy=(o.cy-p.y)/o.s;const m=Math.hypot(ux,uy),mx=80;if(m>mx){ux*=mx/m;uy*=mx/m}v.ux=Math.round(ux*2)/2;v.uy=Math.round(uy*2)/2;v.chk=0;return true},
 draw:({v,W,nar})=>{if(v.set===undefined){v.set=0;v.ux=10;v.uy=-10;v.chk=0}const o=closeLay(v,nar,W),F=o.F,[Rx,Ry]=fsum(F),Ex=-Rx,Ey=-Ry,cols=[B,RD,INK];let g='';
  g+=L(o.cx-170,o.cy,o.cx+170,o.cy,'var(--line)',1)+L(o.cx,o.cy-170,o.cx,o.cy+170,'var(--line)',1)+T(o.cx+168,o.cy-6,'x',{a:'end',c:MU})+T(o.cx+6,o.cy-160,'y',{c:MU});
  F.forEach(([m,a],i)=>{const t=[o.cx+m*o.s*Math.cos(a*RAD),o.cy-m*o.s*Math.sin(a*RAD)];g+=A(o.cx,o.cy,t[0],t[1],cols[i],2.6)+T(t[0]+(Math.cos(a*RAD)<-0.2?-8:8),t[1]+(Math.sin(a*RAD)>0.3?-6:16),`F${'₁₂₃'[i]} = ${m} N, ${a}°`,{c:cols[i],s:13,a:Math.cos(a*RAD)<-0.2?'end':'start'})});
  const ht=[o.cx+v.ux*o.s,o.cy-v.uy*o.s];g+=A(o.cx,o.cy,ht[0],ht[1],TL,3.2,12)+C(ht[0],ht[1],11,TL,'var(--bg)',2.4)+C(ht[0],ht[1],4,TL,TL);
  g+=C(o.cx,o.cy,7,INK,'var(--bg)',2.4);
  const um=Math.hypot(v.ux,v.uy),ua=(Math.atan2(v.uy,v.ux)/RAD+360)%360,Em=Math.hypot(Ex,Ey),Ea=(Math.atan2(Ey,Ex)/RAD+360)%360,err=Math.hypot(v.ux-Ex,v.uy-Ey),ok=err<0.1*Em+1.5;
  if(v.chk){const px=nar?40:500,py=nar?420:40,pw=nar?380:360,ph=nar?270:330,pts=[[0,0]];[...F,[um,ua]].forEach(([m,a])=>{const l=pts[pts.length-1];pts.push([l[0]+m*Math.cos(a*RAD),l[1]+m*Math.sin(a*RAD)])});
   const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),k=Math.min((pw-60)/Math.max(1,Math.max(...xs)-Math.min(...xs)),(ph-70)/Math.max(1,Math.max(...ys)-Math.min(...ys)),3.2),qx=px+pw/2-(Math.max(...xs)+Math.min(...xs))/2*k,qy=py+ph/2+12+(Math.max(...ys)+Math.min(...ys))/2*k,Q=q=>[qx+q[0]*k,qy-q[1]*k];
   g+=T(px,py+8,'Force polygon with your arrow',{k:1});
   [...cols,TL].forEach((c,i)=>{const a=Q(pts[i]),b=Q(pts[i+1]);g+=A(a[0],a[1],b[0],b[1],c,2.6)});const a0=Q(pts[0]),e=Q(pts[4]);g+=C(a0[0],a0[1],4,INK,INK);
   if(!ok)g+=L(e[0],e[1],a0[0],a0[1],RD,1.5,D)+T((e[0]+a0[0])/2+6,(e[1]+a0[1])/2-6,'gap = '+f(err,1)+' N',{c:RD,s:13});else g+=T(px+pw/2,py+ph-6,'It closes: R = 0',{a:'middle',k:1,c:TL})}
  else g+=T(nar?40:500,nar?420:60,'Hint: find ΣFₓ and ΣFᵧ first.',{s:15,c:MU})+T(nar?40:500,nar?444:84,'Your arrow must cancel both.',{s:15,c:MU});
  let msg='';if(v.chk&&!v.shown){if(ok)msg='<b>Balanced.</b> Your force cancels ΣFₓ = '+f(Rx,1)+' N and ΣFᵧ = '+f(Ry,1)+' N, so the polygon closes.';else{const dm=um-Em,da=((ua-Ea+540)%360)-180;msg='<b>Not yet.</b> '+(Math.abs(dm)>0.1*Em?`Your arrow is ${dm>0?'too long':'too short'} by about ${f(Math.abs(dm),0)} N. `:'')+(Math.abs(da)>6?`Its direction is ${f(Math.abs(da),0)}° too far ${da>0?'anticlockwise':'clockwise'}. `:'')+'The red gap in the polygon is what is left over.'}}
  if(v.shown)msg='The balancing force is '+f(Em,1)+' N at '+f(Ea,1)+'°: the resultant of the three, reversed (ΣFₓ = '+f(Rx,1)+' N, ΣFᵧ = '+f(Ry,1)+' N).';
  return {svg:g,ro:[['Your arrow',f(um,1)+' N at '+f(ua,0)+'°'],['ΣFₓ of the three',v.chk?f(Rx,1)+' N':'work it out']],msg}}},
{after:6,id:'lami',title:'Which angle goes with which force?',cap:'A 100 N weight on two ropes. Pick a force: Lami pairs it with the angle between the other two (left). In the force triangle (right) that angle\'s supplement sits opposite the same force, which is why the sine rule turns into Lami.',h:[360,680],
 c:[{k:'sel',l:'Force',opts:[[0,'T₁'],[1,'T₂'],[2,'W']],v:0},{k:'a',l:'Rope 1',min:15,max:75,st:5,v:30,u:'°'},{k:'b',l:'Rope 2',min:15,max:75,st:5,v:45,u:'°'}],
 draw:({v,W,nar})=>{const Wt=100,a=v.a,b=v.b,T1=Wt*Math.cos(b*RAD)/Math.sin((a+b)*RAD),T2=Wt*Math.cos(a*RAD)/Math.sin((a+b)*RAD);
  const dirs=[a,180-b,270],mags=[T1,T2,Wt],cols=[B,RD,AM],nm=['T₁','T₂','W'],angs=[90+b,90+a,180-a-b];let g='';
  const cx=nar?W/2:220,cy=nar?170:190,s=1.1;
  g+=L(cx-170,cy,cx+170,cy,'var(--line)',1);
  dirs.forEach((d,i)=>{const t=[cx+mags[i]*s*Math.cos(d*RAD),cy-mags[i]*s*Math.sin(d*RAD)];g+=A(cx,cy,t[0],t[1],cols[i],i===v.sel?3.6:2.4);g+=T(t[0]+(Math.cos(d*RAD)<-0.2?-8:8),t[1]+(d===270?-4:-6),nm[i],{c:cols[i],k:1,a:Math.cos(d*RAD)<-0.2?'end':'start'})});
  const o=[0,1,2].filter(i=>i!==v.sel),d1=dirs[o[0]],d2=dirs[o[1]];let lo=Math.min(d1,d2),hi=Math.max(d1,d2);if(hi-lo>180){[lo,hi]=[hi,lo+360]}
  g+=arc(cx,cy,42,lo,hi,TL,3)+T(cx+62*Math.cos((lo+hi)/2*RAD),cy-62*Math.sin((lo+hi)/2*RAD)+5,f(angs[v.sel],0)+'°',{a:'middle',c:TL,k:1});
  g+=C(cx,cy,5,INK,INK);
  const s2=nar?1.25:1.35,p0=[nar?W/2-60:620,nar?380:50],p1=[p0[0],p0[1]+Wt*s2],p2=[p1[0]+T1*s2*Math.cos(a*RAD),p1[1]-T1*s2*Math.sin(a*RAD)];
  const V=[p0,p1,p2],side=[[1,2],[2,0],[0,1]],opp=[0,1,2];
  g+=T(p0[0]-60,p0[1]-16,'Force triangle',{k:1});
  side.forEach(([i,j],k)=>{g+=A(V[i][0],V[i][1],V[j][0],V[j][1],cols[k],k===v.sel?3.6:2.4);const m=[(V[i][0]+V[j][0])/2,(V[i][1]+V[j][1])/2];g+=T(m[0]+(k===2?-10:10),m[1]+(k===0?14:0),nm[k],{c:cols[k],k:1,a:k===2?'end':'start'})});
  const vx=v.sel===0?0:v.sel===1?1:2,nb=[0,1,2].filter(i=>i!==vx),ia=inner(V[vx],V[nb[0]],V[nb[1]],24,TL,3);
  g+=ia.s+T(V[vx][0]+40*Math.cos(ia.mid*RAD),V[vx][1]-40*Math.sin(ia.mid*RAD)+5,f(ia.d,0)+'°',{a:'middle',c:TL,k:1});
  const r=mags.map((m,i)=>m/Math.sin(angs[i]*RAD));
  return {svg:g,ro:[['T₁ / sin '+f(angs[0],0)+'°',f(r[0],1)],['T₂ / sin '+f(angs[1],0)+'°',f(r[1],1)],['W / sin '+f(angs[2],0)+'°',f(r[2],1)],['T₁, T₂',f(T1,1)+' N, '+f(T2,1)+' N']],msg:`${nm[v.sel]} pairs with <b>${f(angs[v.sel],0)}°</b>, the angle between the other two. Opposite ${nm[v.sel]} in the triangle sits ${f(180-angs[v.sel],0)}° = 180° − ${f(angs[v.sel],0)}°, and sin of both is the same.`}}},
{after:'+6',id:'cables',title:'Two cables and a weight',cap:'Left: the knot and its cables. Right: the closed force triangle. Make the cables flatter and watch the tensions climb far above the weight.',h:[340,620],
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
const balLay=nar=>nar?{cx:190,cy:200,s:55}:{cx:430,cy:210,s:88};
const BEAMS=[{L:6,P:[[20,2],[10,5]]},{L:8,P:[[30,2],[15,6]]},{L:5,P:[[40,3.5]]},{L:6,P:[[12,1],[24,4]]}];
const rxLay=(v,nar)=>{const bm=BEAMS[v.set%BEAMS.length],x0=nar?55:150,s=(nar?350:600)/bm.L;return {bm,x0,s,y0:nar?170:170,k:nar?2.4:3}};
const reacs=bm=>{const tot=bm.P.reduce((a,p)=>a+p[0],0),MA=bm.P.reduce((a,p)=>a+p[0]*p[1],0),RB=MA/bm.L;return [tot-RB,RB,tot,MA]};
const varLay=nar=>nar?{ox:70,oy:290,s:85}:{ox:160,oy:290,s:100};
const cplLay=nar=>nar?{cx:230,cy:190,s:95}:{cx:330,cy:200,s:140};
M.moments=[
{after:-1,id:'balance',gate:true,drag:true,title:'Test your guess',cap:'The 20 N weight hangs 2 m left of the pivot. Drag the 40 N weight (or use the slider) until the bar levels.',h:[330,330],
 c:[{k:'x',l:'40 N weight at',min:0.25,max:4,st:0.25,v:3,u:'m'}],
 drag:(v,p,ph)=>{if(ph==='end')return true;const o=balLay(p.nar),bx=o.cx+v.x*o.s;if(ph==='start'&&(Math.abs(p.x-bx)>40||p.y<o.cy-30))return false;v.x=Math.max(0.25,Math.min(4,Math.round((p.x-o.cx)/o.s*4)/4));return true},
 draw:({v,nar})=>{const o=balLay(nar),SM=20*2-40*v.x,tilt=Math.max(-1,Math.min(1,SM/60))*9;let g='';
  g+=`<path d="M${o.cx},${o.cy} l-16,30 h32z" style="fill:var(--bg);stroke:var(--ink);stroke-width:2"/>`+L(o.cx-30,o.cy+30,o.cx+30,o.cy+30,INK,2);
  let b=L(o.cx-2.4*o.s,o.cy,o.cx+4.3*o.s,o.cy,INK,7);
  for(let m=-2;m<=4;m++)b+=L(o.cx+m*o.s,o.cy-5,o.cx+m*o.s,o.cy+5,'var(--bg)',1.5)+T(o.cx+m*o.s,o.cy-12,Math.abs(m)+(m===0?'':' m'),{a:'middle',s:12,c:MU});
  const hang=(x,w,lab,c)=>{const px=o.cx+x*o.s,hh=w===40?44:34;return L(px,o.cy+4,px,o.cy+38,MU,1.4)+R(px-hh/2,o.cy+38,hh,hh,c,0.25,c,2)+T(px,o.cy+38+hh/2+5,lab,{a:'middle',k:1,s:13})};
  b+=hang(-2,20,'20 N',RD)+hang(v.x,40,'40 N',B);
  g+=`<g transform="rotate(${-tilt} ${o.cx} ${o.cy})">${b}</g>`+C(o.cx,o.cy,4,INK,INK);
  const st=Math.abs(SM)<0.01?'Level: balanced':SM>0?'Left end drops':'Right end drops';g+=T(nar?16:40,40,st,{k:1,s:16,c:Math.abs(SM)<0.01?TL:INK});
  return {svg:g,ro:[['Moment of 20 N','20 × 2 = 40 N·m ↺'],['Moment of 40 N','40 × '+f(v.x,2)+' = '+f(40*v.x,0)+' N·m ↻'],['Net moment',f(SM,0)+' N·m']],msg:Math.abs(SM)<0.01?'<b>Balanced at 1 m, halfway out.</b> 20 × 2 = 40 × 1: twice the weight needs half the distance. What balances is the product, force × distance.':''}}},
{after:2,id:'hyper',title:'Same moment, different mixes',cap:'Every point on the curve gives 40 N·m. The shaded rectangle has width d and height F, so its area is the moment: it changes shape but never size.',h:[330,560],
 c:[{k:'d',l:'Distance d',min:0.25,max:4,st:0.05,v:1,u:'m'}],
 draw:({v,W,nar})=>{const F=40/v.d;let g='';
  const px=nar?60:60,py=nar?150:190,s=nar?85:85;
  g+=`<path d="M${px},${py} l-12,22 h24z" style="fill:var(--bg);stroke:var(--ink);stroke-width:2"/>`+L(px-10,py,px+4.3*s,py,INK,6);
  const fx=px+v.d*s,al=Math.min(150,F*0.95);g+=A(fx,py-al-6,fx,py-5,RD,3,12)+T(fx+(v.d>3.4?-8:8),py-al+6,'F = '+f(F,1)+' N',{c:RD,k:1,a:v.d>3.4?'end':'start'});
  g+=L(px,py+30,fx,py+30,AM,1.5)+L(px,py+24,px,py+36,AM,1.5)+L(fx,py+24,fx,py+36,AM,1.5)+T((px+fx)/2,py+48,'d = '+f(v.d,2)+' m',{a:'middle',c:AM,s:13});
  const b=nar?{x:60,y:300,w:370,h:220}:{x:500,y:28,w:370,h:250};const pts=[];for(let d=0.25;d<=4.001;d+=0.05)pts.push([d,40/d]);
  const pl=plot(b,[0,4],[0,170],[{pts,c:TL,w:2.5}],{xt:[0,1,2,3,4],yt:[0,40,80,120,160],xl:'d (m)',yl:'F (N)'});
  g+=R(pl.X(0),pl.Y(F),pl.X(v.d)-pl.X(0),pl.Y(0)-pl.Y(F),AM,0.25,AM,1.2)+pl.s+dot(pl.X(v.d),pl.Y(F),RD,6);
  g+=T((pl.X(0)+pl.X(v.d))/2,Math.min(pl.Y(F/2)+5,pl.Y(0)-10),'40 N·m',{a:'middle',k:1,s:v.d<0.6?11:14});
  return {svg:g,ro:[['Force needed',f(F,1)+' N'],['F × d',f(F*v.d,0)+' N·m']],msg:v.d<=0.3?'Near the pivot you need a huge force: that is why a door pushed by its hinge barely moves.':v.d>=3.9?'Far out, 10 N is enough: the long handle of a wheelbarrow or crowbar.':''}}},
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
{after:4,id:'varignon',drag:true,title:'Two ways to the same moment',cap:'Drag the point where F acts. "F × d" uses the perpendicular distance to the line of action. "Components" splits F into Fₓ and Fᵧ, each with an easy arm. The totals always agree.',h:[360,520],
 c:[{k:'vw',l:'Method',opts:[['fd','F × d'],['cmp','Components']],v:'fd'},{k:'F',l:'F',min:10,max:100,st:5,v:50,u:'N'},{k:'th',l:'Angle of F',min:0,max:180,st:5,v:60,u:'°'}],
 drag:(v,p,ph)=>{if(v.x===undefined){v.x=2;v.y=1}if(ph==='end')return true;const o=varLay(p.nar),ax=o.ox+v.x*o.s,ay=o.oy-v.y*o.s;if(ph==='start'&&Math.hypot(p.x-ax,p.y-ay)>32)return false;v.x=Math.max(-0.5,Math.min(3,Math.round((p.x-o.ox)/o.s*10)/10));v.y=Math.max(-0.6,Math.min(2.4,Math.round((o.oy-p.y)/o.s*10)/10));return true},
 draw:({v,W,nar})=>{if(v.x===undefined){v.x=2;v.y=1}const o=varLay(nar),Fx=v.F*Math.cos(v.th*RAD),Fy=v.F*Math.sin(v.th*RAD),Mo=v.x*Fy-v.y*Fx,k=1.3;let g='';
  const O=[o.ox,o.oy],Ap=[o.ox+v.x*o.s,o.oy-v.y*o.s];
  g+=A(o.ox-50,o.oy,o.ox+3.4*o.s,o.oy,'var(--line)',1.2,8)+A(o.ox,o.oy+50,o.ox,o.oy-2.6*o.s,'var(--line)',1.2,8)+T(o.ox+3.4*o.s,o.oy+16,'x',{a:'end',c:MU})+T(o.ox+8,o.oy-2.5*o.s,'y',{c:MU});
  g+=L(O[0],O[1],Ap[0],Ap[1],MU,1.2,D);
  const ux=Math.cos(v.th*RAD),uy=Math.sin(v.th*RAD),tip=[Ap[0]+Fx*k,Ap[1]-Fy*k];
  if(v.vw==='fd'){const t=-(v.x*ux+v.y*uy),fp=[v.x+t*ux,v.y+t*uy],FP=[o.ox+fp[0]*o.s,o.oy-fp[1]*o.s];const e1=[Ap[0]-ux*400,Ap[1]+uy*400],e2=[Ap[0]+ux*400,Ap[1]-uy*400];
   g+=L(e1[0],e1[1],e2[0],e2[1],RD,1,'stroke-dasharray="3 5"')+L(O[0],O[1],FP[0],FP[1],AM,2.6)+C(FP[0],FP[1],3.5,AM,AM)+T((O[0]+FP[0])/2+8,(O[1]+FP[1])/2-6,'d = '+f(Math.abs(Mo)/v.F,2)+' m',{c:AM,k:1,s:13});
   g+=A(Ap[0],Ap[1],tip[0],tip[1],RD,3,12)+T(tip[0]+6,tip[1]-4,'F',{c:RD,k:1})}
  else{g+=`<g opacity=".25">${A(Ap[0],Ap[1],tip[0],tip[1],RD,2)}</g>`;
   if(Math.abs(Fx)>0.5)g+=A(Ap[0],Ap[1],Ap[0]+Fx*k,Ap[1],B,3,11)+T(Ap[0]+Fx*k+(Fx>0?6:-6),Ap[1]+16,'Fₓ',{c:B,k:1,a:Fx>0?'start':'end'})+L(o.ox-6,Ap[1],o.ox+6,Ap[1],B,2)+L(O[0],O[1],O[0],Ap[1],B,2.4)+T(o.ox-8,(O[1]+Ap[1])/2,'arm y',{c:B,a:'end',s:12});
   if(Math.abs(Fy)>0.5)g+=A(Ap[0],Ap[1],Ap[0],Ap[1]-Fy*k,TL,3,11)+T(Ap[0]+8,Ap[1]-Fy*k+4,'Fᵧ',{c:TL,k:1})+L(O[0],O[1]+0,Ap[0],O[1],TL,2.4)+T((O[0]+Ap[0])/2,O[1]+18,'arm x',{c:TL,a:'middle',s:12})}
  g+=C(O[0],O[1],5,INK,INK)+T(O[0]-10,O[1]+18,'O',{k:1,a:'end'})+C(Ap[0],Ap[1],10,TL,'var(--bg)',2.2)+C(Ap[0],Ap[1],3.5,TL,TL)+T(Ap[0]-14,Ap[1]-12,'A ('+f(v.x,1)+', '+f(v.y,1)+')',{a:'end',s:12});
  const tx=nar?24:560,ty=nar?380:80,dy=nar?26:32,sg=Mo>=0?'↺':'↻';
  const lines=v.vw==='fd'?[['F × d = '+f(v.F,0)+' × '+f(Math.abs(Mo)/v.F,2),1],['= '+f(Math.abs(Mo),1)+' N·m '+sg,1],['Finding d means geometry with',0],['the line of action.',0]]:[['x Fᵧ = '+f(v.x,1)+' × '+f(Fy,1)+' = '+f(v.x*Fy,1),1],['− y Fₓ = −'+f(v.y,1)+' × '+f(Fx,1)+' = '+f(-v.y*Fx,1),1],['Sum = '+f(Mo,1)+' N·m '+sg,1],['No geometry: just multiply and add.',0]];
  lines.forEach(([t,b],i)=>g+=T(tx,ty+i*dy,t,{k:b,s:nar?15:17,c:b?INK:MU}));
  return {svg:g,ro:[['Moment about O',f(Mo,1)+' N·m '+(Math.abs(Mo)<0.05?'':sg)]]}}},
{after:5,id:'rhr',title:'The moment as an arrow',cap:'r and F lie flat in the xy-plane. Their moment is an arrow along z with length r F sin φ: up when the turning is anticlockwise seen from above, down when clockwise. Its length equals the shaded area.',h:[360,400],
 c:[{k:'ph',l:'Angle φ from r to F',min:0,max:360,st:5,v:60,u:'°'},{k:'F',l:'F',min:10,max:100,st:5,v:60,u:'N'}],
 draw:({v,W,H,nar})=>{const r=1.2,Mz=r*v.F*Math.sin(v.ph*RAD),O=[W/2,H*0.58],s=nar?110:120,fs=nar?1.4:1.5,ex=[-0.866,0.5],ey=[0.866,0.5],P2=(x,y,z=0)=>[O[0]+(x*ex[0]+y*ey[0])*s,O[1]+(x*ex[1]+y*ey[1])*s-z*s];let g='';
  const pl=[P2(-1.2,-1.2),P2(1.4,-1.2),P2(1.4,1.4),P2(-1.2,1.4)];g+=P(pl,'var(--line)',0.18,'var(--line)',1);
  g+=A(O[0],O[1],...P2(1.5,0),MU,1.2,8)+T(...P2(1.6,0.05),'x',{c:MU})+A(O[0],O[1],...P2(0,1.5),MU,1.2,8)+T(...P2(0.05,1.62),'y',{c:MU})+A(O[0],O[1],...P2(0,0,1.25),MU,1.2,8)+T(P2(0,0,1.25)[0]+8,P2(0,0,1.25)[1]+4,'z',{c:MU});
  const Fv=[v.F*Math.cos(v.ph*RAD)/100*fs,v.F*Math.sin(v.ph*RAD)/100*fs],rv=[r/1.2,0];
  g+=P([P2(0,0),P2(rv[0],0),P2(rv[0]+Fv[0],Fv[1]),P2(Fv[0],Fv[1])],AM,0.2,AM,1);
  const ps=v.ph>180?v.ph-360:v.ph,n=Math.max(2,Math.ceil(Math.abs(ps)/6)),arcp=[];for(let i=0;i<=n;i++){const a=ps*i/n*RAD;arcp.push(P2(0.35*Math.cos(a),0.35*Math.sin(a)))}
  if(Math.abs(ps)>8&&Math.abs(ps)<172){g+=PL(arcp,TL,2.4);const e=arcp[n],q=arcp[n-1];g+=A(q[0],q[1],e[0],e[1],TL,2.4,10)}
  g+=A(O[0],O[1],...P2(rv[0],0),B,3,11)+T(P2(rv[0],0)[0]-10,P2(rv[0],0)[1]+18,'r',{c:B,k:1});
  g+=A(O[0],O[1],...P2(Fv[0],Fv[1]),RD,3,11)+T(P2(Fv[0],Fv[1])[0]+8,P2(Fv[0],Fv[1])[1]+16,'F',{c:RD,k:1});
  const mz=Mz/100*1.3;if(Math.abs(Mz)>0.5)g+=A(O[0],O[1],...P2(0,0,mz),TL,4.5,14)+T(P2(0,0,mz)[0]+12,P2(0,0,mz)[1]+(mz>0?6:10),'M = '+f(Math.abs(Mz),1)+' N·m',{c:TL,k:1});
  g+=C(O[0],O[1],4,INK,INK);
  const dir=Math.abs(Mz)<0.5?'zero: F lies along r':Mz>0?'+z (up): anticlockwise seen from above':'−z (down): clockwise seen from above';
  return {svg:g,ro:[['M_z = r F sin φ',f(Mz,1)+' N·m'],['Direction',dir]],msg:v.ph>180&&v.ph<360?'Past 180° sin φ is negative, so the arrow flips downward. In 2D that is simply a clockwise (negative) moment.':''}}},
{after:6,id:'couple',drag:true,title:'A couple turns the same about every point',cap:'Two equal and opposite forces, a apart. Drag point O anywhere, even off the body. Each force\'s moment about O changes; their sum stays F × a.',h:[380,530],
 c:[{k:'F',l:'F',min:10,max:100,st:5,v:40,u:'N'},{k:'a',l:'Separation a',min:0.4,max:2,st:0.1,v:1.2,u:'m'}],
 drag:(v,p,ph)=>{if(v.ox===undefined){v.ox=-1.4;v.oy=0.7}if(ph==='end')return true;const o=cplLay(p.nar),px=o.cx+v.ox*o.s,py=o.cy-v.oy*o.s;if(ph==='start'&&Math.hypot(p.x-px,p.y-py)>32)return false;v.ox=Math.max(-2,Math.min(p.nar?2:2.1,Math.round((p.x-o.cx)/o.s*10)/10));v.oy=Math.max(-1.1,Math.min(1.1,Math.round((o.cy-p.y)/o.s*10)/10));return true},
 draw:({v,W,nar})=>{if(v.ox===undefined){v.ox=-1.4;v.oy=0.7}const o=cplLay(nar),k=1.2;let g='';
  const xr=v.a/2,xl=-v.a/2,M1=(xr-v.ox)*v.F,M2=(xl-v.ox)*(-v.F),X=x=>o.cx+x*o.s,Y=y=>o.cy-y*o.s;
  g+=`<rect x="${X(-1.15)}" y="${Y(0.32)}" width="${2.3*o.s}" height="${0.64*o.s}" rx="14" style="fill:var(--teal);fill-opacity:.08;stroke:var(--mut);stroke-width:1.5"/>`;
  g+=L(X(xr),Y(1.25),X(xr),Y(-1.25),B,1,'stroke-dasharray="3 5"')+L(X(xl),Y(1.25),X(xl),Y(-1.25),RD,1,'stroke-dasharray="3 5"');
  g+=A(X(xr),o.cy+v.F*k/2,X(xr),o.cy-v.F*k/2,B,3.2,12)+T(X(xr)+8,o.cy-v.F*k/2+4,'F',{c:B,k:1})+A(X(xl),o.cy-v.F*k/2,X(xl),o.cy+v.F*k/2,RD,3.2,12)+T(X(xl)-8,o.cy+v.F*k/2,'F',{c:RD,k:1,a:'end'});
  g+=L(X(xl),o.cy+v.F*k/2+14,X(xr),o.cy+v.F*k/2+14,AM,1.4)+T(o.cx,o.cy+v.F*k/2+30,'a = '+f(v.a,1)+' m',{a:'middle',c:AM,s:13});
  const op=[X(v.ox),Y(v.oy)];g+=L(op[0],op[1],X(xr),op[1],B,2,D)+L(op[0],op[1],X(xl),op[1],RD,2,D);
  g+=C(op[0],op[1],11,INK,'var(--bg)',2.2)+T(op[0],op[1]+5,'O',{a:'middle',k:1,s:13});
  const tx=nar?24:640,ty=nar?400:90,dy=nar?26:32,sg=x=>(x>=0?'+':'−')+f(Math.abs(x),1);
  [['About O:',1],['blue F: '+sg(M1)+' N·m',0],['red F: '+sg(M2)+' N·m',0],['sum: '+sg(M1+M2)+' N·m ↺',1],['= F × a = '+f(v.F*v.a,1),1]].forEach(([t,b],i)=>g+=T(tx,ty+i*dy,t,{k:b,s:nar?15:17,c:i===1?B:i===2?RD:INK}));
  return {svg:g,ro:[['Net force','0 N'],['Moment about O',f(M1+M2,1)+' N·m ↺']]}}},
{after:7,id:'react',drag:true,title:'Your turn: find the reactions',cap:'Drag the bottom of each reaction arrow (A and B) to the size you calculate, then check. Use ΣM about A for B, then ΣFᵧ for A.',h:[400,420],
 c:[],
 act:{chk:{l:'Check',f:v=>{v.chk=1}},ans:{l:'Show the answer',f:v=>{const r=reacs(BEAMS[v.set%BEAMS.length]);v.ra=r[0];v.rb=r[1];v.chk=1;v.shown=1}},nw:{l:'New beam',f:v=>{v.set++;v.ra=10;v.rb=10;v.chk=0;v.shown=0}}},
 drag:(v,p,ph)=>{if(v.set===undefined){v.set=0;v.ra=10;v.rb=10}if(ph==='end'){v.g=null;return true}const o=rxLay(v,p.nar),xa=o.x0,xb=o.x0+o.bm.L*o.s,ya=o.y0+34+v.ra*o.k,yb=o.y0+34+v.rb*o.k;
  if(ph==='start'){if(Math.hypot(p.x-xa,p.y-ya)<34)v.g='a';else if(Math.hypot(p.x-xb,p.y-yb)<34)v.g='b';else return false}
  const val=Math.max(0,Math.min(60,Math.round((p.y-o.y0-34)/o.k*2)/2));if(v.g==='a')v.ra=val;else if(v.g==='b')v.rb=val;v.chk=0;return true},
 draw:({v,W,nar})=>{if(v.set===undefined){v.set=0;v.ra=10;v.rb=10}const o=rxLay(v,nar),bm=o.bm,[RA,RB,tot,MA]=reacs(bm),X=x=>o.x0+x*o.s;let g='';
  const eF=v.ra+v.rb-tot,eM=v.rb*bm.L-MA,ok=Math.abs(v.ra-RA)<=0.06*tot+0.5&&Math.abs(v.rb-RB)<=0.06*tot+0.5;
  const tilt=v.chk&&!ok?Math.max(-6,Math.min(6,eM/(tot*bm.L)*40)):0,lift=v.chk&&!ok?Math.max(-18,Math.min(18,eF/tot*40)):0;
  let b=L(X(0),o.y0,X(bm.L),o.y0,INK,7);bm.P.forEach(([P,a])=>{b+=A(X(a),o.y0-24-P*o.k*0.9,X(a),o.y0-5,RD,3,11)+T(X(a),o.y0-30-P*o.k*0.9,P+' kN',{a:'middle',c:RD,k:1,s:13})});
  g+=`<g transform="translate(0 ${-lift}) rotate(${-tilt} ${X(bm.L/2)} ${o.y0})">${b}</g>`;
  g+=`<path d="M${X(0)},${o.y0+4} l-12,22 h24z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>`+C(X(bm.L)-6,o.y0+22,4,MU)+C(X(bm.L)+6,o.y0+22,4,MU)+`<path d="M${X(bm.L)},${o.y0+4} l-12,14 h24z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>`;
  [[0,v.ra,'A'],[bm.L,v.rb,'B']].forEach(([x,r,n])=>{const yb=o.y0+34+r*o.k;if(r>0.4)g+=A(X(x),yb,X(x),o.y0+34,TL,3.2,12);g+=C(X(x),yb,11,TL,'var(--bg)',2.2)+C(X(x),yb,3.5,TL,TL)+T(X(x)+(x?-16:16),yb+5,n+' = '+f(r,1)+' kN',{a:x?'end':'start',c:TL,k:1,s:13})});
  for(let m=0;m<=bm.L;m++)g+=L(X(m),o.y0-4,X(m),o.y0+4,'var(--bg)',1.4);g+=T(X(bm.L/2),o.y0+(nar?34:36),bm.L+' m span · marks every 1 m',{a:'middle',s:12,c:MU});
  let msg='';if(v.chk&&!v.shown){if(ok)msg='<b>Balanced.</b> ΣFᵧ = 0 and ΣM = 0: the beam sits still.';else{const p=[];if(Math.abs(eM)>0.06*tot*bm.L*0.5)p.push(`Moments about A don't balance: B × ${bm.L} should equal ${f(MA,1)} kN·m, yours gives ${f(v.rb*bm.L,1)}.`);if(Math.abs(eF)>0.5)p.push(`Your reactions add to ${f(v.ra+v.rb,1)} kN, but the loads total ${tot} kN.`);msg='<b>Not yet.</b> The beam '+(lift>0?'lifts':lift<0?'sinks':'')+(tilt?(lift?' and tips':'tips'):'')+'. '+p.join(' ')}}
  if(v.shown)msg=`A = ${f(RA,2)} kN, B = ${f(RB,2)} kN. Moments about A: ${f(MA,1)} = ${bm.L} B. Then A = ${tot} − B.`;
  return {svg:g,ro:[['Your A, B',f(v.ra,1)+' kN, '+f(v.rb,1)+' kN'],['Total load',tot+' kN']],msg}}},
{after:'+7',id:'udl',title:'A distributed load acts like one force at its centroid',cap:'For the reactions, replace the load diagram by a single force equal to its area, acting through its centroid (red dashed). Switch between a uniform and a triangular load.',h:[300,330],
 c:[{k:'ty',l:'Load',opts:[['u','Uniform'],['t','Triangular']],v:'u'},{k:'w',l:'Peak w',min:1,max:20,st:1,v:10,u:'kN/m'},{k:'L',l:'Span',min:2,max:10,st:0.5,v:6,u:'m'}],
 draw:({v,W,H,nar})=>{const x0=nar?40:120,x1=W-(nar?40:120),by=H-90,sx=(x1-x0)/v.L,hmax=110;let g='';
  const tri=v.ty==='t',Rt=tri?v.w*v.L/2:v.w*v.L,xb=tri?2*v.L/3:v.L/2,RB=Rt*xb/v.L,RA=Rt-RB;
  const hh=x=>tri?hmax*x/v.L*(v.w/20):hmax*(v.w/20);
  let pts=[[x0,by-4]];for(let i=0;i<=40;i++){const x=v.L*i/40;pts.push([x0+x*sx,by-4-hh(x)])}pts.push([x1,by-4]);g+=P(pts,B,0.18,B);
  for(let i=1;i<10;i++){const x=v.L*i/10,h=hh(x);if(h>8)g+=A(x0+x*sx,by-4-h,x0+x*sx,by-6,B,1.4,7)}
  g+=`<rect x="${x0}" y="${by-4}" width="${x1-x0}" height="10" style="fill:var(--ink)"/>`+S.sup(x0,by+6,'pin')+S.sup(x1,by+6,'roller');
  const rx=x0+xb*sx;g+=`<g ${D}>${L(rx,by-hmax*1.2-30,rx,by-8,RD,2.6)}</g>`+A(rx,by-40,rx,by-8,RD,2.6)+T(rx,by-hmax*1.2-36,`${f(Rt,1)} kN at ${f(xb,2)} m`,{a:'middle',c:RD,k:1});
  g+=A(x0,by+70,x0,by+34,TL,2.4)+T(x0+8,by+66,`A: ${f(RA,1)} kN`,{k:1})+A(x1,by+70,x1,by+34,TL,2.4)+T(x1-8,by+66,`B: ${f(RB,1)} kN`,{a:'end',k:1});
  return {svg:g,ro:[['Resultant (area)',f(Rt,2)+' kN'],['Acts at',f(xb,2)+' m from A'],['Reactions at A, B',f(RA,2)+', '+f(RB,2)+' kN']]}}},
{after:8,id:'recipe',title:'The recipe, step by step',cap:'A 6 m beam with a pin at A and a roller at B. Step through the method. Move the 20 kN load and every step updates.',h:[330,480],
 c:[{k:'st',l:'Step',opts:[[1,'1 · Problem'],[2,'2 · Free body'],[3,'3 · ΣM_A = 0'],[4,'4 · ΣF = 0'],[5,'5 · Check']],v:1},{k:'a',l:'20 kN load at',min:0.5,max:5.5,st:0.5,v:2,u:'m'}],
 draw:({v,W,nar})=>{const Lb=6,x0=nar?50:90,s=nar?60:85,y0=nar?150:170,X=x=>x0+x*s,RB=(20*v.a+10*5)/6,RA=30-RB;let g='';
  g+=L(X(0),y0,X(Lb),y0,INK,7);[[20,v.a],[10,5]].forEach(([P,a])=>g+=A(X(a),y0-30-P*2.2,X(a),y0-5,RD,3,11)+T(X(a),y0-36-P*2.2,P+' kN',{a:'middle',c:RD,k:1,s:13}));
  const gst=v.st>=2?'opacity=".18"':'';g+=`<g ${gst}><path d="M${X(0)},${y0+4} l-12,22 h24z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/><path d="M${X(Lb)},${y0+4} l-12,14 h24z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>${C(X(Lb)-6,y0+22,4,MU)}${C(X(Lb)+6,y0+22,4,MU)}</g>`;
  g+=T(X(0),y0+(v.st>=2?78:44),'A',{a:'middle',k:1})+T(X(Lb),y0+(v.st>=2?78:44),'B',{a:'middle',k:1});
  if(v.st>=2){const fade=v.st===3?'opacity=".35"':'';g+=`<g ${fade}>`+A(X(0),y0+62,X(0),y0+8,TL,3,11)+T(X(0)+8,y0+50,v.st>=4?'Aᵧ = '+f(RA,1):'Aᵧ ?',{c:TL,k:1,s:13})+A(X(0)-60,y0,X(0)-8,y0,TL,3,11)+T(X(0)-62,y0-8,v.st>=4?'Aₓ = 0':'Aₓ ?',{c:TL,k:1,s:13,a:'start'})+'</g>';
   g+=A(X(Lb),y0+62,X(Lb),y0+8,TL,3,11)+T(X(Lb)-8,y0+50,v.st>=3?'B = '+f(RB,1):'B ?',{c:TL,k:1,s:13,a:'end'})}
  if(v.st===3){g+=C(X(0),y0,16,AM,'none',2.4);[[v.a,RD],[5,RD],[Lb,TL]].forEach(([a,c],i)=>{const yy=y0+92+i*16;g+=L(X(0),yy,X(a),yy,c,1.4)+L(X(a),yy-5,X(a),yy+5,c,1.4)+T(X(a)+6,yy+4,f(a,1)+' m',{s:12,c})})}
  if(v.st===5)g+=C(X(Lb),y0,16,AM,'none',2.4);
  const tx=nar?20:600,ty=nar?(v.st===3?370:330):60,dy=nar?24:28;
  const T5={1:['A pin at A, a roller at B.','Two loads. Find the reactions.'],2:['Isolate the beam. Replace each','support by its reactions:','the pin gives Aₓ and Aᵧ, the roller B.','Three unknowns, three equations.'],
   3:['Take moments about A: Aₓ and Aᵧ','pass through A and drop out.',`6B = 20 × ${f(v.a,1)} + 10 × 5`,`B = ${f(RB,2)} kN`],4:['ΣFₓ = 0 gives Aₓ = 0.',`ΣFᵧ = 0: Aᵧ + ${f(RB,2)} = 30`,`Aᵧ = ${f(RA,2)} kN`],5:['Moments about B, an equation','you have not used yet:',`6 Aᵧ = 20 × ${f(6-v.a,1)} + 10 × 1`,`${f(6*RA,1)} = ${f(20*(6-v.a)+10,1)} ✓`]}[v.st];
  T5.forEach((l,i)=>g+=T(tx,ty+i*dy,l,{s:nar?14.5:16,k:(v.st>=3&&i>=T5.length-1)||i===0&&v.st<3}));
  return {svg:g,ro:[['A','Aₓ = 0, Aᵧ = '+(v.st>=4?f(RA,2)+' kN':'?')],['B',v.st>=3?f(RB,2)+' kN':'?']]}}}];

/* ---------- Free-body diagrams ---------- */
const DIRS=[[0,'→'],[45,'↗'],[90,'↑'],[135,'↖'],[180,'←'],[225,'↙'],[270,'↓'],[315,'↘']];
const PTC=[
 {n:'A ladder: rough floor, smooth wall',a:[90,0,180],why:['The floor can only push, and only at right angles to itself: straight up.','The foot wants to slide away from the wall, so friction on it points toward the wall.','A smooth wall can only push, at right angles to itself: away from the wall.'],
  draw:(cx,y0)=>{const fx=cx-70,tx=cx+120;return {g:L(cx-200,y0+230,cx+140,y0+230,INK,2)+L(tx+6,y0,tx+6,y0+230,INK,2)+L(fx,y0+230,tx,y0+40,INK,7)+A(cx+25,y0+135,cx+25,y0+195,MU,2.2,10)+T(cx+33,y0+190,'W',{c:MU,k:1,s:13}),pts:[[fx-14,y0+230],[fx+14,y0+230],[tx,y0+40]]}}},
 {n:'A crate you push but can’t move',a:[90,180,270],why:['The floor pushes up on the crate, at right angles to the floor.','You push right and it doesn’t move, so friction pushes left, exactly cancelling your push.','Its weight acts straight down, from the centre of gravity.'],
  draw:(cx,y0)=>({g:L(cx-200,y0+230,cx+200,y0+230,INK,2)+R(cx-60,y0+130,120,100,MU,0.12,INK,1.6)+A(cx-150,y0+180,cx-66,y0+180,RD,3,11)+T(cx-150,y0+170,'your push',{c:RD,k:1,s:13}),pts:[[cx-20,y0+230],[cx+30,y0+230],[cx,y0+180]]})},
 {n:'A ball resting in a smooth V-groove',a:[45,135,270],why:['The left face can only push at right angles to itself, into the ball: up and to the right.','The right face pushes at right angles to itself: up and to the left.','Its weight acts straight down through the centre.'],
  draw:(cx,y0)=>{const by=y0+230-Math.SQRT2*48;return {g:PL([[cx-140,y0+90],[cx,y0+230],[cx+140,y0+90]],INK,2.4)+C(cx,by,48,INK,'var(--panel)',1.6),pts:[[cx-34,by+34],[cx+34,by+34],[cx,by]]}}},
 {n:'The ring where a lamp’s two cables meet',a:[135,45,270],why:['A cable can only pull, along its own length: toward its left anchor.','The right cable pulls along itself, toward its anchor: up and to the right.','The lamp’s cord pulls the ring straight down.'],
  draw:(cx,y0)=>({g:L(cx-200,y0+30,cx+200,y0+30,INK,2.4)+L(cx-130,y0+30,cx,y0+160,MU,1.8)+L(cx+130,y0+30,cx,y0+160,MU,1.8)+L(cx,y0+160,cx,y0+225,MU,1.8)+C(cx,y0+230,12,INK,'var(--sun)',1.6)+C(cx,y0+160,7,INK,'var(--panel)',2),pts:[[cx,y0+160],[cx,y0+160],[cx,y0+160]],mk:[[cx-46,y0+114],[cx+46,y0+114],[cx,y0+198]]})}];
M.fbd=[
{after:-1,id:'climb',gate:true,title:'Test your guess',cap:'A 5 m, 200 N ladder at 60° against a smooth wall; a 700 N person climbs; floor μ = 0.3. Move the person up and compare the friction the foot needs (amber) with what the floor can give (dashed).',h:[320,560],
 c:[{k:'s',l:'Person climbed',min:0,max:100,st:1,v:10,u:'%'}],
 draw:({v,W,nar})=>{const s=v.s/100,need=s0=>(100+700*s0)/Math.tan(60*RAD),av=270,Fn=need(s),slip=Fn>av;let g='';
  const wx=nar?60:60,fy=nar?260:280,k=nar?48:46,Fa=[wx+5*Math.cos(60*RAD)*k,fy],Bp=[wx,fy-5*Math.sin(60*RAD)*k];
  g+=L(wx,fy-230,wx,fy,INK,2)+L(wx,fy,wx+200,fy,INK,2);for(let y=fy-230;y<fy;y+=12)g+=L(wx,y,wx-8,y+8,MU,1);
  g+=L(Fa[0],Fa[1],Bp[0],Bp[1],AM,6);const p=[Fa[0]+(Bp[0]-Fa[0])*s,Fa[1]+(Bp[1]-Fa[1])*s];g+=L(p[0]+4,p[1]-4,p[0]+4,p[1]-30,INK,4)+C(p[0]+4,p[1]-38,7,INK,INK);
  g+=A(Fa[0]+Math.min(90,Fn*0.25),Fa[1]+12,Fa[0],Fa[1]+12,slip?RD:AM,3,10);
  const b=nar?{x:60,y:320,w:370,h:200}:{x:420,y:28,w:450,h:250};const pl=plot(b,[0,100],[0,500],[{pts:[[0,need(0)],[100,need(1)]],c:AM,w:2.6}],{xt:[0,25,50,75,100],yt:[0,100,200,300,400,500],xl:'how far up (%)',yl:'friction (N)'});
  const sx=(av*Math.tan(60*RAD)-100)/7;g+=R(pl.X(sx),pl.Y(500),pl.X(100)-pl.X(sx),pl.Y(0)-pl.Y(500),RD,0.08,'none',0)+pl.s+L(pl.X(0),pl.Y(av),pl.X(100),pl.Y(av),INK,1.4,D)+T(pl.X(2),pl.Y(av)-6,'available μN = 270 N',{s:12})+T(pl.X(sx)+6,pl.Y(470),'slips',{c:RD,s:13,k:1})+dot(pl.X(v.s),pl.Y(Fn),slip?RD:AM,6);
  return {svg:g,ro:[['Friction needed',f(Fn,0)+' N'],['Available',av+' N'],['Verdict',slip?'slips':'holds']],msg:slip?'<b>It slips.</b> Climbing moves the person\'s weight further from the foot, so the wall must push harder, and the floor friction must match that push.':''}}},
{after:0,id:'isolate',title:'Cutting the ladder free',cap:'Step through it. The FBD contains only the ladder and the forces acting on it. Everything it touched (wall, floor) is replaced by the push it gives.',h:[340,600],
 c:[{k:'st',l:'Step',opts:[[1,'1 · The scene'],[2,'2 · Draw a boundary'],[3,'3 · Remove the rest'],[4,'4 · Put back the forces']],v:1}],
 draw:({v,W,nar})=>{const wx=nar?80:120,fy=nar?280:290,k=nar?48:50,t=60*RAD,Fa=[wx+5*Math.cos(t)*k,fy],Bp=[wx,fy-5*Math.sin(t)*k],s=0.8,p=[Fa[0]+(Bp[0]-Fa[0])*s,Fa[1]+(Bp[1]-Fa[1])*s];let g='';
  const env=v.st>=3?'opacity=".12"':'';g+=`<g ${env}>${L(wx,fy-240,wx,fy+6,INK,2)}${L(wx-6,fy,wx+230,fy,INK,2)}`;for(let y=fy-240;y<fy;y+=12)g+=L(wx,y,wx-9,y+9,MU,1);for(let x=wx;x<wx+230;x+=12)g+=L(x,fy,x-9,fy+9,MU,1);g+='</g>';
  g+=L(Fa[0],Fa[1],Bp[0],Bp[1],v.st>=3?INK:AM,v.st>=3?4:7)+L(p[0]+4,p[1]-4,p[0]+4,p[1]-30,INK,4)+C(p[0]+4,p[1]-38,7,INK,INK);
  if(v.st===2||v.st===3){const ux=(Bp[0]-Fa[0]),uy=(Bp[1]-Fa[1]),l=Math.hypot(ux,uy),nx=-uy/l*26,ny=ux/l*26,ex=ux/l*18,ey=uy/l*18;g+=P([[Fa[0]-ex+nx,Fa[1]-ey+ny],[Bp[0]+ex+nx,Bp[1]+ey+ny],[Bp[0]+ex-nx,Bp[1]+ey-ny-40],[Fa[0]-ex-nx,Fa[1]-ey-ny]],TL,0.05,TL,2).replace('stroke-width:2','stroke-width:2;stroke-dasharray:7 6')}
  if(v.st>=4){const M=[(Fa[0]+Bp[0])/2,(Fa[1]+Bp[1])/2];g+=A(M[0],M[1],M[0],M[1]+50,RD,3)+T(M[0]+8,M[1]+46,'W',{c:RD,k:1})+A(p[0]+4,p[1]-4,p[0]+4,p[1]+64,RD,3)+T(p[0]+12,p[1]+60,'Wₚ',{c:RD,k:1});
   g+=A(Fa[0],Fa[1]+80,Fa[0],Fa[1]+2,INK,3)+T(Fa[0]-8,Fa[1]+60,'N',{k:1,a:'end'})+A(Fa[0]+70,Fa[1],Fa[0]+2,Fa[1],AM,3)+T(Fa[0]+40,Fa[1]-10,'F',{c:AM,k:1,a:'middle'})+A(Bp[0],Bp[1],Bp[0]+60,Bp[1],B,3)+T(Bp[0]+64,Bp[1]+5,'N (smooth wall)',{c:B,k:1,s:13})}
  const tx=nar?20:470,ty=nar?400:70,dy=nar?24:30;
  const tt={1:['A ladder against a wall, a person on it.','Which body do we analyse? Pick one.'],2:['Draw a closed boundary around','the ladder (and the person on it).','Every place the boundary cuts something','is a place where a force acts.'],3:['Delete everything outside the boundary.','The wall and floor are gone,','but their pushes are not.'],4:['Put back one arrow per contact:','the wall pushes out (smooth: no friction),','the floor pushes up and stops the slide,','and gravity pulls W and Wₚ down.']}[v.st];
  tt.forEach((l,i)=>g+=T(tx,ty+i*dy,l,{s:nar?14.5:16,k:i===0}));
  return {svg:g,ro:[['Forces on the diagram',v.st>=4?'5 (3 unknown: N<sub>floor</sub>, F, N<sub>wall</sub>)':'—']]}}},
{after:1,id:'cg',title:'Find the centre of gravity by hanging',cap:'An L-shaped plate hangs from a pin. Whichever hole you use, it settles with its centre of gravity straight below the pin. Show the plumb lines from all three holes: they cross at one point, the CG.',h:[380,440],
 c:[{k:'h',l:'Hang from',opts:[[0,'Hole 1'],[1,'Hole 2'],[2,'Hole 3']],v:0},{k:'all',l:'Plumb lines',opts:[[0,'This hole'],[1,'All three']],v:0}],
 draw:({v,W,nar})=>{const poly=[[0,0],[3,0],[3,1],[1,1],[1,3],[0,3]],G=[1.1,1.1],Hs=[[0.5,2.7],[2.7,0.5],[0.25,0.25]],h=Hs[v.h],s=nar?62:70,Px=nar?W/2:300,Py=60;
  const ang=Math.atan2(G[1]-h[1],G[0]-h[0]),rot=-Math.PI/2-ang,cr=Math.cos(rot),sr=Math.sin(rot),Q=p=>{const x=p[0]-h[0],y=p[1]-h[1];return [Px+(x*cr-y*sr)*s,Py-(x*sr+y*cr)*s]};let g='';
  g+=L(Px-40,Py-20,Px+40,Py-20,INK,2);for(let x=Px-40;x<Px+40;x+=10)g+=L(x,Py-20,x+8,Py-28,MU,1);g+=L(Px,Py-20,Px,Py,INK,1.6);
  g+=P(poly.map(Q),TL,0.12,TL,2);
  const lines=v.all?[0,1,2]:[v.h];lines.forEach(i=>{const a=Q(Hs[i]),gq=Q(G),dx=gq[0]-a[0],dy=gq[1]-a[1],l=Math.hypot(dx,dy)||1,e=[a[0]+dx/l*(l+70),a[1]+dy/l*(l+70)];g+=L(a[0],a[1],e[0],e[1],i===v.h?RD:MU,1.4,D)});
  Hs.forEach((q,i)=>{const a=Q(q);g+=C(a[0],a[1],5,INK,'var(--bg)',1.6)+T(a[0]+9,a[1]-7,String(i+1),{s:12})});
  const gq=Q(G);g+=C(gq[0],gq[1],6,AM,AM)+A(gq[0],gq[1],gq[0],gq[1]+60,RD,3)+T(gq[0]+8,gq[1]+56,'W',{c:RD,k:1})+T(gq[0]+10,gq[1]-6,'G',{k:1});
  if(!nar)g+=T(560,90,'At rest, the weight W and the pin\'s',{s:15})+T(560,114,'pull must lie on one vertical line,',{s:15})+T(560,138,'or they would form a couple and',{s:15})+T(560,162,'turn the plate.',{s:15});
  return {svg:g,ro:[['CG of the plate','(1.1, 1.1) from the corner'],['Rule','CG hangs directly below the pin']]}}},
{after:2,id:'point',title:'Your turn: which way does each force point?',cap:'Each scene shows three numbered forces acting on one body, but not their directions. Pick a direction for each, then check. Rules to use: a surface can only push, at right angles to itself; friction opposes the sliding that would happen without it; a cable can only pull, along itself; weight points straight down.',h:[380,420],
 c:[0,1,2].map(i=>({k:'d'+i,l:'Force '+(i+1),opts:[[-1,'?'],...DIRS.map(([a,s])=>[a,s])],v:-1})),
 act:{chk:{l:'Check',pri:1,f:v=>{v.chk=1}},nx:{l:'Next scene',br:1,f:v=>{v.k=(v.k||0)+1;v.chk=0;v.d0=v.d1=v.d2=-1}}},
 draw:({v,W,nar})=>{const cs=PTC[(v.k||0)%PTC.length],cx=W/2,y0=nar?50:40,sc=cs.draw(cx,y0);let g=T(cx,y0-14,cs.n,{a:'middle',k:1,s:14})+sc.g;
  const ok=[0,1,2].map(i=>+v['d'+i]===cs.a[i]),ar=(p,a,c,dash)=>{const r=a*RAD;return A(p[0],p[1],p[0]+64*Math.cos(r),p[1]-64*Math.sin(r),c,dash?2:3,11)};
  sc.pts.forEach((p,i)=>{const a=+v['d'+i];if(a<0){const m=(sc.mk||sc.pts)[i];g+=C(m[0],m[1],11,B,'var(--panel)',1.8)+T(m[0],m[1]+5,String(i+1),{a:'middle',k:1,s:13,c:B});if(v.chk){const q=cs.a[i]*RAD;g+=`<g opacity="0.55">${A(p[0],p[1],p[0]+64*Math.cos(q),p[1]-64*Math.sin(q),TL,2,10)}</g>`}return}g+=ar(p,a,v.chk?(ok[i]?TL:RD):B);const r=a*RAD,dn=a===270;g+=T(p[0]+(dn?14:78*Math.cos(r)),p[1]+(dn?40:-78*Math.sin(r))+5,String(i+1),{a:dn?'start':'middle',k:1,s:14,c:v.chk?(ok[i]?TL:RD):B});if(v.chk&&!ok[i]){const q=cs.a[i]*RAD;g+=`<g opacity="0.55">${A(p[0],p[1],p[0]+64*Math.cos(q),p[1]-64*Math.sin(q),TL,2,10)}</g>`}});
  let msg='';if(v.chk)msg=ok.every(Boolean)?'<b>All three right.</b> '+cs.why.join(' '):'<b>Not yet.</b> '+[0,1,2].filter(i=>!ok[i]).map(i=>`Force ${i+1}: ${cs.why[i]}`).join(' ')+' The faint teal arrows show the right directions.';
  return {svg:g,ro:[['Scene',((v.k||0)%PTC.length+1)+' of '+PTC.length]],msg}}},
{after:2,id:'build',title:'Your turn: build the free-body diagram',cap:'Toggle the forces you think act on the ladder, then check. Some of the buttons are traps.',h:[330,460],
 c:[],
 act:{W:{l:'Ladder weight'},P:{l:'Person\'s weight'},NB:{l:'Wall push, out'},FB:{l:'Wall friction'},NA:{l:'Floor push, up'},FA1:{l:'Floor friction → wall'},FA2:{l:'Floor friction → away'},LW:{l:'Ladder pushes on wall'},
  chk:{l:'Check',pri:1,br:1,f:v=>{v.chk=1}},ans:{l:'Show the answer',f:v=>{v.on=['W','P','NB','NA','FA1'];v.chk=1}},clr:{l:'Clear',f:v=>{v.on=[];v.chk=0}}},
 draw:({v,W,nar})=>{v.on=v.on||[];const wx=nar?70:150,fy=nar?280:290,k=nar?46:50,t=60*RAD,Fa=[wx+5*Math.cos(t)*k,fy],Bp=[wx,fy-5*Math.sin(t)*k],s=0.8,p=[Fa[0]+(Bp[0]-Fa[0])*s,Fa[1]+(Bp[1]-Fa[1])*s],M=[(Fa[0]+Bp[0])/2,(Fa[1]+Bp[1])/2];let g='';
  g+=`<g opacity=".15">${L(wx,fy-240,wx,fy+6,INK,2)}${L(wx-6,fy,wx+230,fy,INK,2)}</g>`+L(Fa[0],Fa[1],Bp[0],Bp[1],INK,4)+C(p[0],p[1],5,INK,INK);
  const good={W:1,P:1,NB:1,NA:1,FA1:1},col=k=>v.chk?(good[k]?TL:RD):INK;
  const arr={W:()=>A(M[0],M[1],M[0],M[1]+50,col('W'),3)+T(M[0]+8,M[1]+46,'W',{k:1,c:col('W')}),P:()=>A(p[0],p[1],p[0],p[1]+60,col('P'),3)+T(p[0]+8,p[1]+56,'Wₚ',{k:1,c:col('P')}),
   NB:()=>A(Bp[0],Bp[1],Bp[0]+60,Bp[1],col('NB'),3)+T(Bp[0]+64,Bp[1]+5,'N<tspan baseline-shift="sub" style="font-size:.75em">wall</tspan>',{k:1,c:col('NB')}),FB:()=>A(Bp[0]+8,Bp[1]+50,Bp[0]+8,Bp[1]+4,col('FB'),3)+T(Bp[0]+14,Bp[1]+44,'friction?',{c:col('FB'),s:12}),
   NA:()=>A(Fa[0],Fa[1]+70,Fa[0],Fa[1]+2,col('NA'),3)+T(Fa[0]+8,Fa[1]+64,'N<tspan baseline-shift="sub" style="font-size:.75em">floor</tspan>',{k:1,c:col('NA')}),FA1:()=>A(Fa[0]+70,Fa[1]-6,Fa[0]+2,Fa[1]-6,col('FA1'),3)+T(Fa[0]+36,Fa[1]-14,'F',{k:1,c:col('FA1'),a:'middle'}),
   FA2:()=>A(Fa[0]-2,Fa[1]+14,Fa[0]-70,Fa[1]+14,col('FA2'),3)+T(Fa[0]-40,Fa[1]+30,'F?',{k:1,c:col('FA2'),a:'middle'}),LW:()=>A(Bp[0]+50,Bp[1]-14,Bp[0]+2,Bp[1]-14,col('LW'),3)+T(Bp[0]+54,Bp[1]-20,'on wall?',{c:col('LW'),s:12})};
  v.on.forEach(k=>g+=arr[k]());
  const why={FB:'The wall is smooth, so it can only push perpendicular to itself: no wall friction.',FA2:'The foot tends to slide away from the wall, so friction opposes that and points toward the wall.',LW:'The ladder pushing on the wall is a force on the wall, not on the ladder. Leave it off.'},miss={W:'the ladder\'s own weight',P:'the person\'s weight',NB:'the wall\'s push',NA:'the floor\'s push',FA1:'floor friction'};
  let msg='';if(v.chk){const bad=v.on.filter(k=>!good[k]),mis=Object.keys(good).filter(k=>!v.on.includes(k));if(!bad.length&&!mis.length)msg='<b>Correct.</b> Five forces: two weights, the wall\'s push, the floor\'s push and floor friction toward the wall. Three of them (N<sub>wall</sub>, N<sub>floor</sub>, F) are unknown.';else msg=(bad.map(k=>'✗ '+why[k]).join('<br>'))+(mis.length?(bad.length?'<br>':'')+'Missing: '+mis.map(k=>miss[k]).join(', ')+'.':'')}
  const tx=nar?20:520,ty=nar?400:80;if(!nar&&!v.chk)['Every contact gives a force.','Gravity gives weights.','Nothing else belongs here.'].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:15,c:MU}));
  return {svg:g,ro:[['Forces on your diagram',String(v.on.length)]],msg,on:v.on}}},
{after:3,id:'sup',title:'What each support gives you',cap:'Choose the supports. Each arrow is an unknown reaction. Three unknowns can be found from statics; more cannot; fewer means the beam can move.',h:[260,300],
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
{after:4,id:'mpoint',title:'Where you take moments decides how many unknowns survive',cap:'The ladder from the chapter (5 m at 60°, person three quarters up). Pick a point. Unknowns whose lines of action pass through it vanish from the moment equation.',h:[340,560],
 c:[{k:'pt',l:'Moments about',opts:[['A','Foot A'],['B','Top B'],['G','Middle'],['C','Corner C']],v:'A'}],
 draw:({v,W,nar})=>{const wx=nar?80:120,fy=nar?270:280,k=nar?46:48,t=60*RAD,A2=[wx+5*Math.cos(t)*k,fy],Bp=[wx,fy-5*Math.sin(t)*k],Mid=[(A2[0]+Bp[0])/2,(A2[1]+Bp[1])/2];let g='';
  g+=`<g opacity=".15">${L(wx,fy-240,wx,fy+6,INK,2)}${L(wx-6,fy,wx+230,fy,INK,2)}</g>`+L(A2[0],A2[1],Bp[0],Bp[1],INK,4);
  const O={A:A2,B:Bp,G:Mid,C:[wx,fy]}[v.pt];
  const thru={A:['NA','FA'],B:['NB'],G:[],C:['FA']}[v.pt],cl=k=>thru.includes(k)?'var(--line)':RD;
  g+=A(A2[0],A2[1]+70,A2[0],A2[1]+2,cl('NA'),3)+T(A2[0]-8,A2[1]+56,'N<tspan baseline-shift="sub" style="font-size:.75em">A</tspan>',{c:cl('NA'),k:1,a:'end'})+A(A2[0]+70,A2[1],A2[0]+2,A2[1],cl('FA'),3)+T(A2[0]+36,A2[1]-10,'F<tspan baseline-shift="sub" style="font-size:.75em">A</tspan>',{c:cl('FA'),k:1,a:'middle'})+A(Bp[0],Bp[1],Bp[0]+60,Bp[1],cl('NB'),3)+T(Bp[0]+64,Bp[1]+5,'N<tspan baseline-shift="sub" style="font-size:.75em">B</tspan>',{c:cl('NB'),k:1});
  if(!thru.includes('NA'))g+=L(O[0],O[1],A2[0],O[1],RD,1.2,D);if(!thru.includes('NB'))g+=L(O[0],O[1],O[0],Bp[1],RD,1.2,D);if(!thru.includes('FA'))g+=L(O[0],O[1],O[0],A2[1],RD,1.2,D);
  g+=C(O[0],O[1],12,AM,'none',3)+T(O[0]+(v.pt==='A'?-16:-14),O[1]+(v.pt==='C'?-10:v.pt==='A'?24:-14),v.pt==='G'?'G':v.pt,{k:1,a:'end'});
  const eq={A:['N<tspan baseline-shift="sub" style="font-size:.75em">B</tspan> L sinθ = W (L/2) cosθ + Wₚ sL cosθ','One unknown: N<tspan baseline-shift="sub" style="font-size:.75em">B</tspan> = 361 N at once.'],B:['N<tspan baseline-shift="sub" style="font-size:.75em">A</tspan> L cosθ − F<tspan baseline-shift="sub" style="font-size:.75em">A</tspan> L sinθ = W (L/2) cosθ + Wₚ(1−s)L cosθ','Two unknowns in one equation: not solvable yet.'],G:['All three unknowns have arms here.','Three unknowns in one equation: the worst choice.'],C:['N<tspan baseline-shift="sub" style="font-size:.75em">A</tspan> L cosθ − N<tspan baseline-shift="sub" style="font-size:.75em">B</tspan> L sinθ = W (L/2) cosθ + Wₚ(1−s)L cosθ','2 unknowns, but N<tspan baseline-shift="sub" style="font-size:.75em">A</tspan> = 900 N from ΣFᵧ, so it works.']}[v.pt];
  const n=3-thru.length,tx=nar?20:500,ty=nar?400:90;g+=T(tx,ty,'Moment equation about '+(v.pt==='G'?'the middle':v.pt)+':',{k:1,s:nar?14.5:16});
  const ie=eq[0].indexOf(' = '),wrap=ie>0?[eq[0].slice(0,ie+2),'   '+eq[0].slice(ie+3)]:[eq[0]];
  wrap.forEach((l,i)=>g+=T(tx,ty+30+i*26,l,{s:nar?14:15}));g+=T(tx,ty+36+wrap.length*26,eq[1],{s:nar?14:15,c:n===1?TL:RD,k:1});
  return {svg:g,ro:[['Unknowns left in the equation',String(n)]]}}},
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
  return {svg:g,ro:[['Cable tension T',f(Tn,0)+' N'],['Hinge, horizontal',f(Hx,0)+' N'],['Hinge, vertical',f(Hy,0)+' N '+(Hy<0?'(down)':'(up)')]]}}},
{after:6,id:'safe',title:'Safe or slipping: the whole picture',cap:'For the chapter\'s ladder and person, every angle and climbing height is either safe (teal) or slips (red). Raise the friction coefficient and watch the safe region grow.',h:[340,520],
 c:[{k:'mu',l:'Floor μ',min:0.1,max:0.8,st:0.05,v:0.3},{k:'th',l:'Ladder angle',min:40,max:85,st:1,v:60,u:'°'},{k:'s',l:'Person at',min:0,max:100,st:5,v:75,u:'%'}],
 draw:({v,W,nar})=>{const tmin=s0=>Math.atan((100+700*s0)/(v.mu*900))/RAD,b=nar?{x:60,y:24,w:370,h:300}:{x:80,y:24,w:520,h:280};let g='';
  const pts=[];for(let s0=0;s0<=1.0001;s0+=0.02)pts.push([s0*100,tmin(s0)]);
  const pl=plot(b,[0,100],[30,90],[{pts,c:INK,w:2.4}],{xt:[0,25,50,75,100],yt:[30,45,60,75,90],xl:'person climbed (%)',yl:'angle (°)'});
  const up=[...pts.map(q=>[pl.X(q[0]),pl.Y(Math.min(90,Math.max(30,q[1])))]),[pl.X(100),pl.Y(90)],[pl.X(0),pl.Y(90)]],dn=[...pts.map(q=>[pl.X(q[0]),pl.Y(Math.min(90,Math.max(30,q[1])))]),[pl.X(100),pl.Y(30)],[pl.X(0),pl.Y(30)]];
  g+=P(up,TL,0.14,'none',0)+P(dn,RD,0.1,'none',0)+pl.s;const safe=v.th>=tmin(v.s/100);g+=dot(pl.X(v.s),pl.Y(v.th),safe?TL:RD,7)+T(pl.X(4),pl.Y(86),'safe',{c:TL,k:1})+T(pl.X(96),pl.Y(34),'slips',{c:RD,k:1,a:'end'});
  const NB=(100+700*v.s/100)/Math.tan(v.th*RAD);
  return {svg:g,ro:[['Friction needed',f(NB,0)+' N'],['Available μN',f(v.mu*900,0)+' N'],['Verdict',safe?'safe':'slips']]}}}];

/* ---------- Friction ---------- */
const slope=(x0,y0,len,th,fill=0.12)=>{const t=th*RAD,x1=x0+len*Math.cos(t),y1=y0-len*Math.sin(t);return {s:P([[x0,y0],[x1,y0],[x1,y1]],MU,fill,MU,1.4),top:[x1,y1],u:[Math.cos(t),-Math.sin(t)],n:[-Math.sin(t),-Math.cos(t)]}};
const blockOn=(o,x0,y0,d,w,h,c=B)=>{const p=[x0+o.u[0]*d,y0+o.u[1]*d],q=[p[0]+o.u[0]*w,p[1]+o.u[1]*w],r=[q[0]+o.n[0]*h,q[1]+o.n[1]*h],s=[p[0]+o.n[0]*h,p[1]+o.n[1]*h];return {s:P([p,q,r,s],c,0.85,c,1.5),c:[(p[0]+r[0])/2,(p[1]+r[1])/2],base:[(p[0]+q[0])/2,(p[1]+q[1])/2]}};
const stick=(ms,mk)=>{const N=9.81,k=40,v0=0.05,dt=0.002;let x=0,v=0,st=1;const out=[];for(let i=0;i<=6000;i++){const t=i*dt,F=k*(v0*t-x);let fr;if(st){if(Math.abs(F)<=ms*N){fr=-F;v=0}else{st=0;fr=-Math.sign(F)*mk*N}}else fr=-Math.sign(v||F)*mk*N;if(!st){const a=F+fr;const vn=v+a*dt;if(v>0&&vn<=0){v=0;st=1}else v=vn;x+=v*dt}if(i%10===0)out.push([t,-fr,x*100,v0*t*100])}return out};
const FDIR=[{q:'A block rests on a 20° slope (μs = 0.5). Nothing pushes it.',a:'up',w:'It would slide down, so friction points up the slope.'},{q:'A block is being dragged up a slope and is moving up.',a:'down',w:'It moves up, so kinetic friction points down the slope.'},{q:'A block on a 20° slope is pushed up the slope with exactly W sin 20°.',a:'none',w:'The push already balances the pull down the slope. Friction has nothing to do: zero.'},{q:'A block on a 20° slope (μs = 0.5) is pushed up the slope with 0.6 W and stays still.',a:'down',w:'0.6 W beats W sin 20° = 0.34 W, so it would move up. Friction points down the slope (0.26 W, under the 0.47 W limit).'},{q:'A block is sliding down a slope.',a:'up',w:'It moves down, so friction points up the slope.'}];
M.friction=[
{after:-1,id:'mass',gate:true,title:'Test your guess',cap:'The ramp is set to the angle where the box starts to slip (μs = 0.5). Change the mass: every force scales, but the slipping angle does not move.',h:[330,560],
 c:[{k:'m',l:'Mass',min:1,max:20,st:1,v:5,u:'kg'}],
 draw:({v,W,nar})=>{const th=Math.atan(0.5)/RAD,Wt=v.m*9.81,Nn=Wt*Math.cos(th*RAD),fr=Wt*Math.sin(th*RAD),x0=nar?30:40,y0=nar?260:290,o=slope(x0,y0,nar?380:440,th),sz=26+v.m*2.6,bk=blockOn(o,x0,y0,(nar?380:440)*0.45,sz,sz*0.8);let g=o.s+bk.s+arc(x0,y0,50,0,th,INK)+T(x0+58,y0-8,f(th,1)+'°',{s:13});
  const k=0.62,c=bk.c;g+=A(c[0],c[1],c[0],c[1]+Wt*k,RD,3)+T(c[0]+8,c[1]+Wt*k,'W',{c:RD,k:1})+A(bk.base[0],bk.base[1],bk.base[0]+o.n[0]*Nn*k,bk.base[1]+o.n[1]*Nn*k,INK,3)+T(bk.base[0]+o.n[0]*Nn*k-8,bk.base[1]+o.n[1]*Nn*k,'N',{k:1,a:'end'})+A(bk.base[0],bk.base[1],bk.base[0]+o.u[0]*fr*k,bk.base[1]+o.u[1]*fr*k,AM,3)+T(bk.base[0]+o.u[0]*fr*k+6,bk.base[1]+o.u[1]*fr*k-6,'f',{c:AM,k:1});
  const b=nar?{x:60,y:330,w:370,h:190}:{x:540,y:30,w:330,h:230},pl=plot(b,[0,20],[0,45],[{pts:[[0,th],[20,th]],c:TL,w:2.6}],{xt:[0,5,10,15,20],yt:[0,15,30,45],xl:'mass (kg)',yl:'slip angle (°)'});g+=pl.s+dot(pl.X(v.m),pl.Y(th),TL,6);
  return {svg:g,ro:[['Weight',f(Wt,1)+' N'],['Friction needed / N',f(fr/Nn,2)],['Slip angle',f(th,1)+'°']],msg:'Double the mass and the pull down the slope doubles, but so does N, and with it the friction available. Only tan θ = μs decides.'}}},
{after:0,id:'asperity',title:'Zoom in: the real contact is tiny',cap:'Magnified, two "flat" surfaces touch only at the tips of their bumps (teal). Press harder and more tips touch: the true contact area, and with it friction, grows in proportion to N. The apparent area does not matter.',h:[300,360],
 c:[{k:'N',l:'Normal force N',min:10,max:100,st:5,v:30,u:'N'}],
 draw:({v,W,nar})=>{const n=nar?60:110,dx=(W-40)/n,base=150,rough=i=>8*Math.sin(i*1.7)+6*Math.sin(i*0.63+1)+4*Math.sin(i*3.1+2),rough2=i=>7*Math.sin(i*1.3+0.5)+6*Math.sin(i*0.77+2.2)+4*Math.sin(i*2.6);let g='';
  const gap=10-v.N*0.2;const low=[],up=[];for(let i=0;i<=n;i++){low.push([20+i*dx,base-rough(i)]);const uy=base-gap-18+rough2(i);up.push([20+i*dx,Math.min(uy,base-rough(i))])}
  g+=P([...low,[W-20,base+70],[20,base+70]],MU,0.18,MU,1.2)+P([...up,[W-20,base-110],[20,base-110]],B,0.14,B,1.2);
  let cnt=0;for(let i=0;i<=n;i++){const ov=up[i][1]-low[i][1];if(ov>-0.01){cnt++;g+=R(up[i][0]-dx/2,low[i][1]-2,dx,4,TL,0.9,TL,0)}}
  g+=A(W/2,base-160,W/2,base-118,INK,3)+T(W/2+10,base-140,'N = '+v.N+' N',{k:1})+T(24,base+60,'lower body',{s:12,c:MU})+T(24,base-96,'upper body',{s:12,c:B});
  return {svg:g,ro:[['Touching points',String(cnt)],['Real contact (share of apparent)',f(cnt/(n+1)*100,0)+'%']]}}},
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
{after:3,id:'stick',title:'Stick, slip, stick: why things squeak',cap:'A spring drags a 1 kg block at a steady speed. The block sticks until the spring force reaches μsN, then lurches, and kinetic friction (μkN) is too weak to stop it short. The friction trace becomes a sawtooth.',h:[340,560],
 c:[{k:'ms',l:'μs',min:0.3,max:0.8,st:0.05,v:0.6},{k:'mk',l:'μk',min:0.1,max:0.8,st:0.05,v:0.35}],
 draw:({v,W,nar})=>{const mk=Math.min(v.mk,v.ms),d=stick(v.ms,mk);const b1=nar?{x:60,y:24,w:370,h:200}:{x:70,y:24,w:360,h:260},b2=nar?{x:60,y:290,w:370,h:200}:{x:510,y:24,w:360,h:260};
  const p1=plot(b1,[0,12],[0,9],[{pts:d.map(q=>[q[0],q[1]]),c:AM,w:2.2}],{xt:[0,3,6,9,12],yt:[0,3,6,9],xl:'time (s)',yl:'friction (N)'});
  const p2=plot(b2,[0,12],[0,65],[{pts:d.map(q=>[q[0],q[3]]),c:MU,w:1.6,dash:1},{pts:d.map(q=>[q[0],q[2]]),c:B,w:2.4}],{xt:[0,3,6,9,12],yt:[0,20,40,60],xl:'time (s)',yl:'position (cm)'});
  let g=p1.s+p2.s+L(p1.X(0),p1.Y(v.ms*9.81),p1.X(12),p1.Y(v.ms*9.81),INK,1,D)+T(p1.X(11.8),p1.Y(v.ms*9.81)-5,'μsN',{a:'end',s:12})+L(p1.X(0),p1.Y(mk*9.81),p1.X(12),p1.Y(mk*9.81),INK,1,D)+T(p1.X(11.8),p1.Y(mk*9.81)+14,'μkN',{a:'end',s:12})+T(p2.X(0.4),p2.Y(60),'block (blue) vs. the puller (dashed)',{s:12});
  const sl=v.ms-mk;return {svg:g,ro:[['μs − μk',f(sl,2)],['Motion',sl<0.04?'smooth sliding':'stick–slip jerks']],msg:sl<0.04?'With μk ≈ μs there is no sudden drop at break-away, so the block glides smoothly. Lubricants and chalk on climbers\' hands change exactly this gap.':''}}},
{after:4,id:'split',title:'Splitting the weight on a slope',cap:'Step through it, then tilt the slope. The angle between W and the normal to the slope is always the slope angle θ itself.',h:[340,600],
 c:[{k:'st',l:'Step',opts:[[1,'1 · Weight'],[2,'2 · Tilt the axes'],[3,'3 · Components'],[4,'4 · Why θ?']],v:1},{k:'th',l:'Slope θ',min:10,max:50,st:1,v:30,u:'°'}],
 draw:({v,W,nar})=>{const t=v.th*RAD,x0=nar?20:40,y0=nar?300:310,len=nar?400:430,o=slope(x0,y0,len,v.th),bk=blockOn(o,x0,y0,len*0.42,60,44);let g=o.s+bk.s+arc(x0,y0,46,0,v.th,INK)+T(x0+54,y0-6,'θ',{k:1});
  const c=bk.c,Lw=110;g+=A(c[0],c[1],c[0],c[1]+Lw,RD,3.2,12)+T(c[0]-8,c[1]+Lw,'W',{c:RD,k:1,a:'end'});
  if(v.st>=2){g+=L(c[0]-o.u[0]*90,c[1]-o.u[1]*90,c[0]+o.u[0]*90,c[1]+o.u[1]*90,TL,1.2,D)+L(c[0]-o.n[0]*70,c[1]-o.n[1]*70,c[0]+o.n[0]*130,c[1]+o.n[1]*130,TL,1.2,D)+T(c[0]+o.u[0]*94,c[1]+o.u[1]*94-4,'along',{c:TL,s:12})}
  if(v.st>=3){const al=Lw*Math.sin(t),pe=Lw*Math.cos(t),e1=[c[0]-o.u[0]*al,c[1]-o.u[1]*al],e2=[c[0]-o.n[0]*pe,c[1]-o.n[1]*pe];g+=A(c[0],c[1],e1[0],e1[1],AM,3,11)+T(e1[0]-6,e1[1]-6,'W sin θ',{c:AM,k:1,a:'end',s:13})+A(c[0],c[1],e2[0],e2[1],B,3,11)+T(e2[0]+8,e2[1]+12,'W cos θ',{c:B,k:1,s:13});
   g+=L(e1[0],e1[1],c[0],c[1]+Lw,MU,1,D)+L(e2[0],e2[1],c[0],c[1]+Lw,MU,1,D)}
  if(v.st>=4){const a0=-90,a1=-90+v.th;g+=arc(c[0],c[1],40,Math.min(a0,a1-180+180),a1,RD,2.4).replace('','')+T(c[0]+50*Math.cos((-90+v.th/2)*RAD),c[1]-50*Math.sin((-90+v.th/2)*RAD)+6,'θ',{c:RD,k:1})}
  const tx=nar?20:520,ty=nar?400:70,dy=nar?24:30;
  const tt={1:['Gravity pulls straight down.','But the block can only move','along the slope.'],2:['Use axes along and perpendicular','to the slope. Then N and friction','each lie on an axis.'],3:['W splits into two parts:','W sin θ pulls it down the slope,','W cos θ presses it into the slope.','N = W cos θ; friction resists W sin θ.'],4:['W is perpendicular to the ground;','the normal is perpendicular to the slope.','Turning both by the same angle keeps','the angle between them: θ.']}[v.st];
  tt.forEach((l,i)=>g+=T(tx,ty+i*dy,l,{s:nar?14.5:16,k:i===0}));
  return {svg:g,ro:[['Along the slope',f(Math.sin(t),3)+' W'],['Into the slope',f(Math.cos(t),3)+' W']]}}},
{after:5,id:'window',title:'The window of pushes that hold it still',cap:'A 10 kg block on a slope, pushed up the slope with P. Below P_hold it slides down; above P_up it moves up; in between, friction adjusts itself and even changes direction.',h:[340,560],
 c:[{k:'P',l:'Push P',min:0,max:120,st:1,v:20,u:'N'},{k:'th',l:'Slope',min:5,max:50,st:1,v:30,u:'°'},{k:'ms',l:'μs',min:0,max:0.8,st:0.05,v:0.3}],
 draw:({v,W,nar})=>{const Wt=98.1,t=v.th*RAD,Nn=Wt*Math.cos(t),pull=Wt*Math.sin(t),lim=v.ms*Nn,Ph=Math.max(0,pull-lim),Pu=pull+lim,need=pull-v.P;let st,fr;if(Math.abs(need)<=lim){st='holds';fr=need}else if(need>0){st='slides down';fr=lim}else{st='moves up';fr=-lim}
  const b=nar?{x:60,y:30,w:370,h:220}:{x:80,y:30,w:500,h:250},pl=plot(b,[0,120],[-80,80],[{pts:[[0,Math.min(lim,pull)],[Ph,lim],[Pu,-lim],[120,-lim]].map(q=>[q[0],q[0]<=Ph?lim:q[0]>=Pu?-lim:pull-q[0]]),c:AM,w:2.6}],{xt:[0,30,60,90,120],yt:[-80,-40,0,40,80],xl:'push P (N)',yl:'friction (N, + = up slope)'});
  let g=R(pl.X(0),pl.Y(80),pl.X(Math.min(120,Ph))-pl.X(0),pl.Y(-80)-pl.Y(80),RD,0.08,'none',0)+R(pl.X(Math.min(120,Pu)),pl.Y(80),pl.X(120)-pl.X(Math.min(120,Pu)),pl.Y(-80)-pl.Y(80),B,0.08,'none',0)+R(pl.X(Ph),pl.Y(80),pl.X(Math.min(120,Pu))-pl.X(Ph),pl.Y(-80)-pl.Y(80),TL,0.1,'none',0)+pl.s+L(pl.X(0),pl.Y(0),pl.X(120),pl.Y(0),MU,1);
  g+=dot(pl.X(v.P),pl.Y(fr),INK,6);if(Ph>6)g+=T((pl.X(0)+pl.X(Ph))/2,pl.Y(70),'slides down',{a:'middle',c:RD,s:12,k:1});if(Pu<114)g+=T((pl.X(Pu)+pl.X(120))/2,pl.Y(-68),'moves up',{a:'middle',c:B,s:12,k:1});g+=T((pl.X(Ph)+pl.X(Math.min(120,Pu)))/2,pl.Y(-68)+(Pu<114?-20:0),'holds',{a:'middle',c:TL,s:12,k:1});
  if(!nar){const x0=630,y0=250,o=slope(x0,y0,230,v.th),bk=blockOn(o,x0,y0,100,40,30);g+=o.s+bk.s;const c=bk.base;if(Math.abs(fr)>0.5){const L2=Math.min(50,Math.abs(fr)*0.8)*Math.sign(fr);g+=A(c[0],c[1],c[0]+o.u[0]*L2,c[1]+o.u[1]*L2,AM,3,10)}g+=A(bk.c[0]-o.u[0]*(30+v.P*0.5),bk.c[1]-o.u[1]*(30+v.P*0.5),bk.c[0]-o.u[0]*22,bk.c[1]-o.u[1]*22,RD,3,10)+T(x0+6,y0-150,st,{k:1,c:st==='holds'?TL:st==='moves up'?B:RD})}
  return {svg:g,ro:[['P_hold … P_up',f(Ph,1)+' … '+f(Pu,1)+' N'],['Friction now',(Math.abs(fr)<0.05?'0':f(Math.abs(fr),1)+' N '+(fr>0?'up':'down')+' the slope')],['State',st]]}}},
{after:5,id:'fdir',title:'Your turn: which way does friction point?',cap:'Read the situation, decide the motion that would happen without friction, and pick the direction of friction on the block.',h:[250,360],
 c:[],act:{up:{l:'Up the slope'},down:{l:'Down the slope'},none:{l:'No friction'},nx:{l:'Next situation',br:1,f:v=>{v.i=((v.i||0)+1)%FDIR.length;v.on=[];v.chk=0}}},
 draw:({v,W,nar})=>{v.i=v.i||0;v.on=v.on||[];if(v.on.length>1)v.on=[v.on[v.on.length-1]];const q=FDIR[v.i],pick=v.on[0];const x0=nar?30:60,y0=nar?220:220,o=slope(x0,y0,nar?300:360,20),bk=blockOn(o,x0,y0,(nar?300:360)*0.45,56,40);let g=o.s+bk.s;
  const words=q.q.split(' ');let line='',lines=[];words.forEach(w2=>{if((line+w2).length>(nar?40:44)){lines.push(line);line=''}line+=w2+' '});lines.push(line);const tx=nar?20:480,ty=nar?260:60;lines.forEach((l,i)=>g+=T(tx,ty+i*26,l,{s:nar?15:16,k:i===0&&false}));
  if(/dragged|moving up/.test(q.q))g+=A(bk.c[0]+o.u[0]*40,bk.c[1]+o.u[1]*40,bk.c[0]+o.u[0]*90,bk.c[1]+o.u[1]*90,B,2,10)+T(bk.c[0]+o.u[0]*96,bk.c[1]+o.u[1]*96-6,'v',{c:B,k:1});
  if(/sliding down/.test(q.q))g+=A(bk.c[0]-o.u[0]*40,bk.c[1]-o.u[1]*40,bk.c[0]-o.u[0]*90,bk.c[1]-o.u[1]*90,B,2,10)+T(bk.c[0]-o.u[0]*96,bk.c[1]-o.u[1]*96-6,'v',{c:B,k:1});
  if(/pushed/.test(q.q))g+=A(bk.c[0]-o.u[0]*95,bk.c[1]-o.u[1]*95,bk.c[0]-o.u[0]*32,bk.c[1]-o.u[1]*32,RD,3,10)+T(bk.c[0]-o.u[0]*100,bk.c[1]-o.u[1]*100,'P',{c:RD,k:1,a:'end'});
  if(pick&&pick!=='none'){const sg=pick==='up'?1:-1,c=bk.base;g+=A(c[0],c[1],c[0]+o.u[0]*55*sg,c[1]+o.u[1]*55*sg,pick===q.a?TL:RD,3.4,11)+T(c[0]+o.u[0]*60*sg,c[1]+o.u[1]*60*sg+16,'f',{c:pick===q.a?TL:RD,k:1})}
  const msg=pick?(pick===q.a?'<b>Right.</b> ':'<b>Not quite.</b> ')+q.w:'';
  return {svg:g,ro:[['Situation',(v.i+1)+' of '+FDIR.length]],msg,on:v.on}}},
{after:6,id:'jack',title:'The screw jack: a slope wrapped round a cylinder',cap:'Unroll one turn of the thread and it is a slope: height = pitch, length = πd. It holds a load by itself (self-locking) when its slope angle α is smaller than the friction angle φ = tan⁻¹μ.',h:[330,520],
 c:[{k:'p',l:'Pitch',min:2,max:30,st:1,v:6,u:'mm'},{k:'mu',l:'μ',min:0.05,max:0.3,st:0.01,v:0.12}],
 draw:({v,W,nar})=>{const d=40,Wl=10,al=Math.atan(v.p/(Math.PI*d))/RAD,ph=Math.atan(v.mu)/RAD,Tr=Wl*d/2*Math.tan((al+ph)*RAD),Tl=Wl*d/2*Math.tan((ph-al)*RAD),lock=al<ph;
  const x0=nar?30:60,y0=nar?200:240,bw=nar?400:470,ex=Math.min(4,150/(bw*Math.tan(Math.atan(v.p/(Math.PI*40))))),h=bw*Math.tan(al*RAD)*ex;let g=P([[x0,y0],[x0+bw,y0],[x0+bw,y0-h]],MU,0.12,MU,1.4)+T(x0+bw/2,y0+20,'πd = '+f(Math.PI*d,0)+' mm (one turn unrolled)',{a:'middle',s:12})+T(x0+bw+6,y0-h/2,'pitch '+v.p+' mm',{s:12})+T(x0+bw-4,y0-h-10,'vertical × '+f(ex,1),{a:'end',s:11,c:MU});
  const ang=Math.atan(Math.tan(al*RAD)*ex)/RAD;g+=arc(x0,y0,60,0,ang,AM,2.4)+T(x0+68,y0-6,'α = '+f(al,1)+'°',{c:AM,k:1,s:13});
  const bx=x0+bw*0.55,by=y0-bw*0.55*Math.tan(al*RAD)*ex,nA=(90+ang)*RAD,phA=Math.atan(Math.tan(ph*RAD)*1)/RAD;g+=A(bx,by,bx+70*Math.cos(nA),by-70*Math.sin(nA),INK,2,9)+A(bx,by,bx+80*Math.cos(nA+ph*RAD),by-80*Math.sin(nA+ph*RAD),TL,2.6,10)+T(bx+84*Math.cos(nA+ph*RAD)-4,by-84*Math.sin(nA+ph*RAD),'R (at φ = '+f(ph,1)+'°)',{c:TL,s:12,a:'end'});
  g+=T(nar?20:x0,nar?260:40,lock?'Self-locking: α < φ. The load stays up on its own.':'Not self-locking: α > φ. The load screws itself down.',{k:1,c:lock?TL:RD,s:15});
  return {svg:g,ro:[['Lead angle α',f(al,2)+'°'],['Friction angle φ',f(ph,2)+'°'],['Torque to raise 10 kN',f(Tr,1)+' N·m'],['Torque to lower',lock?f(Tl,1)+' N·m':'none: it runs down']]}}},
{after:'+6',id:'capstan',title:'Rope around a post',cap:'Tension falls exponentially around the wrap. Each extra turn multiplies the holding power; the line gets thinner as the tension drops.',h:[330,560],
 c:[{k:'n',l:'Turns',min:0.25,max:3,st:0.25,v:1.5},{k:'mu',l:'μ',min:0.1,max:0.5,st:0.05,v:0.3}],
 draw:({v,W,H,nar})=>{const T2=1000,be=v.n*2*Math.PI,ratio=Math.exp(v.mu*be),T1=T2/ratio;let g='';
  const cx=nar?W/2:200,cy=nar?140:H/2,r=60;g+=C(cx,cy,r-8,INK,'var(--line)',2);
  const segs=Math.ceil(be/0.08);for(let i=0;i<segs;i++){const a0=i/segs*be,a1=(i+1)/segs*be,Tt=T2*Math.exp(-v.mu*a0),rr=r+ (a0/(2*Math.PI))*4;g+=L(cx+rr*Math.cos(-Math.PI/2+a0),cy+rr*Math.sin(-Math.PI/2+a0),cx+rr*Math.cos(-Math.PI/2+a1),cy+rr*Math.sin(-Math.PI/2+a1),B,1+7*Tt/T2)}
  g+=A(cx,cy-r,cx-140,cy-r,RD,8)+T(cx-140,cy-r-14,'T₂ = 1000 N (load)',{c:RD,k:1});
  const ea=-Math.PI/2+be,rr=r+v.n*4,ex=cx+rr*Math.cos(ea),ey=cy+rr*Math.sin(ea),tx=-Math.sin(ea),ty=Math.cos(ea);
  g+=A(ex,ey,ex+tx*110,ey+ty*110,TL,1+7*T1/T2)+T(ex+tx*110+6,ey+ty*110+14,`T₁ = ${f(T1,0)} N`,{c:TL,k:1});
  const b=nar?{x:60,y:290,w:W-90,h:220}:{x:470,y:40,w:390,h:230};const pts=[];for(let i=0;i<=60;i++){const a=i/60*3*2*Math.PI;pts.push([a/(2*Math.PI),T2*Math.exp(-v.mu*a)])}
  const pl=plot(b,[0,3],[0,1000],[{pts,c:B,w:2.4}],{xt:[0,1,2,3],yt:[0,500,1000],xl:'turns',yl:'tension (N)'});g+=pl.s+dot(pl.X(v.n),pl.Y(T1));
  return {svg:g,ro:[['Wrap angle β',f(be,2)+' rad'],['e^{μβ}',f(ratio,2)],['Holding pull T₁',f(T1,1)+' N']]}}},
];

/* ---------- Trusses ---------- */
const gauss=(A,b)=>{const n=b.length;A=A.map(r=>r.slice());b=b.slice();for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;if(Math.abs(A[p][c])<1e-10)return null;[A[c],A[p]]=[A[p],A[c]];[b[c],b[p]]=[b[p],b[c]];for(let r=0;r<n;r++){if(r===c)continue;const k=A[r][c]/A[c][c];if(!k)continue;for(let q=c;q<n;q++)A[r][q]-=k*A[c][q];b[r]-=k*b[c]}}return b.map((x,i)=>x/A[i][i])};
/* truss: nodes [[x,y]], mem [[i,j]], pin node, roller node (vertical reaction), loads {node:[fx,fy]} -> {F:[...], R:[Ax,Ay,By]} or null (mechanism) */
const solveT=(N,Mb,pin,rol,ld)=>{const m=Mb.length,n=N.length;if(m+3!==2*n)return null;const A=[...Array(2*n)].map(()=>Array(m+3).fill(0)),b=Array(2*n).fill(0);
 Mb.forEach(([i,j],k)=>{const dx=N[j][0]-N[i][0],dy=N[j][1]-N[i][1],l=Math.hypot(dx,dy);A[2*i][k]+=dx/l;A[2*i+1][k]+=dy/l;A[2*j][k]-=dx/l;A[2*j+1][k]-=dy/l});
 A[2*pin][m]=1;A[2*pin+1][m+1]=1;A[2*rol+1][m+2]=1;Object.entries(ld).forEach(([k,[fx,fy]])=>{b[2*k]-=fx;b[2*k+1]-=fy});const x=gauss(A,b);if(!x)return null;return {F:x.slice(0,m).map(q=>Math.abs(q)<1e-7?0:q),R:x.slice(m)}};
const drawT=(N,Mb,F,X,Y,o={})=>{let g='';const mx=Math.max(1e-6,...(F||[1]).map(Math.abs));Mb.forEach(([i,j],k)=>{const a=[X(N[i][0]),Y(N[i][1])],b2=[X(N[j][0]),Y(N[j][1])];if(o.ghost&&o.ghost(k)){g+=L(a[0],a[1],b2[0],b2[1],'var(--line)',2);return}
  if(!F){g+=L(a[0],a[1],b2[0],b2[1],o.c||INK,3);return}const f2=F[k],c=Math.abs(f2)<1e-6?MU:f2>0?B:RD,w=Math.abs(f2)<1e-6?1.6:2+5*Math.abs(f2)/mx;g+=L(a[0],a[1],b2[0],b2[1],c,o.hl&&o.hl(k)?w+3:w,Math.abs(f2)<1e-6?D:'');
  if(o.lab&&Math.abs(f2)>1e-6){const mm=[(a[0]+b2[0])/2,(a[1]+b2[1])/2];g+=`<rect x="${mm[0]-17}" y="${mm[1]-9}" width="34" height="17" rx="4" style="fill:var(--bg);opacity:.9"/>`+T(mm[0],mm[1]+4,f(Math.abs(f2),1),{a:'middle',s:11,c})}});
 N.forEach((p,i)=>{if(o.hideN&&o.hideN(i))return;g+=C(X(p[0]),Y(p[1]),5.5,INK,'var(--bg)',2)});return g};
const PR={N:[[0,0],[3,0],[6,0],[9,0],[12,0],[3,3],[6,3],[9,3]],M:[[0,1],[1,2],[2,3],[3,4],[5,6],[6,7],[0,5],[7,4],[1,5],[2,6],[3,7],[5,2],[7,2]],names:['AB','BC','CD','DE','FG','GH','AF','HE','BF','CG','DH','FC','HC'],lab:'ABCDEFGH'};
const T5={N:[[0,0],[4,0],[8,0],[2,3],[6,3]],M:[[0,1],[1,2],[0,3],[3,1],[3,4],[1,4],[4,2]],names:['AB','BC','AD','DB','DE','BE','EC']};
const supp=(x,y,kind)=>kind==='pin'?`<path d="M${x},${y+6} l-11,18 h22z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>`:`<path d="M${x},${y+6} l-11,14 h22z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>`+C(x-6,y+24,3.5,MU)+C(x+6,y+24,3.5,MU);
const sbF=l=>l.replace(/F_([A-Z]{2})/g,'F<tspan baseline-shift="sub" style="font-size:.75em">$1</tspan>');
const ZCASE=[{l:{2:[0,-30]},t:'30 kN at C (bottom middle)'},{l:{6:[0,-30]},t:'30 kN at G (top middle)'},{l:{5:[0,-30]},t:'30 kN at F (top left)'}];
const zLay=nar=>{const s=nar?32:52,x0=nar?38:140;return {X:x=>x0+x*s,Y:y=>(nar?190:230)-y*s,s}};
M.truss=[
{after:-1,id:'chord',gate:true,title:'Test your guess',cap:'Top: a solid beam under the same loads, its bending exaggerated. The top fibres get squashed, the bottom ones stretched. Bottom: the truss does the same job with its chords: top in compression (red), bottom in tension (blue).',h:[360,520],
 c:[{k:'P',l:'Load at each bottom joint',min:0,max:30,st:1,v:20,u:'kN'}],
 draw:({v,W,nar})=>{const s=nar?32:52,x0=nar?38:140,X=x=>x0+x*s;let g='';const def=x=>-(v.P/30)*18*Math.sin(Math.PI*x/12);
  const yb=nar?70:80,hb=22,top=[],bot=[];for(let x=0;x<=12.001;x+=0.25){top.push([X(x),yb+def(x)*-1]);bot.push([X(x),yb+hb+def(x)*-1])}
  g+=P([...top,...bot.slice().reverse()],MU,0.12,MU,1.2)+PL(top,RD,3)+PL(bot,B,3)+T(X(12)+(nar?-2:10),yb+4,'squashed',{c:RD,s:12,a:nar?'end':'start'})+T(X(12)+(nar?-2:10),yb+hb+14,'stretched',{c:B,s:12,a:nar?'end':'start'});
  const ld={1:[0,-v.P],2:[0,-v.P],3:[0,-v.P]},r=solveT(PR.N,PR.M,0,4,ld),Y=y=>(nar?250:290)-y*s;g+=drawT(PR.N,PR.M,v.P?r.F:null,X,Y,{lab:!nar})+supp(X(0),Y(0),'pin')+supp(X(12),Y(0),'roller');
  if(v.P)[1,2,3].forEach(n=>g+=A(X(PR.N[n][0]),Y(0)+8,X(PR.N[n][0]),Y(0)+46,INK,2.4,9));
  return {svg:g,ro:[['Bottom chord (middle)',v.P?f(r.F[1],1)+' kN tension':'—'],['Top chord (middle)',v.P?f(-r.F[4],1)+' kN compression':'—']],msg:v.P?'A truss is a beam with the web cut away. Under downward loads its bottom chord is <b>pulled</b> and its top chord <b>pushed</b>, exactly like the bottom and top of a bending beam.':''}}},
{after:0,id:'axial',title:'Why a two-force member carries only tension or compression',cap:'A bar with pins at both ends and forces only there. Tilt the force at B away from the bar: the two forces no longer line up and form a couple that spins the bar. Equilibrium needs them collinear, so they act along the bar.',h:[300,360],
 c:[{k:'ph',l:'Tilt of the force at B',min:-60,max:60,st:5,v:30,u:'°'},{k:'sg',l:'Force',opts:[[1,'Pull'],[-1,'Push']],v:1}],
 draw:({v,W,nar})=>{const cx=W/2,cy=nar?150:150,Lb=nar?300:440,F=nar?70:90,ph=v.ph*RAD,Mm=v.sg*1*Math.sin(ph);const rot=Math.max(-14,Math.min(14,-Mm*18));let g='';
  const a=[cx-Lb/2,cy],b2=[cx+Lb/2,cy];let body=L(a[0],a[1],b2[0],b2[1],INK,8)+C(a[0],a[1],7,INK,'var(--bg)',2.4)+C(b2[0],b2[1],7,INK,'var(--bg)',2.4)+T(a[0]-4,a[1]-16,'A',{k:1,a:'end'})+T(b2[0]+4,b2[1]-16,'B',{k:1});
  const dB=[Math.cos(ph)*v.sg,-Math.sin(ph)*v.sg];body+=(v.sg>0?A(b2[0],b2[1],b2[0]+dB[0]*F,b2[1]+dB[1]*F,RD,3.2,12):A(b2[0]-dB[0]*F,b2[1]-dB[1]*F,b2[0],b2[1],RD,3.2,12))+(v.sg>0?A(a[0],a[1],a[0]-dB[0]*F,a[1]-dB[1]*F,RD,3.2,12):A(a[0]+dB[0]*F,a[1]+dB[1]*F,a[0],a[1],RD,3.2,12));
  g+=`<g transform="rotate(${rot} ${cx} ${cy})">${body}</g>`;
  const ok=v.ph===0;g+=T(cx,nar?280:285,ok?(v.sg>0?'Collinear: pure tension. The bar is in equilibrium.':'Collinear: pure compression. The bar is in equilibrium.'):`Out of line: the two forces form a couple of ${f(Math.abs(Mm),2)} F·L. The bar spins ${Mm>0?'anticlockwise':'clockwise'}.`,{a:'middle',k:1,c:ok?TL:RD,s:nar?13:15});
  return {svg:g,ro:[['Unbalanced moment',ok?'0':f(Math.abs(Mm),2)+' F·L'],['Verdict',ok?'equilibrium':'not in equilibrium']]}}},
{after:1,id:'rigid',title:'Squares fold, triangles don\'t',cap:'Push sideways on the top of each frame (all joints are pins). The square has no stiffness at all: it is a mechanism. Add one diagonal and it becomes two triangles: rigid, with every member force fixed by statics.',h:[320,560],
 c:[{k:'P',l:'Side push',min:0,max:20,st:1,v:6,u:'kN'},{k:'d',l:'Square',opts:[[0,'No diagonal'],[1,'Add a diagonal']],v:0}],
 draw:({v,W,nar})=>{const s=nar?150:170;let g='';const ld=v.P;
  const sx0=nar?60:90,sy0=nar?220:250,shear=v.d?0:Math.min(0.85,ld/14),Nq=[[0,0],[1,0],[shear,1],[1+shear,1]],X=x=>sx0+x*s,Y=y=>sy0-y*s*Math.sqrt(1-Math.min(0.72,shear*shear*0.6));
  const Mq=[[0,1],[0,2],[1,3],[2,3]].concat(v.d?[[0,3]]:[]);let rq=v.d&&ld?solveT([[0,0],[1,0],[0,1],[1,1]],Mq,0,1,{2:[ld,0]}):null;
  g+=drawT(Nq,Mq,rq?rq.F:null,X,Y,{lab:false})+supp(X(0),Y(0),'pin')+supp(X(1),Y(0),'roller');if(ld)g+=A(X(shear)-70,Y(1),X(shear)-8,Y(1),INK,3,11)+T(X(shear)-74,Y(1)-8,'P',{k:1,a:'end'});
  g+=T(X(0.5),sy0+44,v.d?'two triangles: rigid':(ld?'mechanism: it folds':'square of pins'),{a:'middle',k:1,c:v.d?TL:RD,s:14});
  const tx0=nar?90:560,ty0=nar?500:250,Nt=[[0,0],[1,0],[0.5,0.87]],Xt=x=>tx0+x*s,Yt=y=>ty0-y*s,rt=ld?solveT(Nt,[[0,1],[0,2],[1,2]],0,1,{2:[ld,0]}):null;
  if(nar){}g+=drawT(Nt,[[0,1],[0,2],[1,2]],rt?rt.F:null,Xt,Yt)+supp(Xt(0),Yt(0),'pin')+supp(Xt(1),Yt(0),'roller');if(ld)g+=A(Xt(0.5)-70,Yt(0.87),Xt(0.5)-8,Yt(0.87),INK,3,11);g+=T(Xt(0.5),ty0+44,'triangle: rigid',{a:'middle',k:1,c:TL,s:14});
  return {svg:g,ro:[['Square',v.d?'m + r = 5 + 3 = 2j ✓':'m + r = 4 + 3 < 2j = 8: mechanism'],['Triangle','m + r = 3 + 3 = 2j ✓']]}}},
{after:3,id:'walk',title:'Method of joints, one joint at a time',cap:'A small truss with 30 kN at B. Step through: reactions first, then a joint with only two unknowns, then the next. Solved members take their colour (blue tension, red compression); the joint being solved is circled.',h:[360,600],
 c:[{k:'st',l:'Step',opts:[[1,'1 · Reactions'],[2,'2 · Joint A'],[3,'3 · Joint D'],[4,'4 · Joint B'],[5,'5 · Done']],v:1}],
 draw:({v,W,nar})=>{const r=solveT(T5.N,T5.M,0,2,{1:[0,-30]}),F=r.F,s=nar?48:62,x0=nar?40:70,y0=nar?250:290,X=x=>x0+x*s,Y=y=>y0-y*s;let g='';
  const known={1:[],2:[0,2],3:[0,2,3,4],4:[0,2,3,4,5,1],5:[0,1,2,3,4,5,6]}[v.st],cur={1:null,2:0,3:3,4:1,5:null}[v.st],unk={1:[],2:[0,2],3:[3,4],4:[5,1],5:[]}[v.st];
  T5.M.forEach(([i,j],k)=>{const a=[X(T5.N[i][0]),Y(T5.N[i][1])],b2=[X(T5.N[j][0]),Y(T5.N[j][1])];const kn=known.includes(k),f2=F[k],c=!kn?'var(--line)':Math.abs(f2)<1e-6?MU:f2>0?B:RD;g+=L(a[0],a[1],b2[0],b2[1],c,kn?4:3,unk.includes(k)?D:'');if(kn){const mm=[(a[0]+b2[0])/2,(a[1]+b2[1])/2];g+=`<rect x="${mm[0]-30}" y="${mm[1]-9}" width="60" height="17" rx="4" style="fill:var(--bg);opacity:.92"/>`+T(mm[0],mm[1]+4,f(Math.abs(f2),1)+(f2>0?' T':' C'),{a:'middle',s:11,c})}});
  T5.N.forEach((p,i)=>g+=C(X(p[0]),Y(p[1]),6,INK,'var(--bg)',2)+T(X(p[0])+(i===0?-10:i===2?10:0),Y(p[1])+(i<3?24:-12),'ABCDE'[i],{a:i===0?'end':i===2?'start':'middle',k:1}));
  g+=supp(X(0),Y(0),'pin')+supp(X(8),Y(0),'roller')+A(X(4),Y(0)+8,X(4),Y(0)+56,INK,3,11)+T(X(4)+8,Y(0)+52,'30 kN',{k:1,s:13});
  if(v.st>=1)g+=A(X(0),Y(0)+76,X(0),Y(0)+34,AM,3,11)+T(X(0)+8,Y(0)+70,'15 kN',{c:AM,s:12})+A(X(8),Y(0)+76,X(8),Y(0)+34,AM,3,11)+T(X(8)-8,Y(0)+70,'15 kN',{c:AM,s:12,a:'end'});
  if(cur!==null)g+=C(X(T5.N[cur][0]),Y(T5.N[cur][1]),17,AM,'none',3);
  const sa=3/Math.hypot(2,3);const tt={1:['Whole truss: moments about A','give C = 30 × 4 / 8 = 15 kN;','ΣFᵧ gives A = 15 kN.'],2:['Joint A: two unknowns (AD, AB).','ΣFᵧ: 15 + F_AD sin α = 0 → F_AD = '+f(F[2],1),'ΣFₓ: F_AB + F_AD cos α = 0 → F_AB = '+f(F[0],1),'(sin α = '+f(sa,3)+')'],3:['Joint D: AD is known now,','so only DB and DE are unknown.','F_DB = '+f(F[3],1)+',  F_DE = '+f(F[4],1)],4:['Joint B: the load, AB and DB known;','BE and BC unknown.','F_BE = '+f(F[5],1)+',  F_BC = '+f(F[1],1)],5:['By symmetry EC = AD. All seven done.','Bottom chord in tension, top chord','and end rafters in compression.']}[v.st];
  const tx=nar?20:600,ty=nar?400:70,dy=nar?24:30;tt.forEach((l,i)=>g+=T(tx,ty+i*dy,sbF(l),{s:nar?14:15.5,k:i===0}));
  return {svg:g,ro:[['Members solved',known.length+' of 7']]}}},
{after:4,id:'zfm',drag:true,title:'Your turn: spot the zero-force members',cap:'Pick a load case, then click the members you think carry no force. Use the two rules: an unloaded joint with two non-collinear members, or with three members two of which are collinear. Then check.',h:[330,330],
 c:[{k:'lc',l:'Load',opts:[[0,'At C'],[1,'At G'],[2,'At F']],v:0}],
 act:{chk:{l:'Check',f:v=>{v.chk=1}},ans:{l:'Show the answer',f:v=>{v.ans=1;v.chk=1}},clr:{l:'Clear',f:v=>{v.on=[];v.chk=0;v.ans=0}}},
 drag:(v,p,ph)=>{if(ph!=='start')return ph==='end';const o=zLay(p.nar);let best=-1,bd=14;PR.M.forEach(([i,j],k)=>{const a=[o.X(PR.N[i][0]),o.Y(PR.N[i][1])],b2=[o.X(PR.N[j][0]),o.Y(PR.N[j][1])],dx=b2[0]-a[0],dy=b2[1]-a[1],t=Math.max(0.1,Math.min(0.9,((p.x-a[0])*dx+(p.y-a[1])*dy)/(dx*dx+dy*dy))),d=Math.hypot(a[0]+t*dx-p.x,a[1]+t*dy-p.y);if(d<bd){bd=d;best=k}});if(best<0)return false;v.on=v.on||[];const i=v.on.indexOf(best);if(i<0)v.on.push(best);else v.on.splice(i,1);v.chk=0;v.ans=0;return true},
 draw:({v,W,nar})=>{v.on=v.on||[];if(v.lc!==v.lc0){v.lc0=v.lc;v.on=[];v.chk=0;v.ans=0}const o=zLay(nar),r=solveT(PR.N,PR.M,0,4,ZCASE[v.lc].l),Z=PR.M.map((_,k)=>Math.abs(r.F[k])<1e-6);let g='';
  PR.M.forEach(([i,j],k)=>{const a=[o.X(PR.N[i][0]),o.Y(PR.N[i][1])],b2=[o.X(PR.N[j][0]),o.Y(PR.N[j][1])],sel=v.on.includes(k);let c=sel?TL:INK,w=sel?6:3.2,ds='';if(v.chk){if(sel&&Z[k])c=TL;else if(sel&&!Z[k])c=RD;else if(!sel&&Z[k]){c=AM;ds=D}}if(v.ans&&Z[k]){c=TL;w=6}g+=L(a[0],a[1],b2[0],b2[1],'transparent',18)+L(a[0],a[1],b2[0],b2[1],c,w,ds)});
  PR.N.forEach((p,i)=>g+=C(o.X(p[0]),o.Y(p[1]),5.5,INK,'var(--bg)',2)+T(o.X(p[0])+(i===0?-9:i===4?9:0),o.Y(p[1])+(i<5?22:-11),PR.lab[i],{a:i===0?'end':i===4?'start':'middle',s:12,k:1}));
  g+=supp(o.X(0),o.Y(0),'pin')+supp(o.X(12),o.Y(0),'roller');const ln=+Object.keys(ZCASE[v.lc].l)[0],lp=PR.N[ln];g+=(ln<5?A(o.X(lp[0]),o.Y(lp[1])+8,o.X(lp[0]),o.Y(lp[1])+56,RD,3,11):A(o.X(lp[0]),o.Y(lp[1])-56,o.X(lp[0]),o.Y(lp[1])-8,RD,3,11))+T(o.X(lp[0])+8,o.Y(lp[1])+(ln<5?50:-44),'30 kN',{c:RD,s:12,k:1});
  const zn=PR.M.map((_,k)=>k).filter(k=>Z[k]);let msg='';if(v.chk&&!v.ans){const right=v.on.filter(k=>Z[k]),wrong=v.on.filter(k=>!Z[k]),miss=zn.filter(k=>!v.on.includes(k));msg=(!wrong.length&&!miss.length)?'<b>All '+zn.length+' found.</b> '+zn.map(k=>PR.names[k]).join(', ')+' carry nothing under this load.':`${right.length} right${wrong.length?', '+wrong.length+' wrong (red: '+wrong.map(k=>PR.names[k]).join(', ')+(wrong.length===1?' carries force)':' carry force)'):''}${miss.length?', '+miss.length+' missed (amber dashed)':''}.`}
  if(v.ans)msg='Zero-force members: '+zn.map(k=>PR.names[k]).join(', ')+'. Each sits at a joint where one of the two rules applies, or follows once its neighbours are known.';
  return {svg:g,ro:[['Load',ZCASE[v.lc].t],['You picked',String(v.on.length)]],msg}}},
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
  return {svg:g,ro:[['Tie',f(ft(v.h),1)+' kN'],['Rafter',f(fr(v.h),1)+' kN'],['Span / rise',f(Ls/v.h,1)]]}}},
{after:6,id:'cut',title:'Method of sections: cut, then take moments where two cut members meet',cap:'The same Pratt truss with 20 kN at B, C and D. Cut a panel, keep the left part, and pick which member to find. The moment point is where the other two cut members cross, so they drop out.',h:[360,600],
 c:[{k:'p',l:'Cut through',opts:[[2,'Panel 2'],[3,'Panel 3']],v:2},{k:'q',l:'Find',opts:[['bot','Bottom chord'],['top','Top chord'],['dia','Diagonal']],v:'bot'}],
 draw:({v,W,nar})=>{const r=solveT(PR.N,PR.M,0,4,{1:[0,-20],2:[0,-20],3:[0,-20]}),F=r.F,s=nar?32:52,x0=nar?38:70,y0=nar?230:270,X=x=>x0+x*s,Y=y=>y0-y*s;let g='';
  const cutM=v.p===2?{top:4,dia:11,bot:1}:{top:5,dia:12,bot:2},xc=v.p===2?4.5:7.5,left=n=>PR.N[n][0]<xc;
  const mp=v.p===2?{bot:5,top:2,dia:null}:{bot:7,top:2,dia:null};
  PR.M.forEach(([i,j],k)=>{const a=[X(PR.N[i][0]),Y(PR.N[i][1])],b2=[X(PR.N[j][0]),Y(PR.N[j][1])],isCut=Object.values(cutM).includes(k);if(!left(i)&&!left(j)){g+=L(a[0],a[1],b2[0],b2[1],'var(--line)',2);return}
   if(isCut){const L1=left(i)?a:b2,L2=left(i)?b2:a,t=(X(xc)-L1[0])/(L2[0]-L1[0]),e=[L1[0]+t*(L2[0]-L1[0])+0,L1[1]+t*(L2[1]-L1[1])];g+=`<g opacity=".25">${L(e[0],e[1],L2[0],L2[1],INK,2)}</g>`;const tgt=cutM[v.q]===k,on=v.q==='dia'?false:(mp[v.q]===i||mp[v.q]===j);const c=tgt?(F[k]>0?B:RD):on?'var(--line)':INK;g+=L(L1[0],L1[1],e[0],e[1],c,tgt?5:3);const dd=[(L2[0]-L1[0]),(L2[1]-L1[1])],l=Math.hypot(...dd);g+=A(e[0],e[1],e[0]+dd[0]/l*34,e[1]+dd[1]/l*34,c,2.4,9)+T(e[0]+dd[0]/l*40+4,e[1]+dd[1]/l*40+(k===cutM.bot?14:-4),PR.names[k]+(tgt?' = '+f(Math.abs(F[k]),1)+(F[k]>0?' T':' C'):''),{c,s:12,k:tgt})}
   else g+=L(a[0],a[1],b2[0],b2[1],INK,3)});
  g+=L(X(xc),Y(3.6),X(xc),Y(-0.6),RD,1.4,'stroke-dasharray="4 4"');
  PR.N.forEach((p,i)=>{if(left(i))g+=C(X(p[0]),Y(p[1]),5.5,INK,'var(--bg)',2)+T(X(p[0])+(i===0?-9:0),Y(p[1])+(i<5?22:-11),PR.lab[i],{a:i===0?'end':'middle',s:12,k:1})});
  g+=supp(X(0),Y(0),'pin')+A(X(0),Y(0)+76,X(0),Y(0)+32,AM,3,11)+T(X(0)+8,Y(0)+68,'30 kN',{c:AM,s:12});[1,2].forEach(n=>{if(left(n))g+=A(X(PR.N[n][0]),Y(0)+8,X(PR.N[n][0]),Y(0)+50,INK,2.6,10)+T(X(PR.N[n][0])+6,Y(0)+48,'20',{s:11})});
  const pt=mp[v.q];if(pt!==null)g+=C(X(PR.N[pt][0]),Y(PR.N[pt][1]),15,AM,'none',3);
  const nm=PR.lab;const eqs={2:{bot:['Moments about F (FG and FC meet there):','3 F_BC = 30 × 3  →  F_BC = '+f(F[1],1)+' kN'],top:['Moments about C (FC and BC meet there):','3 F_FG + 30 × 6 − 20 × 3 = 0  →  F_FG = '+f(F[4],1)],dia:['FG and BC are horizontal, so ΣFᵧ alone','gives the diagonal: F_FC sin 45° = 30 − 20','F_FC = '+f(F[11],1)+' kN']},3:{bot:['Moments about H, where GH and HC meet','(a point off the left part is fine):','3 F_CD = 30 × 9 − 20 × 6 − 20 × 3  →  F_CD = '+f(F[2],1)],top:['Moments about C (HC and CD meet there):','3 F_GH + 30 × 6 − 20 × 3 = 0  →  F_GH = '+f(F[5],1)],dia:['ΣFᵧ on the left part:','F_HC sin 45° = 20 + 20 − 30','F_HC = '+f(F[12],1)+' kN']}}[v.p][v.q];
  const tx=nar?20:560,ty=nar?400:90;eqs.forEach((l,i)=>g+=T(tx,ty+i*28,sbF(l),{s:nar?13.5:15,k:i===eqs.length-1}));
  return {svg:g,ro:[['Member',PR.names[cutM[v.q]]],['Force',f(Math.abs(F[cutM[v.q]]),2)+' kN '+(F[cutM[v.q]]>0?'tension':'compression')]]}}}];

/* ---------- Frames ---------- */
const brk=(hD,c=2.1,a=3,P=10)=>{const ell=Math.hypot(c,hD),S=P*a*ell/(c*hD);return {S,Ax:-S*c/ell,Ay:P-S*hD/ell,phi:Math.atan2(hD,c)/RAD}};
/* structures for the classify task: members [x1,y1,x2,y2,twoForce,name], pins, loads [x,y,dx,dy] */
const STRS=[
 {n:'Roof truss',m:[[0,0,4,0,1,'tie'],[0,0,2,1.6,1,'left rafter'],[4,0,2,1.6,1,'right rafter']],pins:[[0,0],[4,0],[2,1.6]],ld:[[2,1.6,0,-1]],sup:[[0,0,'pin'],[4,0,'roller']]},
 {n:'Shelf bracket',m:[[0,2,3,2,0,'beam'],[0,0.5,2.1,2,1,'strut']],pins:[[0,2],[0,0.5],[2.1,2]],ld:[[3,2,0,-1]],wall:1},
 {n:'A-frame',m:[[2,3,0.4,0,0,'left leg'],[2,3,3.6,0,0,'right leg'],[1.04,1.2,2.96,1.2,1,'crossbar']],pins:[[2,3],[1.04,1.2],[2.96,1.2]],ld:[[2,3,0,-1]],sup:[[0.4,0,'pin'],[3.6,0,'roller']]},
 {n:'Crane',m:[[0,0,0,3,0,'mast'],[0,2.4,3.4,2.4,0,'jib'],[0,3,3.4,2.4,1,'tie rod']],pins:[[0,3],[0,2.4],[3.4,2.4]],ld:[[2.2,2.4,0,-1]],sup:[[0,0,'fixed']]}];
const clLay=nar=>{const s=nar?70:80;return {X:x=>(nar?90:150)+x*s,Y:y=>(nar?280:300)-y*s}};
M.frames=[
{after:-1,id:'steep',gate:true,title:'Test your guess',cap:'The shelf bracket from the chapter (10 kN at the tip of a 3 m beam, strut meeting it 2.1 m out). Move the strut\'s wall point down and follow the strut force.',h:[320,560],
 c:[{k:'h',l:'Strut base below A',min:0.4,max:3,st:0.1,v:0.8,u:'m'}],
 draw:({v,W,nar})=>{const r=brk(v.h),s=nar?60:62,x0=nar?60:80,y0=60,X=x=>x0+x*s,Y=y=>y0+y*s;let g='';
  g+=L(x0,y0-30,x0,Y(3.1),INK,2);for(let y=y0-30;y<Y(3.1);y+=12)g+=L(x0,y,x0-9,y+9,MU,1);
  g+=L(X(0),Y(0),X(3),Y(0),B,8)+L(X(0),Y(v.h),X(2.1),Y(0),TL,6)+A(X(3),Y(0)-50,X(3),Y(0)-8,RD,3,11)+T(X(3)+8,Y(0)-36,'10 kN',{c:RD,k:1,s:13})+C(X(0),Y(0),5,INK,'var(--bg)',2)+C(X(0),Y(v.h),5,INK,'var(--bg)',2)+C(X(2.1),Y(0),5,INK,'var(--bg)',2);
  const b=nar?{x:60,y:310,w:370,h:210}:{x:420,y:30,w:440,h:250},pts=[];for(let h=0.4;h<=3.001;h+=0.05)pts.push([h,brk(h).S]);
  const pl=plot(b,[0,3],[0,80],[{pts,c:TL,w:2.6}],{xt:[0,1,2,3],yt:[0,20,40,60,80],xl:'strut base below A (m)',yl:'strut force (kN)'});g+=pl.s+dot(pl.X(v.h),pl.Y(r.S),TL,6);
  return {svg:g,ro:[['Strut force',f(r.S,1)+' kN compression'],['Strut angle',f(r.phi,1)+'°']],msg:'The strut can only push along itself. Only its <b>vertical part</b> holds the load up, so a flat strut needs a huge force to supply enough of it. Steeper is better.'}}},
{after:0,id:'classify',drag:true,title:'Your turn: find the two-force members',cap:'Pick a structure, then click every member you think is a two-force member (pinned at exactly two points, no load in between). Then check.',h:[340,400],
 c:[{k:'sx',l:'Structure',opts:[[0,'Roof truss'],[1,'Shelf bracket'],[2,'A-frame'],[3,'Crane']],v:0}],
 act:{chk:{l:'Check',f:v=>{v.chk=1}},ans:{l:'Show the answer',f:v=>{v.ans=1;v.chk=1}},clr:{l:'Clear',f:v=>{v.on=[];v.chk=0;v.ans=0}}},
 drag:(v,p,ph)=>{if(ph!=='start')return ph==='end';const o=clLay(p.nar),st=STRS[v.sx||0];let best=-1,bd=16;st.m.forEach((m,k)=>{const a=[o.X(m[0]),o.Y(m[1])],b2=[o.X(m[2]),o.Y(m[3])],dx=b2[0]-a[0],dy=b2[1]-a[1],t=Math.max(0.08,Math.min(0.92,((p.x-a[0])*dx+(p.y-a[1])*dy)/(dx*dx+dy*dy))),d=Math.hypot(a[0]+t*dx-p.x,a[1]+t*dy-p.y);if(d<bd){bd=d;best=k}});if(best<0)return false;v.on=v.on||[];const i=v.on.indexOf(best);if(i<0)v.on.push(best);else v.on.splice(i,1);v.chk=0;v.ans=0;return true},
 draw:({v,W,nar})=>{v.on=v.on||[];if(v.sx!==v.s0){v.s0=v.sx;v.on=[];v.chk=0;v.ans=0}const st=STRS[v.sx],o=clLay(nar);let g='';
  if(st.wall){g+=L(o.X(0),o.Y(2.4),o.X(0),o.Y(0.1),INK,2);for(let y=o.Y(2.4);y<o.Y(0.1);y+=12)g+=L(o.X(0),y,o.X(0)-9,y+9,MU,1)}
  (st.sup||[]).forEach(([x,y,k])=>{if(k==='fixed'){g+=L(o.X(x)-24,o.Y(y),o.X(x)+24,o.Y(y),INK,3);for(let xx=o.X(x)-24;xx<o.X(x)+24;xx+=8)g+=L(xx,o.Y(y),xx-7,o.Y(y)+8,MU,1)}else g+=supp(o.X(x),o.Y(y)-6,k)});
  st.m.forEach((m,k)=>{const sel=v.on.includes(k);let c=sel?TL:INK,w=sel?9:6;if(v.chk){if(sel&&m[4])c=TL;else if(sel&&!m[4])c=RD;else if(!sel&&m[4])c=AM}if(v.ans){c=m[4]?TL:B}g+=L(o.X(m[0]),o.Y(m[1]),o.X(m[2]),o.Y(m[3]),'transparent',20)+L(o.X(m[0]),o.Y(m[1]),o.X(m[2]),o.Y(m[3]),c,w)});
  st.pins.forEach(p=>g+=C(o.X(p[0]),o.Y(p[1]),6,INK,'var(--bg)',2));st.ld.forEach(([x,y])=>g+=A(o.X(x),o.Y(y)-56,o.X(x),o.Y(y)-8,RD,3,11));
  const why={1:'two pins, nothing between',0:'more than two force points, so it bends'};
  let msg='';if(v.chk){const two=st.m.map((m,k)=>k).filter(k=>st.m[k][4]),wrong=v.on.filter(k=>!st.m[k][4]),miss=two.filter(k=>!v.on.includes(k));msg=(!wrong.length&&!miss.length?'<b>Correct.</b> ':'<b>Not quite.</b> ')+st.m.map(m=>`<br>${m[4]?'✓':'·'} <b>${m[5]}</b>: ${m[4]?'two-force':'multi-force'}, ${why[m[4]]}`).join('')}
  if(!nar)g+=T(640,80,'two-force member:',{k:1,s:15})+T(640,104,'exactly two pins,',{s:15,c:MU})+T(640,126,'nothing in between',{s:15,c:MU});
  return {svg:g,ro:[['Members',String(st.m.length)],['You picked',String(v.on.length)]],msg}}},
{after:1,id:'twoforce',title:'Is it a two-force member?',cap:'A link pinned at both ends with nothing in between can only push or pull along the pin-to-pin line. Load it in the middle and the end forces tilt away from that line.',h:[300,340],
 c:[{k:'q',l:'Link',opts:[['none','No load between pins'],['mid','Load in the middle']],v:'none'},{k:'F',l:'End force',min:20,max:100,st:5,v:60,u:'N'}],
 draw:({v,W,H,nar})=>{const a=[nar?80:220,H-80],b=[W-(nar?80:220),80],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;let g='';
  g+=L(a[0],a[1],b[0],b[1],INK,10)+C(a[0],a[1],7,INK,'var(--bg)',2)+C(b[0],b[1],7,INK,'var(--bg)',2);g+=L(a[0],a[1],b[0],b[1],MU,1,D);
  const s=v.F*1.2;
  if(v.q==='none'){g+=A(a[0],a[1],a[0]-ux*s,a[1]-uy*s,B,3)+A(b[0],b[1],b[0]+ux*s,b[1]+uy*s,B,3)+T((a[0]+b[0])/2+10,(a[1]+b[1])/2+20,'forces lie along the link',{c:B,k:1})}
  else{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];g+=A(m[0],m[1]-80,m[0],m[1]-6,RD,3)+T(m[0]+8,m[1]-66,'load',{c:RD});
   g+=A(a[0],a[1],a[0]-ux*s*0.6,a[1]-uy*s*0.6+s*0.6,B,3)+A(b[0],b[1],b[0]+ux*s*0.6,b[1]+uy*s*0.6+s*0.6,B,3)+T(m[0]+10,m[1]+40,'end forces tilt: the link also bends',{c:B,k:1})}
  return {svg:g,ro:[['Member type',v.q==='none'?'two-force: pure tension/compression':'multi-force: bends as well']]}}},
{after:2,id:'explode',title:'Taking the frame apart',cap:'Slide the bracket apart. At the shared pin C the strut pushes on the beam and the beam pushes back on the strut: equal and opposite. At A and D the wall supplies the reactions.',h:[360,560],
 c:[{k:'t',l:'Pull apart',min:0,max:100,st:1,v:70,u:'%'}],
 draw:({v,W,nar})=>{const r=brk(1.5),t=v.t/100,s=nar?80:95,x0=nar?60:90,y0=nar?80:90,X=x=>x0+x*s,Y=y=>y0+y*s,dy=t*(nar?90:90),dx=-t*30;let g='';
  g+=L(x0,y0-40,x0,Y(1.5)+40+dy,INK,2);for(let y=y0-40;y<Y(1.5)+40+dy;y+=12)g+=L(x0,y,x0-9,y+9,MU,1);
  g+=L(X(0),Y(0),X(3),Y(0),B,8)+C(X(0),Y(0),5,INK,'var(--bg)',2)+C(X(2.1),Y(0),5,INK,'var(--bg)',2)+A(X(3),Y(0)-50,X(3),Y(0)-8,RD,3,11)+T(X(3)+8,Y(0)-36,'10 kN',{c:RD,s:13,k:1});
  const sd=[X(0)+dx*0,Y(1.5)+dy],sc=[X(2.1)+dx,Y(0)+dy];g+=L(sd[0],sd[1],sc[0],sc[1],TL,7)+C(sd[0],sd[1],5,INK,'var(--bg)',2)+C(sc[0],sc[1],5,INK,'var(--bg)',2);
  if(t>0.25){const u=[2.1/Math.hypot(2.1,1.5),-1.5/Math.hypot(2.1,1.5)],k=2.2;g+=A(X(2.1)-u[0]*r.S*k,Y(0)-u[1]*r.S*k,X(2.1),Y(0)+4,RD,3,11)+T(X(2.1)-u[0]*r.S*k-6,Y(0)-u[1]*r.S*k+14,'S on beam',{c:RD,s:12,a:'end'});
   g+=A(sc[0]+u[0]*r.S*k,sc[1]+u[1]*r.S*k,sc[0]+u[0]*6,sc[1]+u[1]*6,RD,3,11)+T(sc[0]+u[0]*r.S*k+6,sc[1]+u[1]*r.S*k+4,'S on strut',{c:RD,s:12});
   g+=A(sd[0]-u[0]*r.S*k*0.9,sd[1]-u[1]*r.S*k*0.9,sd[0]-u[0]*6,sd[1]-u[1]*6,AM,3,11);
   g+=A(X(0)+Math.abs(r.Ax)*2.2,Y(0)-14,X(0)+4,Y(0)-14,AM,3,10)+T(X(0)+Math.abs(r.Ax)*1.1,Y(0)-22,'Aₓ',{c:AM,s:12,a:'middle',k:1})+A(X(0)+14,Y(0)+6,X(0)+14,Y(0)+6+Math.abs(r.Ay)*4,AM,3,10)+T(X(0)+20,Y(0)+6+Math.abs(r.Ay)*4,'Aᵧ',{c:AM,s:12,k:1})}
  const tx=nar?20:500,ty=nar?400:100;['At pin C: Newton\'s third law.','The strut pushes the beam up and out,','the beam pushes the strut back down.','Same size: '+f(r.S,1)+' kN, opposite directions.'].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?14:15.5,k:i===0}));
  return {svg:g,ro:[['Strut force S',f(r.S,1)+' kN'],['Pin A',f(Math.abs(r.Ax),1)+' kN in, '+f(Math.abs(r.Ay),1)+' kN '+(r.Ay<0?'down':'up')]]}}},
{after:5,id:'bmd',title:'Put the strut under the load and the beam stops bending',cap:'The beam\'s bending moment along its length (10 kN at the tip of a 3 m beam). Slide the strut\'s attachment point C out to the tip: the hogging peak at C shrinks to nothing.',h:[340,560],
 c:[{k:'c',l:'Strut meets beam at',min:0.6,max:3,st:0.1,v:1.5,u:'m'}],
 draw:({v,W,nar})=>{const P=10,a=3,Sy=P*a/v.c,M=x=>-P*(a-x)+(x<v.c?Sy*(v.c-x):0),s=nar?120:180,x0=nar?40:70,y0=nar?70:80,X=x=>x0+x*s;let g='';
  g+=L(X(0),y0,X(3),y0,B,8)+L(X(0),y0+90,X(v.c),y0,TL,6)+A(X(3),y0-50,X(3),y0-8,RD,3,11)+T(X(3)-6,y0-36,'10 kN',{c:RD,s:12,a:'end'})+C(X(0),y0,5,INK,'var(--bg)',2)+C(X(v.c),y0,5,INK,'var(--bg)',2)+T(X(v.c)+8,y0+20,'C',{k:1});
  const b=nar?{x:50,y:200,w:390,h:220}:{x:70,y:190,w:540,h:120},pts=[];for(let x=0;x<=3.001;x+=0.02)pts.push([x,M(x)]);const mn=Math.min(...pts.map(q=>q[1]),-1),mx=Math.max(...pts.map(q=>q[1]),1),lim=Math.max(Math.abs(mn),mx,5);
  const pl=plot(b,[0,3],[-lim*1.1,lim*1.1],[{pts,c:AM,w:2.6,fill:1,op:0.2}],{xt:[0,1,2,3],yt:[-Math.round(lim),0,Math.round(lim)],xl:'x (m)',yl:'M (kN·m)'});g+=pl.s;
  const pk=pts.reduce((a2,q)=>Math.abs(q[1])>Math.abs(a2[1])?q:a2,[0,0]);if(Math.abs(pk[1])>0.05)g+=T(pl.X(pk[0])+6,pl.Y(pk[1])+(pk[1]<0?16:-6),f(Math.abs(pk[1]),1)+' kN·m',{s:12,k:1});
  if(!nar)g+=T(680,220,'Largest bending moment',{s:14,k:1})+T(680,244,f(Math.abs(pk[1]),1)+' kN·m',{s:20,k:1,c:Math.abs(pk[1])<0.05?TL:AM});
  return {svg:g,ro:[['Largest |M| in the beam',f(Math.abs(pk[1]),1)+' kN·m'],['Strut, vertical part',f(Sy,1)+' kN']],msg:v.c>=2.99?'<b>No bending.</b> With the strut right under the load, the beam just links A to C: it carries axial force only, like a truss member.':''}}},
{after:6,id:'pliers',title:'Pliers trade distance for force',cap:'Moments about the pivot on one handle: the hand force on the long arm balances a much larger jaw force on the short arm. The pin carries both.',h:[300,360],
 c:[{k:'a',l:'Handle length',min:50,max:200,st:5,v:90,u:'mm'},{k:'b',l:'Jaw length',min:10,max:60,st:1,v:25,u:'mm'},{k:'F',l:'Hand force',min:50,max:300,st:10,v:150,u:'N'}],
 draw:({v,W,H,nar})=>{const Fj=v.F*v.a/v.b,cx=nar?170:W/2-60,cy=H/2,s=nar?1.4:2;let g='';
  const ang=10*RAD;[1,-1].forEach(sg=>{const hx=cx+v.a*s*Math.cos(ang),hy=cy+sg*v.a*s*Math.sin(ang),jx=cx-v.b*s*Math.cos(ang),jy=cy-sg*v.b*s*Math.sin(ang);
   g+=L(jx,jy,hx,hy,INK,7);g+=A(hx,hy+sg*60,hx,hy+sg*6,RD,2.4);g+=A(jx,jy-sg*Math.min(110,Fj*0.12)-sg*4,jx,jy-sg*4,B,2.6)});
  g+=C(cx,cy,7,INK,'var(--bg)',2)+T(cx+v.a*s*Math.cos(ang)+8,cy-v.a*s*Math.sin(ang)-56,'hand '+f(v.F,0)+' N',{c:RD,k:1})+T(cx-v.b*s-10,cy-60,'grip '+f(Fj,0)+' N',{c:B,k:1,a:'end'});
  return {svg:g,ro:[['Grip force',f(Fj,0)+' N'],['Mechanical advantage',f(v.a/v.b,2)],['Pin force (one handle)',f(Fj+v.F,0)+' N']]}}},
{after:6,id:'cutter',title:'Compound levers multiply',cap:'A bolt cutter is two levers in series: the handles drive a short link, which drives the jaws. Each stage multiplies the force; the total mechanical advantage is the product. Your hands move a long way; the jaws hardly move.',h:[300,460],
 c:[{k:'r1',l:'Handle stage ratio',min:2,max:8,st:0.5,v:5},{k:'r2',l:'Jaw stage ratio',min:2,max:8,st:0.5,v:4},{k:'F',l:'Hand force',min:50,max:300,st:10,v:150,u:'N'}],
 draw:({v,W,nar})=>{const F2=v.F*v.r1,F3=F2*v.r2;let g='';const y=nar?110:120,s1=nar?36:48,x0=nar?30:60;
  const lev=(xp,r,lab,c,Fin,Fout,yy)=>{const a=s1*r,b2=s1;return L(xp-b2,yy,xp+a,yy,c,7)+`<path d="M${xp},${yy+4} l-9,16 h18z" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>`+A(xp+a,yy-44,xp+a,yy-6,RD,3,11)+T(xp+a+4,yy-34,f(Fin,0)+' N',{c:RD,s:12})+A(xp-b2,yy-6,xp-b2,yy-50,TL,3,11)+T(xp-b2,yy-56,f(Fout,0)+' N',{c:TL,s:12,a:'middle',k:1})+T(xp+a/2,yy+34,lab,{a:'middle',s:12,c:MU})};
  g+=lev(x0+s1+10,v.r1,'stage 1: '+v.r1+' : 1',B,v.F,F2,y)+lev(nar?x0+s1+10:x0+s1*(v.r1+3)+40,v.r2,'stage 2: '+v.r2+' : 1',INK,F2,F3,nar?y+150:y);
  const tx=nar?20:60,ty=nar?y+230:y+110;g+=T(tx,ty,'MA = '+v.r1+' × '+v.r2+' = '+f(v.r1*v.r2,1),{k:1,s:17})+T(tx,ty+28,'Hand moves 30 mm → jaws move '+f(30/(v.r1*v.r2),2)+' mm',{s:14,c:MU});
  return {svg:g,ro:[['Jaw force',f(F3/1000,2)+' kN'],['Mechanical advantage',f(v.r1*v.r2,1)]]}}}];

/* ---------- Centroid & I ---------- */
const props=pp=>{let A=0,Sx=0,Sy=0;pp.forEach(([x,y,w,h])=>{const a=w*h;A+=a;Sx+=a*(x+w/2);Sy+=a*(y+h/2)});const xb=Sx/A,yb=Sy/A;let Ix=0,Iy=0,Ixy=0;pp.forEach(([x,y,w,h])=>{const a=w*h,dx=x+w/2-xb,dy=y+h/2-yb;Ix+=w*h**3/12+a*dy*dy;Iy+=h*w**3/12+a*dx*dx;Ixy+=a*dx*dy});return {A,xb,yb,Ix,Iy,Ixy}};
const drawSec=(pp,X,Y,c=B,op=0.3)=>pp.map(([x,y,w,h])=>R(X(x),Y(y+h),X(x+w)-X(x),Y(y)-Y(y+h),c,op,c,1.4)).join('');
const SAME=[{n:'Square bar',p:[[0,0,86.8,86.8]]},{n:'Plate on edge',p:[[0,0,40,188.5]]},{n:'I-section, 250 deep',p:[[0,0,150,18],[70,18,10,214],[0,232,150,18]]},{n:'I-section, 400 deep',p:[[0,0,150,12.64],[70,12.64,10,374.72],[0,387.36,150,12.64]]}];
const GSH=[{n:'T-section',p:[[65,0,20,130],[0,130,150,20]],nm:['web','flange']},{n:'Channel',p:[[0,0,100,15],[0,15,15,85],[85,15,15,85]],nm:['base','left side','right side']},{n:'Inverted T',p:[[0,0,120,20],[50,20,20,100]],nm:['flange','web']}];
const gLay=(nar,pp)=>{const H=Math.max(...pp.map(q=>q[1]+q[3])),Wd=Math.max(...pp.map(q=>q[0]+q[2])),s=(nar?220:250)/Math.max(H,Wd);return {s,x0:nar?60:90,y0:nar?280:300,X:x=>(nar?60:90)+x*s,Y:y=>(nar?280:300)-y*s,H}};
const LP=[[0,0,120,20],[0,20,20,80]];
M.section=[
{after:-1,id:'same',gate:true,title:'Test your guess',cap:'Four sections drawn to the same scale, each with the same 7,540 mm² of steel. Bending stiffness depends on I, and I depends on how far the material sits from the axis.',h:[340,560],
 c:[{k:'i',l:'Highlight',opts:[[0,'Square'],[1,'On edge'],[2,'I 250'],[3,'I 400']],v:0}],
 draw:({v,W,nar})=>{const s=nar?0.5:0.62,I0=props(SAME[0].p).Ix;let g='';const base=nar?240:290;
  SAME.forEach((q,k)=>{const pr=props(q.p),Wd=Math.max(...q.p.map(r=>r[0]+r[2])),cx=(nar?60:90)+k*(nar?100:120),X=x=>cx-Wd*s/2+x*s,Y=y=>base-y*s;g+=drawSec(q.p,X,Y,k===v.i?TL:MU,k===v.i?0.45:0.2)+L(X(-8),Y(pr.yb),X(Wd+8),Y(pr.yb),AM,1,D)+T(cx,base+20,['square','on edge','I 250','I 400'][k],{a:'middle',s:12,k:k===v.i})});
  const b=nar?{x:60,y:300,w:370,h:220}:{x:560,y:30,w:310,h:270},pl=plot(b,[0,4],[0,45],[],{xt:[],yt:[0,10,20,30,40],yl:'I ÷ I of the square'});g+=pl.s;
  SAME.forEach((q,k)=>{const r=props(q.p).Ix/I0,bw=(b.w/4)*0.6,x=b.x+(k+0.2)*(b.w/4);g+=R(x,pl.Y(r),bw,pl.Y(0)-pl.Y(r),k===v.i?TL:MU,k===v.i?0.7:0.3,k===v.i?TL:MU,1)+T(x+bw/2,pl.Y(r)-6,f(r,1)+'×',{a:'middle',s:12,k:1})});
  const r=props(SAME[v.i].p);return {svg:g,ro:[['Area',f(r.A,0)+' mm²'],['I about the bending axis',f(r.Ix/1e6,1)+' × 10⁶ mm⁴'],['Stiffer than the square by',f(r.Ix/I0,1)+'×']],msg:'Same steel, same weight: the 400 mm I-section is about <b>'+f(props(SAME[3].p).Ix/I0,0)+' times stiffer</b> than the square bar, because its flanges sit far from the axis and I grows with distance squared.'}}},
{after:0,id:'finger',drag:true,title:'Balance it on one finger',cap:'An L-shaped plate. Drag your fingertip (the teal dot) under it. The plate dips toward the centroid G; it balances only when your finger is exactly under G. Show the parts: G lies on the line joining their centroids, closer to the bigger part.',h:[340,400],
 c:[{k:'pt',l:'Parts',opts:[[0,'Hide'],[1,'Show']],v:0}],
 drag:(v,p,ph)=>{if(v.fx===undefined){v.fx=70;v.fy=60}if(ph==='end')return true;const s=2.4,x0=p.nar?60:120,y0=p.nar?300:310;const px=x0+v.fx*s,py=y0-v.fy*s;if(ph==='start'&&Math.hypot(p.x-px,p.y-py)>32)return false;v.fx=Math.max(0,Math.min(120,Math.round((p.x-x0)/s)));v.fy=Math.max(0,Math.min(100,Math.round((y0-p.y)/s)));return true},
 draw:({v,W,nar})=>{if(v.fx===undefined){v.fx=70;v.fy=60}const s=2.4,x0=nar?60:120,y0=nar?300:310,X=x=>x0+x*s,Y=y=>y0-y*s,pr=props(LP),dx=pr.xb-v.fx,dy=pr.yb-v.fy,d=Math.hypot(dx,dy),bal=d<3;let g='';
  g+=drawSec(LP,X,Y,AM,0.3);if(v.pt){LP.forEach(q=>{const c=[q[0]+q[2]/2,q[1]+q[3]/2];g+=C(X(c[0]),Y(c[1]),4,B,B)+T(X(c[0])+6,Y(c[1])-6,f(q[2]*q[3],0)+' mm²',{s:11,c:B})});const c1=[60,10],c2=[10,60];g+=L(X(c1[0]),Y(c1[1]),X(c2[0]),Y(c2[1]),B,1.2,D)}
  g+=C(X(pr.xb),Y(pr.yb),5,INK,INK)+T(X(pr.xb)+8,Y(pr.yb)-8,'G',{k:1});
  if(!bal)g+=A(X(v.fx),Y(v.fy),X(v.fx)+dx/d*Math.min(60,d*s*0.9),Y(v.fy)-dy/d*Math.min(60,d*s*0.9),RD,2.6,10);
  g+=C(X(v.fx),Y(v.fy),11,TL,'var(--bg)',2.4)+C(X(v.fx),Y(v.fy),4,TL,TL);
  if(!nar)g+=T(480,90,bal?'Balanced!':'It dips toward G',{k:1,s:17,c:bal?TL:RD})+T(480,118,'A·(x̄ − x) = '+f(pr.A*dx/1000,1)+' × 10³ mm³',{s:14})+T(480,142,'A·(ȳ − y) = '+f(pr.A*dy/1000,1)+' × 10³ mm³',{s:14})+T(480,174,'Both zero only at G = ('+f(pr.xb,0)+', '+f(pr.yb,0)+') mm',{s:14,c:MU});
  return {svg:g,ro:[['Finger at',`(${v.fx}, ${v.fy}) mm`],['Centroid G',`(${f(pr.xb,0)}, ${f(pr.yb,0)}) mm`]],msg:bal?'<b>Balanced.</b> The first moment of area about your finger is zero in both directions: that is the definition of the centroid.':''}}},
{after:1,id:'guess',drag:true,title:'Your turn: where is the centroid?',cap:'Drag the amber line to where you think the neutral axis (the centroid height ȳ) sits, then check. The working table appears once you check.',h:[340,520],
 c:[],act:{chk:{l:'Check',f:v=>{v.chk=1}},ans:{l:'Show the answer',f:v=>{v.gy=props(GSH[v.k%GSH.length].p).yb;v.chk=1;v.shown=1}},nw:{l:'New shape',f:v=>{v.k=(v.k||0)+1;v.gy=40;v.chk=0;v.shown=0}}},
 drag:(v,p,ph)=>{v.k=v.k||0;if(v.gy===undefined)v.gy=40;if(ph==='end')return true;const pp=GSH[v.k%GSH.length].p,o=gLay(p.nar,pp);if(ph==='start'&&Math.abs(p.y-o.Y(v.gy))>22)return false;v.gy=Math.max(0,Math.min(o.H,Math.round((o.y0-p.y)/o.s)));v.chk=0;return true},
 draw:({v,W,nar})=>{v.k=v.k||0;if(v.gy===undefined)v.gy=40;const sh=GSH[v.k%GSH.length],pp=sh.p,o=gLay(nar,pp),pr=props(pp),Wd=Math.max(...pp.map(q=>q[0]+q[2]));let g='';
  g+=drawSec(pp,o.X,o.Y,B,0.25);pp.forEach(q=>{g+=T(o.X(q[0]+q[2]+4),o.Y(q[1]+q[3]/2)+4,q[2]+'×'+q[3],{s:11,c:MU})});
  g+=L(o.X(0)-30,o.Y(0),o.X(0)-30,o.Y(o.H),MU,1)+T(o.X(0)-36,o.Y(o.H)+4,f(o.H,0),{a:'end',s:11,c:MU})+T(o.X(0)-36,o.Y(0)+4,'0',{a:'end',s:11,c:MU});
  g+=L(o.X(-12),o.Y(v.gy),o.X(Wd+12),o.Y(v.gy),AM,3)+C(o.X(Wd+20),o.Y(v.gy),9,AM,'var(--bg)',2.2)+T(o.X(Wd+34),o.Y(v.gy)+4,'ȳ = '+v.gy+' mm',{c:AM,k:1,s:13});
  const ok=Math.abs(v.gy-pr.yb)<=4;if(v.chk){g+=L(o.X(-12),o.Y(pr.yb),o.X(Wd+12),o.Y(pr.yb),TL,1.6,D);
   const tx=nar?20:480,ty=nar?340:60,cw=nar?[0,90,170,260]:[0,100,180,280];['part','A (mm²)','ȳᵢ (mm)','A·ȳᵢ'].forEach((h,i)=>g+=T(tx+cw[i],ty,h,{s:12.5,k:1}));
   let SA=0,SAy=0;pp.forEach((q,r)=>{const a=q[2]*q[3],yy=q[1]+q[3]/2;SA+=a;SAy+=a*yy;[sh.nm[r],f(a,0),f(yy,1),f(a*yy,0)].forEach((c,i)=>g+=T(tx+cw[i],ty+24*(r+1),c,{s:12.5}))});
   const rr=pp.length+1;['total',f(SA,0),'',f(SAy,0)].forEach((c,i)=>g+=T(tx+cw[i],ty+24*rr,c,{s:12.5,k:1}));g+=T(tx,ty+24*(rr+1)+6,'ȳ = '+f(SAy,0)+' / '+f(SA,0)+' = '+f(pr.yb,1)+' mm',{s:14,k:1,c:TL})}
  let msg='';if(v.chk&&!v.shown)msg=ok?'<b>Spot on.</b> Within 4 mm of ȳ = '+f(pr.yb,1)+' mm.':`<b>Not quite:</b> ȳ = ${f(pr.yb,1)} mm, you are ${f(Math.abs(v.gy-pr.yb),0)} mm ${v.gy>pr.yb?'too high':'too low'}. The bigger part pulls G toward itself.`;
  return {svg:g,ro:[['Shape',sh.n],['Your ȳ',v.gy+' mm']],msg}}},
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
  return {svg:g,ro:[['I_c',f(Ic/1e6,3)+' × 10⁶ mm⁴'],['A d²',f(Ad/1e6,3)+' × 10⁶ mm⁴'],['I about the axis',f(I/1e6,3)+' × 10⁶ mm⁴'],['Share from A d²',f(100*Ad/I,0)+'%']]}}},
{after:4,id:'plank',title:'A plank: flat or on edge?',cap:'The same 200 × 50 mm plank spanning a gap with someone standing in the middle. Turn it on edge and it is 16 times stiffer, with no extra wood.',h:[300,400],
 c:[{k:'o',l:'Plank',opts:[['flat','Flat'],['edge','On edge']],v:'flat'}],
 draw:({v,W,nar})=>{const b=v.o==='flat'?200:50,h=v.o==='flat'?50:200,I=b*h**3/12,If=200*50**3/12,sag=(If/I)*60;let g='';
  const x0=nar?30:60,x1=nar?W-30:560,y0=nar?100:110;g+=`<path d="M${x0-20},${y0+10} l20,0 l0,40 l-20,0z" style="fill:var(--line)"/><path d="M${x1+20},${y0+10} l-20,0 l0,40 l20,0z" style="fill:var(--line)"/>`;
  const pts=[];for(let i=0;i<=40;i++){const t=i/40,x=x0+(x1-x0)*t,y=y0+sag*(3*t-4*t**3)*(t<=0.5?1:0)+sag*(3*(1-t)-4*(1-t)**3)*(t>0.5?1:0);pts.push([x,y])}g+=PL(pts,AM,v.o==='flat'?6:12);
  const mx=(x0+x1)/2,my=y0+sag;g+=L(mx,my-4,mx,my-40,INK,4)+C(mx,my-48,7,INK,INK);
  const cx=nar?W/2:760,cy=nar?300:200,s=0.6;g+=R(cx-b*s/2,cy-h*s/2,b*s,h*s,AM,0.4,AM,1.6)+L(cx-b*s/2-14,cy,cx+b*s/2+14,cy,TL,1.2,D)+T(cx,cy+h*s/2+18,b+' × '+h+' mm',{a:'middle',s:12});
  return {svg:g,ro:[['I = b h³ / 12',f(I/1e6,2)+' × 10⁶ mm⁴'],['Sag compared with flat',f(If/I,3)+' ×']],msg:v.o==='edge'?'Depth is cubed in bh³/12: four times the depth gives 4³ = 64 times the stiffness for a quarter of the width, so 16 times overall.':''}}},
{after:5,id:'zmod',title:'Section modulus: the far fibre decides',cap:'A T-section bent so its top is squashed. Bending stress grows linearly from zero at the neutral axis. The bottom fibre is further from the axis, so it is stressed more, and Z = I / y for that side is smaller.',h:[340,560],
 c:[{k:'M',l:'Bending moment M',min:0,max:30,st:1,v:12,u:'kN·m'}],
 draw:({v,W,nar})=>{const pp=[[70,0,10,232],[0,232,150,18]],pr=props(pp),H=250,s=nar?0.9:1.1,x0=nar?40:80,y0=nar?290:310,X=x=>x0+x*s,Y=y=>y0-y*s;let g=drawSec(pp,X,Y,B,0.25)+L(X(-10),Y(pr.yb),X(160),Y(pr.yb),AM,1.4,D)+T(X(160)+4,Y(pr.yb)+4,'NA',{c:AM,s:12,k:1});
  const st=y=>v.M*1e6*(y-pr.yb)/pr.Ix,sT=st(H),sB=st(0),k=Math.min(1.4,90/Math.max(1,Math.abs(sB))),sx=nar?300:360;
  g+=L(sx,Y(0),sx,Y(H),INK,1.4);g+=P([[sx,Y(H)],[sx-sT*k,Y(H)],[sx,Y(pr.yb)]],RD,0.2,RD,1.4)+P([[sx,Y(pr.yb)],[sx-sB*k,Y(0)],[sx,Y(0)]],B,0.2,B,1.4);
  if(v.M>0)g+=T(sx-sT*k+(sT>0?6:-6),Y(H)-6,f(Math.abs(sT),1)+' MPa (C)',{c:RD,s:12,k:1,a:sT>0?'start':'end'})+T(sx-sB*k+(sB>0?6:-6),Y(0)+16,f(Math.abs(sB),1)+' MPa (T)',{c:B,s:12,k:1,a:sB>0?'start':'end'});
  g+=T(sx-6,Y(H)-28,'stress',{s:12,c:MU,a:'end'});
  const Zt=pr.Ix/(H-pr.yb),Zb=pr.Ix/pr.yb,tx=nar?20:600,ty=nar?400:90;['ȳ = '+f(pr.yb,0)+' mm from the bottom','Z top = I / '+f(H-pr.yb,0)+' = '+f(Zt/1e3,0)+' × 10³ mm³','Z bottom = I / '+f(pr.yb,0)+' = '+f(Zb/1e3,0)+' × 10³ mm³','σ = M / Z: smaller Z, bigger stress'].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?14:15,k:i===3}));
  return {svg:g,ro:[['Top (compression)',f(Math.abs(sT),1)+' MPa'],['Bottom (tension)',f(Math.abs(sB),1)+' MPa']]}}},
{after:6,id:'principal',title:'Turn the axis: where is I largest?',cap:'An angle section. Rotate the bending axis through the centroid. I changes with the angle; it is largest and smallest about the principal axes, which for an angle are tilted. Make the legs unequal and the principal angle moves away from 45°.',h:[340,560],
 c:[{k:'th',l:'Axis angle',min:0,max:180,st:1,v:0,u:'°'},{k:'b',l:'Horizontal leg',min:50,max:150,st:5,v:100,u:'mm'}],
 draw:({v,W,nar})=>{const pp=[[0,0,10,100],[10,0,v.b-10,10]],pr=props(pp),Iav=(pr.Ix+pr.Iy)/2,Id=(pr.Ix-pr.Iy)/2,It=t=>Iav+Id*Math.cos(2*t*RAD)-pr.Ixy*Math.sin(2*t*RAD),tp=(Math.atan2(-2*pr.Ixy,pr.Ix-pr.Iy)/2/RAD+180)%180,Imax=It(tp),Imin=It((tp+90)%180);
  const s=nar?1.6:1.8,x0=nar?60:90,y0=nar?250:280,X=x=>x0+x*s,Y=y=>y0-y*s;let g=drawSec(pp,X,Y,B,0.25);const G=[X(pr.xb),Y(pr.yb)];
  const ax=(t,c,w,len=150)=>{const u=[Math.cos(t*RAD),-Math.sin(t*RAD)];return L(G[0]-u[0]*len,G[1]-u[1]*len,G[0]+u[0]*len,G[1]+u[1]*len,c,w)};
  g+=ax(tp,MU,1,130).replace('stroke-width:1','stroke-width:1;stroke-dasharray:5 5')+ax(v.th,AM,2.6)+C(G[0],G[1],4.5,INK,INK)+T(G[0]+8,G[1]+16,'G',{k:1});
  const b=nar?{x:60,y:300,w:370,h:220}:{x:460,y:30,w:410,h:260},pts=[];for(let t=0;t<=180;t+=2)pts.push([t,It(t)/1e6]);const top=Math.ceil(Imax/1e6*1.15*10)/10;
  const pl=plot(b,[0,180],[0,top],[{pts,c:TL,w:2.6}],{xt:[0,45,90,135,180],yt:[0,top/2,top].map(q=>+q.toFixed(1)),xl:'axis angle (°)',yl:'I (×10⁶ mm⁴)'});g+=pl.s+dot(pl.X(v.th),pl.Y(It(v.th)/1e6),AM,6)+L(pl.X(tp),pl.Y(0),pl.X(tp),pl.Y(Imax/1e6),MU,1,D)+T(pl.X(tp)+4,pl.Y(Imax/1e6)-8,'max at '+f(tp,0)+'°',{s:12});
  return {svg:g,ro:[['I about this axis',f(It(v.th)/1e6,2)+' × 10⁶ mm⁴'],['I max / I min',f(Imax/1e6,2)+' / '+f(Imin/1e6,2)+' × 10⁶ mm⁴'],['Principal angle',f(tp,1)+'°'],['Product of area Iₓᵧ',f(pr.Ixy/1e6,2)+' × 10⁶ mm⁴']]}}}];

/* ---------- Virtual work ---------- */
const QS=[[40,500],[30,300],[60,800],[20,200]];
const sqLay=(v,nar)=>{const [th,P]=QS[v.k%QS.length],s=nar?150:190,x0=nar?40:80,y0=nar?230:250,k=(nar?150:220)/P;return {th,P,s,x0,y0,k,X:x=>x0+x*s,Y:y=>y0-y*s}};
const link=(g0,th,X,Y,c=B,w=6,ds='')=>{const t=th*RAD,Bp=[Math.cos(t),Math.sin(t)],Cp=[2*Math.cos(t),0];return L(X(0),Y(0),X(Bp[0]),Y(Bp[1]),c,w,ds)+L(X(Bp[0]),Y(Bp[1]),X(Cp[0]),Y(0),c,w,ds)};
M.virtual=[
{after:-1,id:'jack',gate:true,title:'Test your guess',cap:'A car jack: four 250 mm bars and a horizontal screw that pulls the side joints together. Wind it up and follow the screw force needed to hold 10 kN.',h:[330,560],
 c:[{k:'th',l:'Bar angle',min:8,max:75,st:1,v:15,u:'°'}],
 draw:({v,W,nar})=>{const t=v.th*RAD,Lb=0.25,Q=10/Math.tan(t),h=2*Lb*Math.sin(t),s=nar?440:520,cx=nar?W/2:220,yb=nar?280:290,X=x=>cx+x*s,Y=y=>yb-y*s;let g='';
  const T0=[0,h],Bm=[0,0],Lj=[-Lb*Math.cos(t),h/2],Rj=[Lb*Math.cos(t),h/2];g+=L(X(-0.2),yb+2,X(0.2),yb+2,INK,3);
  [[Bm,Lj],[Bm,Rj],[Lj,T0],[Rj,T0]].forEach(([a,b2])=>g+=L(X(a[0]),Y(a[1]),X(b2[0]),Y(b2[1]),B,7));g+=L(X(Lj[0])-10,Y(Lj[1]),X(Rj[0])+16,Y(Rj[1]),MU,2.4,'stroke-dasharray="3 3"');
  [Bm,Lj,Rj,T0].forEach(p=>g+=C(X(p[0]),Y(p[1]),5,INK,'var(--bg)',2));g+=R(X(-0.06),Y(h)-14,0.12*s,12,AM,0.5,AM,1.4)+A(X(0),Y(h)-60,X(0),Y(h)-16,RD,3,11)+T(X(0)+8,Y(h)-44,'10 kN',{c:RD,s:13,k:1});
  const b=nar?{x:60,y:320,w:370,h:200}:{x:460,y:30,w:410,h:250},pts=[];for(let a=8;a<=75;a++)pts.push([2*Lb*Math.sin(a*RAD)*1000,10/Math.tan(a*RAD)]);
  const pl=plot(b,[0,500],[0,75],[{pts,c:TL,w:2.6}],{xt:[0,100,200,300,400,500],yt:[0,25,50,75],xl:'jack height (mm)',yl:'screw force (kN)'});g+=pl.s+dot(pl.X(h*1000),pl.Y(Q),TL,6);
  return {svg:g,ro:[['Height',f(h*1000,0)+' mm'],['Screw force',f(Q,1)+' kN']],msg:'Nearly flat, a small turn of the screw lifts the car very little, so the force is huge (Q = W / tan θ). Raised high, the screw moves almost nothing sideways for each millimetre of lift, which is the easy end.'}}},
{after:0,id:'dot',title:'Work counts only the part of the motion along the force',cap:'A 50 N force (red) acts on a point that moves 0.2 m (blue). Turn the direction of the movement. Along the force the work is positive, at right angles it is zero, against it negative.',h:[300,420],
 c:[{k:'a',l:'Angle α between F and δr',min:0,max:180,st:5,v:30,u:'°'}],
 draw:({v,W,nar})=>{const F=50,d=0.2,Wk=F*d*Math.cos(v.a*RAD),cx=nar?W/2-40:260,cy=nar?170:170,s=nar?130:160;let g='';
  g+=A(cx,cy,cx+s,cy,RD,3.4,12)+T(cx+s+6,cy+5,'F = 50 N',{c:RD,k:1,s:13});const e=[cx+s*0.9*Math.cos(v.a*RAD),cy-s*0.9*Math.sin(v.a*RAD)];g+=A(cx,cy,e[0],e[1],B,3.4,12)+T(e[0]+(v.a>100?-8:8),e[1]-8,'δr = 0.2 m',{c:B,k:1,s:13,a:v.a>100?'end':'start'});
  g+=L(e[0],e[1],e[0],cy,MU,1.2,D)+L(cx,cy+16,e[0],cy+16,TL,3)+T((cx+e[0])/2,cy+34,'δr cos α',{c:TL,s:12,a:'middle'})+arc(cx,cy,34,0,v.a,INK)+T(cx+44*Math.cos(v.a/2*RAD),cy-44*Math.sin(v.a/2*RAD)+4,'α',{s:13});
  const bx=nar?W/2:700,by=nar?300:170,bw=nar?150:150;g+=L(bx,by-60,bx,by+60,INK,1.2)+R(Wk>=0?bx:bx+Wk/10*bw,by-14,Math.abs(Wk)/10*bw,28,Wk>=0?TL:RD,0.6,Wk>=0?TL:RD,1)+T(bx,by-70,'work δW',{a:'middle',s:12,k:1})+T(bx+(Wk>=0?1:-1)*(Math.abs(Wk)/10*bw+8),by+5,f(Wk,2)+' J',{a:Wk>=0?'start':'end',k:1,s:13});
  return {svg:g,ro:[['δW = F δr cos α',f(Wk,2)+' J']],msg:v.a===90?'<b>Zero work.</b> A force does no work on a movement at right angles to it. That is exactly why smooth reactions disappear from virtual work.':''}}},
{after:1,id:'vd',title:'A virtual displacement',cap:'Solid: the linkage at θ. Dashed: the same linkage after a small rotation δθ (drawn 10× larger than in the calculation). Only the points where forces act matter: B rises, C slides inwards.',h:[300,340],
 c:[{k:'t',l:'θ',min:10,max:80,st:1,v:40,u:'°'}],
 draw:({v,W,H,nar})=>{const Lp=nar?170:230,ax=nar?40:200,ay=H-60,dt=6*RAD,pos=t=>({B:[ax+Lp*Math.cos(t),ay-Lp*Math.sin(t)],C:[ax+2*Lp*Math.cos(t),ay]});const t=v.t*RAD,p=pos(t),q=pos(t+dt);let g='';
  g+=L(ax-20,ay+8,ax+2*Lp+40,ay+8,MU,1.4)+S.sup(ax,ay,'pin');
  g+=`<g ${D}>${PL([[ax,ay],q.B,q.C],MU,2)}</g>`+PL([[ax,ay],p.B,p.C],INK,4)+C(p.B[0],p.B[1],6,INK,'var(--bg)',2)+R(p.C[0]-16,ay-14,32,22,AM,0.4,INK);
  g+=A(p.B[0],p.B[1],p.B[0],q.B[1],B,2.4)+T(p.B[0]+8,(p.B[1]+q.B[1])/2,'δy at B',{c:B,k:1});
  g+=A(p.C[0],ay-22,q.C[0],ay-22,RD,2.4)+T((p.C[0]+q.C[0])/2,ay-30,'δx at C',{c:RD,k:1,a:'middle'});
  const L1=1,dyB=L1*Math.cos(t),dxC=-2*L1*Math.sin(t);
  return {svg:g,ro:[['δy at B per unit δθ',f(dyB,3)+' L'],['δx at C per unit δθ',f(dxC,3)+' L'],['So Q/P = |δy/δx|',f(Math.abs(dyB/dxC),3)]]}}},
{after:3,id:'zero',title:'Who does work in a virtual move?',cap:'The linkage at 40° with P = 500 N. Every force on it, and the work each does in the same small rotation δθ. Reactions and internal pin forces give zero, so only P and Q are left. Make the slider rough and friction joins them.',h:[330,330],
 c:[{k:'r',l:'Slider at C',opts:[[0,'Smooth'],[1,'Rough (μ = 0.3)']],v:0}],
 draw:({v,W,nar})=>{const th=40*RAD,P=500,mu=v.r?0.3:0,dt=0.01,dyB=Math.cos(th)*dt,dxC=-2*Math.sin(th)*dt,Q=P/(2*Math.tan(th))+mu*P/2,Fb=P/(2*Math.sin(th))*Math.sin(2*th);
  const rows=[['P (load at B)',-P*dyB,RD],['Q (push at C)',Q*(-dxC),B],['Pin reaction at A',0,MU],['Normal reaction at C',0,MU],['Pin B, on bar AB',Fb*dt,INK],['Pin B, on bar BC',-Fb*dt,INK]].concat(v.r?[['Friction at C',-mu*P/2*(-dxC),AM]]:[]);
  const mx=Math.max(...rows.map(r=>Math.abs(r[1]))),lx=nar?150:260,bx=nar?300:520,bw=nar?90:240;let g=L(bx,16,bx,22+rows.length*34,INK,1.2);
  rows.forEach(([n,wk,c],i)=>{const y=30+i*34,len=Math.abs(wk)/mx*bw;g+=T(lx,y+5,n,{a:'end',s:nar?12.5:14});if(Math.abs(wk)<1e-9)g+=T(bx+8,y+5,'0: '+(i===2?'A does not move':'C moves ⟂ to it'),{s:12,c:MU});else g+=R(wk>0?bx:bx-len,y-9,len,18,c,0.6,c,1)+T(wk>0?bx+len+6:bx+8,y+5,f(wk,2)+' J',{s:12,a:'start'})});
  const sum=rows.reduce((a,r)=>a+r[1],0),ty=36+rows.length*34;g+=T(lx,ty+8,'Sum',{a:'end',k:1,s:14})+T(bx+8,ty+8,f(Math.abs(sum)<1e-9?0:sum,2)+' J (equilibrium)',{k:1,s:14,c:TL});
  return {svg:g,ro:[['Q needed',f(Q,1)+' N'],['Formula',v.r?'Q = P / (2 tan θ) + μP/2':'Q = P / (2 tan θ)']],msg:v.r?'Friction acts along C\'s movement, so it <b>does</b> work and must be added. The internal pin forces at B still cancel in pairs.':'The pin at B pushes the two bars equally and oppositely and they move together, so those two works cancel. Only the active forces P and Q remain.'}}},
{after:4,id:'fd',title:'Differentiating is just a very small nudge',cap:'Nudge θ by δθ and measure how far B actually rises. Compare with the derivative L cos θ δθ. For big nudges they differ; as δθ shrinks the error vanishes. Virtual work uses that limit.',h:[330,560],
 c:[{k:'th',l:'θ',min:15,max:75,st:1,v:40,u:'°'},{k:'d',l:'Nudge δθ',min:0.5,max:25,st:0.5,v:15,u:'°'}],
 draw:({v,W,nar})=>{const t=v.th*RAD,d=v.d*RAD,meas=Math.sin(t+d)-Math.sin(t),lin=Math.cos(t)*d,err=(lin-meas)/meas*100,s=nar?150:160,x0=nar?40:60,y0=nar?250:270,X=x=>x0+x*s,Y=y=>y0-y*s;let g='';
  g+=L(X(-0.1),y0,X(2.1),y0,INK,1.4)+link(g,v.th+v.d,X,Y,MU,3,D)+link(g,v.th,X,Y,B,6);const B0=[X(Math.cos(t)),Y(Math.sin(t))],B1=[X(Math.cos(t+d)),Y(Math.sin(t+d))];
  g+=L(B0[0]+30,B0[1],B0[0]+30,B1[1],AM,3)+T(B0[0]+36,(B0[1]+B1[1])/2+4,'measured',{c:AM,s:12})+L(B0[0]+90,B0[1],B0[0]+90,B0[1]-lin*s,TL,3)+T(B0[0]+96,B0[1]-lin*s/2+4,'L cos θ δθ',{c:TL,s:12});
  const b=nar?{x:60,y:310,w:370,h:210}:{x:520,y:30,w:350,h:250},pts=[];for(let q=0.5;q<=25;q+=0.5){const dd=q*RAD;pts.push([q,(Math.cos(t)*dd-(Math.sin(t+dd)-Math.sin(t)))/(Math.sin(t+dd)-Math.sin(t))*100])}
  const top=Math.max(5,Math.ceil(Math.max(...pts.map(p=>p[1]))/5)*5);const pl=plot(b,[0,25],[0,top],[{pts,c:TL,w:2.4}],{xt:[0,5,10,15,20,25],yt:[0,top/2,top],xl:'δθ (°)',yl:'error (%)'});g+=pl.s+dot(pl.X(v.d),pl.Y(err),AM,6);
  return {svg:g,ro:[['δy_B measured',f(meas*1000,1)+' mm'],['L cos θ δθ',f(lin*1000,1)+' mm'],['Error',f(err,1)+'%']]}}},
{after:5,id:'solveq',drag:true,title:'Your turn: how hard must Q push?',cap:'Work out Q from virtual work (Q = P / 2 tan θ), then drag the blue arrow\'s tail to that size and check. If you are off, the leftover virtual work shows how much.',h:[330,400],
 c:[],act:{chk:{l:'Check',f:v=>{v.chk=1}},ans:{l:'Show the answer',f:v=>{const [th,P]=QS[v.k%QS.length];v.q=P/(2*Math.tan(th*RAD));v.chk=1;v.shown=1}},nw:{l:'New problem',f:v=>{v.k=(v.k||0)+1;v.q=100;v.chk=0;v.shown=0}}},
 drag:(v,p,ph)=>{v.k=v.k||0;if(v.q===undefined)v.q=100;if(ph==='end')return true;const o=sqLay(v,p.nar),Cq=[o.X(2*Math.cos(o.th*RAD)),o.y0],tx=Cq[0]+16+v.q*o.k;if(ph==='start'&&(Math.abs(p.x-tx)>30||Math.abs(p.y-Cq[1])>30))return false;v.q=Math.max(0,Math.round((p.x-Cq[0]-16)/o.k/5)*5);v.chk=0;return true},
 draw:({v,W,nar})=>{v.k=v.k||0;if(v.q===undefined)v.q=100;const o=sqLay(v,nar),t=o.th*RAD,Qt=o.P/(2*Math.tan(t)),Cq=[o.X(2*Math.cos(t)),o.y0],Bp=[o.X(Math.cos(t)),o.Y(Math.sin(t))];let g='';
  g+=L(o.X(-0.1),o.y0,o.X(2*Math.cos(t))+(nar?150:260),o.y0,INK,1.4)+link(g,o.th,o.X,o.Y,INK,6)+`<path d="M${o.X(0)},${o.y0+4} l-10,16 h20z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>`+C2(Cq)+A(Bp[0],Bp[1]-64,Bp[0],Bp[1]-8,RD,3,11)+T(Bp[0]+8,Bp[1]-48,'P = '+o.P+' N',{c:RD,k:1,s:13})+arc(o.X(0),o.y0,40,0,o.th,MU)+T(o.X(0)+48,o.y0-8,o.th+'°',{s:12});
  const tx=Cq[0]+16+v.q*o.k;g+=A(tx,Cq[1],Cq[0]+12,Cq[1],B,3.4,12)+C(tx,Cq[1],10,B,'var(--bg)',2.2)+T(tx,Cq[1]-16,'Q = '+v.q+' N',{a:'middle',c:B,k:1,s:13});
  let msg='';if(v.chk){const net=(-o.P*Math.cos(t)+v.q*2*Math.sin(t)),ok=Math.abs(v.q-Qt)<=Math.max(5,0.05*Qt);if(v.shown)msg=`Q = ${o.P} / (2 tan ${o.th}°) = ${f(Qt,1)} N. Then −P L cos θ δθ + Q 2L sin θ δθ = 0.`;else msg=ok?'<b>Right.</b> The virtual work adds to (almost) zero: −P δy_B + Q (2L sin θ δθ) ≈ 0.':`<b>Not yet.</b> With your Q the virtual work per radian is ${f(net,0)} J/m (should be 0): Q is too ${net>0?'big':'small'}.`}
  if(!nar)g+=T(560,70,'Equilibrium when',{s:15,k:1})+T(560,96,'−P δy_B + Q δx = 0',{s:15})+T(560,124,'δy_B = L cos θ δθ',{s:14,c:MU})+T(560,148,'δx = 2L sin θ δθ (inward)',{s:14,c:MU});
  return {svg:g,ro:[['P, θ',o.P+' N, '+o.th+'°'],['Your Q',v.q+' N']],msg}}},
{after:6,id:'toggle',title:'The toggle effect',cap:'Q/P = 1/(2 tan θ). As the linkage flattens, a small force Q holds a large load P, or a small push makes a huge clamping force. Toggle clamps and stone crushers use this.',h:[300,340],
 c:[{k:'t',l:'θ',min:3,max:80,st:1,v:40,u:'°'}],
 draw:({v,W,H,nar})=>{const b={x:nar?60:90,y:30,w:W-(nar?90:160),h:H-90},pts=[];for(let i=0;i<=120;i++){const t=3+77*i/120;pts.push([t,1/(2*Math.tan(t*RAD))])}
  const pl=plot(b,[0,80],[0,5],[{pts,c:B,w:2.6}],{xt:[0,20,40,60,80],yt:[0,1,2,3,4,5],xl:'θ (°)',yl:'Q / P'});
  let g=pl.s+P([[pl.X(0),pl.Y(1)],[pl.X(26.6),pl.Y(1)],[pl.X(26.6),pl.Y(5)],[pl.X(0),pl.Y(5)]],RD,0.08,'none',0)+T(pl.X(2),pl.Y(4.6),'Q > P',{c:RD,k:1})+L(pl.X(0),pl.Y(1),pl.X(80),pl.Y(1),MU,1,D);
  const q=1/(2*Math.tan(v.t*RAD));g+=dot(pl.X(v.t),pl.Y(Math.min(5,q)));
  return {svg:g,ro:[['Q / P',f(q,3)],['Force multiplication P/Q',f(1/q,2)]]}}},
];
const C2=c=>`<rect x="${c[0]-12}" y="${c[1]-10}" width="24" height="16" rx="3" style="fill:var(--bg);stroke:var(--ink);stroke-width:2"/>`;

/* ---------- Kinematics ---------- */
const traj=(v0,th,c=0,h0=0)=>{let x=0,y=h0,vx=v0*Math.cos(th*RAD),vy=v0*Math.sin(th*RAD);const dt=0.005,pts=[[0,h0]];for(let i=0;i<20000;i++){const ax=-c*vx,ay=-9.81-c*vy;vx+=ax*dt;vy+=ay*dt;x+=vx*dt;y+=vy*dt;if(y<0){pts.push([x,0]);break}if(i%6===0)pts.push([x,y])}return pts};
const g9=9.81,pos=(v0,th,t,h0=0)=>[v0*Math.cos(th*RAD)*t,h0+v0*Math.sin(th*RAD)*t-g9*t*t/2],vel=(v0,th,t)=>[v0*Math.cos(th*RAD),v0*Math.sin(th*RAD)-g9*t];
const LANDS=[[20,15,30],[10,20,45],[30,12,0],[15,18,60]];
const landOf=([h,v,th])=>{const vy=v*Math.sin(th*RAD),T=(vy+Math.sqrt(vy*vy+2*g9*h))/g9;return {T,x:v*Math.cos(th*RAD)*T}};
const lnLay=(v,nar,W)=>{const c=LANDS[v.k%LANDS.length],ld=landOf(c),xm=Math.max(...LANDS.map(q=>landOf(q).x))*1.15,ym=Math.max(...LANDS.map(q=>q[0]+(q[1]*Math.sin(q[2]*RAD))**2/(2*g9)))*1.1,s=Math.min((W-110)/xm,(nar?260:280)/ym),x0=nar?50:70,y0=nar?320:330;return {c,ld,s,x0,y0,X:x=>x0+x*s,Y:y=>y0-y*s,xm}};
M.kinematics=[
{after:-1,id:'top',gate:true,title:'Test your guess',cap:'A ball launched at 20 m/s and 50°. Scrub through the flight. The velocity (blue) changes; gravity (red) never does. The graph shows vertical velocity falling at the same rate the whole way, straight through zero at the top.',h:[330,580],
 c:[{k:'t',l:'Time',min:0,max:3.12,st:0.02,v:1.0,u:'s'}],
 draw:({v,W,nar})=>{const v0=20,th=50,Tf=2*v0*Math.sin(th*RAD)/g9,t=Math.min(v.t,Tf),p=pos(v0,th,t),vv=vel(v0,th,t),s=nar?9.5:10,x0=nar?30:40,y0=nar?250:280,X=x=>x0+x*s,Y=y=>y0-y*s;let g='';
  const pts=[];for(let q=0;q<=Tf+1e-6;q+=Tf/60)pts.push(pos(v0,th,q).map((c,i)=>i?Y(c):X(c)));g+=L(x0-10,y0,X(42),y0,INK,1.4)+PL(pts,MU,1.4,D);
  const tA=v0*Math.sin(th*RAD)/g9,pa=pos(v0,th,tA);g+=L(X(pa[0]),Y(pa[1]),X(pa[0]+22),Y(pa[1]),RD,1.2,'stroke-dasharray="2 5"')+T(X(pa[0]+22),Y(pa[1])-6,'if a were 0 at the top',{s:11,c:RD,a:'end'});
  g+=A(X(p[0]),Y(p[1]),X(p[0])+vv[0]*3,Y(p[1])-vv[1]*3,B,3,11)+T(X(p[0])+vv[0]*3+6,Y(p[1])-vv[1]*3,'v',{c:B,k:1})+A(X(p[0]),Y(p[1]),X(p[0]),Y(p[1])+42,RD,3,11)+T(X(p[0])+6,Y(p[1])+40,'g',{c:RD,k:1})+C(X(p[0]),Y(p[1]),6,AM,AM);
  const b=nar?{x:60,y:310,w:370,h:220}:{x:520,y:30,w:350,h:250},pl=plot(b,[0,3.2],[-16,16],[{pts:[[0,vel(v0,th,0)[1]],[3.2,vel(v0,th,3.2)[1]]],c:B,w:2.4}],{xt:[0,1,2,3],yt:[-15,0,15],xl:'t (s)',yl:'vᵧ (m/s)'});g+=pl.s+L(pl.X(0),pl.Y(0),pl.X(3.2),pl.Y(0),MU,1)+dot(pl.X(t),pl.Y(vv[1]),B,6)+T(pl.X(2.2),pl.Y(-8),'slope = −g',{s:12,c:RD,k:1});
  return {svg:g,ro:[['vᵧ',f(vv[1],2)+' m/s'],['Acceleration','9.81 m/s² down, always']],msg:Math.abs(vv[1])<0.4?'<b>At the top</b> vᵧ = 0 but the acceleration is still g. Zero velocity is not zero acceleration: one instant later the ball is already moving down.':''}}},
{after:0,id:'dr',title:'Velocity is where the chord ends up',cap:'Average velocity Δr/Δt points along the chord between two positions (amber). Shrink Δt: the chord turns into the tangent and Δr/Δt becomes the true velocity v (blue).',h:[320,420],
 c:[{k:'dt',l:'Δt',min:0.05,max:1.6,st:0.05,v:1.2,u:'s'}],
 draw:({v,W,nar})=>{const v0=20,th=55,t0=0.6,Tf=2*v0*Math.sin(th*RAD)/g9,s=nar?10:13,x0=nar?40:120,y0=nar?280:290,X=x=>x0+x*s,Y=y=>y0-y*s;let g='';
  const pts=[];for(let q=0;q<=Tf+1e-6;q+=Tf/60)pts.push(pos(v0,th,q).map((c,i)=>i?Y(c):X(c)));g+=L(x0-10,y0,X(40),y0,INK,1.4)+PL(pts,MU,1.6);
  const p0=pos(v0,th,t0),p1=pos(v0,th,t0+v.dt),av=[(p1[0]-p0[0])/v.dt,(p1[1]-p0[1])/v.dt],tv=vel(v0,th,t0),k=4.2;
  g+=L(X(p0[0]),Y(p0[1]),X(p1[0]),Y(p1[1]),AM,2,D)+C(X(p1[0]),Y(p1[1]),5,AM,AM)+T(X(p1[0])+8,Y(p1[1])+14,'r(t + Δt)',{s:12,c:AM});
  g+=A(X(p0[0]),Y(p0[1]),X(p0[0])+tv[0]*k,Y(p0[1])-tv[1]*k,B,3,11)+T(X(p0[0])+tv[0]*k+6,Y(p0[1])-tv[1]*k,'v',{c:B,k:1})+A(X(p0[0]),Y(p0[1]),X(p0[0])+av[0]*k,Y(p0[1])-av[1]*k,AM,3,11)+T(X(p0[0])+av[0]*k+6,Y(p0[1])-av[1]*k+14,'Δr/Δt',{c:AM,k:1,s:13})+C(X(p0[0]),Y(p0[1]),6,INK,INK)+T(X(p0[0])-10,Y(p0[1])+4,'r(t)',{a:'end',s:12});
  const da=Math.abs(Math.atan2(av[1],av[0])-Math.atan2(tv[1],tv[0]))/RAD;
  return {svg:g,ro:[['|Δr/Δt|',f(Math.hypot(...av),2)+' m/s'],['|v|',f(Math.hypot(...tv),2)+' m/s'],['Direction off by',f(da,1)+'°']]}}},
{after:1,id:'vt',title:'The v–t graph: slope is a, area is s',cap:'Velocity against time for constant acceleration is a straight line. Its slope is a; the area under it is the distance travelled. The trapezoid\'s area is exactly ut + ½at².',h:[320,460],
 c:[{k:'u',l:'Start speed u',min:0,max:20,st:1,v:5,u:'m/s'},{k:'a',l:'Acceleration a',min:-5,max:5,st:0.5,v:2,u:'m/s²'},{k:'t',l:'Time t',min:1,max:8,st:0.5,v:5,u:'s'}],
 draw:({v,W,nar})=>{const vt=v.u+v.a*v.t,s=v.u*v.t+0.5*v.a*v.t**2,b=nar?{x:60,y:20,w:370,h:300}:{x:80,y:20,w:520,h:260},pl=plot(b,[0,8],[-20,60],[{pts:[[0,v.u],[v.t,vt]],c:B,w:3}],{xt:[0,2,4,6,8],yt:[-20,0,20,40,60],xl:'t (s)',yl:'v (m/s)'});
  let g=P([[pl.X(0),pl.Y(0)],[pl.X(0),pl.Y(v.u)],[pl.X(v.t),pl.Y(vt)],[pl.X(v.t),pl.Y(0)]],TL,0.2,'none',0)+pl.s+L(pl.X(0),pl.Y(0),pl.X(8),pl.Y(0),MU,1);
  g+=L(pl.X(0),pl.Y(v.u),pl.X(v.t),pl.Y(v.u),MU,1,D)+L(pl.X(v.t),pl.Y(v.u),pl.X(v.t),pl.Y(vt),RD,2)+T(pl.X(v.t)+6,(pl.Y(v.u)+pl.Y(vt))/2+4,'a t',{c:RD,s:12,k:1})+T((pl.X(0)+pl.X(v.t))/2,pl.Y(Math.min(v.u,vt)/2)+4,'area = '+f(s,1)+' m',{a:'middle',k:1,s:13,c:TL});
  if(!nar)g+=T(650,70,'v = u + at = '+f(vt,1)+' m/s',{s:15,k:1})+T(650,100,'s = ut + ½at²',{s:15})+T(650,124,'  = '+f(v.u*v.t,1)+' + '+f(0.5*v.a*v.t**2,1)+' = '+f(s,1)+' m',{s:15})+T(650,160,'Rectangle u·t plus',{s:14,c:MU})+T(650,182,'triangle ½·t·(at).',{s:14,c:MU});
  return {svg:g,ro:[['Final v',f(vt,1)+' m/s'],['Displacement s',f(s,1)+' m']],msg:vt<0?'The line crosses zero: the object stopped and turned back. Area below the axis counts as negative displacement.':''}}},
{after:2,id:'strobe',title:'Fired sideways or simply dropped: same landing time',cap:'Two balls leave a 45 m cliff together: one just dropped, one fired horizontally. Snapshots every 0.5 s. At every flash they are at the same height, because horizontal motion does not affect vertical motion.',h:[340,440],
 c:[{k:'u',l:'Horizontal speed',min:0,max:30,st:1,v:15,u:'m/s'}],
 draw:({v,W,nar})=>{const h=45,Tf=Math.sqrt(2*h/g9),s=nar?5.4:6.2,x0=nar?40:80,y0=nar?310:320,X=x=>x0+x*s,Y=y=>y0-y*s;let g='';
  g+=R(x0-30,Y(h),30,h*s,MU,0.2,MU,1)+L(x0-30,y0,X(Math.max(95,v.u*Tf+10)),y0,INK,1.4);
  for(let t=0;t<=Tf+1e-6;t+=0.5){const yy=h-g9*t*t/2;g+=L(X(0),Y(yy),X(v.u*t),Y(yy),MU,0.8,'stroke-dasharray="2 4"')+C(X(0),Y(yy),6,RD,RD)+C(X(v.u*t),Y(yy),6,B,B)+T(X(v.u*t)+9,Y(yy)+4,f(t,1)+' s',{s:10.5,c:MU})}
  const pts=[];for(let t=0;t<=Tf;t+=Tf/40)pts.push([X(v.u*t),Y(h-g9*t*t/2)]);pts.push([X(v.u*Tf),y0]);g+=PL(pts,B,1.2,D);
  return {svg:g,ro:[['Both land after',f(Tf,2)+' s'],['Fired ball lands',f(v.u*Tf,1)+' m out']]}}},
{after:4,id:'comp',title:'Complementary angles land together',cap:'Launched at the same speed, θ and 90° − θ reach the same distance: the steep one flies higher and longer, the flat one moves faster horizontally. 45° (dashed) goes furthest.',h:[320,340],
 c:[{k:'v',l:'Speed',min:10,max:40,st:1,v:25,u:'m/s'},{k:'t',l:'Angle',min:5,max:85,st:1,v:30,u:'°'}],
 draw:({v,W,H,nar})=>{const Rm=v.v*v.v/9.81,Hm=v.v*v.v/(2*9.81);const b={x:nar?40:60,y:20,w:W-(nar?60:100),h:H-60};
  const a=traj(v.v,v.t),c2=traj(v.v,90-v.t),m=traj(v.v,45);const pl=plot(b,[0,Rm*1.05],[0,Math.max(Hm*1.05,Rm*0.3)],[{pts:m,c:MU,w:1.6,dash:1},{pts:a,c:B,w:2.6},{pts:c2,c:RD,w:2.6}],{xt:[0,Math.round(Rm/2),Math.round(Rm)],xl:'x (m)',yl:'y (m)'});
  const R1=v.v*v.v*Math.sin(2*v.t*RAD)/9.81;
  return {svg:pl.s+dot(pl.X(R1),pl.Y(0),TL,6)+T(pl.X(a[Math.floor(a.length/2)][0]),pl.Y(a[Math.floor(a.length/2)][1])-8,v.t+'°',{c:B,k:1})+T(pl.X(c2[Math.floor(c2.length/2)][0]),pl.Y(c2[Math.floor(c2.length/2)][1])-8,(90-v.t)+'°',{c:RD,k:1}),
   ro:[['Range (both)',f(R1,1)+' m'],['Heights',f((v.v*Math.sin(v.t*RAD))**2/19.62,1)+' and '+f((v.v*Math.cos(v.t*RAD))**2/19.62,1)+' m'],['Flight times',f(2*v.v*Math.sin(v.t*RAD)/9.81,2)+' and '+f(2*v.v*Math.cos(v.t*RAD)/9.81,2)+' s']]}}},
{after:5,id:'nt',title:'Splitting g along and across the path',cap:'Slide along the flight. Gravity splits into a tangential part (changes the speed) and a normal part (bends the path). The circle that best fits the path here has radius ρ = v² / aₙ.',h:[340,440],
 c:[{k:'t',l:'Time',min:0.1,max:3.2,st:0.05,v:0.6,u:'s'}],
 draw:({v,W,nar})=>{const v0=20,th=55,Tf=2*v0*Math.sin(th*RAD)/g9,t=Math.min(v.t,Tf-0.05),p=pos(v0,th,t),vv=vel(v0,th,t),sp=Math.hypot(...vv),ut=[vv[0]/sp,vv[1]/sp],un=[ut[1],-ut[0]],at=-g9*ut[1],an=g9*Math.abs(ut[0]),rho=sp*sp/an,s=nar?9.5:11,x0=nar?30:160,y0=nar?330:330,X=x=>x0+x*s,Y=y=>y0-y*s;let g='';
  const pts=[];for(let q=0;q<=Tf+1e-6;q+=Tf/60)pts.push(pos(v0,th,q).map((c,i)=>i?Y(c):X(c)));g+=L(x0-10,y0,X(42),y0,INK,1.4)+PL(pts,MU,1.6);
  const cc=[p[0]+un[0]*rho,p[1]+un[1]*rho];g+=`<clipPath id="ntc"><rect x="0" y="0" width="${W}" height="${y0}"/></clipPath><g clip-path="url(#ntc)">`+C(X(cc[0]),Y(cc[1]),rho*s,TL,'none',1.2).replace('stroke-width:1.2','stroke-width:1.2;stroke-dasharray:5 5')+'</g>';
  const k=6.5,P0=[X(p[0]),Y(p[1])];g+=A(P0[0],P0[1],P0[0],P0[1]+g9*k,RD,3,11)+T(P0[0]+6,P0[1]+g9*k,'g',{c:RD,k:1})+A(P0[0],P0[1],P0[0]+ut[0]*at*k,P0[1]-ut[1]*at*k,B,3,10)+A(P0[0],P0[1],P0[0]+un[0]*an*k,P0[1]-un[1]*an*k,AM,3,10);
  g+=L(P0[0]+ut[0]*at*k,P0[1]-ut[1]*at*k,P0[0]+ut[0]*at*k+un[0]*an*k,P0[1]-ut[1]*at*k-un[1]*an*k,MU,1,D)+T(P0[0]+ut[0]*at*k+(ut[0]*at>=0?6:-6),P0[1]-ut[1]*at*k-6,'aₜ',{c:B,k:1,a:ut[0]*at>=0?'start':'end'})+T(P0[0]+un[0]*an*k+6,P0[1]-un[1]*an*k+12,'aₙ',{c:AM,k:1})+C(P0[0],P0[1],6,INK,INK);
  return {svg:g,ro:[['Speed v',f(sp,2)+' m/s'],['aₜ (speed change)',f(at,2)+' m/s²'],['aₙ (turning)',f(an,2)+' m/s²'],['Radius of curvature ρ',f(rho,1)+' m']]}}},
{after:6,id:'land',drag:true,title:'Your turn: where does it land?',cap:'Launched from the height shown at the given speed and angle. Work out the flight time from the vertical motion, then the distance. Drag the flag to your answer and check.',h:[380,440],
 c:[],act:{chk:{l:'Check',f:v=>{v.chk=1}},ans:{l:'Show the answer',f:v=>{v.x=landOf(LANDS[v.k%LANDS.length]).x;v.chk=1;v.shown=1}},nw:{l:'New launch',f:v=>{v.k=(v.k||0)+1;v.x=10;v.chk=0;v.shown=0}}},
 drag:(v,p,ph)=>{v.k=v.k||0;if(v.x===undefined)v.x=10;if(ph==='end')return true;const W=p.nar?460:900,o=lnLay(v,p.nar,W);if(ph==='start'&&(Math.abs(p.x-o.X(v.x))>30||Math.abs(p.y-(o.y0-20))>40))return false;v.x=Math.max(0,Math.min(o.xm,Math.round((p.x-o.x0)/o.s*2)/2));v.chk=0;return true},
 draw:({v,W,nar})=>{v.k=v.k||0;if(v.x===undefined)v.x=10;const o=lnLay(v,nar,W),[h,v0,th]=o.c;let g='';
  g+=R(o.x0-34,o.Y(h),34,h*o.s,MU,0.2,MU,1)+L(o.x0-34,o.y0,o.X(o.xm),o.y0,INK,1.4)+A(o.X(0),o.Y(h),o.X(0)+v0*Math.cos(th*RAD)*3,o.Y(h)-v0*Math.sin(th*RAD)*3,B,3,11)+T(o.X(0)+6,o.Y(h)-v0*Math.sin(th*RAD)*3-10,v0+' m/s at '+th+'°',{c:B,k:1,s:13})+T(o.x0-17,o.Y(h/2),h+' m',{a:'middle',s:12,k:1});
  for(let x=0;x<=o.xm;x+=10)g+=L(o.X(x),o.y0,o.X(x),o.y0+6,MU,1)+T(o.X(x),o.y0+20,String(x),{a:'middle',s:11,c:MU});
  g+=L(o.X(v.x),o.y0,o.X(v.x),o.y0-44,INK,2)+P([[o.X(v.x),o.y0-44],[o.X(v.x)+26,o.y0-36],[o.X(v.x),o.y0-28]],AM,0.9,AM,1)+C(o.X(v.x),o.y0-20,12,AM,'transparent',0)+T(o.X(v.x),o.y0+38,f(v.x,1)+' m',{a:'middle',k:1,s:13,c:AM});
  let msg='';if(v.chk){const pts=[];for(let t=0;t<=o.ld.T+1e-6;t+=o.ld.T/50){const q=pos(v0,th,t,h);pts.push([o.X(q[0]),o.Y(q[1])])}g+=PL(pts,TL,2.2);const ok=Math.abs(v.x-o.ld.x)<=Math.max(1,0.05*o.ld.x);msg=v.shown?`Flight time from ${h} + ${f(v0*Math.sin(th*RAD),2)}t − 4.905t² = 0: t = ${f(o.ld.T,2)} s. Distance = ${f(v0*Math.cos(th*RAD),2)} × ${f(o.ld.T,2)} = ${f(o.ld.x,1)} m.`:ok?`<b>On target.</b> It lands ${f(o.ld.x,1)} m out after ${f(o.ld.T,2)} s.`:`<b>Not quite:</b> it lands at ${f(o.ld.x,1)} m (you said ${f(v.x,1)}). Use the quadratic for t: the launch height makes the flight longer than 2v₀ sin θ / g.`}
  return {svg:g,ro:[['Launch','h = '+h+' m, '+v0+' m/s at '+th+'°'],['Your answer',f(v.x,1)+' m']],msg}}},
{after:6,id:'drag',title:'What air drag does',cap:'Dashed: no air. Solid: with linear drag (deceleration proportional to speed). Drag cuts the range, makes the path lopsided, and moves the best launch angle below 45°.',h:[320,340],
 c:[{k:'c',l:'Drag',min:0,max:0.5,st:0.01,v:0.15,u:'1/s'},{k:'t',l:'Angle',min:10,max:80,st:1,v:45,u:'°'}],
 draw:({v,W,H,nar})=>{const v0=30,a=traj(v0,v.t,0),d=traj(v0,v.t,v.c);let best=45,bR=0;for(let t=15;t<=60;t+=1){const p=traj(v0,t,v.c),r=p[p.length-1][0];if(r>bR){bR=r;best=t}}
  const Rv=a[a.length-1][0],Rd=d[d.length-1][0];const b={x:nar?40:60,y:20,w:W-(nar?60:100),h:H-60};
  const pl=plot(b,[0,95],[0,40],[{pts:a,c:MU,w:2,dash:1},{pts:d,c:B,w:2.8}],{xt:[0,25,50,75],yt:[0,20,40],xl:'x (m)',yl:'y (m)'});
  return {svg:pl.s+dot(pl.X(Rd),pl.Y(0),B),ro:[['Range without air',f(Rv,1)+' m'],['Range with drag',f(Rd,1)+' m'],['Best angle with this drag',best+'°']]}}},
];

/* ---------- Energy ---------- */
M.energy=[
{after:-1,id:'where',gate:true,title:'Test your guess',cap:'A spring gives a 1 kg block 20 J and it slides up a 30° ramp. Change the friction. Where it stops, the 20 J has split between height and heat; only a frictionless ramp turns all of it into height.',h:[320,520],
 c:[{k:'mu',l:'Ramp friction μ',min:0,max:0.6,st:0.05,v:0.2}],
 draw:({v,W,nar})=>{const E0=20,th=30*RAD,m=1,s=E0/(m*g9*(Math.sin(th)+v.mu*Math.cos(th))),Qh=v.mu*m*g9*Math.cos(th)*s,Vh=E0-Qh,x0=nar?30:40,y0=nar?250:270,k=nar?80:95,X=d=>x0+d*Math.cos(th)*k,Y=d=>y0-d*Math.sin(th)*k;let g='';
  g+=P([[x0,y0],[X(4.2),y0],[X(4.2),Y(4.2)]],MU,0.12,MU,1.4);const bp=[X(s),Y(s)],u=[Math.cos(th),-Math.sin(th)],n=[-Math.sin(th),-Math.cos(th)],bs=22;
  g+=P([[bp[0]-u[0]*bs/2,bp[1]-u[1]*bs/2],[bp[0]+u[0]*bs/2,bp[1]+u[1]*bs/2],[bp[0]+u[0]*bs/2+n[0]*bs,bp[1]+u[1]*bs/2+n[1]*bs],[bp[0]-u[0]*bs/2+n[0]*bs,bp[1]-u[1]*bs/2+n[1]*bs]],B,0.85,B,1.4)+L(bp[0],bp[1]+8,bp[0],y0,MU,1,D)+T(bp[0]+6,(bp[1]+y0)/2,'h = '+f(s*Math.sin(th),2)+' m',{s:12});
  const bx=nar?60:520,by=nar?300:60,bw=nar?340:320,bh=46;g+=T(bx,by-10,'Where the 20 J went',{k:1,s:14})+R(bx,by,bw*Vh/E0,bh,B,0.6,B,1)+R(bx+bw*Vh/E0,by,bw*Qh/E0,bh,RD,0.6,RD,1);
  g+=T(bx+6,by+bh+20,'height '+f(Vh,1)+' J',{c:B,k:1,s:13})+T(bx+bw,by+bh+20,'heat '+f(Qh,1)+' J',{c:RD,k:1,s:13,a:'end'});
  return {svg:g,ro:[['Slides up the ramp',f(s,2)+' m'],['Height gained',f(s*Math.sin(th),2)+' m']],msg:v.mu===0?'No friction: every joule ends up as height. With any friction, part of it is lost as heat on the way up.':''}}},
{after:0,id:'fx',title:'Work is the area under force against distance',cap:'Push a block 0.3 m with a steady 60 N, or compress a spring (k = 1000 N/m) the same distance. Work is the shaded area: a rectangle for the steady force, a triangle (½kx²) for the spring.',h:[320,440],
 c:[{k:'ty',l:'Force',opts:[['c','Constant 60 N'],['s','Spring, F = kx']],v:'s'},{k:'x',l:'Distance x',min:0,max:0.3,st:0.01,v:0.2,u:'m'}],
 draw:({v,W,nar})=>{const Fx=x=>v.ty==='c'?60:1000*x,Wk=v.ty==='c'?60*v.x:500*v.x*v.x,b=nar?{x:60,y:20,w:370,h:300}:{x:80,y:20,w:500,h:260},pts=[];for(let x=0;x<=0.3001;x+=0.005)pts.push([x,Fx(x)]);
  const pl=plot(b,[0,0.3],[0,320],[{pts,c:RD,w:2.6}],{xt:[0,0.1,0.2,0.3],yt:[0,100,200,300],xl:'x (m)',yl:'F (N)'});const sh=[[pl.X(0),pl.Y(0)]];for(let x=0;x<=v.x+1e-9;x+=0.005)sh.push([pl.X(x),pl.Y(Fx(x))]);sh.push([pl.X(v.x),pl.Y(Fx(v.x))],[pl.X(v.x),pl.Y(0)]);
  let g=P(sh,AM,0.3,'none',0)+pl.s+T((pl.X(0)+pl.X(v.x))/2,pl.Y(Fx(v.x)/3)+4,'W = '+f(Wk,1)+' J',{a:'middle',k:1,s:13});
  if(!nar)g+=T(640,80,v.ty==='c'?'W = F x':'W = ½ k x²',{s:18,k:1})+T(640,110,v.ty==='c'?'= 60 × '+f(v.x,2):'= ½ × 1000 × '+f(v.x,2)+'²',{s:15})+T(640,136,'= '+f(Wk,2)+' J',{s:15,k:1})+T(640,176,v.ty==='c'?'Double x: double the work.':'Double x: four times the work.',{s:14,c:MU});
  return {svg:g,ro:[['Force at x',f(Fx(v.x),0)+' N'],['Work done',f(Wk,2)+' J']]}}},
{after:1,id:'brake',title:'Braking distance grows with speed squared',cap:'A car brakes to a stop with friction μ between tyres and road. The work done by friction, μmg·d, must remove ½mv². The mass cancels and d = v² / (2μg): double the speed and you need four times the road.',h:[320,520],
 c:[{k:'v',l:'Speed',min:20,max:120,st:5,v:50,u:'km/h'},{k:'mu',l:'Road',opts:[[0.7,'Dry (μ 0.7)'],[0.4,'Wet (μ 0.4)'],[0.15,'Icy (μ 0.15)']],v:0.7}],
 draw:({v,W,nar})=>{const vs=v.v/3.6,d=vs*vs/(2*v.mu*g9),d50=(50/3.6)**2/(2*v.mu*g9),x0=nar?20:40,xm=nar?W-20:W-40,sc=(xm-x0-40)/200,y0=nar?70:80;let g='';
  g+=R(x0,y0,xm-x0,40,MU,0.15,'none',0);for(let m=0;m<=200;m+=50)g+=L(x0+30+m*sc,y0+40,x0+30+m*sc,y0+48,MU,1)+T(x0+30+m*sc,y0+62,m+' m',{a:'middle',s:11,c:MU});
  g+=R(x0+4,y0+8,26,22,B,0.9,B,1)+L(x0+30,y0+20,x0+30+Math.min(d,200)*sc,y0+20,AM,4)+L(x0+30+Math.min(d,200)*sc,y0+2,x0+30+Math.min(d,200)*sc,y0+38,RD,3)+T(x0+30+Math.min(d,200)*sc+(d>150?-6:6),y0-6,f(d,1)+' m'+(d>200?' (off the scale)':''),{k:1,s:13,c:RD,a:d>150?'end':'start'});
  const b=nar?{x:60,y:170,w:370,h:300}:{x:80,y:170,w:500,h:120},pts=[];for(let s=20;s<=120;s+=2){const q=s/3.6;pts.push([s,q*q/(2*v.mu*g9)])}
  const pl=plot(b,[0,120],[0,Math.max(100,Math.ceil(pts[pts.length-1][1]/50)*50)],[{pts,c:AM,w:2.4}],{xt:[0,30,60,90,120],yt:[0,Math.max(100,Math.ceil(pts[pts.length-1][1]/50)*50)],xl:'speed (km/h)',yl:'d (m)'});g+=pl.s+dot(pl.X(v.v),pl.Y(d),RD,6);
  if(!nar)g+=T(640,200,'At 50 km/h: '+f(d50,1)+' m',{s:14})+T(640,226,'Now: '+f(d/d50,2)+' × that',{s:16,k:1})+T(640,252,'Speed ratio² = ('+f(v.v/50,2)+')² = '+f((v.v/50)**2,2),{s:14,c:MU});
  return {svg:g,ro:[['Braking distance',f(d,1)+' m'],['Compared with 50 km/h',f(d/d50,2)+'×']]}}},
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
{after:4,id:'stopq',drag:true,title:'Your turn: how far up the ramp?',cap:'A spring gives a 1 kg block the energy shown, then it slides up a rough ramp. Set up the ledger (start energy = mg s sin θ + μ mg cos θ · s), solve for s, drag the marker to it and check.',h:[330,420],
 c:[],act:{chk:{l:'Check',f:v=>{v.chk=1}},ans:{l:'Show the answer',f:v=>{const [E0,th,mu]=STQ[v.k%STQ.length];v.s=E0/(g9*(Math.sin(th*RAD)+mu*Math.cos(th*RAD)));v.chk=1;v.shown=1}},nw:{l:'New ramp',f:v=>{v.k=(v.k||0)+1;v.s=1;v.chk=0;v.shown=0}}},
 drag:(v,p,ph)=>{v.k=v.k||0;if(v.s===undefined)v.s=1;if(ph==='end')return true;const o=stLay(v,p.nar),bp=[o.X(v.s),o.Y(v.s)];if(ph==='start'&&Math.hypot(p.x-bp[0],p.y-bp[1])>34)return false;const d=((p.x-o.x0)*Math.cos(o.th)+(o.y0-p.y)*Math.sin(o.th))/o.k;v.s=Math.max(0,Math.min(5.5,Math.round(d*20)/20));v.chk=0;return true},
 draw:({v,W,nar})=>{v.k=v.k||0;if(v.s===undefined)v.s=1;const o=stLay(v,nar),[E0,thd,mu]=o.c,th=o.th,sa=E0/(g9*(Math.sin(th)+mu*Math.cos(th)));let g='';
  g+=P([[o.x0,o.y0],[o.X(5.6),o.y0],[o.X(5.6),o.Y(5.6)]],MU,0.12,MU,1.4)+arc(o.x0,o.y0,44,0,thd,INK)+T(o.x0+52,o.y0-6,thd+'°',{s:12});for(let d=1;d<=5;d++)g+=C(o.X(d),o.Y(d),2.5,MU,MU)+T(o.X(d)+4,o.Y(d)+16,d+' m',{s:10.5,c:MU});
  const bp=[o.X(v.s),o.Y(v.s)];g+=C(bp[0],bp[1],11,AM,'var(--bg)',2.4)+C(bp[0],bp[1],4,AM,AM)+T(bp[0]-14,bp[1]-14,'s = '+f(v.s,2)+' m',{a:'end',k:1,s:13,c:AM});
  if(v.chk)g+=C(o.X(sa),o.Y(sa),8,TL,TL);
  const tx=nar?20:560,ty=nar?330:70;['Start energy: '+E0+' J','Ramp: '+thd+'°,  μ = '+mu+',  m = 1 kg'].forEach((l,i)=>g+=T(tx,ty+i*26,l,{s:14.5,k:i===0}));
  let msg='';if(v.chk){const ok=Math.abs(v.s-sa)<=Math.max(0.08,0.05*sa);msg=v.shown?`${E0} = 9.81 s (sin ${thd}° + ${mu} cos ${thd}°), so s = ${f(sa,2)} m.`:ok?`<b>Right:</b> s = ${f(sa,2)} m.`:`<b>Not quite:</b> it stops at ${f(sa,2)} m (teal dot). ${v.s>sa?'You may have left out the friction loss.':'Check the sin θ term: only height, not distance, stores energy.'}`}
  return {svg:g,ro:[['Your s',f(v.s,2)+' m']],msg}}},
{after:5,id:'power',title:'Power, and where it goes',cap:'A motor winches a load up at a steady speed. Useful power out is the lifting rate mgv; the motor draws more than that, and the difference (1 − η) becomes heat in the motor and gearbox.',h:[320,460],
 c:[{k:'m',l:'Load',min:50,max:1000,st:50,v:400,u:'kg'},{k:'v',l:'Lifting speed',min:0.1,max:2,st:0.1,v:0.5,u:'m/s'},{k:'eta',l:'Efficiency η',min:0.4,max:0.95,st:0.05,v:0.7}],
 draw:({v,W,nar})=>{const Pout=v.m*g9*v.v/1000,Pin=Pout/v.eta,loss=Pin-Pout;let g='';const x0=nar?60:100,y0=nar?40:40;
  g+=R(x0-30,y0,60,40,INK,0.85,INK,1)+T(x0,y0+25,'motor',{a:'middle',s:12,c:'var(--bg)'})+L(x0,y0+40,x0,y0+150,INK,1.6)+R(x0-28,y0+150,56,40,AM,0.5,AM,1.4)+T(x0,y0+175,v.m+' kg',{a:'middle',s:12,k:1})+A(x0+44,y0+190,x0+44,y0+150,B,2.6,10)+T(x0+52,y0+174,f(v.v,1)+' m/s',{c:B,s:12});
  const sx=nar?40:260,sy=nar?260:70,sw=nar?380:560,scl=sw/Math.max(Pin,1e-9)*0.8;g+=R(sx,sy,Pin*scl,34,INK,0.25,INK,1)+T(sx+6,sy+22,'electrical in: '+f(Pin,2)+' kW',{s:13,k:1});
  g+=R(sx,sy+60,Pout*scl,34,TL,0.5,TL,1)+T(sx+6,sy+82,'useful: mgv = '+f(Pout,2)+' kW',{s:13,k:1})+R(sx+Pout*scl,sy+60,loss*scl,34,RD,0.4,RD,1)+T(sx+Pout*scl+loss*scl+6,sy+82,'heat '+f(loss,2)+' kW',{s:13,c:RD});
  return {svg:g,ro:[['Useful power',f(Pout,2)+' kW'],['Motor draws',f(Pin,2)+' kW'],['Energy per minute',f(Pin*60,0)+' kJ']]}}},
{after:6,id:'impulse',title:'Same impulse, different forces',cap:'A 0.4 kg ball reverses from 15 m/s to 25 m/s: the impulse (area under the force curve) is fixed at 16 N·s. Shorten the contact time and the peak force soars; padding and crumple zones work the other way.',h:[300,340],
 c:[{k:'dt',l:'Contact time',min:1,max:50,st:1,v:5,u:'ms'}],
 draw:({v,W,H,nar})=>{const J=16,peak=J*Math.PI/(2*v.dt/1000),ref=50,pkr=J*Math.PI/(2*ref/1000);const b={x:nar?70:100,y:20,w:W-(nar?90:160),h:H-60};
  const pulse=(d,pk)=>{const p=[];for(let i=0;i<=60;i++){const t=d*i/60;p.push([t,pk*Math.sin(Math.PI*t/d)])}p.push([60,0]);return p};
  const ymax=Math.max(peak,pkr)*1.1;const pl=plot(b,[0,60],[0,ymax],[{pts:pulse(ref,pkr),c:MU,w:1.8,dash:1,fill:1,op:0.06},{pts:pulse(v.dt,peak),c:RD,w:2.6,fill:1,op:0.15}],{xt:[0,10,20,30,40,50,60],yt:[0,Math.round(ymax/2/100)*100,Math.round(ymax/100)*100],xl:'time (ms)',yl:'force (N)'});
  return {svg:pl.s,ro:[['Peak force',f(peak,0)+' N'],['Average force',f(J/(v.dt/1000),0)+' N'],['Grey reference (50 ms) peak',f(pkr,0)+' N']]}}},
{after:6,id:'collide',title:'In a collision, momentum survives; kinetic energy may not',cap:'Cart A (4 m/s) hits cart B at rest. Whatever the bounce, total momentum after equals before. The coefficient of restitution e decides how much kinetic energy is lost: all of it that can be, when they stick (e = 0); none, when e = 1.',h:[330,520],
 c:[{k:'m1',l:'Mass A',min:1,max:5,st:0.5,v:2,u:'kg'},{k:'m2',l:'Mass B',min:1,max:5,st:0.5,v:2,u:'kg'},{k:'e',l:'Restitution e',min:0,max:1,st:0.05,v:0.5}],
 draw:({v,W,nar})=>{const u=4,v1=(v.m1-v.e*v.m2)*u/(v.m1+v.m2),v2=(1+v.e)*v.m1*u/(v.m1+v.m2),p0=v.m1*u,p1=v.m1*v1+v.m2*v2,K0=0.5*v.m1*u*u,K1=0.5*v.m1*v1*v1+0.5*v.m2*v2*v2;let g='';
  const cart=(x,y,m,c,l)=>{const w=26+m*8;return R(x-w/2,y-28,w,28,c,0.8,c,1)+C(x-w/4,y+4,5,INK,INK)+C(x+w/4,y+4,5,INK,INK)+T(x,y-10,l,{a:'middle',s:12,c:'var(--bg)',k:1})};const ar=(x,y,vv,c)=>Math.abs(vv)<0.05?'':A(x,y-40,x+vv*16,y-40,c,2.6,10)+T(x+vv*16+(vv>0?6:-6),y-36,f(vv,2)+' m/s',{s:12,c,a:vv>0?'start':'end'});
  const x0=nar?60:80,y1=nar?90:100,y2=nar?200:220;g+=T(10,y1-56,'Before',{k:1,s:13})+L(10,y1+10,nar?W-10:470,y1+10,MU,1)+cart(x0+40,y1,v.m1,B,'A')+ar(x0+40,y1,u,B)+cart(x0+220,y1,v.m2,RD,'B');
  g+=T(10,y2-56,'After',{k:1,s:13})+L(10,y2+10,nar?W-10:470,y2+10,MU,1)+cart(x0+140,y2,v.m1,B,'A')+ar(x0+140,y2,v1,B)+cart(x0+300,y2,v.m2,RD,'B')+ar(x0+300,y2,v2,RD);
  const bx=nar?60:540,by=nar?290:50,bw=nar?300:300;g+=T(bx,by,'Momentum (kg·m/s)',{k:1,s:13})+R(bx,by+10,p0/20*bw,18,INK,0.5,INK,1)+T(bx+p0/20*bw+6,by+24,'before '+f(p0,1),{s:12})+R(bx,by+34,p1/20*bw,18,TL,0.6,TL,1)+T(bx+p1/20*bw+6,by+48,'after '+f(p1,1),{s:12});
  g+=T(bx,by+90,'Kinetic energy (J)',{k:1,s:13})+R(bx,by+100,K0/40*bw,18,INK,0.5,INK,1)+T(bx+K0/40*bw+6,by+114,'before '+f(K0,1),{s:12})+R(bx,by+124,K1/40*bw,18,AM,0.6,AM,1)+T(bx+K1/40*bw+6,by+138,'after '+f(K1,1),{s:12})+T(bx,by+166,'lost to heat, sound, dents: '+f(K0-K1,1)+' J',{s:12.5,c:RD});
  return {svg:g,ro:[['After: A, B',f(v1,2)+', '+f(v2,2)+' m/s'],['KE lost',f((K0-K1)/K0*100,0)+'%']]}}}];
const STQ=[[20,30,0.2],[40,20,0.3],[15,45,0.1],[30,25,0.5]];
const stLay=(v,nar)=>{const c=STQ[v.k%STQ.length],th=c[1]*RAD,x0=nar?30:40,y0=nar?300:310,k=Math.min((nar?380:470)/(5.6*Math.cos(th)),(nar?270:290)/(5.6*Math.sin(th)));return {c,th,x0,y0,k,X:d=>x0+d*Math.cos(th)*k,Y:d=>y0-d*Math.sin(th)*k}};

}
