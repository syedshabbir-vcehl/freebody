/* Figures for the new chapters (topics3.js). */
{
const M=FB.MINI,S=FB.SV,{L,A,T,P,PL,C,R,f,plot,dot,D}=S,RAD=Math.PI/180,TAU=2*Math.PI,PI=Math.PI;
const B='var(--blue)',RD='var(--red)',TL='var(--teal)',AM='var(--amber)',INK='var(--ink)',MU='var(--mut)';
const push=(id,m)=>{(M[id]=M[id]||[]).push(m)};

/* ---------- Combined loading & stress concentrations ---------- */
push('combined',{after:-1,id:'hole',gate:true,title:'Test your guess',cap:'A wide plate with a small round hole, pulled with 100 MPa far from the hole. The curve is the stress along the line through the hole, across the load. Slide the probe out from the hole’s edge.',h:[320,520],
 c:[{k:'r',l:'Distance from the hole’s centre (in hole radii)',min:1,max:5,st:0.05,v:1}],
 draw:({v,W,nar})=>{const s0=100,sx=r=>s0/2*(2+1/(r*r)+3/r**4);let g='';const px=nar?40:60,pw=nar?150:260,ph=nar?150:240,py=30,cx=px+pw/2,cy=py+ph/2,a=nar?18:28;
  g+=R(px,py,pw,ph,'var(--panel)',1,INK,1.4)+C(cx,cy,a,INK,'var(--bg)',1.6);for(let i=0;i<5;i++){const x=px+pw*(i+0.5)/5;g+=A(x,py-4,x,py-24,B,1.6,7)+A(x,py+ph+4,x,py+ph+24,B,1.6,7)}
  g+=L(cx+a,cy,px+pw,cy,MU,1,D)+dot(cx+a*v.r,cy,RD,6);
  const b=nar?{x:60,y:py+ph+50,w:W-90,h:200}:{x:px+pw+90,y:30,w:W-px-pw-130,h:ph};const pts=[];for(let r=1;r<=5.001;r+=0.04)pts.push([r,sx(r)]);
  const pl=plot(b,[1,5],[0,320],[{pts,c:RD,w:2.6,fill:1,op:0.12},{pts:[[1,100],[5,100]],c:MU,w:1.2,dash:1}],{xt:[1,2,3,4,5],yt:[0,100,200,300],xl:'distance / hole radius',yl:'stress (MPa)'});
  g+=pl.s+dot(pl.X(v.r),pl.Y(sx(v.r)),RD,6)+T(pl.X(v.r)+10,pl.Y(sx(v.r))+(sx(v.r)>250?20:-8),f(sx(v.r),0)+' MPa',{k:1,s:12});
  return {svg:g,ro:[['Stress at the probe',f(sx(v.r),0)+' MPa'],['Far from the hole','100 MPa']],msg:'<b>Right at the edge of the hole: 300 MPa, three times the average.</b> A hole just one radius away is almost back to normal: the concentration is very local.'}}});
push('combined',{after:5,id:'ellipse',title:'Sharp holes are worse: Kt = 1 + 2a/b',cap:'An elliptical hole in a wide plate under tension (the load is up and down). Stretch it across the load and its ends get sharper; the peak stress at the ends climbs fast. A crack is the extreme case.',h:[280,420],
 c:[{k:'ab',l:'Shape a/b (width across the load ÷ height along it)',min:0.25,max:10,st:0.05,v:1}],
 draw:({v,W,nar})=>{const kt=1+2*v.ab,cx=nar?W/2:W*0.3,cy=nar?120:140,s=nar?42:55,a=Math.min(s*3.4,s*Math.sqrt(v.ab)),b=s/Math.sqrt(v.ab);let g=R(cx-(nar?190:220),cy-(nar?95:100),nar?380:440,nar?190:200,'var(--panel)',1,INK,1.2)+`<ellipse cx="${cx}" cy="${cy}" rx="${Math.max(2,a).toFixed(1)}" ry="${Math.max(1.5,b).toFixed(1)}" style="fill:var(--bg);stroke:var(--ink);stroke-width:1.6"/>`;
  [-0.8,-0.4,0,0.4,0.8].forEach(q=>{const x=cx+q*(nar?190:220);g+=A(x,cy-(nar?99:104),x,cy-(nar?118:128),B,2,8)+A(x,cy+(nar?99:104),x,cy+(nar?118:128),B,2,8)});g+=dot(cx+a,cy,RD,6)+dot(cx-a,cy,RD,6);
  const b2=nar?{x:60,y:270,w:W-90,h:120}:{x:W*0.6,y:30,w:W*0.35,h:210},pts=[];for(let q=0.25;q<=10.001;q+=0.05)pts.push([q,1+2*q]);const pl=plot(b2,[0,10],[0,22],[{pts,c:RD,w:2.4}],{xt:[0,2,4,6,8,10],yt:[0,5,10,15,20],xl:'a/b',yl:'Kt'});
  g+=pl.s+dot(pl.X(v.ab),pl.Y(kt),RD,6);
  return {svg:g,ro:[['Kt at the ends',f(kt,2)],['Peak stress for 100 MPa remote',f(100*kt,0)+' MPa']],msg:v.ab>=6?'<b>Crack-like.</b> A slot across the load concentrates stress enormously: this is why cracks grow, and why drilling a round hole at a crack tip (a/b = 1, Kt = 3) stops them.':v.ab<=0.5?'A slot lying <b>along</b> the load barely matters: Kt approaches 1.':''}}});
push('combined',FB.SKETCH({after:1,id:'skEcc',title:'Your turn: sketch the stress across an off-centre column',cap:'A short 100 × 200 mm column carries 100 kN (compression shown positive). Drag the handles to the compressive stress you expect across the 200 mm depth, at −100, −50, 0, 50 and 100 mm from the centre, towards the side the load is moved to.',
 xs:[-100,-50,0,50,100],xr:[-105,105],yr:[-5,15],st:0.1,unit:'MPa',xt:[-100,-50,0,50,100],yt:[-5,0,5,10,15],xl:'position across the depth (mm)',yl:'compressive stress (MPa)',lab:x=>(x>0?'+':'')+x+' mm',
 cases:[{n:'Load at the centre (e = 0)',f:()=>5,ok:'Uniform: P/A = 5 MPa everywhere.',hint:'With no offset there is no bending, so every point carries P/A.'},
  {n:'Load 33 mm off-centre (e = h/6)',f:y=>5+100000*33.333*y/(100*200**3/12),ok:'Exactly zero at the far face: e = h/6 is the edge of the middle third.',hint:'P/A = 5 MPa plus Pe·y/I, which reaches ±5 MPa at the faces.'},
  {n:'Load 50 mm off-centre',f:y=>5+100000*50*y/(100*200**3/12),ok:'12.5 MPa on the near face and −2.5 MPa (tension) on the far face: outside the middle third, part of the section pulls.',hint:'Bending adds ±7.5 MPa at the faces: 5 + 7.5 and 5 − 7.5.'}]}));
}
