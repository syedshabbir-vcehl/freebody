/* Engineering Mechanics topics */
{
const {$,D2R,reduce,fmt,n0,arrow,tip,hatch,arc,solve,chart,fig,ri,pick,add}=FB;
const sub=['₀','₁','₂','₃'];

/* ---------- Resultant of forces ---------- */
add({id:'forces',s:'em',t:'Resultant of forces',short:'Add forces by components and by the force polygon.',
lede:'Three forces pull on one point. Watch how they combine into a single resultant, and when they cancel out completely.',
c:[{id:'F1',l:'F₁ magnitude',min:0,max:100,st:1,v:60,u:'N'},{id:'a1',l:'F₁ angle',min:0,max:360,st:1,v:20,u:'°'},{id:'F2',l:'F₂ magnitude',min:0,max:100,st:1,v:45,u:'N'},{id:'a2',l:'F₂ angle',min:0,max:360,st:1,v:115,u:'°'},{id:'F3',l:'F₃ magnitude',min:0,max:100,st:1,v:50,u:'N'},{id:'a3',l:'F₃ angle',min:0,max:360,st:1,v:235,u:'°'}],
predict:{q:"Two friends drag a heavy box with ropes, each pulling equally hard. When does the box get the strongest total pull?",o:["When both ropes point the same way","When the ropes are at right angles","When the ropes spread wide apart","The angle makes no difference"],a:0,why:"Pulls add like arrows, not like plain numbers. Side by side, they add fully. As the ropes spread apart, part of each pull works against the other, so the total shrinks, and pulling in opposite directions they cancel."},
lesson:[
 {set:{F1:60,a1:0,F2:0,a2:90,F3:0,a3:180},say:'Start with one force, <b class="cb">F₁ = 60 N</b>, pointing along +x. On its own, it already <i>is</i> the resultant.'},
 {set:{F2:45,a2:90},say:'Add <b class="cr">F₂ = 45 N</b> at 90°. On the right, place it at the tip of F₁. The <b class="ca">resultant R</b> runs from the start of the chain to its end: \\(R=\\sqrt{60^2+45^2}=75\\) N.'},
 {set:{a2:150},say:'Swing F₂ round to 150°. Its x-part now points backwards and <i>cancels</i> some of F₁. The resultant shrinks and turns.'},
 {set:{F3:50,a3:250},say:'A third force just adds one more side to the chain. In numbers: split every force into \\(F\\cos\\theta\\) and \\(F\\sin\\theta\\), add the x-parts, add the y-parts.'},
 {set:{F1:50,a1:0,F2:50,a2:120,F3:50,a3:240},say:'Three equal forces 120° apart. The chain closes into a triangle and ends where it started, so \\(R = 0\\). The point is in <b>equilibrium</b>.'}],
eq:'\\[F_x = F\\cos\\theta,\\qquad F_y = F\\sin\\theta\\]\\[R_x=\\textstyle\\sum F_x,\\quad R_y=\\sum F_y,\\quad R=\\sqrt{R_x^2+R_y^2}\\]\\[\\theta_R=\\tan^{-1}\\frac{R_y}{R_x}\\ \\text{(check the quadrant)}\\]',
mis:['Taking tan⁻¹(R<sub>y</sub>/R<sub>x</sub>) straight from a calculator without checking which quadrant R lies in.','Adding magnitudes (10 + 10 = 20 N) instead of adding components.','Pairing the wrong angle with each force in Lami’s theorem. Each force goes with the angle between the other two.','Giving a component the wrong sign. Measure θ from +x and let cos θ and sin θ supply the signs.','Using Lami’s theorem with four or more forces. It only works for exactly three in equilibrium.','Forgetting the weight of the body itself when listing the forces at a point.'],
try:['Set all three forces to 50 N at 0°, 120° and 240°: the polygon closes.','Set F₂ to zero: R is the diagonal of the parallelogram of F₁ and F₃.','Read the equilibrant, then set F₃ to it.'],
reflect:['In your own words, why does the force polygon close when a point is in equilibrium?','Where in a real structure do several forces meet at a single point?'],
quiz:[
 ()=>{const a=ri(20,80,5),b=ri(20,80,5);return{q:`Two forces act at a point: ${a} N along +x and ${b} N along +y. What is the magnitude of their resultant?`,type:'num',ans:Math.hypot(a,b),unit:'N',mis:[[a+b,'You added the sizes. Forces are vectors: two at right angles combine by Pythagoras, √(a² + b²), which is always less than a + b.'],[a*a+b*b,'You stopped at a² + b². Take the square root.']],why:`R = √(${a}² + ${b}²) = ${fmt(Math.hypot(a,b))} N. Perpendicular components add by Pythagoras.`}},
 ()=>{const F=ri(20,120,10),t=pick([30,40,50,60]);return{q:`A force of ${F} N acts at ${t}° above the +x axis. What is its x-component?`,type:'num',ans:F*Math.cos(t*D2R),unit:'N',mis:[[F*Math.sin(t*D2R),'You used sine. With the angle measured from +x, the x-component is the side next to it: F cos θ.'],[F*Math.cos(t),'Your calculator is in radians. Switch it to degrees: cos of '+t+' radians is not cos '+t+'°.']],why:`Fₓ = F cos θ = ${F} × cos ${t}° = ${fmt(F*Math.cos(t*D2R))} N.`}},
 ()=>{const rx=-ri(10,60,5),ry=ri(10,60,5),th=Math.atan2(ry,rx)/D2R;return{q:`A resultant has Rₓ = ${fmt(rx)} N and Rᵧ = ${ry} N. What angle does it make with +x, measured anticlockwise?`,type:'num',ans:th,unit:'°',mis:[[Math.atan(ry/rx)/D2R,'That is what tan⁻¹(Rᵧ/Rₓ) returns, but it cannot tell which quadrant R is in. With Rₓ negative and Rᵧ positive, R is in the second quadrant: add 180°.'],[Math.atan(ry/-rx)/D2R,'That is the angle R makes with the negative x-axis. Measured anticlockwise from +x it is 180° minus this.']],why:`tan⁻¹(${ry}/${fmt(rx)}) on a calculator gives ${fmt(Math.atan(ry/rx)/D2R)}°. But Rₓ is negative and Rᵧ positive, so R is in the second quadrant: ${fmt(th)}°.`}},
 ()=>({q:'Three forces acting at a point form a <b>closed</b> force polygon. What can you conclude?',type:'mc',o:['The point is in equilibrium','All three forces are equal','The resultant equals the largest force','The forces must be perpendicular'],a:0,diag:[null,'Any three forces can close a triangle; they need not be equal. What matters is that the last arrow ends where the first began.','When the polygon closes, the resultant is zero, not the largest force.','Closing depends on lengths and directions together; the forces can be at any angles.'],why:'A closed polygon means the chain of forces ends where it began, so the resultant is zero: equilibrium.'})],
fig:()=>fig('fv',400)+`<p class="cap">Blue F₁, red F₂, dark F₃, amber the resultant R. Angles are measured anticlockwise from +x.</p>`,
draw(v){
  const s=$('#fv'),W=s.clientWidth,H=s.clientHeight,wide=W>=560,cols=['var(--blue)','var(--red)','var(--ink)'];
  const F=[1,2,3].map(i=>{const f=v['F'+i],a=v['a'+i]*D2R;return{f,x:f*Math.cos(a),y:f*Math.sin(a)}});
  let Rx=F.reduce((s,p)=>s+p.x,0),Ry=F.reduce((s,p)=>s+p.y,0);const tol=0.002*F.reduce((s,p)=>s+p.f,0)+0.05;if(Math.abs(Rx)<tol)Rx=0;if(Math.abs(Ry)<tol)Ry=0;const R=Math.hypot(Rx,Ry);let th=Math.atan2(Ry,Rx)/D2R;if(th<0)th+=360;
  const pw=wide?W/2:W,ph=wide?H:H/2,one=F.filter(p=>p.f>=0.01).length===1;let g='';
  const c1x=pw/2,c1y=ph/2+12,k1=(Math.min(pw,ph)/2-38)/Math.max(...F.map(p=>p.f),R,1);
  g+=`<text x="16" y="24" class="k">Forces at a point</text><line x1="20" x2="${pw-20}" y1="${c1y}" y2="${c1y}" class="gl z"/><line x1="${c1x}" x2="${c1x}" y1="36" y2="${ph-12}" class="gl z"/><text x="${pw-22}" y="${c1y-6}" text-anchor="end">x</text><text x="${c1x+6}" y="48">y</text>`;
  F.forEach((p,i)=>{if(p.f<0.01)return;const x2=c1x+p.x*k1,y2=c1y-p.y*k1;g+=`<line x1="${c1x}" y1="${c1y}" x2="${x2.toFixed(1)}" y2="${c1y}" style="stroke:${cols[i]};stroke-width:1;stroke-dasharray:3 4;opacity:.6"/><line x1="${x2.toFixed(1)}" y1="${c1y}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="stroke:${cols[i]};stroke-width:1;stroke-dasharray:3 4;opacity:.6"/>`+arrow(c1x,c1y,x2,y2,cols[i],2.5)+tip(c1x,c1y,x2,y2,`F${sub[i+1]}`+(one?' = R':''))});
  if(R>0.01){const x2=c1x+Rx*k1,y2=c1y-Ry*k1;g+=arrow(c1x,c1y,x2,y2,'var(--amber)',4.5,13)+(one?'':tip(c1x,c1y,x2,y2,'R'))}
  g+=`<circle cx="${c1x}" cy="${c1y}" r="4" style="fill:var(--ink)"/>`;
  const ox=wide?pw:0,oy=wide?0:ph,pts=[[0,0]];F.forEach(p=>{const l=pts[pts.length-1];pts.push([l[0]+p.x,l[1]+p.y])});
  const X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]),bx0=Math.min(...X),bx1=Math.max(...X),by0=Math.min(...Y),by1=Math.max(...Y);
  const k2=Math.min((pw-90)/Math.max(bx1-bx0,1e-6),(ph-90)/Math.max(by1-by0,1e-6),k1*1.6),mxp=(bx0+bx1)/2,myp=(by0+by1)/2,cx2=ox+pw/2,cy2=oy+ph/2+12;
  const P=p=>[cx2+(p[0]-mxp)*k2,cy2-(p[1]-myp)*k2];
  g+=(wide?`<line x1="${pw}" x2="${pw}" y1="14" y2="${H-14}" class="gl"/>`:`<line x1="14" x2="${W-14}" y1="${ph}" y2="${ph}" class="gl"/>`)+`<text x="${ox+16}" y="${oy+24}" class="k">Force polygon (head to tail)</text>`;
  const SP=pts.map(P),gc=[SP.reduce((s,q)=>s+q[0],0)/SP.length,SP.reduce((s,q)=>s+q[1],0)/SP.length];
  const lab=(a,b,txt,sg)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let nx=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,d=nx*(mx-gc[0])+ny*(my-gc[1]);if(Math.abs(d)>3){if(d<0){nx=-nx;ny=-ny}}else if(sg<0){nx=-nx;ny=-ny}return `<text class="k" x="${(mx+nx*16).toFixed(1)}" y="${(my+ny*16+5).toFixed(1)}" text-anchor="middle">${txt}</text>`};
  F.forEach((p,i)=>{if(p.f<0.01)return;const a=P(pts[i]),b=P(pts[i+1]);g+=arrow(a[0],a[1],b[0],b[1],cols[i],2.5)+lab(a,b,`F${sub[i+1]}`,1)});
  const a0=P(pts[0]),a3=P(pts[3]);
  if(R>0.5)g+=arrow(a0[0],a0[1],a3[0],a3[1],'var(--amber)',4.5,13)+lab(a0,a3,'R',-1);
  else g+=`<text class="k" x="${cx2}" y="${oy+ph-16}" text-anchor="middle">Polygon closes: R = 0</text>`;
  g+=`<circle cx="${a0[0].toFixed(1)}" cy="${a0[1].toFixed(1)}" r="4" style="fill:var(--ink)"/>`;
  s.innerHTML=g;
  return{ro:[['Resultant R',fmt(R),'N',1],['ΣFx',fmt(Rx),'N'],['ΣFy',fmt(Ry),'N'],['Direction of R',R>0.01?fmt(th):'—','°'],['Equilibrant',R>0.01?`${fmt(R)} N at ${fmt((th+180)%360)}°`:'none needed','']]}
}});

