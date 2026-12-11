/* New Engineering Mechanics chapters: free-body diagrams, frames & machines, virtual work, kinematics, work-energy-impulse */
{
const {$,D2R,reduce,fmt,arrow,tip,hatch,arc,chart,fig,ri,pick,add,zig}=FB;const CH=FB.CH=FB.CH||{};
const panels=(W,H)=>{const wide=W>=560;return{wide,pw:wide?W/2:W,ph:wide?H:H/2,o2:wide?[W/2,0]:[0,H/2]}};
const divider=(W,H,P)=>P.wide?`<line x1="${P.pw}" x2="${P.pw}" y1="14" y2="${H-14}" class="gl"/>`:`<line x1="14" x2="${W-14}" y1="${P.ph}" y2="${P.ph}" class="gl"/>`;

/* ---------- Free-body diagrams: the ladder ---------- */
add({id:'fbd',s:'em',t:'Free-body diagrams',short:'Isolate the body, replace every contact with a force.',
lede:'A ladder against a smooth wall, with someone climbing it. Draw it free of everything it touches and the forces tell you whether it slips.',
c:[{id:'L',l:'Ladder length L',min:2,max:8,st:0.1,v:5,u:'m'},{id:'th',l:'Angle to the floor θ',min:30,max:80,st:0.5,v:60,u:'°'},{id:'W',l:'Ladder weight',min:50,max:1000,st:10,v:200,u:'N'},{id:'Wp',l:'Person’s weight',min:0,max:1000,st:10,v:700,u:'N'},{id:'s',l:'Person’s position up the ladder',min:0,max:100,st:1,v:50,u:'%'},{id:'mu',l:'Floor friction μ',min:0,max:1,st:0.01,v:0.3,u:''}],
predict:{q:"You lean a ladder against a smooth wall and start climbing. As you climb higher, the ladder is…",o:["more likely to slip","less likely to slip","just as likely to slip","never going to slip against a wall"],a:0,why:"Higher up, your weight has more leverage about the ladder’s foot, so the wall pushes the top harder and the floor has to grip the foot harder to stop it sliding out. That is why ladders tend to slip when you are near the top."},
eq:'\\[N_A=W+W_p,\\qquad F_A=N_B\\]\\[N_B=\\left(\\tfrac{W}{2}+W_p\\,s\\right)\\cot\\theta\\]\\[\\text{safe if } F_A\\le\\mu N_A\\]',
mis:['Drawing forces the body exerts on its surroundings instead of the forces acting on it.','Forgetting a reaction, or giving a smooth surface a friction force.'],
try:['Find the angle at which the ladder just slips with the person at the top.','Set μ = 0: no angle is safe. Why?','Move the person to the foot of the ladder and compare the friction needed.'],
reflect:['Describe, step by step, how you would draw the free-body diagram of a bicycle standing on its stand.','Why does taking moments about the foot of the ladder make the problem so much easier?'],
quiz:[
 ()=>{const W=ri(100,400,50),t=pick([50,60,70]);return{q:`A uniform ${W} N ladder leans against a smooth wall at ${t}° to the floor, with nobody on it. What horizontal force does the wall exert?`,type:'num',ans:W/2/Math.tan(t*D2R),unit:'N',why:`Moments about the foot: N_B L sin θ = W (L/2) cos θ, so N_B = (W/2) cot θ = ${fmt(W/2/Math.tan(t*D2R))} N.`}},
 ()=>({q:'In 2D, a pin support provides…',type:'mc',o:['two force components','one force perpendicular to the surface','two forces and a moment','no reaction'],a:0,why:'A pin stops movement in x and y but lets the body rotate, so it gives two force components and no moment.'}),
 ()=>({q:'A fixed (built-in) support in 2D provides…',type:'mc',o:['two forces and a moment','two forces only','one force only','a moment only'],a:0,why:'It stops movement in both directions and rotation: three reactions.'}),
 ()=>{const P=ri(10,60,5),L=ri(4,10,1),a=ri(1,L-1,1);return{q:`A beam of span ${L} m on a pin (left) and a roller (right) carries ${P} kN at ${a} m from the pin. What is the roller reaction?`,type:'num',ans:P*a/L,unit:'kN',why:`Moments about the pin: R × ${L} = ${P} × ${a}, so R = ${fmt(P*a/L)} kN.`}}],
fig:()=>fig('lad',380)+`<p class="cap">Left: the real situation. Right: the ladder alone, with every force acting on it: weights in coral, the floor normal in dark ink, friction in amber and the wall reaction in blue.</p>`,
draw(v){
  const t=v.th*D2R,s=v.s/100,NA=v.W+v.Wp,NB=(v.W/2+v.Wp*s)/Math.tan(t),FA=NB,avail=v.mu*NA,safe=FA<=avail+1e-9,tmin=Math.atan((v.W/2+v.Wp*s)/Math.max(v.mu*NA,1e-9))/D2R;
  const sv=$('#lad'),W=sv.clientWidth,H=sv.clientHeight,P=panels(W,H);let g=divider(W,H,P);
  const lay=(ox,oy,pw,ph)=>{const k=Math.min((pw-120)/(v.L*Math.cos(t)+0.6),(ph-110)/(v.L*Math.sin(t))),wx=ox+60,fy=oy+ph-36;return{k,wx,fy,A:[wx+v.L*Math.cos(t)*k,fy],B:[wx,fy-v.L*Math.sin(t)*k]}};
  const l1=lay(0,0,P.pw,P.ph);
  g+=`<text class="k" x="16" y="24">The situation</text>`+hatch(l1.wx-16,l1.fy-v.L*Math.sin(t)*l1.k-30,16,v.L*Math.sin(t)*l1.k+30)+`<line x1="${l1.wx-16}" x2="${P.pw-16}" y1="${l1.fy}" y2="${l1.fy}" style="stroke:var(--ink);stroke-width:2"/>`;
  g+=`<line x1="${l1.A[0]}" y1="${l1.A[1]}" x2="${l1.B[0]}" y2="${l1.B[1]}" style="stroke:var(--amber);stroke-width:7;stroke-linecap:round"/>`;
  for(let r=1;r<8;r++){const q=r/8,x=l1.A[0]+(l1.B[0]-l1.A[0])*q,y=l1.A[1]+(l1.B[1]-l1.A[1])*q;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" style="fill:var(--bg)"/>`}
  if(v.Wp>0){const px=l1.A[0]+(l1.B[0]-l1.A[0])*s,py=l1.A[1]+(l1.B[1]-l1.A[1])*s;g+=`<line x1="${px+4}" y1="${py-4}" x2="${px+4}" y2="${py-34}" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/><circle cx="${px+4}" cy="${py-44}" r="8" style="fill:var(--ink)"/><line x1="${px+4}" y1="${py-26}" x2="${px-6}" y2="${py-18}" style="stroke:var(--ink);stroke-width:3"/>`}
  const [ox,oy]=P.o2,l2=lay(ox,oy,P.pw,P.ph),kf=Math.min(80,P.ph*0.28)/Math.max(NA,NB,v.W,v.Wp,1);
  g+=`<text class="k" x="${ox+16}" y="${oy+24}">Free-body diagram of the ladder</text><line x1="${l2.A[0]}" y1="${l2.A[1]}" x2="${l2.B[0]}" y2="${l2.B[1]}" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/>`;
  const M=[(l2.A[0]+l2.B[0])/2,(l2.A[1]+l2.B[1])/2];g+=arrow(M[0],M[1],M[0],M[1]+v.W*kf,'var(--red)',3)+`<text class="k" x="${M[0]+8}" y="${M[1]+v.W*kf}" >W</text>`;
  if(v.Wp>0){const p=[l2.A[0]+(l2.B[0]-l2.A[0])*s,l2.A[1]+(l2.B[1]-l2.A[1])*s];g+=arrow(p[0],p[1],p[0],p[1]+v.Wp*kf,'var(--red)',3)+`<text class="k" x="${p[0]-8}" y="${p[1]+v.Wp*kf}" text-anchor="end">Wₚ</text>`}
  g+=arrow(l2.A[0],l2.A[1]+NA*kf,l2.A[0],l2.A[1],'var(--ink)',3)+`<text class="k" x="${l2.A[0]-8}" y="${l2.A[1]+Math.min(NA*kf,40)*0.7+4}" text-anchor="end">N<tspan dy="4" style="font-size:.75em">A</tspan></text>`;
  g+=arrow(l2.A[0]+FA*kf,l2.A[1],l2.A[0],l2.A[1],'var(--amber)',3.5)+`<text class="k" x="${l2.A[0]+Math.max(FA*kf,24)/2+4}" y="${l2.A[1]-9}" text-anchor="middle" style="fill:${safe?'var(--ink)':'var(--red)'}">F<tspan dy="4" style="font-size:.75em">A</tspan></text>`;
  g+=arrow(l2.B[0],l2.B[1],l2.B[0]+NB*kf,l2.B[1],'var(--blue)',3.5)+`<text class="k" x="${l2.B[0]+NB*kf+6}" y="${l2.B[1]+5}">N<tspan dy="4" style="font-size:.75em">B</tspan></text>`;
  if(!safe)g+=`<text class="k" x="${ox+16}" y="${oy+44}" style="fill:var(--red)">Slips: needs ${fmt(FA)} N of friction, only ${fmt(avail)} N available</text>`;
  sv.innerHTML=g;
  return{ro:[['Verdict',safe?'Safe: friction is enough':'Slips: not enough friction','',1],['Floor normal N_A',fmt(NA),'N'],['Wall reaction N_B',fmt(NB),'N'],['Friction needed F_A',fmt(FA),'N'],['Friction available μN_A',fmt(avail),'N'],['Smallest safe angle',v.mu>0?fmt(tmin):'none','°']]}
}});
CH.fbd={hook:'Engineers never analyse the real object in one go. They draw it alone, cut free from everything it touches, with every force acting on it. Get the free-body diagram right and the maths almost writes itself.',
ch:[
 {h:'Isolate the body',set:{L:5,th:60,W:200,Wp:0,s:50,mu:0.3},b:'Choose one body: here, the ladder. Imagine the wall and floor vanishing. Wherever they touched the ladder, they pushed on it, so each contact becomes a force arrow on the diagram.'},
 {h:'Gravity acts at the centre of gravity',set:{},b:'The ladder’s weight acts at its midpoint, because it is uniform. Every body on Earth gets a weight arrow, pointing straight down.'},
 {h:'Every contact becomes a reaction',set:{},b:'<table class="kt"><tr><td>Smooth surface</td><td>normal force only</td></tr><tr><td>Rough surface</td><td>normal + friction</td></tr><tr><td>Cable or rope</td><td>tension, along the cable</td></tr><tr><td>Pin</td><td>two force components</td></tr><tr><td>Roller</td><td>one force, perpendicular to the surface</td></tr><tr><td>Fixed support</td><td>two forces + a moment</td></tr></table>The wall is smooth, so it pushes straight out. The floor is rough, so it pushes up and sideways.',key:'Each kind of support gives a fixed set of reactions. Learn the table.'},
 {h:'Count unknowns and equations',set:{Wp:700},b:'In 2D you get three equations: ΣF<sub>x</sub> = 0, ΣF<sub>y</sub> = 0, ΣM = 0. The ladder has three unknowns (N<sub>A</sub>, F<sub>A</sub>, N<sub>B</sub>), so it can be solved. More unknowns than equations means statics alone isn’t enough.'},
 {h:'Pick the moment point wisely',set:{},b:'Take moments about the foot A. Both N<sub>A</sub> and F<sub>A</sub> pass through it and vanish from the equation, leaving one equation for N<sub>B</sub>. Then horizontal balance gives F<sub>A</sub> = N<sub>B</sub>.',eq:'N_B\\,L\\sin\\theta=W\\tfrac{L}{2}\\cos\\theta+W_p\\,sL\\cos\\theta'},
 {h:'Climbing changes everything',set:{s:90},b:'Move the person up. Their weight now has a long moment arm about A, the wall pushes harder, and the floor must supply more friction to stop the foot sliding out.'},
 {h:'Assume, solve, then check',set:{th:50},b:'Friction is solved by assuming equilibrium, then checked against its limit μN. If the friction needed exceeds what is available, the assumption fails: the ladder slips.',key:'Solve assuming it holds; then check the friction it needed.'}],
ex:[
 {h:'Is the ladder safe?',set:{L:5,th:60,W:200,Wp:700,s:50,mu:0.3},q:'A 5 m, 200 N ladder leans at 60° on a smooth wall, with μ = 0.3 at the floor. A 700 N person stands halfway up. Is it safe?',steps:['\\(N_A = 200+700 = 900\\) N.','Moments about A: \\(N_B = (100 + 350)\\cot60^\\circ = 259.8\\) N, so \\(F_A = 259.8\\) N.','Available: \\(0.3\\times900 = 270\\) N > 259.8 N. Safe, just.']},
 {h:'Near the top',set:{L:5,th:60,W:200,Wp:700,s:90,mu:0.3},q:'The person climbs to 90% of the ladder. Is it still safe? If not, what angle is needed?',steps:['\\(N_B = (100 + 630)\\cot60^\\circ = 421.5\\) N. More than 270 N, so it slips.','For no slip: \\(\\tan\\theta \\ge (100+630)/(0.3\\times900) = 2.70\\).','\\(\\theta \\ge 69.7^\\circ\\). Ladder labels recommend about 75° for good reason.']}]};

/* ---------- Frames & machines: wall bracket ---------- */
add({id:'frames',s:'em',t:'Frames & machines',short:'Multi-force members, dismembering a frame, mechanical advantage.',
lede:'A shelf bracket: a beam pinned to the wall, held up by an inclined strut. Take it apart, member by member, to find the force in every pin.',
c:[{id:'L',l:'Beam length L',min:1,max:4,st:0.1,v:3,u:'m'},{id:'a',l:'Load position',min:0,max:100,st:1,v:100,u:'% of L'},{id:'c',l:'Strut attachment',min:20,max:100,st:1,v:70,u:'% of L'},{id:'hD',l:'Strut base below the beam',min:0.5,max:3,st:0.05,v:1.5,u:'m'},{id:'P',l:'Load P',min:0,max:50,st:0.5,v:10,u:'kN'}],
predict:{q:"A wall shelf is held up by a slanted brace underneath. If you fix the brace’s foot lower down the wall, making it steeper, the brace has to push…",o:["less hard","harder","just as hard","the other way, pulling instead"],a:0,why:"A steeper brace points more directly at the job of holding the shelf up, and it has more leverage about the wall. So it can do the same job with less force."},
eq:'\\[F_{strut}=\\frac{P\\,a\\,\\ell}{c\\,h_D}\\quad(\\ell=\\sqrt{c^2+h_D^2})\\]\\[A_x=\\frac{P\\,a}{h_D},\\qquad MA=\\frac{F_{out}}{F_{in}}=\\frac{a}{b}\\]',
mis:['Treating a multi-force member as a two-force member.','Forgetting Newton’s third law at a shared pin: equal and opposite forces on the two members.'],
try:['Move the load inward and watch the strut force fall.','Attach the strut at the load point.','Find the strut height where the pin force at A is smallest.'],
reflect:['Pick a machine you used today (scissors, a stapler, a door handle). Where are its pivot, input and output?','Why is it worth identifying two-force members before anything else?'],
quiz:[
 ()=>{const P=ri(5,30,5),a=ri(1,3,0.5),h=ri(1,2,0.5);return{q:`A bracket beam is pinned to a wall at A and carries ${P} kN at ${a} m from the wall. The strut meets the wall ${h} m below A. What horizontal force does the pin at A carry?`,type:'num',ans:P*a/h,unit:'kN',why:`Moments about the strut’s base D: A_x × ${h} = ${P} × ${a}, so A_x = ${fmt(P*a/h)} kN (pulling the beam toward the wall).`}},
 ()=>{const F=ri(50,200,10),a=ri(60,120,10),b=ri(10,30,5);return{q:`You squeeze pliers with ${F} N, ${a} mm from the pivot. The jaws grip ${b} mm from the pivot. What is the gripping force?`,type:'num',ans:F*a/b,unit:'N',why:`Moments about the pivot: F_out × ${b} = ${F} × ${a}, so F_out = ${fmt(F*a/b)} N (MA = ${fmt(a/b)}).`}},
 ()=>({q:'A member pinned only at its two ends, with no load between them, carries a force…',type:'mc',o:['along the line joining the two pins','perpendicular to the member','in any direction','only as a moment'],a:0,why:'Two forces can only balance if they are equal, opposite and collinear, so they act along the line joining the pins.'}),
 ()=>({q:'What makes a structure a frame rather than a truss?',type:'mc',o:['At least one member carries more than two forces and bends','It has more than ten members','Its joints are welded','It carries moving loads'],a:0,why:'Frames contain multi-force members, which carry shear and bending as well as axial force.'})],
fig:()=>fig('frm',380)+`<p class="cap">Left: the bracket. Right: the beam taken out, with the strut force (red if compression) and the pin reactions at A (amber).</p>`,
draw(v){
  const a=v.a/100*v.L,c=v.c/100*v.L,ell=Math.hypot(c,v.hD),F=c>1e-6?v.P*a*ell/(c*v.hD):0,Ax=-F*c/ell,Ay=v.P-F*v.hD/ell;
  const sv=$('#frm'),W=sv.clientWidth,H=sv.clientHeight,P=panels(W,H);let g=divider(W,H,P);
  const lay=(ox,oy,pw,ph)=>{const k=Math.min((pw-130)/v.L,(ph-124)/v.hD),wx=ox+80,ay=oy+84;return{k,wx,ay,X:x=>wx+x*k,D:[wx,ay+v.hD*k]}};
  const l=lay(0,0,P.pw,P.ph);
  g+=`<text class="k" x="16" y="24">The bracket</text>`+hatch(l.wx-16,l.ay-24,16,v.hD*l.k+48);
  g+=`<line x1="${l.wx}" y1="${l.ay}" x2="${l.X(v.L)}" y2="${l.ay}" style="stroke:var(--blue);stroke-width:9;stroke-linecap:round"/><line x1="${l.D[0]}" y1="${l.D[1]}" x2="${l.X(c)}" y2="${l.ay}" style="stroke:var(--teal);stroke-width:7;stroke-linecap:round"/>`;
  [[l.wx,l.ay,'A'],[l.D[0],l.D[1],'D'],[l.X(c),l.ay,'C']].forEach(([x,y,n])=>{g+=`<circle cx="${x}" cy="${y}" r="6" style="fill:var(--bg);stroke:var(--ink);stroke-width:2"/><text class="k" x="${x+10}" y="${y+(n==='C'?20:-8)}">${n}</text>`});
  if(v.P>0)g+=arrow(l.X(a),l.ay-58,l.X(a),l.ay-8,'var(--red)',3.5,12)+`<text class="k" x="${l.X(a)-8}" y="${l.ay-44}" text-anchor="end">P</text>`;
  g+=`<text x="${(l.D[0]+l.X(c))/2+10}" y="${(l.D[1]+l.ay)/2+14}">strut (two-force member)</text><text x="${l.X(v.L/2)}" y="${l.ay+24}" text-anchor="middle">beam (multi-force member)</text>`;
  const [ox,oy]=P.o2,r=lay(ox,oy,P.pw,P.ph),kf=Math.min(70,P.ph*0.25)/Math.max(Math.abs(F),Math.abs(Ax),Math.abs(Ay),v.P,1);
  g+=`<text class="k" x="${ox+16}" y="${oy+24}">Beam on its own</text><line x1="${r.wx}" y1="${r.ay}" x2="${r.X(v.L)}" y2="${r.ay}" style="stroke:var(--blue);stroke-width:9;stroke-linecap:round"/>`;
  if(v.P>0)g+=arrow(r.X(a),r.ay-52,r.X(a),r.ay-8,'var(--red)',3,12)+`<text class="k" x="${r.X(a)-8}" y="${r.ay-38}" text-anchor="end">P</text>`;
  const ux=c/ell,uy=v.hD/ell,Cx=r.X(c),Cy=r.ay;if(F>0)g+=arrow(Cx-ux*F*kf,Cy+uy*F*kf,Cx,Cy+6,'var(--red)',3.5,12)+`<text class="k" x="${Cx-ux*F*kf-6}" y="${Cy+uy*F*kf+16}" text-anchor="end">${fmt(F)} kN</text>`;
  if(Math.abs(Ax)>1e-6)g+=arrow(r.wx+Math.abs(Ax)*kf,r.ay+16,r.wx,r.ay+16,'var(--amber)',3)+`<text class="k" x="${r.wx+Math.abs(Ax)*kf/2}" y="${r.ay+36}" text-anchor="middle">Aₓ ${fmt(Math.abs(Ax))}</text>`;
  if(Math.abs(Ay)>1e-6)g+=(Ay>0?arrow(r.wx-14,r.ay+Ay*kf,r.wx-14,r.ay,'var(--amber)',3):arrow(r.wx-14,r.ay,r.wx-14,r.ay-Ay*kf,'var(--amber)',3))+`<text class="k" x="${r.wx-22}" y="${r.ay+Math.abs(Ay)*kf/2+5}" text-anchor="end">Aᵧ ${fmt(Math.abs(Ay))}</text>`;
  sv.innerHTML=g;
  return{ro:[['Strut force',`${fmt(F)} kN compression`,'',1],['Pin A, horizontal',`${fmt(Math.abs(Ax))} kN toward wall`,''],['Pin A, vertical',`${fmt(Math.abs(Ay))} kN ${Ay>=0?'up':'down'}`,''],['Resultant pin force at A',fmt(Math.hypot(Ax,Ay)),'kN'],['Strut angle',fmt(Math.atan2(v.hD,c)/D2R),'°']]}
}});
CH.frames={hook:'Shelf brackets, excavator arms, pliers and bicycle brakes: when some members carry loads along their length and bend as well, you have a frame or a machine.',
ch:[
 {h:'Trusses, frames and machines',set:{L:3,a:100,c:70,hD:1.5,P:10},b:'In a truss every member is a two-force member. A <b>frame</b> has at least one multi-force member: the beam here carries forces at A, C and B, so it bends. A <b>machine</b> is a frame with moving parts that turns an input force into an output force.'},
 {h:'Spot two-force members first',set:{},b:'The strut is pinned at both ends and loaded nowhere else, so its force acts along the line D–C. That reduces its unknowns from four to one: just the size of the force.',key:'Find the two-force members first; they simplify everything else.'},
 {h:'Take the frame apart',set:{},b:'Draw a free-body diagram of each member separately. At a shared pin, the force on one member is equal and opposite to the force on the other (Newton’s third law). Then solve member by member.'},
 {h:'Solve the beam',set:{},b:'Take moments about A for the beam alone. Only the strut force and the load have moments, so one equation gives the strut force. Force balance then gives both components at A.',eq:'F\\,\\frac{h_D}{\\ell}\\,c = P\\,a'},
 {h:'A steeper strut works less',set:{hD:3},b:'Move the strut base lower. Its force drops, because more of it points upward where it is needed and its lever arm about A grows.'},
 {h:'Attach the strut under the load',set:{hD:1.5,c:100},b:'With the strut directly under the load, the beam no longer acts as a lever beyond C. The strut force falls and so does the bending in the beam.'},
 {h:'Machines and mechanical advantage',set:{c:70},b:'For pliers, take moments about the pivot. A handle force a long way out produces a much bigger jaw force close in. The ratio is the <b>mechanical advantage</b>.',eq:'MA=\\frac{F_{out}}{F_{in}}=\\frac{a}{b}'}],
ex:[
 {h:'Forces in the bracket',set:{L:3,a:100,c:70,hD:1.5,P:10},q:'A 3 m beam is pinned at A with 10 kN at its tip. The strut joins at C (2.1 m from A) and meets the wall 1.5 m below A. Find the strut force and the pin reaction at A.',steps:['Strut length \\(\\ell = \\sqrt{2.1^2+1.5^2} = 2.581\\) m.','Moments about A: \\(F\\times(1.5/2.581)\\times2.1 = 10\\times3\\), so \\(F = 24.6\\) kN compression.','\\(A_x = F\\times2.1/2.581 = 20.0\\) kN toward the wall. (Check: \\(Pa/h_D = 30/1.5\\).)','\\(A_y = 10 - 24.6\\times1.5/2.581 = -4.29\\) kN, so the pin pulls the beam down.']},
 {h:'Pliers',set:{},q:'You squeeze pliers with 100 N, 90 mm from the pivot. The jaws are 20 mm from the pivot. Find the grip force.',steps:['Moments about the pivot: \\(F_{out}\\times20 = 100\\times90\\).','\\(F_{out} = 450\\) N.','Mechanical advantage \\(= 90/20 = 4.5\\).']}]};

/* ---------- Virtual work: two-bar linkage ---------- */
add({id:'virtual',s:'em',t:'Virtual work',short:'Equilibrium of mechanisms from tiny imagined movements.',
lede:'A two-bar linkage with a load on top and a slider at the foot. Imagine a tiny movement, add up the work, and the force needed falls out with no free-body diagrams.',
c:[{id:'th',l:'Angle θ',min:10,max:80,st:0.5,v:40,u:'°'},{id:'P',l:'Load P on the hinge',min:0,max:1000,st:10,v:500,u:'N'},{id:'L',l:'Bar length L',min:0.5,max:2,st:0.05,v:1,u:'m'},{id:'dth',l:'Virtual rotation δθ (shown)',min:1,max:10,st:0.5,v:5,u:'°'}],
predict:{q:"You are raising a car with a scissor jack. When is the handle hardest to turn?",o:["At the start, when the jack is nearly flat","Near the top, when it is almost fully raised","Halfway up","It feels the same the whole way"],a:0,why:"When the jack is nearly flat its arms push mostly sideways, so the screw needs a huge force to lift the car a little. As the arms stand up they lift more directly, and the handle gets lighter."},
eq:'\\[\\delta W=\\textstyle\\sum F\\cdot\\delta r=0\\]\\[y_B=L\\sin\\theta,\\quad x_C=2L\\cos\\theta\\]\\[Q=\\frac{P}{2}\\cot\\theta\\]',
mis:['Including internal forces or ideal-constraint reactions in δW. They do no work.','Using finite rather than infinitesimal displacements: δy = L cos θ δθ, with δθ in radians.'],
try:['Drop θ to 10° and watch Q climb.','At what angle does Q equal P?','Double P: Q doubles, but the geometry is unchanged.'],
reflect:['Explain in your own words why the pin reactions never appear in the virtual work equation.','Where else could virtual work save effort: a car jack, a crane, a robot arm?'],
quiz:[
 ()=>{const P=ri(100,1000,50),t=pick([20,30,40,50,60]);return{q:`In the two-bar linkage, P = ${P} N acts down on the hinge and θ = ${t}°. What horizontal force Q at the slider holds it?`,type:'num',ans:P/2/Math.tan(t*D2R),unit:'N',why:`Q = (P/2) cot θ = ${fmt(P/2)} × cot ${t}° = ${fmt(P/2/Math.tan(t*D2R))} N.`}},
 ()=>{const L=ri(0.5,2,0.25),t=pick([30,45,60]),d=pick([1,2,3]);return{q:`A point sits at y = L sin θ with L = ${L} m and θ = ${t}°. If θ grows by ${d}°, roughly how far does it rise (in mm)?`,type:'num',ans:L*Math.cos(t*D2R)*d*D2R*1000,unit:'mm',tol:0.03,why:`δy = L cos θ δθ = ${L} × cos ${t}° × ${fmt(d*D2R)} rad = ${fmt(L*Math.cos(t*D2R)*d*D2R*1000)} mm.`}},
 ()=>({q:'Which forces can be left out of a virtual work equation?',type:'mc',o:['Reactions at frictionless pins and smooth supports','Applied loads','Spring forces','Gravity'],a:0,why:'Ideal constraints do no work in any displacement allowed by the constraints, so their reactions drop out.'}),
 ()=>({q:'A virtual displacement is…',type:'mc',o:['an imagined, infinitesimal movement consistent with the constraints','the actual displacement under load','a large rigid-body rotation','a measured deflection'],a:0,why:'It is a thought experiment: small, allowed by the supports, and not caused by the loads.'})],
fig:()=>fig('vw',380)+`<p class="cap">Solid: the linkage. Dashed: the same linkage after a virtual rotation δθ (exaggerated). The bars at the bottom compare the work done by P and by Q. They always cancel at equilibrium.</p>`,
draw(v){
  const t=v.th*D2R,dt=v.dth*D2R,Q=v.P/2/Math.tan(t),dyB=v.L*Math.cos(t)*dt,dxC=-2*v.L*Math.sin(t)*dt,WP=-v.P*dyB,WQ=Q*2*v.L*Math.sin(t)*dt;
  const sv=$('#vw'),W=sv.clientWidth,H=sv.clientHeight,k=Math.min((W-120)/(2*v.L),(H-150)/(v.L)),ox=60,gy=H-110,X=x=>ox+x*k,Y=y=>gy-y*k;
  const pos=a=>({B:[v.L*Math.cos(a),v.L*Math.sin(a)],C:[2*v.L*Math.cos(a),0]});const p0=pos(t),p1=pos(t+dt);
  let g=`<line x1="20" x2="${W-20}" y1="${gy}" y2="${gy}" style="stroke:var(--ink);stroke-width:2"/>`;
  g+=`<polyline points="${X(0)},${Y(0)} ${X(p1.B[0])},${Y(p1.B[1])} ${X(p1.C[0])},${Y(0)}" style="fill:none;stroke:var(--mut);stroke-width:3;stroke-dasharray:6 5"/>`;
  g+=`<polyline points="${X(0)},${Y(0)} ${X(p0.B[0])},${Y(p0.B[1])} ${X(p0.C[0])},${Y(0)}" style="fill:none;stroke:var(--blue);stroke-width:8;stroke-linecap:round;stroke-linejoin:round"/>`;
  g+=`<polygon points="${X(0)},${Y(0)} ${X(0)-12},${Y(0)+20} ${X(0)+12},${Y(0)+20}" style="fill:var(--panel);stroke:var(--ink)"/><rect x="${X(p0.C[0])-16}" y="${Y(0)-10}" width="32" height="20" rx="4" style="fill:var(--panel);stroke:var(--ink)"/>`;
  [[X(0),Y(0),'A'],[X(p0.B[0]),Y(p0.B[1]),'B'],[X(p0.C[0]),Y(0),'C']].forEach(([x,y,n])=>{g+=`<circle cx="${x}" cy="${y}" r="6" style="fill:var(--bg);stroke:var(--ink);stroke-width:2"/><text class="k" x="${x+(n==='A'?-12:10)}" y="${y+(n==='B'?-12:-14)}" text-anchor="${n==='A'?'end':'start'}">${n}</text>`});
  const B=[X(p0.B[0]),Y(p0.B[1])];if(v.P>0)g+=arrow(B[0],B[1]-70,B[0],B[1]-10,'var(--red)',3.5,12)+`<text class="k" x="${B[0]+8}" y="${B[1]-56}">P</text>`;
  const C=[X(p0.C[0]),Y(0)];if(Q>0.5)g+=arrow(C[0]+80,C[1],C[0]+20,C[1],'var(--blue)',3.5,12)+`<text class="k" x="${C[0]+60}" y="${C[1]-12}">Q</text>`;
  g+=arrow(B[0]+16,B[1],B[0]+16,Y(p1.B[1]),'var(--amber)',2.5,8)+`<text x="${B[0]+22}" y="${(B[1]+Y(p1.B[1]))/2+4}" style="fill:var(--amber)">δy</text>`;
  g+=arrow(C[0],C[1]+24,X(p1.C[0]),C[1]+24,'var(--amber)',2.5,8)+`<text x="${Math.min(C[0],X(p1.C[0]))-6}" y="${C[1]+29}" text-anchor="end" style="fill:var(--amber)">δx</text>`;
  const mx=Math.max(Math.abs(WP),Math.abs(WQ),1e-9),bw=Math.min(180,W*0.3),by=H-30,bx=W/2;
  g+=`<line x1="${bx}" x2="${bx}" y1="${by-26}" y2="${by+18}" style="stroke:var(--ink)"/><rect x="${bx-bw*Math.abs(WP)/mx}" y="${by-22}" width="${bw*Math.abs(WP)/mx}" height="14" style="fill:var(--red)"/><rect x="${bx}" y="${by-2}" width="${bw*Math.abs(WQ)/mx}" height="14" style="fill:var(--blue)"/><text x="${bx-bw*Math.abs(WP)/mx-8}" y="${by-11}" text-anchor="end">work by P</text><text x="${bx+bw*Math.abs(WQ)/mx+8}" y="${by+10}">work by Q</text>`;
  sv.innerHTML=g;
  return{ro:[['Force Q to hold it',fmt(Q),'N',1],['Q / P',fmt(Q/Math.max(v.P,1e-9)),''],['δy at B',fmt(dyB*1000),'mm'],['δx at C',fmt(dxC*1000),'mm'],['Work by P',fmt(WP),'J'],['Work by Q',fmt(WQ),'J']],note:'Total virtual work = 0 at equilibrium.'}
}});
CH.virtual={hook:'Some mechanisms have so many parts that drawing every free-body diagram is painful. Virtual work skips the internal forces entirely: imagine a tiny movement, add up the work, and set it to zero.',
ch:[
 {h:'Work done by a force',set:{th:40,P:500,L:1,dth:5},b:'A force does work when its point of application moves along it: force times displacement in its own direction. Moving against it gives negative work.',eq:'\\delta W = \\mathbf F\\cdot\\delta\\mathbf r = F\\,\\delta r\\cos\\alpha'},
 {h:'A virtual displacement',set:{},b:'Imagine nudging the mechanism by a tiny rotation δθ: the dashed shape. It doesn’t really happen. It only has to be small and allowed by the supports (A stays put, C stays on the ground).'},
 {h:'The principle of virtual work',set:{},b:'A system is in equilibrium if, and only if, the total work done by all active forces is zero for every virtual displacement. One equation per degree of freedom: this linkage has one (θ), so one equation is enough.',eq:'\\delta W = \\textstyle\\sum \\mathbf F_i\\cdot\\delta\\mathbf r_i = 0',key:'One equation per degree of freedom, and no reactions.'},
 {h:'Reactions drop out',set:{},b:'The pin at A doesn’t move, so its reaction does no work. The smooth slider at C moves sideways while its reaction acts vertically: no work. The internal forces in rigid bars cancel in pairs. Only the load and the applied force remain.'},
 {h:'Geometry first, then differentiate',set:{},b:'Write the positions of the loaded points in terms of θ, then differentiate to get their virtual movements.',eq:'y_B=L\\sin\\theta\\Rightarrow\\delta y_B=L\\cos\\theta\\,\\delta\\theta,\\qquad x_C=2L\\cos\\theta\\Rightarrow\\delta x_C=-2L\\sin\\theta\\,\\delta\\theta'},
 {h:'Solve for Q',set:{},b:'Work by P (down) as B rises: −P δy<sub>B</sub>. Work by Q (pointing toward A) as C moves in: +Q·2L sin θ δθ. Setting the sum to zero gives Q directly.',eq:'-P L\\cos\\theta\\,\\delta\\theta+Q\\,2L\\sin\\theta\\,\\delta\\theta=0\\ \\Rightarrow\\ Q=\\frac{P}{2}\\cot\\theta'},
 {h:'Scissor jacks and toggle clamps',set:{th:12},b:'Near flat, cot θ is enormous, so you need a large Q to lift. That’s why a scissor jack is stiff to start and easy at the top. Flip the idea round and a small push near flat produces a huge clamping force: a toggle clamp.'}],
ex:[
 {h:'Holding the linkage',set:{th:40,P:500,L:1,dth:5},q:'P = 500 N acts down on the hinge B and θ = 40°. What horizontal force Q at C holds the linkage?',steps:['From virtual work, \\(Q = (P/2)\\cot\\theta\\).','\\(Q = 250\\times\\cot40^\\circ = 250\\times1.192 = 298\\) N.','Check the work bars in the figure: equal and opposite.']},
 {h:'Scissor jack effort',set:{th:15,P:500,L:1,dth:5},q:'Compare the force Q at θ = 15° and at θ = 60° for P = 500 N.',steps:['At 15°: \\(Q = 250\\cot15^\\circ = 933\\) N.','At 60°: \\(Q = 250\\cot60^\\circ = 144\\) N.','More than six times harder near the bottom.']}]};

/* ---------- Kinematics: projectile ---------- */
add({id:'kinematics',s:'em',t:'Kinematics of particles',short:'Velocity, acceleration, projectiles and n–t components.',
lede:'Launch a projectile and freeze it at any moment. See its velocity split into components, gravity always pulling straight down, and the path it is bound to follow.',
c:[{id:'v0',l:'Launch speed v₀',min:5,max:50,st:0.5,v:20,u:'m/s'},{id:'ang',l:'Launch angle',min:0,max:85,st:0.5,v:45,u:'°'},{id:'h0',l:'Launch height',min:0,max:50,st:0.5,v:0,u:'m'},{id:'tp',l:'Moment in the flight',min:0,max:100,st:0.5,v:35,u:'%'}],
predict:{q:"You throw a ball high into the air. At the very top, for a split second, what is gravity doing to it?",o:["Still pulling it down just as hard","Nothing: the ball is weightless at the top","Pushing it sideways","Pulling it along its path"],a:0,why:"Gravity never switches off. At the top the ball stops rising for an instant, but gravity is still pulling it down exactly as hard, which is why it starts to fall."},
eq:'\\[x=v_0\\cos\\theta\\,t,\\qquad y=h_0+v_0\\sin\\theta\\,t-\\tfrac12gt^2\\]\\[R=\\frac{v_0^2\\sin2\\theta}{g},\\quad H=\\frac{v_0^2\\sin^2\\theta}{2g}\\ (h_0=0)\\]\\[a_n=\\frac{v^2}{\\rho},\\qquad a_t=\\frac{dv}{dt}\\]',
mis:['Setting acceleration to zero at the top. Only the vertical velocity is zero there.','Using R = v₀² sin 2θ / g when launching from a height. It assumes landing at launch level.'],
try:['Compare 30° and 60° at the same speed (no height).','Launch from 20 m: which angle gives the longest range now?','Watch the velocity arrow as the projectile passes the top.'],
reflect:['Why are the horizontal and vertical motions independent of each other?','A ball is thrown horizontally and another is dropped from the same height. Which lands first, and why?'],
quiz:[
 ()=>{const v=ri(10,40,2),a=pick([20,30,45,60]);return{q:`A ball is launched at ${v} m/s and ${a}° from level ground. What is its range? (g = 9.81 m/s²)`,type:'num',ans:v*v*Math.sin(2*a*D2R)/9.81,unit:'m',why:`R = v₀² sin 2θ / g = ${fmt(v*v*Math.sin(2*a*D2R)/9.81)} m.`}},
 ()=>{const v=ri(10,40,2),a=pick([30,45,60]);return{q:`A ball is launched at ${v} m/s and ${a}° from level ground. How long is it in the air?`,type:'num',ans:2*v*Math.sin(a*D2R)/9.81,unit:'s',why:`t = 2v₀ sin θ / g = ${fmt(2*v*Math.sin(a*D2R)/9.81)} s.`}},
 ()=>{const h=ri(5,45,5),v=ri(5,25,5);return{q:`A stone is thrown horizontally at ${v} m/s from a ${h} m cliff. How far from the base does it land?`,type:'num',ans:v*Math.sqrt(2*h/9.81),unit:'m',why:`Fall time t = √(2h/g) = ${fmt(Math.sqrt(2*h/9.81))} s, so x = v t = ${fmt(v*Math.sqrt(2*h/9.81))} m.`}},
 ()=>{const v=ri(10,40,2),a=pick([30,45,60]),vx=v*Math.cos(a*D2R);return{q:`A projectile launched at ${v} m/s and ${a}° passes the top of its path. What is the radius of curvature there?`,type:'num',ans:vx*vx/9.81,unit:'m',why:`At the top v = v₀ cos θ = ${fmt(vx)} m/s and a_n = g, so ρ = v²/g = ${fmt(vx*vx/9.81)} m.`}}],
fig:()=>fig('pj',400)+`<p class="cap">Blue: the velocity, with dashed components. Coral: gravity. Amber: the projectile now. The faint path is the complementary launch angle.</p>`,
draw(v){
  const g0=9.81,a=v.ang*D2R,vx=v.v0*Math.cos(a),vy0=v.v0*Math.sin(a),tf=(vy0+Math.sqrt(vy0*vy0+2*g0*v.h0))/g0,R=vx*tf,Hm=v.h0+vy0*vy0/(2*g0),t=v.tp/100*tf;
  const x=vx*t,y=v.h0+vy0*t-g0*t*t/2,vy=vy0-g0*t,sp=Math.hypot(vx,vy),rho=vx>1e-6?sp**3/(g0*vx):Infinity;
  const sv=$('#pj'),W=sv.clientWidth,H=sv.clientHeight,k=Math.min((W-110)/Math.max(R,1),(H-90)/Math.max(Hm,v.h0>0?0:vx*vx/(2*g0),1)),ox=50,gy=H-40,X=q=>ox+q*k,Y=q=>gy-q*k;
  let g=`<line x1="16" x2="${W-16}" y1="${gy}" y2="${gy}" style="stroke:var(--ink);stroke-width:2"/>`;
  if(v.h0>0)g+=`<rect x="${ox-30}" y="${Y(v.h0)}" width="30" height="${v.h0*k}" style="fill:var(--mut);fill-opacity:.25"/>`;
  if(v.h0<1e-6&&Math.abs(v.ang-45)>1){const a2=(90-v.ang)*D2R,vx2=v.v0*Math.cos(a2),vy2=v.v0*Math.sin(a2),t2=2*vy2/g0;let d='';for(let i=0;i<=60;i++){const tt=t2*i/60,px=vx2*tt,py=vy2*tt-g0*tt*tt/2;if(X(px)>W-10)break;d+=(i?'L':'M')+X(px).toFixed(1)+','+Y(py).toFixed(1)}g+=`<path d="${d}" style="fill:none;stroke:var(--mut);stroke-width:1.5;opacity:.5"/>`}
  let d1='',d2='';for(let i=0;i<=80;i++){const tt=tf*i/80,px=vx*tt,py=v.h0+vy0*tt-g0*tt*tt/2;(tt<=t?(d1+=(d1?'L':'M')+X(px).toFixed(1)+','+Y(py).toFixed(1)):(d2+=(d2?'L':'M')+X(px).toFixed(1)+','+Y(py).toFixed(1)))}
  const P0=[X(x),Y(y)];d2=`M${P0[0].toFixed(1)},${P0[1].toFixed(1)}`+d2.replace(/^M/,'L');
  g+=`<path d="${d2}" style="fill:none;stroke:var(--ink);stroke-width:2;stroke-dasharray:5 5;opacity:.6"/><path d="${d1}" style="fill:none;stroke:var(--teal);stroke-width:3"/>`;
  const tH=vy0/g0;if(tH>0&&tH<tf){g+=`<line x1="${X(vx*tH)}" x2="${X(vx*tH)}" y1="${Y(Hm)}" y2="${gy}" style="stroke:var(--mut);stroke-dasharray:3 4"/><text x="${X(vx*tH)+6}" y="${Y(Hm)-8}">H = ${fmt(Hm)} m</text>`}
  g+=`<text x="${X(R)}" y="${gy+20}" text-anchor="end">R = ${fmt(R)} m</text>`;
  const kv=Math.min(70,W*0.12)/Math.max(v.v0,1);
  g+=`<line x1="${P0[0]}" y1="${P0[1]}" x2="${P0[0]+vx*kv}" y2="${P0[1]}" style="stroke:var(--blue);stroke-dasharray:4 4;stroke-width:1.5"/><line x1="${P0[0]+vx*kv}" y1="${P0[1]}" x2="${P0[0]+vx*kv}" y2="${P0[1]-vy*kv}" style="stroke:var(--blue);stroke-dasharray:4 4;stroke-width:1.5"/>`;
  g+=arrow(P0[0],P0[1],P0[0]+vx*kv,P0[1]-vy*kv,'var(--blue)',3.5,12)+tip(P0[0],P0[1],P0[0]+vx*kv,P0[1]-vy*kv,'v',12)+arrow(P0[0],P0[1],P0[0],P0[1]+40,'var(--red)',3,10)+`<text class="k" x="${P0[0]-8}" y="${P0[1]+40}" text-anchor="end">g</text>`;
  g+=`<circle cx="${P0[0]}" cy="${P0[1]}" r="8" style="fill:var(--amber);stroke:var(--bg);stroke-width:2"/><text class="k" x="16" y="24">t = ${fmt(t)} s of ${fmt(tf)} s</text>`;
  sv.innerHTML=g;
  return{ro:[['Range R',fmt(R),'m',1],['Maximum height',fmt(Hm),'m'],['Time of flight',fmt(tf),'s'],['Speed now',fmt(sp),'m/s'],['vₓ, vᵧ now',`${fmt(vx)}, ${fmt(vy)}`,'m/s'],['Radius of curvature now',isFinite(rho)?fmt(rho):'∞','m']]}
}});
CH.kinematics={hook:'A cricket ball, a jet of water, a car on a bend. Kinematics describes how things move (position, velocity, acceleration) before dynamics asks why.',
ch:[
 {h:'Position, velocity, acceleration',set:{v0:20,ang:45,h0:0,tp:20},b:'Velocity is the rate of change of position. Acceleration is the rate of change of velocity. Both are vectors: the velocity arrow is always tangent to the path.',eq:'\\mathbf v=\\frac{d\\mathbf r}{dt},\\qquad \\mathbf a=\\frac{d\\mathbf v}{dt}'},
 {h:'Constant acceleration',set:{},b:'When acceleration is constant, as gravity is near the ground, integrating twice gives the familiar equations of motion. They apply separately in each direction.',eq:'v=u+at,\\qquad s=ut+\\tfrac12at^2,\\qquad v^2=u^2+2as'},
 {h:'Two motions in one',set:{tp:50},b:'Ignoring air drag, horizontal velocity never changes, and vertical velocity falls steadily at g. In the strobe picture below, a ball fired sideways stays level with a dropped one at every flash: its sideways speed has no effect on how fast it falls.',key:'Horizontal: constant velocity. Vertical: constant acceleration.'},
 {h:'The path is a parabola',set:{tp:75},b:'Eliminate t between x and y and you get a quadratic: every projectile follows a parabola.',eq:'y=x\\tan\\theta-\\frac{g\\,x^2}{2v_0^2\\cos^2\\theta}'},
 {h:'Range and height',set:{ang:30,tp:100},b:'From level ground, range depends on sin 2θ. It peaks at 45°, and complementary angles (30° and 60°) land at the same spot. The faint path shows the complementary launch.',eq:'R=\\frac{v_0^2\\sin2\\theta}{g},\\qquad H=\\frac{v_0^2\\sin^2\\theta}{2g}'},
 {h:'Normal and tangential components',set:{ang:45,tp:50},b:'Split acceleration along the path (tangential, changes speed) and toward the centre of curvature (normal, changes direction). At the top, all of g is normal, so ρ = v<sub>x</sub>²/g.',eq:'a_t=\\frac{dv}{dt},\\qquad a_n=\\frac{v^2}{\\rho}'},
 {h:'Launching from a height',set:{h0:20,ang:35,tp:60},b:'From a height, the ball gains extra flight time on the way down, so the best angle for maximum range drops below 45°. That’s why shot-putters release at around 37–40°.'}],
ex:[
 {h:'A 45° throw',set:{v0:20,ang:45,h0:0,tp:100},q:'A ball is thrown at 20 m/s and 45° from level ground. Find its range, maximum height and time of flight.',steps:['\\(R = 20^2\\sin90^\\circ/9.81 = 40.8\\) m.','\\(H = 20^2\\sin^2 45^\\circ/(2\\times9.81) = 10.2\\) m.','\\(t = 2\\times20\\sin45^\\circ/9.81 = 2.88\\) s.']},
 {h:'Off a cliff',set:{v0:15,ang:0,h0:20,tp:100},q:'A stone is thrown horizontally at 15 m/s from a 20 m cliff. Where does it land, and how fast is it going?',steps:['Fall time: \\(t = \\sqrt{2\\times20/9.81} = 2.02\\) s.','Distance: \\(x = 15\\times2.02 = 30.3\\) m.','Impact: \\(v_y = 9.81\\times2.02 = 19.8\\) m/s, so \\(v = \\sqrt{15^2+19.8^2} = 24.9\\) m/s.']}]};

/* ---------- Work, energy & impulse ---------- */
let EN={};
add({id:'energy',s:'em',t:'Work, energy & impulse',short:'Energy bookkeeping with friction, plus impulse and momentum.',
lede:'A spring launches a block up a rough ramp. Follow every joule from the spring into motion, height and heat. Then see how a short, sharp force changes momentum.',
c:[{id:'k',l:'Spring stiffness k',min:100,max:5000,st:50,v:1000,u:'N/m'},{id:'x',l:'Spring compression',min:0.05,max:0.5,st:0.01,v:0.2,u:'m'},{id:'m',l:'Block mass m',min:0.5,max:10,st:0.1,v:1,u:'kg'},{id:'th',l:'Ramp angle',min:0,max:60,st:0.5,v:30,u:'°'},{id:'mu',l:'Friction μk',min:0,max:0.6,st:0.01,v:0.1,u:''},{id:'sp',l:'Position along its travel',min:0,max:100,st:0.5,v:40,u:'%'},{id:'Fp',l:'Impulse: peak force',min:0,max:2000,st:10,v:500,u:'N'},{id:'dt',l:'Impulse: duration',min:1,max:100,st:1,v:20,u:'ms'}],
predict:{q:"A spring flicks a toy car up a rough ramp, and the car stops partway up. Where did the spring’s energy go?",o:["Some into height, some into heat","All of it into height","All of it into heat","It simply disappeared"],a:0,why:"Energy is never lost, only changed from one form to another. Some of it lifted the car, and friction turned the rest into heat. Only a perfectly smooth ramp would turn all of it into height."},
eq:'\\[\\textstyle\\sum W=\\Delta T,\\qquad T=\\tfrac12mv^2\\]\\[V_g=mgh,\\qquad V_e=\\tfrac12kx^2\\]\\[\\int F\\,dt=m\\,\\Delta v\\]',
mis:['Forgetting energy lost to friction, or including it twice.','Confusing impulse (force × time) with work (force × distance).'],
try:['Set μk = 0 and confirm the total stays the same.','Double the compression: how much further does it go?','Halve the impulse duration at the same peak force: what happens to Δv?'],
reflect:['Why can energy methods ignore the details of the path, while F = ma cannot?','Explain how an airbag reduces injury, using impulse.'],
quiz:[
 ()=>{const h=ri(1,20,1);return{q:`A ball is dropped from ${h} m. Ignoring air drag, how fast is it moving when it hits the ground?`,type:'num',ans:Math.sqrt(2*9.81*h),unit:'m/s',why:`mgh = ½mv², so v = √(2gh) = ${fmt(Math.sqrt(2*9.81*h))} m/s.`}},
 ()=>{const k=ri(200,3000,100),x=ri(0.05,0.3,0.05);return{q:`How much energy is stored in a spring of stiffness ${k} N/m compressed by ${x} m?`,type:'num',ans:0.5*k*x*x,unit:'J',why:`½kx² = 0.5 × ${k} × ${x}² = ${fmt(0.5*k*x*x)} J.`}},
 ()=>{const F=ri(100,2000,100),t=ri(5,50,5),m=ri(0.1,2,0.1);return{q:`A constant ${F} N force acts on a ${m} kg ball for ${t} ms. What change in velocity does it produce?`,type:'num',ans:F*t/1000/m,unit:'m/s',why:`Impulse F Δt = ${fmt(F*t/1000)} N·s, so Δv = ${fmt(F*t/1000)}/${m} = ${fmt(F*t/1000/m)} m/s.`}},
 ()=>{const F=ri(100,1000,50),v=ri(1,20,1);return{q:`A ${F} N tractive force moves a car at a steady ${v} m/s. What power is delivered?`,type:'num',ans:F*v/1000,unit:'kW',why:`P = F v = ${F} × ${v} = ${fmt(F*v/1000)} kW.`}}],
fig:()=>fig('en1',330)+`<p class="ft">Impulse: force over time</p>`+fig('en2',200)+`<p class="cap">The shaded area under the force–time curve is the impulse. It equals the change in momentum, m Δv, using the block’s mass.</p>`,
draw(v){
  const g0=9.81,t=v.th*D2R,Rr=v.m*g0*(Math.sin(t)+v.mu*Math.cos(t)),E0=0.5*v.k*v.x*v.x;let smax=E0/Math.max(Rr,1e-9);if(smax<v.x)smax=Math.max(0,2*v.x-2*Rr/v.k);
  const s=v.sp/100*smax,Ve=s<v.x?0.5*v.k*(v.x-s)**2:0,Vg=v.m*g0*s*Math.sin(t),Q=v.m*g0*v.mu*Math.cos(t)*s,T=Math.max(0,E0-Ve-Vg-Q),spd=Math.sqrt(2*T/v.m);
  const sv=$('#en1'),W=sv.clientWidth,H=sv.clientHeight,c=Math.cos(t),sn=Math.sin(t),bars=W>=560,aw=bars?W*0.58:W,L=Math.min((aw-80)/Math.max(c,0.2),(H-80)/Math.max(sn,0.05)),A=[40,H-34],C=[A[0]+L*c,A[1]-L*sn],u=[c,-sn],n=[-sn,-c];
  let g=`<polygon points="${A[0]},${A[1]} ${C[0].toFixed(1)},${A[1]} ${C[0].toFixed(1)},${C[1].toFixed(1)}" style="fill:var(--mut);fill-opacity:.15;stroke:var(--ink);stroke-width:1.5"/><line x1="12" x2="${aw-8}" y1="${A[1]}" y2="${A[1]}" class="ax"/>`;
  const pxm=(L*0.85)/Math.max(smax+v.x,1e-9),bs=Math.min(40,L*0.12),wall=[A[0]+u[0]*10,A[1]+u[1]*10];
  g+=`<line x1="${(wall[0]+n[0]*0).toFixed(1)}" y1="${wall[1].toFixed(1)}" x2="${(wall[0]+n[0]*bs*1.2).toFixed(1)}" y2="${(wall[1]+n[1]*bs*1.2).toFixed(1)}" style="stroke:var(--ink);stroke-width:4"/>`;
  const sLen=Math.max(6,(v.x-Math.min(s,v.x))*pxm+12),bpos=10+sLen+(s>v.x?(s-v.x)*pxm:0),Bc=[A[0]+u[0]*(bpos+bs/2)+n[0]*bs/2,A[1]+u[1]*(bpos+bs/2)+n[1]*bs/2];
  const sp0=[wall[0]+n[0]*bs/2,wall[1]+n[1]*bs/2],segs=10;let zd=`M${sp0[0].toFixed(1)},${sp0[1].toFixed(1)}`;for(let i=1;i<=segs;i++){const f=i/segs,o=(i<segs?(i%2?7:-7):0);zd+=`L${(sp0[0]+u[0]*sLen*f+n[0]*o).toFixed(1)},${(sp0[1]+u[1]*sLen*f+n[1]*o).toFixed(1)}`}
  g+=`<path d="${zd}" style="fill:none;stroke:var(--ink);stroke-width:2"/>`;
  const cr=(p,q)=>[Bc[0]+u[0]*p*bs/2+n[0]*q*bs/2,Bc[1]+u[1]*p*bs/2+n[1]*q*bs/2].map(z=>z.toFixed(1)).join(',');
  g+=`<polygon points="${cr(-1,-1)} ${cr(1,-1)} ${cr(1,1)} ${cr(-1,1)}" style="fill:var(--blue)"/>`;
  if(spd>0.01)g+=arrow(Bc[0]+u[0]*(bs/2+4),Bc[1]+u[1]*(bs/2+4),Bc[0]+u[0]*(bs/2+4+Math.min(60,spd*8)),Bc[1]+u[1]*(bs/2+4+Math.min(60,spd*8)),'var(--teal)',3,10);
  const items=[['Spring',Ve,'var(--ink)'],['Kinetic',T,'var(--teal)'],['Height',Vg,'var(--blue)'],['Heat',Q,'var(--red)']],bx=bars?aw+20:16,bw=(bars?W-aw-40:W*0.42)-100,by=bars?52:46,rowH=bars?34:20;
  g+=`<text class="k" x="${bx}" y="${by-12}">Energy (J), total ${fmt(E0)}</text>`;
  items.forEach(([l,e,cl],i)=>{const y=by+i*rowH,w=Math.max(0,bw*e/Math.max(E0,1e-9));g+=`<text x="${bx}" y="${y+11}">${l}</text><rect x="${bx+60}" y="${y}" width="${w.toFixed(1)}" height="14" rx="3" style="fill:${cl};opacity:.85"/><text class="k" x="${bx+66+w}" y="${y+11}">${fmt(e)}</text>`});
  sv.innerHTML=g;
  const ts=[],fs=[],sh=[],D=v.dt/1000;for(let i=0;i<=200;i++){const tt=i/200*D*1.6;ts.push(tt*1000);const f=tt<=D?v.Fp*Math.sin(Math.PI*tt/D):0;fs.push(f);sh.push(f)}
  const J=2/Math.PI*v.Fp*D;chart($('#en2'),{x:ts,series:[{y:sh,c:'var(--amber)',fill:1,fo:0.3,w:2.5}],xl:'time (ms)',yl:'force (N)',ymin:0});
  EN={};
  return{ro:[['Speed here',fmt(spd),'m/s',1],['Distance travelled',fmt(s),'m'],['Stops after',fmt(smax),'m'],['Stored in the spring at start',fmt(E0),'J'],['Impulse ∫F dt',fmt(J),'N·s'],['Δv for this block',fmt(J/v.m),'m/s']]}
}});
CH.energy={hook:'Some problems are painful with F = ma but trivial with energy: a roller coaster, a spring launcher, a car braking. Others, like impacts and kicks, are made for impulse and momentum.',
ch:[
 {h:'Work',set:{k:1000,x:0.2,m:1,th:30,mu:0.1,sp:0},b:'A force does work when its point of application moves along it. Only the component along the motion counts. Friction always does negative work, taking energy out of motion.',eq:'W=\\int\\mathbf F\\cdot d\\mathbf r=F\\,s\\cos\\alpha\\ \\ (\\text{constant }F)'},
 {h:'The work–energy theorem',set:{sp:5},b:'The total work done on a body equals its change in kinetic energy. No time, no acceleration, no path details: just start and finish.',eq:'\\textstyle\\sum W=\\Delta T,\\qquad T=\\tfrac12mv^2'},
 {h:'Potential energy',set:{sp:20},b:'Gravity and springs give work back: they are conservative. Store it as potential energy and the bookkeeping becomes a sum that stays constant.',eq:'V_g=mgh,\\qquad V_e=\\tfrac12kx^2',key:'Spring, motion, height and heat always add up to the same total.'},
 {h:'Energy bookkeeping',set:{sp:50},b:'Watch the bars as the block moves. The spring empties into motion, motion climbs into height, and friction steadily converts some into heat. The total never changes.',eq:'T_1+V_1=T_2+V_2+E_{loss}'},
 {h:'Where does it stop?',set:{sp:100},b:'When kinetic energy reaches zero, everything has gone into height and heat. One line gives the stopping distance.',eq:'s_{max}=\\frac{\\tfrac12kx^2}{mg(\\sin\\theta+\\mu\\cos\\theta)}'},
 {h:'Power and efficiency',set:{sp:40},b:'Power is the rate of doing work. Engines and motors are rated by power; efficiency compares useful power out with power in.',eq:'P=\\frac{dW}{dt}=F\\,v,\\qquad \\eta=\\frac{P_{out}}{P_{in}}'},
 {h:'Impulse and momentum',set:{m:0.5,Fp:500,dt:20},b:'Integrate F = ma over time instead of distance: the area under a force–time curve equals the change in momentum. Make the impact longer and the peak force drops for the same Δv. That is how airbags, crumple zones and bent knees protect you.',eq:'\\int_{t_1}^{t_2}F\\,dt=m\\,v_2-m\\,v_1'}],
ex:[
 {h:'Speed off the spring',set:{k:1000,x:0.2,m:1,th:30,mu:0.1,sp:5.7},q:'A 1000 N/m spring compressed 0.2 m launches a 1 kg block up a 30° ramp with μk = 0.1. Find its speed as it leaves the spring, and how far it travels.',steps:['Stored energy: \\(\\tfrac12\\times1000\\times0.2^2 = 20\\) J.','Resistance along the slope: \\(mg(\\sin30^\\circ+0.1\\cos30^\\circ) = 5.75\\) N.','Leaving the spring (s = 0.2 m): \\(T = 20 - 5.75\\times0.2 = 18.85\\) J, so \\(v = 6.14\\) m/s.','Stops at \\(s = 20/5.75 = 3.48\\) m.']},
 {h:'A kick',set:{m:0.5,Fp:500,dt:20,sp:40},q:'A 0.5 kg ball at rest receives a half-sine force with a 500 N peak lasting 20 ms. How fast does it leave?',steps:['Area of a half-sine pulse: \\(J = \\tfrac{2}{\\pi}F_{peak}\\,\\Delta t = 0.637\\times500\\times0.02 = 6.37\\) N·s.','\\(\\Delta v = J/m = 12.7\\) m/s.','A softer, longer contact needs a lower peak force for the same speed.']}]};
}