/* ---------- Moments, couples & equilibrium ---------- */
const MO={tilt:0,target:0};
function paintMoments(){
  const d=MO.d;if(!d||!MO.s||!MO.s.isConnected)return;const {W,H,v,sc,x0,cy,px,M1,M2,SM,Ry,Rx}=d,phi=MO.tilt*D2R,co=Math.cos(phi),si=Math.sin(phi);
  const R=(x,y)=>[px+(x-px)*co+(y-cy)*si,cy-(x-px)*si+(y-cy)*co];
  const Lb=4,a=R(x0,cy),b=R(x0+Lb*sc,cy);let g='';
  g+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" style="stroke:var(--ink);stroke-width:12;stroke-linecap:round"/>`;
  for(let m=0;m<=Lb;m++){const p=R(x0+m*sc,cy+16);g+=`<text x="${p[0].toFixed(1)}" y="${(p[1]+6).toFixed(1)}" text-anchor="middle">${m} m</text>`}
  g+=`<polygon points="${px},${cy+7} ${px-17},${cy+40} ${px+17},${cy+40}" style="fill:var(--panel);stroke:var(--ink);stroke-width:1.5"/><line x1="${px-30}" x2="${px+30}" y1="${cy+41}" y2="${cy+41}" style="stroke:var(--ink);stroke-width:2"/>`;
  const kF=Math.min(110,H*0.32)/Math.max(v.F1,v.F2,1),th=v.th2*D2R;
  if(v.F1>0.5){const p=R(x0+v.x1*sc,cy-7);g+=arrow(p[0],p[1]-v.F1*kF,p[0],p[1],'var(--red)',3.5,12)+`<text class="k" x="${(p[0]-8).toFixed(1)}" y="${(p[1]-v.F1*kF+12).toFixed(1)}" text-anchor="end">F₁ = ${fmt(v.F1)} N</text>`}
  if(v.F2>0.5){const p=R(x0+v.x2*sc,cy-7),dx=Math.cos(th),dy=Math.sin(th),L=v.F2*kF,t0=[p[0]-dx*L,p[1]-dy*L];
    g+=`<line x1="${(p[0]-dx*900).toFixed(1)}" y1="${(p[1]-dy*900).toFixed(1)}" x2="${(p[0]+dx*900).toFixed(1)}" y2="${(p[1]+dy*900).toFixed(1)}" style="stroke:var(--blue);stroke-width:1;stroke-dasharray:4 6;opacity:.55"/>`;
    const t=(px-p[0])*dx+(cy-p[1])*dy,fx=p[0]+dx*t,fy=p[1]+dy*t,dd=Math.hypot(fx-px,fy-cy);
    if(dd>6){g+=`<line x1="${px}" y1="${cy}" x2="${fx.toFixed(1)}" y2="${fy.toFixed(1)}" style="stroke:var(--amber);stroke-width:2;stroke-dasharray:6 4"/><text class="k" x="${((px+fx)/2+8).toFixed(1)}" y="${((cy+fy)/2-8).toFixed(1)}" style="fill:var(--amber)">d = ${fmt(Math.abs(d.arm))} m</text>`}
    g+=arrow(t0[0],t0[1],p[0],p[1],'var(--blue)',3.5,12)+`<text class="k" x="${(t0[0]+(t0[0]>W-110?-8:8)).toFixed(1)}" y="${(t0[1]-6).toFixed(1)}" text-anchor="${t0[0]>W-110?'end':'start'}">F₂ = ${fmt(v.F2)} N</text>`}
  const Mm=Math.max(Math.abs(M1),Math.abs(M2),1);
  [[M1,'var(--red)',30],[M2,'var(--blue)',44]].forEach(([M,c,r])=>{if(Math.abs(M)<0.05)return;const sw=30+110*Math.abs(M)/Mm;g+=M>0?arc(px,cy,r,75,75+sw,c,2.5):arc(px,cy,r,105,105-sw,c,2.5)});
  if(Ry>0.5)g+=arrow(px,cy+96,px,cy+46,'var(--amber)',3,11)+`<text class="k" x="${px+10}" y="${cy+88}">R = ${fmt(Math.hypot(Rx,Ry))} N</text>`;
  const bal=Math.abs(SM)<0.05*Math.max(Mm,1);
  g+=`<text class="k" x="16" y="26">ΣM about pivot = ${fmt(SM)} N·m</text><text x="16" y="46">${bal?'Balanced: no net turning':SM>0?'Net anticlockwise: left end drops':'Net clockwise: right end drops'}</text>`;
  MO.s.innerHTML=g;
}
add({id:'moments',s:'em',t:'Moments & equilibrium',short:'Turning effect, moment arm and the two equilibrium conditions.',
lede:'A bar on a pivot with two loads. See why distance matters as much as force, and what the moment arm really is.',
c:[{id:'p',l:'Pivot position',min:0,max:4,st:0.05,v:2,u:'m'},{id:'F1',l:'F₁ (vertical)',min:0,max:100,st:1,v:40,u:'N'},{id:'x1',l:'F₁ position',min:0,max:4,st:0.05,v:1,u:'m'},{id:'F2',l:'F₂',min:0,max:100,st:1,v:40,u:'N'},{id:'x2',l:'F₂ position',min:0,max:4,st:0.05,v:3,u:'m'},{id:'th2',l:'F₂ angle to the bar',min:10,max:170,st:1,v:90,u:'°'}],
predict:{q:"On a seesaw, a parent is twice as heavy as their child. The child sits at the very end. Where should the parent sit to balance?",o:["At the very end, just like the child","Halfway between the middle and the end","Right over the middle","They can never balance"],a:1,why:"A seesaw balances when the turning effects match: weight × distance from the middle. Twice the weight needs only half the distance."},
lesson:[
 {set:{p:2,F1:40,x1:1,F2:0,x2:3,th2:90},say:'A bar on a pivot. A <b class="cr">40 N</b> load 1 m left of the pivot makes the bar turn anticlockwise. Its turning effect, the <b>moment</b>, is \\(M = F\\,d = 40\\times1 = 40\\) N·m.'},
 {set:{F2:40,x2:3},say:'Put <b class="cb">40 N</b> the same distance to the right. The two moments are equal and opposite, so \\(\\sum M = 0\\) and the bar balances.'},
 {set:{F2:20,x2:4},say:'Halve the force but double the distance: \\(20\\times2 = 40\\) N·m, still balanced. Distance counts as much as force. That is why spanners are long.'},
 {set:{th2:40},say:'Now tilt F₂. Only the part of the force perpendicular to the bar turns it. Put another way, the <b class="ca">moment arm d</b> is the perpendicular distance from the pivot to the line of action: \\(d = r\\sin\\theta\\). The arm shrinks, so the bar tips left.'},
 {set:{th2:90},say:'Equilibrium needs two things: \\(\\sum M = 0\\) (no turning) and \\(\\sum F = 0\\) (no sliding). The pivot supplies the second, with a reaction \\(R = 40 + 20 = 60\\) N.'}],
eq:'\\[M = F\\,d,\\qquad d = r\\sin\\theta\\]\\[\\textstyle\\sum F_x=0,\\quad \\sum F_y=0,\\quad \\sum M_O=0\\]\\[\\text{Couple: } M = F\\,a \\ \\text{(same about every point)}\\]',
mis:['Using the distance along the bar instead of the perpendicular distance to the line of action.','Forgetting that a force passing through the pivot has zero moment about it.','Taking moments about a point but forgetting the moment of a reaction that doesn’t pass through it.','Mixing clockwise and anticlockwise signs within one equation. Pick a positive sense and stick to it.','Treating a couple as if its moment depended on the point. A couple’s moment is the same about every point.','Leaving out the pivot reaction when checking vertical balance.'],
try:['Move the pivot until the bar balances with F₁ = 40 N at 1 m and F₂ = 20 N at 4 m.','Set F₂ at 30° and find the force that balances 40 N·m.','Put F₂ directly over the pivot. Its moment vanishes whatever its size.'],
reflect:['Explain to a friend why a door handle is placed far from the hinges.','How is taking moments about a point like the method you used for the force polygon?'],
quiz:[
 ()=>{const F=ri(10,90,5),d=ri(0.5,3,0.25);return{q:`A force of ${F} N acts perpendicular to a spanner, ${d} m from the bolt. What moment does it apply?`,type:'num',ans:F*d,unit:'N·m',mis:[[F/d,'You divided. A moment is force times distance: M = F d.']],why:`M = F d = ${F} × ${d} = ${fmt(F*d)} N·m.`}},
 ()=>{const F1=ri(20,60,5),x1=ri(1,3,0.5),F2=ri(30,90,10);return{q:`A load of ${F1} N is ${x1} m left of a pivot. How far right of the pivot must a load of ${F2} N sit for balance?`,type:'num',ans:F1*x1/F2,unit:'m',mis:[[F2*x1/F1,'You inverted the ratio. The heavier load must sit closer to the pivot: d = F₁x₁ / F₂.']],why:`Equal moments: ${F1} × ${x1} = ${F2} × d, so d = ${fmt(F1*x1/F2)} m.`}},
 ()=>{const F=ri(20,80,10),r=ri(1,3,0.5),t=pick([30,45,60]);return{q:`A force of ${F} N acts at ${t}° to a bar, ${r} m from a pivot. What is its moment about the pivot?`,type:'num',ans:F*r*Math.sin(t*D2R),unit:'N·m',mis:[[F*r*Math.cos(t*D2R),'You used cosine. The moment arm is the perpendicular distance, r sin θ, where θ is the angle between the force and the bar.',1],[F*r,'You treated the force as perpendicular to the bar. Only its perpendicular part, F sin θ, turns it.']],why:`Moment arm d = r sin θ = ${r} × sin ${t}° = ${fmt(r*Math.sin(t*D2R))} m, so M = ${fmt(F*r*Math.sin(t*D2R))} N·m.`}},
 ()=>({q:'A force whose line of action passes straight through the pivot produces…',type:'mc',o:['zero moment about the pivot','its largest possible moment','a moment equal to the force','a couple'],a:0,diag:[null,'The largest moment comes from a force at right angles to the line from the pivot. A force through the pivot gives none.','A moment is force times perpendicular distance, and here that distance is zero.','A couple needs two equal, opposite, parallel forces with a gap between them.'],why:'The moment arm is the perpendicular distance from the pivot to the line of action. It is zero, so the moment is zero.'})],
fig:()=>fig('mo2',400)+`<p class="cap">Arcs at the pivot show each moment: red from F₁, blue from F₂. The amber dashed line is F₂'s moment arm d. The bar tilts toward the side with the larger moment.</p>`,
draw(v){
  const s=$('#mo2'),W=s.clientWidth,H=s.clientHeight,x0=50,sc=(W-100)/4,cy=H*0.5,px=x0+v.p*sc,th=v.th2*D2R;
  const M1=-(v.x1-v.p)*v.F1,arm=(v.x2-v.p)*Math.sin(th),M2=-(v.x2-v.p)*v.F2*Math.sin(th),SM=M1+M2,Ry=v.F1+v.F2*Math.sin(th),Rx=-v.F2*Math.cos(th);
  MO.s=s;MO.d={W,H,v,sc,x0,cy,px,M1,M2,SM,Ry,Rx,arm};MO.target=Math.max(-1,Math.min(1,SM/Math.max(20,(v.F1+v.F2)*0.6)))*12;if(reduce)MO.tilt=MO.target;paintMoments();
  return{ro:[['Net moment ΣM',fmt(SM),'N·m',1],['Moment of F₁',fmt(M1),'N·m'],['Moment of F₂',fmt(M2),'N·m'],['Moment arm of F₂',fmt(Math.abs(arm)),'m'],['Pivot reaction (vertical)',fmt(Ry),'N'],['Pivot reaction (horizontal)',fmt(Rx),'N']],note:'Anticlockwise moments are positive.'}
},
tick(){if(Math.abs(MO.target-MO.tilt)<0.01)return;MO.tilt+=(MO.target-MO.tilt)*0.1;paintMoments()}
});

/* ---------- Friction ---------- */
let FR={};
add({id:'friction',s:'em',t:'Friction on an incline',short:'Static vs kinetic friction and the angle of repose.',
lede:'Tilt the slope and watch static friction rise to meet the pull, until it can’t. Then the block slides.',
c:[{id:'m',l:'Mass m',min:1,max:50,st:0.5,v:10,u:'kg'},{id:'t',l:'Slope angle θ',min:0,max:60,st:0.5,v:25,u:'°'},{id:'ms',l:'Static coefficient μs',min:0,max:1,st:0.01,v:0.5,u:''},{id:'mk',l:'Kinetic coefficient μk',min:0,max:1,st:0.01,v:0.4,u:''},{id:'P',l:'Push up the slope P',min:-200,max:200,st:1,v:0,u:'N'}],
predict:{q:"A suitcase on a ramp is just about to slide. You repack it so it is twice as heavy. What happens?",o:["It is still just about to slide","It now needs a steeper ramp to slide","It slides down straight away","Heavy things never slide"],a:0,why:"The extra weight pulls it down the slope harder, but it also presses it onto the ramp harder, which increases the grip by exactly the same amount. The two cancel, so the slipping angle depends only on the two surfaces."},
lesson:[
 {set:{m:10,t:10,ms:0.5,mk:0.4,P:0},say:'On a gentle slope, gravity’s pull along the slope, \\(W\\sin\\theta\\), is small. <b class="ca">Static friction</b> matches it exactly, no more.'},
 {set:{t:22},say:'Steeper: the pull grows, and friction grows with it. Static friction is a <i>reaction</i>: it supplies only what is needed. Follow the yellow line in the lower graph.'},
 {set:{t:26.5},say:'At \\(\\tan\\theta = \\mu_s\\) (about 26.6° here; the slider sits just below it), the friction needed reaches its limit \\(\\mu_s N\\). This is the <b>angle of repose</b>.'},
 {set:{t:30},say:'Past it, the block slides. Friction drops to \\(\\mu_k N\\), the forces no longer balance, and the block accelerates: \\(a = (W\\sin\\theta - \\mu_k N)/m\\).'},
 {set:{P:7},say:'A small push up the slope cuts the net pull. The smallest push that holds it is \\(P = W\\sin\\theta - \\mu_s N \\approx 6.6\\) N. (On a gentler slope this comes out negative: the block holds by itself and needs no push.)'}],
eq:'\\[N = W\\cos\\theta\\]\\[f \\le \\mu_s N\\ \\text{(no slip)},\\qquad f = \\mu_k N\\ \\text{(sliding)}\\]\\[\\tan\\theta_r=\\mu_s,\\qquad a=\\frac{W\\sin\\theta-P-\\mu_kN}{m}\\]',
mis:['Writing f = μsN when the block is not about to slip. Below the limit, friction comes from equilibrium.','Taking N = W on a slope. It is W cos θ.','Giving static friction a direction before deciding which way the body would slide without it.','Thinking friction depends on the contact area. It depends on N and the surfaces, not on area.','Assuming friction always opposes your push. It opposes sliding, which may be in the other direction.','Using μs for a body that is already sliding. Once it moves, friction is μkN.'],
try:['With P = 0, raise the angle slowly until the block slips.','Change the mass: the slip angle stays put.','At 40°, find the smallest push that holds the block.'],
reflect:['Why does static friction “know” how hard to push back?','Where would you want a high μs, and where a low one?'],
quiz:[
 ()=>{const mu=pick([0.2,0.3,0.4,0.5,0.6,0.7]);return{q:`The static friction coefficient between a block and a plank is ${mu}. At what angle does the block start to slide?`,type:'num',ans:Math.atan(mu)/D2R,unit:'°',mis:[[Math.asin(mu)/D2R,'You used sin⁻¹. On the point of sliding, μN = W sin θ with N = W cos θ, so tan θ = μs.']],why:`tan θ = μs, so θ = tan⁻¹(${mu}) = ${fmt(Math.atan(mu)/D2R)}°.`}},
 ()=>{const m=ri(2,20,1),t=pick([20,25,30,35]);return{q:`A block of mass ${m} kg rests on a ${t}° slope. What is the normal force? (g = 9.81 m/s²)`,type:'num',ans:m*9.81*Math.cos(t*D2R),unit:'N',mis:[[m*9.81*Math.sin(t*D2R),'You used sine, which gives the part of the weight along the slope. The normal force balances the part perpendicular to it: mg cos θ.'],[m*9.81,'On a slope the normal force is less than the weight: N = mg cos θ.'],[m*Math.cos(t*D2R),'You left out g. The weight in newtons is mg.']],why:`N = mg cos θ = ${m} × 9.81 × cos ${t}° = ${fmt(m*9.81*Math.cos(t*D2R))} N.`}},
 ()=>{const t=pick([30,35,40]),mk=pick([0.2,0.25,0.3]);return{q:`A block slides down a ${t}° slope with μk = ${mk}. What is its acceleration? (g = 9.81 m/s²)`,type:'num',ans:9.81*(Math.sin(t*D2R)-mk*Math.cos(t*D2R)),unit:'m/s²',mis:[[9.81*(Math.sin(t*D2R)+mk*Math.cos(t*D2R)),'Friction opposes the motion. Sliding down, it acts up the slope, so subtract: a = g(sin θ − μk cos θ).'],[9.81*Math.sin(t*D2R),'You left out friction. It removes μk g cos θ from the acceleration.'],[9.81*(Math.cos(t*D2R)-mk*Math.sin(t*D2R)),'You swapped sine and cosine. Along the slope gravity gives g sin θ; the normal force gives friction μk g cos θ.']],why:`a = g(sin θ − μk cos θ) = ${fmt(9.81*(Math.sin(t*D2R)-mk*Math.cos(t*D2R)))} m/s². The mass cancels.`}},
 ()=>({q:'A block sits at rest on a slope below its angle of repose. The friction force on it equals…',type:'mc',o:['W sin θ','μs N','μk N','zero'],a:0,diag:[null,'μsN is the most friction available, reached only at the point of slipping. Below that, friction is just what equilibrium needs.','μkN applies only once the block is sliding.','Without friction the block would slide; something must balance W sin θ.'],why:'Below the limit, friction is whatever keeps the block in equilibrium along the slope: f = W sin θ. μsN is only the maximum available.'})],
fig:()=>fig('fi',330)+`<p class="ft">Friction as the slope gets steeper</p>`+fig('fi2',230)+`<p class="cap">3D view: the block and its forces: black weight, teal normal force, amber friction, red push. When friction runs out the block slides. Amber: the friction actually acting. Dashed: the limits μsN (static) and μkN (kinetic). The dot is your slope.</p>`,
draw(v){
  const g0=9.81,Wt=v.m*g0,t=v.t*D2R,N=Wt*Math.cos(t),Dn=Wt*Math.sin(t)-v.P,fs=v.ms*N,fk=v.mk*N;let st,f,a=0,dir=0;
  if(Math.abs(Dn)<=fs+1e-9){f=Dn;st=Math.abs(Dn)<1e-6?'At rest, no friction needed':'Holding: static friction'}
  else{dir=Math.sign(Dn);f=dir*fk;a=Math.max(0,(Math.abs(Dn)-fk)/v.m);st=dir>0?'Sliding down the slope':'Sliding up the slope'}
  const s=$('#fi'),W=s.clientWidth,H=s.clientHeight,c=Math.cos(t),sn=Math.sin(t);
  const L=Math.min((W-90)/Math.max(c,1e-3),(H-120)/Math.max(sn,1e-3)),A=[40,H-36],C=[A[0]+L*c,A[1]-L*sn];
  let g=`<polygon points="${A[0]},${A[1]} ${C[0].toFixed(1)},${A[1]} ${C[0].toFixed(1)},${C[1].toFixed(1)}" style="fill:var(--mut);fill-opacity:.16;stroke:var(--ink);stroke-width:1.5"/><line x1="12" x2="${W-12}" y1="${A[1]}" y2="${A[1]}" class="ax"/>`;
  if(v.t>0.5)g+=`<path d="M${A[0]+48},${A[1]} A48,48 0 0 0 ${(A[0]+48*c).toFixed(1)},${(A[1]-48*sn).toFixed(1)}" style="fill:none;stroke:var(--ink)"/><text class="k" x="${(A[0]+62*Math.cos(t/2)).toFixed(1)}" y="${(A[1]-62*Math.sin(t/2)+5).toFixed(1)}">θ</text>`;
  const u=[c,-sn],n=[-sn,-c],bs=Math.min(56,L*0.2),s0=L*0.6,B=[A[0]+u[0]*s0+n[0]*bs/2,A[1]+u[1]*s0+n[1]*bs/2];
  const cr=(p,q)=>[B[0]+u[0]*p*bs/2+n[0]*q*bs/2,B[1]+u[1]*p*bs/2+n[1]*q*bs/2].map(z=>z.toFixed(1)).join(',');
  const kf=Math.min(95,H*0.3)/Math.max(Wt,N,Math.abs(f),Math.abs(v.P),1);
  let b=`<polygon points="${cr(-1,-1)} ${cr(1,-1)} ${cr(1,1)} ${cr(-1,1)}" style="fill:var(--blue)"/>`;
  b+=arrow(B[0],B[1],B[0],B[1]+Wt*kf,'var(--red)',3)+tip(B[0],B[1],B[0],B[1]+Wt*kf,'W',12);
  b+=arrow(B[0],B[1],B[0]+n[0]*N*kf,B[1]+n[1]*N*kf,'var(--ink)',3)+tip(B[0],B[1],B[0]+n[0]*N*kf,B[1]+n[1]*N*kf,'N',12);
  const Cp=[B[0]-n[0]*bs/2,B[1]-n[1]*bs/2];
  if(Math.abs(f)>1e-3)b+=arrow(Cp[0],Cp[1],Cp[0]+u[0]*f*kf,Cp[1]+u[1]*f*kf,'var(--amber)',3.5)+tip(Cp[0],Cp[1],Cp[0]+u[0]*f*kf,Cp[1]+u[1]*f*kf,'f',12);
  if(Math.abs(v.P)>1e-3){const S=[B[0]+u[0]*bs/2,B[1]+u[1]*bs/2],E=[S[0]+u[0]*v.P*kf,S[1]+u[1]*v.P*kf];b+=v.P>0?arrow(S[0],S[1],E[0],E[1],'var(--ink)',2.5)+tip(S[0],S[1],E[0],E[1],'P',12):arrow(S[0]-u[0]*v.P*kf,S[1]-u[1]*v.P*kf,S[0],S[1],'var(--ink)',2.5)}
  g+=`<g class="blk">${b}</g>`;s.innerHTML=g;
  FR={dir,a,u,lim:dir>0?s0-bs:L-s0-bs,el:s.querySelector('.blk')};
  const th=[],fa=[],lim=[],kin=[];let slip=null;
  for(let d=0;d<=80;d+=0.5){const r=d*D2R,Nn=Wt*Math.cos(r),Dd=Wt*Math.sin(r)-v.P;th.push(d);lim.push(v.ms*Nn);kin.push(v.mk*Nn);if(Math.abs(Dd)<=v.ms*Nn)fa.push(Math.abs(Dd));else{fa.push(v.mk*Nn);if(slip===null)slip=d}}
  chart($('#fi2'),{x:th,series:[{y:lim,c:'var(--mut)',dash:'6 4',w:1.5},{y:kin,c:'var(--mut)',dash:'2 4',w:1.5},{y:fa,c:'var(--amber)',w:2.8}],xl:'slope angle θ (°)',yl:'friction force (N)',mk:[{x:v.t,y:Math.abs(f),c:'var(--amber)',t:`${fmt(Math.abs(f))} N`}],vl:slip!=null&&slip>0?[{x:slip,t:'slips'}]:[]});
  return{ro:[['State',st,'',1],['Weight W',fmt(Wt),'N'],['Normal force N',fmt(N),'N'],['Pull down slope W sinθ − P',fmt(Dn),'N'],['Friction acting',`${fmt(Math.abs(f))} N ${Math.abs(f)<1e-3?'':f>0?'up slope':'down slope'}`,''],['Static limit μsN',fmt(fs),'N'],['Smallest push to hold',fmt(Math.max(0,Wt*Math.sin(t)-fs)),'N'],['Acceleration',fmt(a),'m/s²'],['Angle of repose',fmt(Math.atan(v.ms)/D2R),'°']],note:v.mk>v.ms?'μk is larger than μs here. For real surfaces, kinetic friction is usually the smaller.':''}
},
tick(ts){if(!FR.el||!FR.el.isConnected)return;if(!FR.dir||FR.a<=0){FR.el.removeAttribute('transform');return}const tau=ts%2.6,d=Math.min(0.5*FR.a*tau*tau*40,Math.max(0,FR.lim));FR.el.setAttribute('transform',`translate(${(-FR.dir*FR.u[0]*d).toFixed(1)},${(-FR.dir*FR.u[1]*d).toFixed(1)})`)}
});

/* ---------- Truss ---------- */
add({id:'truss',s:'em',t:'Trusses: method of joints',short:'Member forces in a Warren truss, solved joint by joint.',
lede:'A Warren truss with a pin at A and a roller at D. Change its shape and load, or click a joint to move the load. Every member force is solved instantly.',
c:[{id:'L',l:'Span L',min:3,max:15,st:0.5,v:9,u:'m'},{id:'h',l:'Height h',min:0.5,max:5,st:0.1,v:2,u:'m'},{id:'P',l:'Load P',min:0,max:100,st:1,v:40,u:'kN'},{id:'nd',l:'Load at',v:'5',opts:[['4','Joint E (top)'],['5','Joint F (top)'],['6','Joint G (top)'],['1','Joint B (bottom)'],['2','Joint C (bottom)'],['top','All top joints E, F, G']]}],
predict:{q:"A heavy train crosses a steel truss bridge. The long bottom edge of the truss is being…",o:["stretched","squashed","twisted","left with no force at all"],a:0,why:"A truss works like a very deep beam. Under load it sags slightly, which squashes the top edge and stretches the bottom edge."},
lesson:[
 {set:{L:9,h:2,P:40,nd:'5'},say:'Load the top middle joint F with 40 kN. By symmetry the supports share it: <b class="ca">20 kN</b> each.'},
 {set:{},say:'Look at joint A. Only two members meet there, AB and AE, plus the 20 kN reaction. Vertical balance gives \\(F_{AE}\\sin 53.1^\\circ = 20\\), so AE = 25 kN (<b class="cr">compression</b>). Horizontal balance then gives AB = 25 cos 53.1° = 15 kN (<b class="cb">tension</b>).'},
 {set:{h:4},say:'Make the truss twice as deep. The chord forces roughly halve: the two chords form a couple, and force × depth must equal the bending moment.'},
 {set:{h:2,nd:'1'},say:'Move the load to bottom joint B. Watch which members change sign as the load finds a new path to the supports.'},
 {set:{nd:'top'},say:'Load all three top joints. The top chord is in compression and the bottom chord in tension, exactly like the top and bottom fibres of a bent beam.'}],
eq:'\\[\\textstyle\\sum F_x = 0,\\quad \\sum F_y = 0\\ \\text{at every joint}\\]\\[m + r = 2j\\ \\Rightarrow\\ 11 + 3 = 2\\times7\\ \\text{(statically determinate)}\\]',
mis:['Guessing each member’s sense. Assume tension; a negative answer means compression.','Starting at a joint with more than two unknowns.','Taking moments about a point that one of the unknown cut members passes through, so the wanted force drops out instead of the others.','Forgetting the support reactions at a joint where you start.','Treating zero-force members as removable. They brace the truss and carry load when the loading changes.','Using m + r = 2j alone to declare a truss safe. It must also be stable.'],
try:['Click joint B: some members turn grey (zero force).','Increase h and watch the chord forces fall.','Load all top joints and compare top and bottom chords.'],
reflect:['Why can a truss member carry only tension or compression, never bending?','How is a truss like an I-beam with holes in its web?'],
quiz:[
 ()=>{const P=ri(10,90,10);return{q:`A Warren truss spans L on a pin and a roller. A load of ${P} kN acts at the top joint at L/6 from the left support. What is the vertical reaction at the left support?`,type:'num',ans:P*5/6,unit:'kN',mis:[[P/6,'That is the reaction at the right support. The load is close to the left support, so the left support carries most of it.'],[P/2,'Each support takes half only when the load is at mid-span.']],why:`Take moments about the right support: R_A × L = ${P} × (5L/6), so R_A = 5P/6 = ${fmt(P*5/6)} kN.`}},
 ()=>{const R=ri(10,50,5),a=pick([30,45,60]);return{q:`At a support joint, an inclined member at ${a}° to the horizontal and a horizontal member meet with an upward reaction of ${R} kN. What force does the inclined member carry?`,type:'num',ans:R/Math.sin(a*D2R),unit:'kN',mis:[[R/Math.cos(a*D2R),'You used cosine. The member’s vertical component, F sin α, balances the reaction.',1],[R*Math.sin(a*D2R),'F sin α = R, so F = R / sin α. Dividing by a number less than 1 makes the member force bigger than R, not smaller.']],why:`Vertical balance: F sin ${a}° = ${R}, so F = ${fmt(R/Math.sin(a*D2R))} kN (compression).`}},
 ()=>({q:'At an unloaded joint where only two non-collinear members meet, both members carry…',type:'mc',o:['zero force','equal tension','equal compression','half the nearest load each'],a:0,diag:[null,'Two non-parallel forces can only cancel if both are zero, so there is no tension to carry.','The same reasoning applies: two non-parallel forces cannot balance unless both are zero.','With no load at the joint, there is nothing to share.'],why:'Two non-parallel forces can only balance if both are zero, so both are zero-force members.'}),
 ()=>({q:'A plane truss has 7 joints and 3 reaction components. How many members make it statically determinate?',type:'num',ans:11,unit:'members',tol:0,mis:[[14,'That is 2j. The three reactions are unknowns too: m + r = 2j, so m = 2j − r.'],[17,'Subtract the reactions, do not add them: m = 2j − r.']],why:'m + r = 2j, so m = 14 − 3 = 11.'})],
fig:()=>fig('tr',380)+`<p class="cap">Blue = tension, red = compression, grey dashed = zero force. Line thickness shows the size of the force. Click any joint except the supports to move the load there.</p>`,
init(){$('#tr').addEventListener('click',e=>{const n=e.target.closest('[data-n]');if(!n)return;const k=n.dataset.n;if(['1','2','4','5','6'].includes(k))FB.setVal('nd',k)})},
draw(v){
  const a=v.L/3,h=v.h,nd=[[0,0],[a,0],[2*a,0],[3*a,0],[a/2,h],[1.5*a,h],[2.5*a,h]],nm='ABCDEFG';
  const mb=[[0,1],[1,2],[2,3],[4,5],[5,6],[0,4],[4,1],[1,5],[5,2],[2,6],[6,3]];
  const A=Array.from({length:14},()=>Array(14).fill(0)),b=Array(14).fill(0);
  mb.forEach(([i,j],k)=>{const dx=nd[j][0]-nd[i][0],dy=nd[j][1]-nd[i][1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;A[2*i][k]+=ux;A[2*i+1][k]+=uy;A[2*j][k]-=ux;A[2*j+1][k]-=uy});
  A[0][11]=1;A[1][12]=1;A[7][13]=1;
  const ld=v.nd==='top'?[4,5,6]:[+v.nd];ld.forEach(n=>{b[2*n+1]+=v.P});
  const x=solve(A,b)||Array(14).fill(NaN),F=x.slice(0,11),fmax=Math.max(...F.map(q=>Math.abs(q)||0),1e-9);
  const s=$('#tr'),W=s.clientWidth,H=s.clientHeight,sc=Math.min((W-100)/(3*a),(H-180)/h),ox=(W-3*a*sc)/2,oy=H/2+(h*sc-20)/2;
  const P=n=>[ox+nd[n][0]*sc,oy-nd[n][1]*sc],zero=q=>Math.abs(q)<Math.max(1e-6,fmax*1e-6);
  let g='';
  mb.forEach(([i,j],k)=>{const p=P(i),q=P(j),f=F[k],z=zero(f),c=z?'var(--mut)':f>0?'var(--blue)':'var(--red)';g+=`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" style="stroke:${c};stroke-width:${z?1.5:(2+7*Math.abs(f)/fmax).toFixed(1)};stroke-linecap:round${z?';stroke-dasharray:5 4':''}"/>`});
  mb.forEach(([i,j],k)=>{const p=P(i),q=P(j),f=F[k];g+=`<text class="k" x="${((p[0]+q[0])/2).toFixed(1)}" y="${((p[1]+q[1])/2+5).toFixed(1)}" text-anchor="middle">${zero(f)?'0':fmt(Math.abs(f))+(f>0?' T':' C')}</text>`});
  const pA=P(0),pD=P(3);
  g+=`<polygon points="${pA[0]},${pA[1]+9} ${pA[0]-15},${pA[1]+30} ${pA[0]+15},${pA[1]+30}" style="fill:var(--panel);stroke:var(--ink);stroke-width:1.5"/><line x1="${pA[0]-24}" x2="${pA[0]+24}" y1="${pA[1]+31}" y2="${pA[1]+31}" style="stroke:var(--ink);stroke-width:2"/>`;
  g+=`<polygon points="${pD[0]},${pD[1]+9} ${pD[0]-13},${pD[1]+24} ${pD[0]+13},${pD[1]+24}" style="fill:var(--panel);stroke:var(--ink);stroke-width:1.5"/><circle cx="${pD[0]-7}" cy="${pD[1]+28}" r="4" style="fill:none;stroke:var(--ink)"/><circle cx="${pD[0]+7}" cy="${pD[1]+28}" r="4" style="fill:none;stroke:var(--ink)"/><line x1="${pD[0]-24}" x2="${pD[0]+24}" y1="${pD[1]+33}" y2="${pD[1]+33}" style="stroke:var(--ink);stroke-width:2"/>`;
  [[pA,x[12],'start',8],[pD,x[13],'end',-8]].forEach(([p,r,an,dx])=>{if(!(Math.abs(r)>1e-6))return;g+=r>0?arrow(p[0],p[1]+82,p[0],p[1]+40,'var(--amber)',3):arrow(p[0],p[1]+40,p[0],p[1]+82,'var(--amber)',3);g+=`<text class="k" x="${p[0]+dx}" y="${p[1]+70}" text-anchor="${an}">${fmt(Math.abs(r))} kN</text>`});
  if(v.P>0)ld.forEach(n=>{const p=P(n);if(n>=4)g+=arrow(p[0],p[1]-62,p[0],p[1]-11,'var(--ink)',3,12)+`<text class="k" x="${p[0]-8}" y="${p[1]-50}" text-anchor="end">${fmt(v.P)} kN</text>`;else g+=arrow(p[0],p[1]+11,p[0],p[1]+62,'var(--ink)',3,12)+`<text class="k" x="${p[0]+8}" y="${p[1]+58}">${fmt(v.P)} kN</text>`});
  nd.forEach((_,n)=>{const p=P(n),top=n>=4;g+=`<circle class="nd" data-n="${n}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="9" style="fill:var(--bg);stroke:var(--ink);stroke-width:2"/><text class="k" x="${(p[0]+(n===0?-22:n===3?22:12)).toFixed(1)}" y="${(p[1]+(top?-12:n===0||n===3?-6:22)).toFixed(1)}" text-anchor="${n===0?'end':'start'}">${nm[n]}</text>`});
  s.innerHTML=g;
  const name=k=>nm[mb[k][0]]+nm[mb[k][1]];let it=-1,ic=-1;F.forEach((f,k)=>{if(f>0&&(it<0||f>F[it]))it=k;if(f<0&&(ic<0||f<F[ic]))ic=k});
  const zl=F.map((f,k)=>zero(f)?name(k):null).filter(Boolean);
  return{ro:[['Largest tension',it<0?'none':`${name(it)}: ${fmt(F[it])} kN`,'',1],['Largest compression',ic<0?'none':`${name(ic)}: ${fmt(-F[ic])} kN`,''],['Reaction at A (pin)',fmt(x[12]),'kN'],['Reaction at D (roller)',fmt(x[13]),'kN'],['Zero-force members',zl.length?zl.join(', '):'none',''],['m + r = 2j','11 + 3 = 14 ✓','']]}
}});

/* ---------- Centroid & moment of inertia ---------- */
add({id:'section',s:'em',t:'Centroid & moment of inertia',short:'Composite sections, the parallel-axis theorem and section modulus.',
lede:'Build an I, T, channel or angle section. The centroid, neutral axis and second moment of area update as you go, with the parallel-axis working shown in the table.',
c:[{id:'sh',l:'Section shape',v:'I',opts:[['I','I-section'],['T','T-section'],['C','Channel (C)'],['L','Angle (L)']]},{id:'B',l:'Flange width B',min:40,max:300,st:1,v:150,u:'mm'},{id:'H',l:'Total depth H',min:40,max:400,st:1,v:250,u:'mm'},{id:'tf',l:'Flange thickness tf',min:5,max:60,st:1,v:18,u:'mm'},{id:'tw',l:'Web thickness tw',min:4,max:60,st:1,v:10,u:'mm'}],
predict:{q:"You have a fixed amount of steel to make a beam. Which shape bends the least under the same load?",o:["A tall I-shape","A solid square bar","A flat plate lying down","All the same: same steel, same stiffness"],a:0,why:"Steel far from the middle of a beam does most of the work of resisting bending. An I-shape puts its steel at the top and bottom, which is why the steel beams in buildings are I-shaped."},
lesson:[
 {set:{sh:'I',B:150,H:250,tf:18,tw:10},say:'An I-section is just three rectangles. Its <b class="ca">centroid G</b> sits at mid-depth because the shape is symmetric.'},
 {set:{sh:'T'},say:'Remove the bottom flange to get a T. The balance point moves up toward the flange: \\(\\bar y = \\sum A_i\\bar y_i/\\sum A_i\\).'},
 {set:{sh:'I'},say:'Second moment of area: each part adds its own \\(bh^3/12\\), plus \\(A d^2\\) for sitting a distance d from the axis. In the table, the flanges’ \\(A d^2\\) is almost everything.'},
 {set:{H:350},say:'Make it deeper with the same flanges. d grows, and I grows with \\(d^2\\). Depth is the cheapest way to buy bending stiffness.'},
 {set:{sh:'L',B:100,H:100,tf:10,tw:10},say:'An angle section is not symmetric about either axis, so G sits off both. (Real angles also bend about tilted principal axes, a later topic.)'}],
eq:'\\[\\bar y=\\frac{\\sum A_i\\,\\bar y_i}{\\sum A_i}\\]\\[I_{xx}=\\sum\\left(\\frac{b_i h_i^3}{12}+A_i d_i^2\\right),\\quad d_i=\\bar y_i-\\bar y\\]\\[Z=\\frac{I}{y_{max}},\\qquad r=\\sqrt{I/A}\\]',
mis:['Leaving out a part’s own I (bh³/12) and keeping only A·d².','Measuring d from the bottom edge instead of from the centroid of the whole section.','Using bh³/12 with b and h swapped. h is always the dimension in the direction of bending, perpendicular to the axis.','Forgetting to treat a hole as negative area in both A and A·ȳ.','Taking y_max to the nearer fibre for a T-section. Check both faces; the far one gives the smaller Z.','Assuming the centroid of an angle lies inside the material.'],
try:['Switch I to T: Z top and Z bottom split apart.','Compare each flange’s own I with its A·d² in the table.','Make the flanges wider and thinner at about the same area.'],
reflect:['Why does area far from the axis matter so much more than area near it?','Where have you seen I-sections, and which way round were they used?'],
quiz:[
 ()=>{const b=ri(50,200,10),h=ri(100,400,20);return{q:`What is I about the centroidal axis of a ${b} mm wide × ${h} mm deep rectangle? Give the answer in ×10⁶ mm⁴.`,type:'num',ans:b*h**3/12/1e6,unit:'×10⁶ mm⁴',mis:[[h*b**3/12/1e6,'You swapped b and h. The dimension perpendicular to the bending axis, the depth h, is cubed.'],[b*h**3/3/1e6,'bh³/3 is about the base. About the centroid it is bh³/12.'],[b*h**3/1e6,'You left out the 1/12.']],why:`I = bh³/12 = ${b} × ${h}³ / 12 = ${fmt(b*h**3/12/1e6)} × 10⁶ mm⁴.`}},
 ()=>{const B=ri(100,200,10),tf=ri(10,30,5),tw=ri(10,20,2),H=ri(150,300,10),A1=B*tf,y1=H-tf/2,A2=tw*(H-tf),y2=(H-tf)/2,yb=(A1*y1+A2*y2)/(A1+A2);return{q:`A T-section has a ${B} × ${tf} mm flange on top of a ${tw} mm thick web. The total depth is ${H} mm. How far is the centroid from the bottom?`,type:'num',ans:yb,unit:'mm',mis:[[H/2,'The centroid is at mid-depth only for a symmetric shape. Here the flange pulls it up: take ȳ = ΣAy / ΣA.'],[(y1+y2)/2,'You averaged the two positions. Weight each by its area: ȳ = ΣAy / ΣA.']],why:`Flange: A = ${n0(A1)} mm² at ${fmt(y1)} mm. Web: A = ${n0(A2)} mm² at ${fmt(y2)} mm. ȳ = ΣAy/ΣA = ${fmt(yb)} mm.`}},
 ()=>{const I0=ri(1,10,1),A=ri(1000,5000,500),d=ri(50,150,10);return{q:`A part has its own I = ${I0} × 10⁶ mm⁴ and area ${n0(A)} mm². Its centroid is ${d} mm from the section’s neutral axis. What does it contribute to the total I? (×10⁶ mm⁴)`,type:'num',ans:I0+A*d*d/1e6,unit:'×10⁶ mm⁴',mis:[[I0,'You left out the A d² term, which is usually the bigger part.'],[A*d*d/1e6,'You left out the part’s own I₀.'],[I0+A*d/1e6,'The distance is squared: A d².']],why:`Parallel-axis theorem: I = I₀ + A d² = ${I0} + ${n0(A)} × ${d}² / 10⁶ = ${fmt(I0+A*d*d/1e6)} × 10⁶ mm⁴.`}},
 ()=>({q:'Why is an I-section efficient in bending?',type:'mc',o:['Most of its area sits far from the neutral axis','It has the largest possible area','Its web carries most of the bending stress','Its centroid is near the top'],a:0,diag:[null,'For the same area, an I-section beats a solid rectangle. It is where the area sits that counts.','The web sits near the neutral axis, where bending stress is small. It mainly carries shear.','A symmetric I-section has its centroid at mid-depth.'],why:'I grows with distance squared, so flanges far from the axis do most of the work. The web mainly carries shear.'})],
fig:()=>fig('sec',360)+`<p class="ft">Parallel-axis working (about the centroidal x–x axis)</p><div class="tbl" id="sectab"></div>`,
draw(v){
  const B=v.B,H=v.H,tw=Math.min(v.tw,B);let tf=v.tf,P;
  if(v.sh==='I'){tf=Math.min(tf,H/2-1);P=[['Top flange',0,H-tf,B,tf],['Web',(B-tw)/2,tf,tw,H-2*tf],['Bottom flange',0,0,B,tf]]}
  else if(v.sh==='T'){tf=Math.min(tf,H-1);P=[['Flange',0,H-tf,B,tf],['Web',(B-tw)/2,0,tw,H-tf]]}
  else if(v.sh==='C'){tf=Math.min(tf,H/2-1);P=[['Top flange',0,H-tf,B,tf],['Web',0,tf,tw,H-2*tf],['Bottom flange',0,0,B,tf]]}
  else{tf=Math.min(tf,H-1);P=[['Vertical leg',0,0,tw,H],['Horizontal leg',tw,0,B-tw,tf]]}
  P=P.filter(p=>p[3]>0&&p[4]>0).map(([n,x,y,w,h])=>({n,x,y,w,h,A:w*h,xc:x+w/2,yc:y+h/2,Io:w*h**3/12,Ioy:h*w**3/12}));
  const A=P.reduce((s,p)=>s+p.A,0),yb=P.reduce((s,p)=>s+p.A*p.yc,0)/A,xb=P.reduce((s,p)=>s+p.A*p.xc,0)/A;let Ix=0,Iy=0;
  P.forEach(p=>{p.d=p.yc-yb;p.Ad2=p.A*p.d**2;Ix+=p.Io+p.Ad2;Iy+=p.Ioy+p.A*(p.xc-xb)**2});
  const s=$('#sec'),W=s.clientWidth,Hs=s.clientHeight,sc=Math.min((W-170)/B,(Hs-80)/H),ox=(W-B*sc)/2+10,oy=(Hs+H*sc)/2+8;
  const X=x=>ox+x*sc,Y=y=>oy-y*sc;let g='';
  P.forEach((p,i)=>{g+=`<rect x="${X(p.x).toFixed(1)}" y="${Y(p.y+p.h).toFixed(1)}" width="${(p.w*sc).toFixed(1)}" height="${(p.h*sc).toFixed(1)}" style="fill:var(--blue);fill-opacity:${i%2?0.4:0.22};stroke:var(--ink);stroke-width:1.5"/>`;if(p.w*sc>18&&p.h*sc>16)g+=`<text class="k" x="${X(p.xc).toFixed(1)}" y="${(Y(p.yc)+5).toFixed(1)}" text-anchor="middle">${i+1}</text>`});
  g+=`<line x1="${X(0)-34}" x2="${X(B)+34}" y1="${Y(yb).toFixed(1)}" y2="${Y(yb).toFixed(1)}" style="stroke:var(--amber);stroke-width:2;stroke-dasharray:8 5"/><text class="k" x="${X(B)+38}" y="${(Y(yb)+5).toFixed(1)}">x</text>`;
  g+=`<line x1="${X(xb).toFixed(1)}" x2="${X(xb).toFixed(1)}" y1="${Y(H)-26}" y2="${Y(0)+24}" style="stroke:var(--amber);stroke-width:1.5;stroke-dasharray:4 5"/><text class="k" x="${X(xb).toFixed(1)}" y="${Y(H)-32}" text-anchor="middle">y</text>`;
  g+=`<circle cx="${X(xb).toFixed(1)}" cy="${Y(yb).toFixed(1)}" r="6" style="fill:var(--amber);stroke:var(--bg);stroke-width:2"/><text class="k" x="${(X(xb)+10).toFixed(1)}" y="${(Y(yb)-9).toFixed(1)}">G</text>`;
  const dx=X(0)-22;g+=`<line x1="${dx}" x2="${dx}" y1="${Y(0)}" y2="${Y(yb).toFixed(1)}" style="stroke:var(--ink)"/><line x1="${dx-5}" x2="${dx+5}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--ink)"/><text class="k" x="${dx-6}" y="${((Y(0)+Y(yb))/2+5).toFixed(1)}" text-anchor="end">ȳ = ${fmt(yb)}</text>`;
  g+=`<text x="${(X(B/2)).toFixed(1)}" y="${Y(H)-10}" text-anchor="middle">B = ${fmt(B)}</text><text x="${X(B)+12}" y="${(Y(H/2)+28).toFixed(1)}">H = ${fmt(H)}</text>`;
  s.innerHTML=g;
  $('#sectab').innerHTML=`<table><thead><tr><th>Part</th><th>b × h (mm)</th><th>A (mm²)</th><th>ȳᵢ (mm)</th><th>A·ȳᵢ (mm³)</th><th>Own I (mm⁴)</th><th>A·d² (mm⁴)</th></tr></thead><tbody>${P.map((p,i)=>`<tr><td>${i+1}. ${p.n}</td><td>${fmt(p.w)} × ${fmt(p.h)}</td><td>${n0(p.A)}</td><td>${fmt(p.yc)}</td><td>${n0(p.A*p.yc)}</td><td>${n0(p.Io)}</td><td>${n0(p.Ad2)}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td></td><td>${n0(A)}</td><td>ȳ = ${fmt(yb)}</td><td>${n0(A*yb)}</td><td colspan="2">Iₓₓ = ${n0(Ix)}</td></tr></tfoot></table>`;
  return{ro:[['Iₓₓ about centroid',fmt(Ix/1e6),'× 10⁶ mm⁴',1],['Area A',n0(A),'mm²'],['ȳ from bottom',fmt(yb),'mm'],['x̄ from left',fmt(xb),'mm'],['Iᵧᵧ about centroid',fmt(Iy/1e6),'× 10⁶ mm⁴'],['Z top = I / (H − ȳ)',fmt(Ix/(H-yb)/1e3),'× 10³ mm³'],['Z bottom = I / ȳ',fmt(Ix/yb/1e3),'× 10³ mm³'],['Radius of gyration rₓ',fmt(Math.sqrt(Ix/A)),'mm']]}
}});
}
