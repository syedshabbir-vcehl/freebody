/* Deep content: Engineering Mechanics. Adds derivation ladders, live numbers, fading worked examples,
   exam-level problems with diagnosis, limits and cheat sheets to each chapter. */
{
const G=FB.DEEP=FB.DEEP||{},{ri,pick}=FB,R=Math.PI/180;
const f=(x,d)=>{if(!isFinite(x))return '∞';const a=Math.abs(x);d=d??(a>=1000?0:a>=100?1:a>=10?1:2);return (+x.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d})};
const ang=a=>((a%360)+360)%360;
const lv=(k)=>`<span class="lv" data-k="${k}"></span>`,out=o=>`<span class="out" data-o="${o}"></span>`;
const Y=(q,o,a,e)=>({q,o,a,e});
FB.dh={f,ang,lv,out,Y};

/* ================= Resultant of forces ================= */
G.forces={
 out:{fx:v=>f(v.F1*Math.cos(v.a1*R))+' N',fy:v=>f(v.F1*Math.sin(v.a1*R))+' N',
  R:v=>{const x=v.F1*Math.cos(v.a1*R)+v.F2*Math.cos(v.a2*R)+v.F3*Math.cos(v.a3*R),y=v.F1*Math.sin(v.a1*R)+v.F2*Math.sin(v.a2*R)+v.F3*Math.sin(v.a3*R);return f(Math.hypot(x,y))+' N at '+f(ang(Math.atan2(y,x)/R),0)+'°'}},
 sec:{
  1:{fig:false,x:`<p>The figure below takes you from the arrow to the formulas in four steps. Click through them in order.</p>`},
  2:{fig:false,lad:{o:['Components','Pythagoras','Trig identity','Equilibrium','Algebra'],st:[
    {t:'Lay \\(F_1\\) along x and let \\(F_2\\) make an angle \\(\\alpha\\) with it. Add the x-parts:',m:'R_x = F_1 + F_2\\cos\\alpha',a:0,e:'Each force contributes its own x-component. \\(F_1\\) is all x; \\(F_2\\) contributes \\(F_2\\cos\\alpha\\).'},
    {t:'Add the y-parts:',m:'R_y = F_2\\sin\\alpha',a:0,e:'\\(F_1\\) has no y-part, so only \\(F_2\\) contributes.'},
    {t:'Combine them:',m:'R^2 = R_x^2+R_y^2 = F_1^2 + 2F_1F_2\\cos\\alpha + F_2^2(\\cos^2\\alpha+\\sin^2\\alpha)',a:1,e:'The two components are perpendicular, so the resultant is the hypotenuse.'},
    {t:'Tidy up:',m:'R^2 = F_1^2+F_2^2+2F_1F_2\\cos\\alpha',a:2,e:'\\(\\cos^2\\alpha+\\sin^2\\alpha = 1\\). This is the cosine rule, written with the angle <i>between the forces</i> rather than inside the triangle, which is why the sign is plus.'}]}},
  3:{x:`<p>With the three forces in the figure right now, \\(R\\) = ${out('R')}.</p>`,co:[{k:'tip',b:'Make a table',p:'For three or more forces, tabulate F, θ, F cos θ and F sin θ in columns and add each column. It is slower to write but almost impossible to get wrong, and examiners can follow it.'}]},
  4:{fig:false,co:[{k:'warn',b:'Calculator trap',p:'tan⁻¹ only returns −90° to +90°. If \\(R_x<0\\), add 180°. If \\(R_x>0\\) and \\(R_y<0\\), add 360° to get a bearing from +x.'}]},
  6:{fig:false,lad:{o:['Equilibrium','Sine rule','Geometry','Algebra'],st:[
    {t:'Three forces in equilibrium close into a triangle when drawn head to tail.',a:0,e:'Zero resultant means the polygon closes, and three arrows make a triangle.'},
    {t:'Each interior angle of that triangle is 180° minus the angle between the two forces that meet there.',a:2,e:'Head-to-tail drawing turns the angle between two forces into its supplement inside the triangle.'},
    {t:'Apply the sine rule to the triangle, using \\(\\sin(180^\\circ-x)=\\sin x\\):',m:'\\frac{F_1}{\\sin\\alpha}=\\frac{F_2}{\\sin\\beta}=\\frac{F_3}{\\sin\\gamma}',a:1,e:'Each side over the sine of the opposite angle is constant. α is the angle between the <i>other two</i> forces.'}]},task:'In the figure, pick each force in turn and move the ropes. The three ratios in the readout stay equal to each other whatever you do. That constant ratio is Lami\'s theorem.'}},
 add:[{after:6,fig:false,h:'Two cables and a weight',set:{F1:60,a1:30,F2:60,a2:150,F3:60,a3:270},b:'<p>The most common statics question of all: a weight hangs from two cables. Each cable can only <b>pull</b>, along its own length. Draw the knot as a particle, write \\(\\sum F_x=0\\) and \\(\\sum F_y=0\\), and solve two equations for the two tensions.</p><p>For cables at angles \\(a\\) and \\(b\\) above the horizontal on either side, eliminating one tension gives a neat closed form.</p>',eq:'T_a = \\frac{W\\cos b}{\\sin(a+b)},\\qquad T_b = \\frac{W\\cos a}{\\sin(a+b)}',key:'Flatter cables carry far more than the weight itself.',co:[{k:'warn',b:'A negative tension',p:'If you solve and get a negative tension, the cable would have to push. Real cables go slack, so the assumed arrangement is impossible.'}]}],
 ex:[
  (()=>{const F=[[50,0],[80,120],[40,250]],x=F.reduce((s,[a,b])=>s+a*Math.cos(b*R),0),y=F.reduce((s,[a,b])=>s+a*Math.sin(b*R),0),r=Math.hypot(x,y),t=ang(Math.atan2(y,x)/R);
   return {h:'Three forces on a gusset',set:{F1:50,a1:0,F2:80,a2:120,F3:40,a3:250},q:'Forces of 50 N at 0°, 80 N at 120° and 40 N at 250° act at one point. Find the resultant.',steps:[
    {s:`\\(R_x = 50\\cos0^\\circ + 80\\cos120^\\circ + 40\\cos250^\\circ = 50 - 40 - 13.68 = ${f(x,2)}\\) N.`,w:Y('Why is the third term negative?',['250° is in the third quadrant, where cosine is negative','Forces at angles above 180° always subtract','It is a rounding error'],0,'Cosine is negative between 90° and 270°, so the force points left.')},
    {s:`\\(R_y = 0 + 80\\sin120^\\circ + 40\\sin250^\\circ = 69.28 - 37.59 = ${f(y,2)}\\) N.`,w:Y('Why add the sines?',['Each force contributes its own y-component','The cosine rule needs them','To find the angle'],0,'Components add like ordinary numbers along each axis.')},
    {s:`\\(R = \\sqrt{R_x^2+R_y^2} = ${f(r,1)}\\) N.`,w:Y('Why Pythagoras here?',['\\(R_x\\) and \\(R_y\\) are perpendicular','Any two forces combine this way','It is Lami\'s theorem'],0,'Only perpendicular components combine by Pythagoras.')},
    {s:`Direction: \\(\\tan^{-1}(${f(y,2)}/${f(x,2)}) = ${f(Math.atan(y/x)/R,1)}^\\circ\\), but \\(R_x<0\\) and \\(R_y>0\\), so R is in the second quadrant: \\(\\theta = ${f(t,1)}^\\circ\\).`,w:Y('Why add 180°?',['The calculator answer points into the fourth quadrant, opposite to R','Directions are always above 90°','To make the angle positive'],0,'tan⁻¹ cannot tell (−,+) from (+,−). The signs say second quadrant.')}]}})(),
  (()=>{const a=30,b=45,Wt=100,Ta=Wt*Math.cos(b*R)/Math.sin((a+b)*R),Tb=Wt*Math.cos(a*R)/Math.sin((a+b)*R);
   return {h:'A hanging lamp',set:{F1:+Ta.toFixed(1),a1:30,F2:+Tb.toFixed(1),a2:135,F3:100,a3:270},q:'A 100 N lamp hangs from two cables, one at 30° above the horizontal to the right and one at 45° to the left. Find both tensions.',steps:[
    {s:'Horizontal balance: \\(T_1\\cos30^\\circ = T_2\\cos45^\\circ\\).',w:Y('Why must the horizontal parts match?',['Nothing else acts horizontally, and the knot doesn\'t accelerate','Cables always share the load equally','Because the angles differ'],0,'\\(\\sum F_x = 0\\) for the knot.')},
    {s:'Vertical balance: \\(T_1\\sin30^\\circ + T_2\\sin45^\\circ = 100\\).'},
    {p:'Solve for the tension \\(T_2\\) in the 45° cable',ans:Tb,unit:'N',hint:'From the first equation \\(T_1 = T_2\\cos45^\\circ/\\cos30^\\circ = 0.8165\\,T_2\\). Substitute into the second.',sol:`\\(T_2(0.8165\\times0.5 + 0.7071) = 100\\), so \\(T_2 = ${f(Tb,1)}\\) N.`},
    {s:`Then \\(T_1 = 0.8165\\times${f(Tb,1)} = ${f(Ta,1)}\\) N. The steeper cable carries more.`}]}})(),
  (()=>{const Wt=80,F1=Wt*Math.sin(120*R)/Math.sin(90*R),F2=Wt*Math.sin(150*R)/Math.sin(90*R);
   return {h:'Lami on a crane hook',set:{F1:+F1.toFixed(1),a1:60,F2:40,a2:150,F3:80,a3:270},q:'An 80 N load hangs from a hook held by two ropes, at 60° and 150° measured from +x. Use Lami\'s theorem to find the rope tensions.',steps:[
    {s:'Angles between pairs: ropes 60° and 150° are 90° apart; rope at 150° and the load at 270° are 120° apart; the load and the 60° rope are 150° apart.'},
    {p:'Tension in the 60° rope',ans:F1,unit:'N',hint:'Each force over the sine of the angle between the other two: \\(F_1/\\sin120^\\circ = 80/\\sin90^\\circ\\).',sol:`\\(F_1 = 80\\sin120^\\circ = ${f(F1,1)}\\) N.`},
    {p:'Tension in the 150° rope',ans:F2,unit:'N',hint:'\\(F_2/\\sin150^\\circ = 80/\\sin90^\\circ\\).',sol:`\\(F_2 = 80\\sin150^\\circ = ${f(F2,1)}\\) N.`},
    {s:'Check: \\(\\sum F_x = 69.28\\cos60^\\circ + 40\\cos150^\\circ = 34.64 - 34.64 = 0\\). ✓'}]}})()],
 exam:[
  ()=>{const F=[0,1,2].map(()=>[ri(10,100,5),ri(0,355,5)]),x=F.reduce((s,[a,b])=>s+a*Math.cos(b*R),0),y=F.reduce((s,[a,b])=>s+a*Math.sin(b*R),0),r=Math.hypot(x,y);return{q:`Forces of ${F.map(([a,b])=>`${a} N at ${b}°`).join(', ')} act on a particle (angles from +x, anticlockwise). What is the magnitude of the resultant?`,type:'num',ans:r,unit:'N',why:`\\(R_x = ${f(x,2)}\\), \\(R_y = ${f(y,2)}\\), so \\(R = ${f(r,2)}\\) N.`}},
  ()=>{let x,y;do{x=-ri(5,80);y=ri(5,80)*pick([1,-1])}while(Math.abs(x)<5);const t=ang(Math.atan2(y,x)/R);return{q:`A resultant has \\(R_x = ${x}\\) N and \\(R_y = ${y}\\) N. What is its direction, measured anticlockwise from +x (0° to 360°)?`,type:'num',ans:t,unit:'°',tol:0.01,why:`\\(\\tan^{-1}(|R_y/R_x|) = ${f(Math.atan(Math.abs(y/x))/R,1)}^\\circ\\). With \\(R_x<0\\) and \\(R_y${y>0?'>':'<'}0\\), R is in the ${y>0?'second':'third'} quadrant: ${f(t,1)}°.`}},
  ()=>{const a=ri(20,70,5),b=ri(20,70,5),w=ri(100,1000,50),T=w*Math.cos(b*R)/Math.sin((a+b)*R);return{q:`A ${w} N weight hangs from two cables at ${a}° and ${b}° above the horizontal, on opposite sides. What is the tension in the ${a}° cable?`,type:'num',ans:T,unit:'N',why:`\\(T_a = W\\cos b/\\sin(a+b) = ${w}\\cos${b}^\\circ/\\sin${a+b}^\\circ = ${f(T,1)}\\) N.`}},
  ()=>{const F1=ri(20,90,5),F2=ri(20,90,5),al=ri(30,150,10),r=Math.sqrt(F1*F1+F2*F2+2*F1*F2*Math.cos(al*R));return{q:`Two forces, ${F1} N and ${F2} N, act at a point with ${al}° between them. What single force would hold the point in equilibrium (its magnitude)?`,type:'num',ans:r,unit:'N',why:`The equilibrant equals the resultant in size: \\(R^2 = F_1^2+F_2^2+2F_1F_2\\cos\\alpha\\), so \\(R = ${f(r,1)}\\) N, pointing opposite to R.`}},
  ()=>{const x=-ri(10,60,5),y=ri(10,60,5),t=180-Math.atan(y/-x)/R,raw=Math.atan(y/x)/R,o=[t,raw,-raw,180+Math.atan(y/-x)/R].map(v=>f(v,1)+'°');return{q:`\\(R_x = ${x}\\) N and \\(R_y = +${y}\\) N. Which direction (anticlockwise from +x) is correct?`,type:'mc',o,a:0,diag:[null,'That is what tan⁻¹(R_y/R_x) returns, and it points into the fourth quadrant. Check the signs first.','You dropped the sign: that angle is in the first quadrant, but \\(R_x\\) is negative.','That is the third quadrant, where \\(R_y\\) would be negative.'],why:`\\(R_x<0, R_y>0\\) puts R in the second quadrant: \\(180^\\circ - ${f(Math.atan(y/-x)/R,1)}^\\circ = ${f(t,1)}^\\circ\\).`}},
  ()=>{const F=ri(50,500,10),p=pick([15,20,25,30,35,40,50,55,60,65,70,75]),h=F*Math.sin(p*R);return{q:`A ${F} N force acts at ${p}° to the <b>vertical</b>. What is its horizontal component?`,type:'mc',o:[f(h,1)+' N',f(F*Math.cos(p*R),1)+' N',f(F*Math.tan(p*R),1)+' N',f(F/Math.sin(p*R),1)+' N'],a:0,diag:[null,'You used cosine, which gives the component along the line the angle is measured from: here that is the vertical.','Tangent is a ratio of components, not a component.','Dividing makes the component larger than the force itself, which is impossible.'],why:`Measured from the vertical, the horizontal part is \\(F\\sin\\phi = ${f(h,1)}\\) N.`}},
  ()=>{const w=ri(200,2000,100),th=ri(10,60,5),T=w/(2*Math.cos(th*R));return{q:`A ${w} N sign hangs from two equal cables, each at ${th}° to the vertical. What is the tension in each cable?`,type:'num',ans:T,unit:'N',why:`Symmetry: each cable's vertical part carries half the weight, \\(T\\cos${th}^\\circ = ${w/2}\\), so \\(T = ${f(T,1)}\\) N.`}}],
 lim:[{b:'Concurrent forces only',p:'Adding forces as arrows at one point tells you nothing about turning. If the lines of action do not meet at a point, the body can rotate, and you need moments (next chapter).'},
  {b:'Cables pull, struts push',p:'A negative answer for a cable means it would have to push. The real cable goes slack and the problem changes.'},
  {b:'Static and rigid',p:'Everything here assumes nothing accelerates and nothing deforms enough to change the angles. A sagging cable changes its own angle as it stretches.'},
  {b:'2D is a special case',p:'In 3D each force has three components and you need three equations, \\(\\sum F_x=\\sum F_y=\\sum F_z=0\\). The ideas are identical.'}],
 sum:['Resolve: \\(F_x = F\\cos\\theta\\), \\(F_y = F\\sin\\theta\\) (θ from +x).','Add components, then recombine: \\(R=\\sqrt{R_x^2+R_y^2}\\).','Fix the quadrant from the signs of \\(R_x, R_y\\) before trusting tan⁻¹.','Particle equilibrium: \\(\\sum F_x = \\sum F_y = 0\\); three forces: Lami.','Two cables: \\(T_a = W\\cos b/\\sin(a+b)\\).']};

/* ================= Moments & equilibrium ================= */
G.moments={
 out:{M1:v=>{const m=v.F1*(v.p-v.x1);return f(Math.abs(m))+' N·m '+(m>0?'anticlockwise':m<0?'clockwise':'')},d1:v=>f(Math.abs(v.x1-v.p))+' m'},
 sec:{
  0:{x:`<p>Right now ${lv('F1')} acts ${out('d1')} from the pivot, so its moment is ${out('M1')}. Drag the force or its position ${lv('x1')} and compare.</p>`},
  2:{fig:false},
  3:{fig:false,lad:{o:['Definition','Geometry','Components','Equilibrium','Algebra'],st:[
    {t:'The moment is force times the perpendicular distance to its line of action:',m:'M = F\\,d',a:0,e:'This is the definition. Only the perpendicular distance counts.'},
    {t:'With the force at angle θ to the bar and applied at distance r along it:',m:'d = r\\sin\\theta',a:1,e:'Drop a perpendicular from the pivot to the line of action: a right triangle with hypotenuse r.'},
    {t:'So',m:'M = F r\\sin\\theta = (F\\sin\\theta)\\,r',a:4,e:'The same product read two ways: full force times short arm, or the perpendicular component times the full distance.'}]},co:[{k:'warn',b:'Distance along the bar is not the moment arm',p:'Unless the force is perpendicular to the bar, multiplying by the distance along the bar overestimates the moment.'}]},
  4:{fig:false},5:{fig:false},
  6:{fig:false,co:[{k:'tip',b:'Couples can be moved',p:'A couple has the same moment about every point, so you can slide it anywhere on a rigid body without changing its effect. A single force cannot be moved without adding a couple.'}]},
  8:{fig:false},
  7:{co:[{k:'stop',b:'More unknowns than equations',p:'In 2D you have only three equations. A beam on three supports has four unknown reactions: statically indeterminate. You then need deformation (see Deflection methods).'}]}},
 add:[{after:7,h:'Distributed loads',fig:false,b:'<p>Real loads are often spread out: the weight of a floor, wind on a wall, water against a dam. For equilibrium, replace a distributed load by a single force equal to its <b>total</b>, acting at the <b>centroid</b> of the load diagram.</p><ul><li>Uniform load \\(w\\) over length \\(L\\): resultant \\(wL\\) at the middle.</li><li>Triangular load rising to \\(w\\): resultant \\(wL/2\\) at \\(L/3\\) from the large end.</li></ul>',eq:'R = \\int w(x)\\,dx,\\qquad \\bar x = \\frac{\\int x\\,w(x)\\,dx}{\\int w(x)\\,dx}',key:'For reactions, a distributed load acts like one force at its centroid. For internal forces, it does not: cut first, then replace.',lad:{o:['Definition','Equilibrium','Algebra','Calculus'],st:[
   {t:'A strip dx carries a force \\(w\\,dx\\). The total force is the sum of all strips:',m:'R = \\int_0^L w\\,dx',a:3,e:'Integration is summing infinitely many small forces.'},
   {t:'The resultant must have the same moment about any point as the strips together:',m:'R\\,\\bar x = \\int_0^L x\\,w\\,dx',a:1,e:'Equivalent systems have the same force and the same moment.'},
   {t:'For a uniform w the integrals give \\(R = wL\\) and \\(\\bar x = L/2\\).',a:2,e:'\\(\\int_0^L x\\,dx = L^2/2\\), divided by \\(L\\).'}]}}],
 ex:[
  {h:'A simply supported beam',q:'A 6 m beam rests on a pin at A and a roller at B. It carries 20 kN at 2 m from A and 10 kN at 5 m from A. Find the reactions.',steps:[
    {s:'Take moments about A: \\(R_B\\times6 = 20\\times2 + 10\\times5 = 90\\), so \\(R_B = 15\\) kN.',w:Y('Why take moments about A?',['The unknown reaction at A drops out','A is the heaviest point','Moments must always be taken at the left end'],0,'A force through the moment point has zero moment, so one unknown vanishes.')},
    {s:'Vertical forces: \\(R_A + 15 = 20 + 10\\), so \\(R_A = 15\\) kN.',w:Y('Why use force balance now?',['One unknown remains, and ΣF_y = 0 gives it directly','To check the moment equation','Because the roller has no reaction'],0,'Any of the three equations works; this one is quickest.')},
    {s:'Check with moments about B: \\(R_A\\times6 = 20\\times4 + 10\\times1 = 90\\) ✓.',w:Y('Why check about B?',['An independent equation catches arithmetic slips','It gives a different answer','The examiner insists'],0,'A third equation you did not use is a free check.')}]},
  (()=>{const M=150*0.25*Math.sin(70*R);return {h:'A spanner at an angle',q:'You pull a 250 mm spanner with 150 N at 70° to the handle. What moment do you apply to the nut?',steps:[
    {s:'The moment arm is the perpendicular distance: \\(d = 0.25\\sin70^\\circ = 0.235\\) m.'},
    {p:'Moment on the nut',ans:M,unit:'N·m',hint:'\\(M = F d\\) or, equivalently, \\(F r\\sin\\theta\\).',sol:`\\(M = 150\\times0.25\\sin70^\\circ = ${f(M,2)}\\) N·m.`},
    {s:'Pulling at 90° would give 37.5 N·m: the angle costs about 6%.'}]}})(),
  (()=>{const RB=(5*8*4+30*2)/8,RA=5*8+30-RB;return {h:'Beam with a UDL',q:'An 8 m simply supported beam carries 5 kN/m over its whole length and a 30 kN point load 2 m from A. Find the reactions.',steps:[
    {s:'Replace the UDL by its resultant: \\(5\\times8 = 40\\) kN at 4 m from A.'},
    {p:'Reaction at B',ans:RB,unit:'kN',hint:'Moments about A: \\(8R_B = 40\\times4 + 30\\times2\\).',sol:`\\(R_B = (160+60)/8 = ${f(RB,2)}\\) kN.`},
    {p:'Reaction at A',ans:RA,unit:'kN',hint:'\\(R_A + R_B = 40 + 30\\).',sol:`\\(R_A = 70 - ${f(RB,2)} = ${f(RA,2)}\\) kN. A is closer to the point load, so it carries more.`}]}})()],
 exam:[
  ()=>{const L=ri(4,12),a=ri(1,L-1),P=ri(10,100,5);return{q:`A simply supported beam of span ${L} m carries ${P} kN at ${a} m from support A. What is the reaction at A?`,ans:P*(L-a)/L,unit:'kN',why:`Moments about B: \\(R_A L = P(L-a)\\), so \\(R_A = ${P}\\times${L-a}/${L} = ${f(P*(L-a)/L,2)}\\) kN.`}},
  ()=>{const F=ri(50,400,10),r=ri(10,60,5)/100,t=ri(20,160,10),M=F*r*Math.sin(t*R);return{q:`A ${F} N force acts ${r} m from a hinge, at ${t}° to the line joining them. What is its moment about the hinge?`,ans:M,unit:'N·m',why:`\\(M = F r\\sin\\theta = ${F}\\times${r}\\times\\sin${t}^\\circ = ${f(M,2)}\\) N·m.`}},
  ()=>{const F1=ri(20,100,10),d1=ri(1,4,0.5),F2=ri(20,100,10);return{q:`A ${F1} N load hangs ${d1} m left of a pivot. How far right of the pivot must a ${F2} N load hang to balance it?`,ans:F1*d1/F2,unit:'m',why:`\\(F_1d_1 = F_2d_2\\), so \\(d_2 = ${F1}\\times${d1}/${F2} = ${f(F1*d1/F2,3)}\\) m.`}},
  ()=>{const w=ri(2,20),L=ri(2,6),P=ri(0,20,5);const M=w*L*L/2+P*L;return{q:`A ${L} m cantilever carries ${w} kN/m along its length${P?` and ${P} kN at its tip`:''}. What moment must the wall supply?`,ans:M,unit:'kN·m',why:`UDL: \\(wL\\) acting at \\(L/2\\) gives \\(wL^2/2 = ${f(w*L*L/2,2)}\\)${P?`; tip load gives \\(PL = ${P*L}\\)`:''}. Total ${f(M,2)} kN·m.`}},
  ()=>{const x=ri(-4,4,0.5),y=ri(-4,4,0.5),Fx=ri(-50,50,5),Fy=ri(-50,50,5);if(!x&&!y)return G.moments.exam[4]();const M=x*Fy-y*Fx;return{q:`A force \\(\\mathbf F = (${Fx}, ${Fy})\\) N acts at the point (${x}, ${y}) m. What is its moment about the origin (anticlockwise positive)?`,ans:M,unit:'N·m',tol:0.001,why:`Varignon: \\(M_O = xF_y - yF_x = ${x}\\times${Fy} - (${y})\\times(${Fx}) = ${f(M,2)}\\) N·m.`}},
  ()=>({q:'Two equal and opposite forces of 30 N, 0.4 m apart, form a couple. What is its moment about a point 5 m away?',type:'mc',o:['12 N·m','150 N·m','0 N·m','Depends on where the point is'],a:0,diag:[null,'You multiplied by the 5 m distance. The two forces\' moments about a distant point nearly cancel, leaving F × separation.','The net force is zero, but the net moment is not: that is the whole point of a couple.','A couple is the one system whose moment is the same about every point.'],why:'A couple\'s moment is \\(F a = 30\\times0.4 = 12\\) N·m about any point.'}),
  ()=>({q:'Which support provides three reactions in 2D (two forces and a moment)?',type:'mc',o:['A fixed (built-in) support','A pin','A roller','A smooth surface'],a:0,diag:[null,'A pin stops movement in two directions but lets the beam rotate, so it gives two forces and no moment.','A roller stops movement in one direction only: one force.','A smooth surface pushes perpendicular to itself: one force.'],why:'Only a fixed support prevents rotation as well as both translations.'}),
  ()=>{const L=ri(4,10),w=ri(2,10);return{q:`A simply supported ${L} m beam carries a load rising uniformly from 0 at A to ${w} kN/m at B. What is the reaction at B?`,ans:w*L/2*(2/3),unit:'kN',why:`Resultant \\(wL/2 = ${f(w*L/2,2)}\\) kN acts at \\(2L/3\\) from A. Moments about A: \\(R_B = (wL/2)(2/3) = ${f(w*L/3,2)}\\) kN.`}}],
 lim:[{b:'Rigid bodies',p:'Equilibrium equations are written for the undeformed shape. For slender structures whose deflection changes the geometry (a tall column, a cable), this is only approximate.'},
  {b:'Statically determinate only',p:'Three equations solve at most three unknowns in 2D. Extra supports make reactions depend on stiffness, not just statics.'},
  {b:'Point loads are idealisations',p:'A wheel or a column base spreads its load over a small area. Reactions come out right, but local stresses near the point do not.'},
  {b:'Frictionless pins',p:'Real pins have friction and transmit a little moment. It is usually small, but it is why old bridges creak.'}],
 sum:['\\(M = F d = F r\\sin\\theta\\); anticlockwise positive.','Varignon: \\(M_O = xF_y - yF_x\\).','Couple: moment \\(Fa\\) about every point, zero net force.','Rigid body: \\(\\sum F_x=\\sum F_y=\\sum M=0\\). Take moments where the most unknowns act.','Distributed load → total at the centroid (UDL: \\(wL\\) at middle; triangle: \\(wL/2\\) at \\(L/3\\) from the big end).']};

/* ================= Free-body diagrams ================= */
const ladN=(v,s)=>(v.W/2+v.Wp*s)/Math.tan(v.th*R);
G.fbd={
 out:{Nw:v=>f(ladN(v,v.s/100),0)+' N',mu:v=>f(ladN(v,v.s/100)/(v.W+v.Wp),3)},
 sec:{
  4:{fig:false,lad:{o:['Free-body diagram','Force equilibrium','Moment equilibrium','Friction law','Algebra'],st:[
    {t:'Forces on the ladder: weight W at mid-length, person \\(W_p\\) at fraction s, floor normal \\(N_A\\) and friction \\(F_A\\), smooth-wall push \\(N_B\\).',a:0,e:'Every contact replaced by its reaction; the smooth wall can only push perpendicular to itself.'},
    {t:'Vertical forces: only the floor holds the weights up.',m:'N_A = W + W_p',a:1,e:'\\(\\sum F_y = 0\\); the smooth wall has no vertical part.'},
    {t:'Moments about the foot A remove \\(N_A\\) and \\(F_A\\):',m:'N_B L\\sin\\theta = W\\tfrac{L}{2}\\cos\\theta + W_p\\,sL\\cos\\theta',a:2,e:'Each moment arm is a horizontal or vertical distance from A.'},
    {t:'Horizontal forces: friction balances the wall push.',m:'F_A = N_B = \\left(\\tfrac{W}{2}+sW_p\\right)\\cot\\theta',a:1,e:'\\(\\sum F_x = 0\\).'},
    {t:'It does not slip while',m:'F_A \\le \\mu N_A',a:3,e:'Static friction can supply anything up to \\(\\mu N\\).'}]}},
  5:{co:[{k:'warn',b:'Climbing makes it worse',p:'As the person climbs, s grows, so \\(N_B\\) and the friction needed grow too. A ladder that is safe at the bottom rung can slip near the top.'}]},
  0:{fig:false},1:{fig:false},2:{fig:false},6:{fig:false},
  3:{fig:false,co:[{k:'tip',b:'Count before you calculate',p:'In 2D a body gives 3 equations. Count unknown reactions first: 3 means solvable by statics; more means indeterminate; fewer means it is a mechanism and will move.'}]}},
 ex:[
  (()=>{const v={L:5,th:60,W:200,Wp:700},Nb=ladN(v,.75),mu=Nb/900;return {h:'Is the ladder safe?',set:{L:5,th:60,W:200,Wp:700,s:75,mu:0.3},q:'A 5 m, 200 N ladder leans at 60° against a smooth wall. A 700 N person stands three quarters of the way up. The floor has μ = 0.3. Does it slip?',steps:[
    {s:'Floor normal: \\(N_A = 200 + 700 = 900\\) N.',w:Y('Why does the floor carry all the weight?',['The smooth wall cannot push vertically','The wall is too far away','Friction carries the rest'],0,'A smooth surface reacts only perpendicular to itself.')},
    {s:`Moments about the foot: \\(N_B\\cdot5\\sin60^\\circ = 200\\cdot2.5\\cos60^\\circ + 700\\cdot3.75\\cos60^\\circ\\), so \\(N_B = ${f(Nb,1)}\\) N.`,w:Y('Why moments about the foot?',['Two unknowns act there and drop out','The foot is the heaviest point','The ladder rotates about its top'],0,'Choosing the point where most unknowns meet leaves one equation in one unknown.')},
    {s:`Friction needed: \\(F_A = N_B = ${f(Nb,1)}\\) N. Available: \\(0.3\\times900 = 270\\) N.`},
    {s:`Needed exceeds available (\\(\\mu_{req} = ${f(mu,3)}\\)), so the ladder <b>slips</b> before the person reaches that rung.`,w:Y('What would you change first?',['Make the ladder steeper','Use a lighter person','Move the foot further out'],0,'A steeper angle shrinks \\(\\cot\\theta\\) and the wall push with it.')}]}})(),
  (()=>{const th=Math.atan((100+700)/(0.3*900))/R;return {h:'The safe angle',set:{L:5,th:71.5,W:200,Wp:700,s:100,mu:0.3},q:'Same ladder and floor. What is the smallest angle that lets the 700 N person stand at the very top?',steps:[
    {s:'At the top, s = 1: \\(N_B = (100 + 700)\\cot\\theta = 800\\cot\\theta\\).'},
    {s:'Slip starts when \\(N_B = \\mu N_A = 0.3\\times900 = 270\\) N.'},
    {p:'Smallest safe angle',ans:th,unit:'°',hint:'\\(\\cot\\theta = 270/800\\), so \\(\\tan\\theta = 800/270\\).',sol:`\\(\\theta = \\tan^{-1}(800/270) = ${f(th,1)}^\\circ\\).`}]}})(),
  (()=>{const T=500*2/(4*0.6),Hx=T*0.8,Hy=500-T*0.6;return {h:'A hinged shelf bracket',q:'A uniform 4 m beam weighing 500 N is hinged to a wall and held horizontal by a cable from its free end to a point 3 m above the hinge. Find the cable tension and the hinge reactions.',steps:[
    {s:'The cable makes an angle with the beam where \\(\\tan\\phi = 3/4\\), so \\(\\sin\\phi = 0.6\\) and \\(\\cos\\phi = 0.8\\).'},
    {p:'Cable tension',ans:T,unit:'N',hint:'Moments about the hinge: the vertical part of T at 4 m balances 500 N at 2 m.',sol:`\\(T\\sin\\phi\\times4 = 500\\times2\\), so \\(T = ${f(T,1)}\\) N.`},
    {p:'Horizontal hinge reaction',ans:Hx,unit:'N',hint:'It balances the horizontal part of the cable.',sol:`\\(H_x = T\\cos\\phi = ${f(Hx,1)}\\) N, pushing away from the wall.`},
    {p:'Vertical hinge reaction',ans:Hy,unit:'N',hint:'\\(H_y + T\\sin\\phi = 500\\).',sol:`\\(H_y = 500 - ${f(T*0.6,0)} = ${f(Hy,1)}\\) N upward.`}]}})()],
 exam:[
  ()=>{const L=ri(3,8),th=ri(50,75,5),Wl=ri(100,300,50),Wp=ri(500,900,50),s=ri(50,100,10)/100,Nb=(Wl/2+Wp*s)/Math.tan(th*R);return{q:`A ${L} m ladder weighing ${Wl} N rests at ${th}° on rough ground against a smooth wall. A ${Wp} N person stands ${s*100}% of the way up. What minimum friction coefficient prevents slipping?`,ans:Nb/(Wl+Wp),unit:'',tol:0.02,why:`\\(N_B = (W/2 + sW_p)\\cot\\theta = ${f(Nb,1)}\\) N and \\(N_A = ${Wl+Wp}\\) N, so \\(\\mu = ${f(Nb/(Wl+Wp),3)}\\). The length cancels.`}},
  ()=>{const Lb=ri(2,6),Wb=ri(200,1000,100),hh=ri(1,4);const s=hh/Math.hypot(hh,Lb),T=Wb/2/s;return{q:`A uniform ${Lb} m beam weighing ${Wb} N is hinged at a wall and held horizontal by a cable from its free end to a point ${hh} m above the hinge. What is the cable tension?`,ans:T,unit:'N',why:`\\(\\sin\\phi = ${hh}/\\sqrt{${hh}^2+${Lb}^2} = ${f(s,3)}\\). Moments about the hinge: \\(T\\sin\\phi\\,L = W L/2\\), so \\(T = W/(2\\sin\\phi) = ${f(T,1)}\\) N.`}},
  ()=>({q:'A beam has a pin at one end and a roller at the other. How many unknown reactions does its free-body diagram have?',type:'mc',o:['3','2','4','1'],a:0,diag:[null,'The pin gives two (horizontal and vertical), not one.','A roller gives only one reaction, perpendicular to its surface.','Only a fixed end adds a moment reaction.'],why:'Pin: 2, roller: 1. Three unknowns and three equations, so it is statically determinate.'}),
  ()=>({q:'A ladder leans on a smooth wall. Which way does friction act at its foot?',type:'mc',o:['Towards the wall','Away from the wall','Up the ladder','There is none'],a:0,diag:[null,'The foot tends to slide away from the wall, and friction opposes that tendency.','Friction acts along the floor surface, not along the ladder.','Without friction at the foot, nothing balances the wall\'s push and the ladder slides.'],why:'The wall pushes the ladder away; friction at the foot must push back towards the wall.'}),
  ()=>({q:'A light link is pinned at both ends and carries no load between them. What can you say about the force in it?',type:'mc',o:['It acts along the line joining the two pins','It is vertical','It is perpendicular to the link','It is zero'],a:0,diag:[null,'Only if the pins happen to be one above the other.','Then the two end forces would form a couple and the link would spin.','It can carry tension or compression; it just has to be along its axis.'],why:'A two-force member in equilibrium has equal, opposite, collinear end forces: along the pin-to-pin line.'}),
  ()=>{const Wt=ri(100,500,50),P=ri(50,300,25),a=ri(15,45,5);return{q:`A ${Wt} N crate on the floor is pushed with ${P} N directed ${a}° below the horizontal. What is the normal force from the floor?`,ans:Wt+P*Math.sin(a*R),unit:'N',why:`The push has a downward part \\(P\\sin${a}^\\circ = ${f(P*Math.sin(a*R),1)}\\) N, so \\(N = W + P\\sin\\alpha = ${f(Wt+P*Math.sin(a*R),1)}\\) N. Pushing down makes it harder to slide.`}}],
 lim:[{b:'Idealised supports',p:'A "smooth wall" or a "pin" is a model. Real contacts have some friction and some stiffness. If it matters, model it explicitly.'},
  {b:'Static analysis only',p:'If the friction needed exceeds μN, the equations do not tell you how it moves, only that it does. Motion needs dynamics.'},
  {b:'Friction at both ends',p:'With friction at the wall too, there are four unknowns and three equations. You can only solve it by assuming impending slip at both contacts at once.'}],
 sum:['Isolate the body, then replace every contact by its reaction.','Pin: 2 reactions; roller or smooth surface: 1; fixed: 3.','Count unknowns: 3 in 2D is solvable by statics.','Take moments where most unknowns meet.','Ladder: \\(F_A = (W/2 + sW_p)\\cot\\theta\\), safe if \\(F_A \\le \\mu N_A\\).']};

/* ================= Friction ================= */
const gW=v=>v.m*9.81;
G.friction={
 out:{up:v=>f(gW(v)*(Math.sin(v.t*R)+v.ms*Math.cos(v.t*R)),1)+' N',hold:v=>{const h=gW(v)*(Math.sin(v.t*R)-v.ms*Math.cos(v.t*R));return h>0?f(h,1)+' N':'nothing (it holds itself)'},rep:v=>f(Math.atan(v.ms)/R,1)+'°'},
 sec:{
  2:{x:`<p>With \\(\\mu_s\\) = ${lv('ms')} the angle of repose is ${out('rep')}. Drag the slope ${lv('t')} past it and the block lets go.</p>`,lad:{o:['Resolving','Equilibrium','Friction law','Algebra'],st:[
    {t:'Resolve the weight perpendicular to and along the slope:',m:'N = W\\cos\\theta,\\qquad \\text{pull} = W\\sin\\theta',a:0,e:'Choosing axes along the slope makes N and friction line up with the axes.'},
    {t:'If the block is still, friction balances the pull:',m:'f = W\\sin\\theta',a:1,e:'\\(\\sum F = 0\\) along the slope.'},
    {t:'Static friction cannot exceed its limit:',m:'W\\sin\\theta \\le \\mu_s W\\cos\\theta',a:2,e:'\\(f \\le \\mu_s N\\).'},
    {t:'So the block holds as long as',m:'\\tan\\theta \\le \\mu_s',a:3,e:'Divide by \\(W\\cos\\theta\\). The weight and the area cancel.'}]}},
  5:{fig:false,co:[{k:'warn',b:'Which way does friction point?',p:'Friction opposes the motion that <i>would</i> happen. Decide the impending direction first, then draw friction against it. Getting this backwards is the most common error in friction problems.'}]},
  0:{fig:false},1:{fig:false},4:{fig:false},6:{fig:false},
  3:{fig:false,co:[{k:'tip',b:'Static first, kinetic only if it moves',p:'Always test whether the block moves using μs. Only once you know it slides do you switch to μk to find the acceleration.'}]}},
 add:[{after:6,h:'Belts, ropes and the capstan',fig:false,b:'<p>Wrap a rope around a post and friction builds up along the whole contact. Each small arc dθ adds friction in proportion to the local normal force, which itself grows with the tension. The result is exponential: a sailor holding a few hundred newtons can stop a ship.</p>',eq:'\\frac{T_2}{T_1} = e^{\\mu\\beta}',key:'Every extra half-turn multiplies the holding power by \\(e^{\\mu\\pi}\\): about 2.6 for μ = 0.3.',lad:{o:['Equilibrium','Friction law','Calculus','Geometry'],st:[
   {t:'On an element dθ, the tension changes from T to T + dT. Radially, the two tensions press the rope on the post:',m:'dN = T\\,d\\theta',a:0,e:'Resolving the two nearly opposite tensions towards the centre.'},
   {t:'Tangentially, the tension difference is carried by friction:',m:'dT = \\mu\\,dN = \\mu T\\,d\\theta',a:1,e:'Limiting friction on the element.'},
   {t:'Separate and integrate over the wrap angle β:',m:'\\int_{T_1}^{T_2}\\frac{dT}{T} = \\mu\\int_0^\\beta d\\theta \\;\\Rightarrow\\; \\ln\\frac{T_2}{T_1} = \\mu\\beta',a:2,e:'The tension grows exponentially around the wrap.'}]}}],
 ex:[
  (()=>{const W=20*9.81,N=W*Math.cos(25*R),p=W*Math.sin(25*R),a=(p-0.25*N)/20;return {h:'Does it slide?',set:{m:20,t:25,ms:0.3,mk:0.25,P:0},q:'A 20 kg block rests on a 25° slope with μs = 0.3 and μk = 0.25. Does it slide, and if so, how fast does it accelerate?',steps:[
    {s:`\\(W = 196.2\\) N, \\(N = W\\cos25^\\circ = ${f(N,1)}\\) N, pull \\(= W\\sin25^\\circ = ${f(p,1)}\\) N.`,w:Y('Why resolve along the slope?',['Friction and the motion act along it','The weight acts along it','It gives smaller numbers'],0,'Axes along and perpendicular to the slope put every force but W on an axis.')},
    {s:`Limit \\(\\mu_sN = ${f(0.3*N,1)}\\) N is less than the ${f(p,1)} N pull, so it <b>slides</b>. (Check: tan 25° = 0.466 > 0.3.)`,w:Y('Why compare with μs first?',['Static friction decides whether motion starts','μs is always larger','Kinetic friction does not exist until later'],0,'You only know which friction law applies once you know whether it moves.')},
    {s:`Sliding: \\(a = (${f(p,1)} - 0.25\\times${f(N,1)})/20 = ${f(a,2)}\\) m/s².`,w:Y('Why μk now?',['It is moving, so kinetic friction acts','μk is easier','Because it is smaller'],0,'Once sliding, friction drops to μk N.')}]}})(),
  (()=>{const W=20*9.81,P=W*(Math.sin(25*R)+0.3*Math.cos(25*R));return {h:'Push it up',set:{m:20,t:25,ms:0.3,mk:0.25,P:Math.round(P)},q:'Same block and slope. What push along the slope is needed to start it moving <i>up</i>?',steps:[
    {s:'Impending motion is up the slope, so friction points <b>down</b> the slope, at its limit μsN.'},
    {p:'Push needed',ans:P,unit:'N',hint:'\\(P = W\\sin\\theta + \\mu_sW\\cos\\theta\\).',sol:`\\(P = 82.9 + 53.3 = ${f(P,1)}\\) N.`},
    {s:'Compare: just holding it needs only 82.9 − 53.3 = 29.6 N. Direction of friction changes everything.'}]}})(),
  (()=>{const e=Math.exp(0.3*3*Math.PI),T1=5000/e;return {h:'Mooring a boat',q:'A rope makes 1.5 turns around a bollard (μ = 0.3). The boat pulls with 5000 N. What pull must a person apply to hold it?',steps:[
    {s:'Wrap angle: \\(\\beta = 1.5\\times2\\pi = 3\\pi\\) rad.'},
    {p:'Tension ratio \\(e^{\\mu\\beta}\\)',ans:e,unit:'',hint:'\\(e^{0.3\\times3\\pi} = e^{2.827}\\).',sol:`\\(e^{\\mu\\beta} = ${f(e,2)}\\).`},
    {p:'Holding pull',ans:T1,unit:'N',hint:'\\(T_1 = T_2/e^{\\mu\\beta}\\).',sol:`\\(T_1 = 5000/${f(e,2)} = ${f(T1,0)}\\) N, about a 30 kg pull.`}]}})()],
 exam:[
  ()=>{const m=ri(5,50,5),t=ri(10,40,5),ms=ri(0.2,0.8,0.05),mk=+(ms*0.8).toFixed(2),W=m*9.81,p=W*Math.sin(t*R),lim=ms*W*Math.cos(t*R),fr=p<=lim?p:mk*W*Math.cos(t*R);return{q:`A ${m} kg block sits on a ${t}° slope (μs = ${ms}, μk = ${mk}). What friction force acts on it?`,ans:fr,unit:'N',why:p<=lim?`Pull \\(W\\sin\\theta = ${f(p,1)}\\) N is below the limit \\(${f(lim,1)}\\) N, so it holds and friction equals the pull: ${f(p,1)} N.`:`Pull ${f(p,1)} N exceeds the limit ${f(lim,1)} N, so it slides; friction is \\(\\mu_kN = ${f(fr,1)}\\) N.`}},
  ()=>{const mu=ri(0.1,0.9,0.05);return{q:`What is the angle of repose for μs = ${mu}?`,ans:Math.atan(mu)/R,unit:'°',why:`\\(\\theta = \\tan^{-1}\\mu_s = ${f(Math.atan(mu)/R,2)}^\\circ\\).`}},
  ()=>{const m=ri(5,50,5),t=ri(10,40,5),ms=ri(0.2,0.6,0.05),W=m*9.81,P=W*(Math.sin(t*R)+ms*Math.cos(t*R));return{q:`What push parallel to a ${t}° slope starts a ${m} kg block (μs = ${ms}) moving up?`,ans:P,unit:'N',why:`Friction acts down the slope: \\(P = W(\\sin\\theta + \\mu_s\\cos\\theta) = ${f(P,1)}\\) N.`}},
  ()=>{let m,t,ms,W,h;do{m=ri(5,50,5);t=ri(25,50,5);ms=ri(0.1,0.4,0.05);W=m*9.81;h=W*(Math.sin(t*R)-ms*Math.cos(t*R))}while(h<=0);return{q:`A ${m} kg block on a ${t}° slope (μs = ${ms}) would slide down. What push up the slope just holds it?`,ans:h,unit:'N',why:`Impending motion is down, so friction helps you: \\(P = W(\\sin\\theta - \\mu_s\\cos\\theta) = ${f(h,1)}\\) N.`}},
  ()=>{let t,mk;do{t=ri(25,50,5);mk=ri(0.1,0.4,0.05)}while(Math.tan(t*R)<=mk+0.05);const a=9.81*(Math.sin(t*R)-mk*Math.cos(t*R));return{q:`A block slides down a ${t}° slope with μk = ${mk}. What is its acceleration?`,ans:a,unit:'m/s²',why:`\\(a = g(\\sin\\theta - \\mu_k\\cos\\theta) = ${f(a,2)}\\) m/s². The mass cancels.`}},
  ()=>{const mu=ri(0.2,0.4,0.05),turns=pick([0.5,1,1.5,2]),T2=ri(1000,10000,500),T1=T2/Math.exp(mu*turns*2*Math.PI);return{q:`A rope wraps ${turns} turn${turns===1?'':'s'} around a post (μ = ${mu}). The load side carries ${T2} N. What pull holds it?`,ans:T1,unit:'N',why:`\\(\\beta = ${turns}\\times2\\pi\\), \\(e^{\\mu\\beta} = ${f(Math.exp(mu*turns*2*Math.PI),2)}\\), so \\(T_1 = ${f(T1,1)}\\) N.`}},
  ()=>{const m=ri(5,20),W=m*9.81,s=W*Math.sin(10*R);return{q:`A ${m} kg block rests on a 10° slope with μs = 0.5. What friction force acts on it?`,type:'mc',o:[f(s,1)+' N',f(0.5*W*Math.cos(10*R),1)+' N',f(0.5*W,1)+' N','0 N'],a:0,diag:[null,'μsN is the maximum friction available, not what acts. The block only needs enough to stop it sliding.','That uses the full weight as the normal force and the limiting value: two mistakes.','Without friction the block would slide down a 10° slope.'],why:`It holds, so friction equals the pull down the slope: \\(W\\sin10^\\circ = ${f(s,1)}\\) N.`}}],
 lim:[{b:'μ is not a constant of nature',p:'It depends on surface finish, contamination, humidity and temperature. Handbook values are ±20% at best; design with margin.'},
  {b:'Independent of area?',p:'For hard materials yes, but tyres and rubber grip more with more area and depend on speed. Coulomb friction is a model for dry, hard contacts.'},
  {b:'Tipping before sliding',p:'A tall, narrow block can tip over before it slides. Check both: it tips when the resultant reaction leaves its base.'},
  {b:'Rolling is different',p:'A rolling wheel has static friction at the contact and almost no energy loss. Rolling resistance comes from deformation, not from μ.'}],
 sum:['Static: \\(f \\le \\mu_sN\\), and equals whatever equilibrium needs.','Sliding: \\(f = \\mu_kN\\), opposite to the motion.','Incline: holds if \\(\\tan\\theta \\le \\mu_s\\).','Push up: \\(W(\\sin\\theta+\\mu\\cos\\theta)\\); hold: \\(W(\\sin\\theta-\\mu\\cos\\theta)\\).','Rope on a post: \\(T_2/T_1 = e^{\\mu\\beta}\\).']};

/* ================= Trusses ================= */
G.truss={
 sec:{
  0:{fig:false},1:{fig:false},
  3:{fig:false,lad:{o:['Equilibrium of the joint','Geometry','Sign convention','Algebra'],st:[
    {t:'At a support joint of a symmetric triangular truss: reaction R = P/2 up, top member at angle α to the horizontal, bottom chord horizontal. Assume both members in tension (pulling away from the joint).',a:2,e:'Assuming tension everywhere means a negative answer automatically signals compression.'},
    {t:'Vertical balance:',m:'F_{AC}\\sin\\alpha + R = 0 \\;\\Rightarrow\\; F_{AC} = -\\frac{R}{\\sin\\alpha}',a:0,e:'Only the sloping member and the reaction have vertical parts.'},
    {t:'Horizontal balance:',m:'F_{AB} + F_{AC}\\cos\\alpha = 0 \\;\\Rightarrow\\; F_{AB} = R\\cot\\alpha',a:0,e:'The bottom chord must cancel the horizontal part of the sloping member.'},
    {t:'With \\(\\tan\\alpha = h/(L/2)\\): a shallow truss (small h) has small α, so both forces blow up.',a:1,e:'cot α grows without bound as the truss flattens.'}]},co:[{k:'tip',b:'Start where two unknowns meet',p:'A joint gives only two equations. Begin at a support joint with two members and work inwards, joint by joint.'}]},
  4:{fig:false,co:[{k:'tip',b:'Spotting zero-force members',p:'At an unloaded joint with two non-collinear members, both carry zero. At an unloaded joint with three members, two of them collinear, the third carries zero.'}]},
  5:{x:`<p>Watch the readouts as you change the depth ${lv('h')}: halve it and the chord forces roughly double.</p>`},
  6:{fig:false,co:[{k:'tip',b:'Method of sections in one line',p:'Cut through at most three members whose forces you do not know, then take moments about the point where two of them meet. The third drops out alone.'}]}},
 ex:[
  {h:'A roof truss support joint',q:'A symmetric triangular roof truss spans 8 m with a rise of 2 m and carries 30 kN at its apex. Find the forces in the rafter and the tie at a support.',steps:[
    {s:'Reactions: by symmetry each support carries 15 kN up.',w:Y('Why is the load shared equally?',['The truss and the load are symmetric','Pins always share equally','Because it is a triangle'],0,'Moments about either support give 15 kN at each.')},
    {s:'Rafter angle: \\(\\tan\\alpha = 2/4\\), \\(\\alpha = 26.57^\\circ\\), \\(\\sin\\alpha = 0.447\\).'},
    {s:'Vertical at the support: \\(F_r\\sin\\alpha + 15 = 0\\), so \\(F_r = -33.5\\) kN (compression).',w:Y('What does the minus sign mean?',['The rafter pushes: compression','There is an error','The force points left'],0,'We assumed tension; a negative answer means compression.')},
    {s:'Horizontal: \\(F_t + F_r\\cos\\alpha = 0\\), so \\(F_t = 30.0\\) kN (tension). The tie stops the rafters spreading.'}]},
  (()=>{const a=Math.atan(1.5/4),Fr=-20/Math.sin(a),Ft=20/Math.tan(a);return {h:'A flatter roof',q:'The same 8 m truss, now with a 1.5 m rise and 40 kN at the apex. Find the tie force.',steps:[
    {s:'Each support: 20 kN. \\(\\tan\\alpha = 1.5/4\\).'},
    {s:`Rafter: \\(F_r = -20/\\sin\\alpha = ${f(Fr,1)}\\) kN (compression).`},
    {p:'Tie force',ans:Ft,unit:'kN',hint:'\\(F_t = R\\cot\\alpha = 20\\times4/1.5\\).',sol:`\\(F_t = ${f(Ft,1)}\\) kN tension. Flatter roofs need stronger ties.`}]}})(),
  (()=>{const RA=60*6/9+40*3/9,F=RA*3/2;return {h:'Method of sections',q:'A Pratt-style truss spans 9 m in three 3 m panels and is 2 m deep. Loads of 60 kN and 40 kN act at the bottom joints 3 m and 6 m from A. Find the force in the top chord of the first panel by cutting through it.',steps:[
    {p:'Reaction at A',ans:RA,unit:'kN',hint:'Moments about the far support: \\(9R_A = 60\\times6 + 40\\times3\\).',sol:`\\(R_A = ${f(RA,2)}\\) kN.`},
    {s:'Cut through the first panel\'s top chord, diagonal and bottom chord. Take moments about the bottom joint 3 m from A, where the diagonal and bottom chord meet.'},
    {p:'Top chord force magnitude',ans:F,unit:'kN',hint:'\\(F_{top}\\times2 = R_A\\times3\\).',sol:`\\(F_{top} = ${f(RA,2)}\\times3/2 = ${f(F,1)}\\) kN, compression (top chords of a sagging truss push).`}]}})()],
 exam:[
  ()=>{const L=ri(6,16,2),h=ri(1,4,0.5),P=ri(10,80,5),a=Math.atan(h/(L/2)),F=(P/2)/Math.sin(a);return{q:`A symmetric triangular truss spans ${L} m with a rise of ${h} m and carries ${P} kN at the apex. What is the compressive force in each rafter?`,ans:F,unit:'kN',why:`\\(\\tan\\alpha = ${h}/${L/2}\\); \\(F = (P/2)/\\sin\\alpha = ${f(F,2)}\\) kN.`}},
  ()=>{const L=ri(6,16,2),h=ri(1,4,0.5),P=ri(10,80,5),F=(P/2)*(L/2)/h;return{q:`Same kind of truss: span ${L} m, rise ${h} m, ${P} kN at the apex. What is the tension in the tie?`,ans:F,unit:'kN',why:`\\(F_t = (P/2)\\cot\\alpha = (P/2)(L/2)/h = ${f(F,2)}\\) kN.`}},
  ()=>{const m=ri(5,21),j=ri(4,12),r=3;const ok=m+r===2*j;return{q:`A plane truss has ${m} members, ${j} joints and 3 support reactions. Using m + r = 2j, it is…`,type:'mc',o:['statically determinate (if stable)','a mechanism','statically indeterminate'],a:ok?0:(m+r<2*j?1:2),diag:ok?[null,'m + r equals 2j, so there are just enough unknowns.','m + r equals 2j, so it is not over-constrained.']:(m+r<2*j?['Too few unknowns for the equations: it can move.',null,'m + r is less than 2j, not more.']:['There are more unknowns than equations.','More unknowns, not fewer.',null]),why:`m + r = ${m+r}, 2j = ${2*j}: ${ok?'equal, so determinate':m+r<2*j?'fewer unknowns than equations, so a mechanism':'more unknowns than equations, so indeterminate'}.`}},
  ()=>({q:'At an unloaded joint, three members meet; two are collinear. What is the force in the third?',type:'mc',o:['Zero','Equal to the collinear members','It depends on the angle','Half the collinear force'],a:0,diag:[null,'Balance perpendicular to the collinear pair: only the third member has a component there.','The angle does not matter: nothing else can balance its perpendicular component.','There is no mechanism to split it.'],why:'Resolving perpendicular to the two collinear members leaves only the third, so it must be zero.'}),
  ()=>{const n=3,d=ri(2,4,0.5),pnl=ri(2,4,0.5),P=ri(20,60,10),L=n*pnl,RA=P*(L-pnl)/L,F=RA*pnl/d;return{q:`A truss of three ${pnl} m panels, ${d} m deep, carries ${P} kN at the bottom joint ${pnl} m from support A. Using the method of sections, what is the top-chord force in the first panel?`,ans:F,unit:'kN',why:`\\(R_A = ${P}\\times${L-pnl}/${L} = ${f(RA,2)}\\) kN. Moments about the bottom joint at ${pnl} m: \\(F\\times${d} = R_A\\times${pnl}\\), so \\(F = ${f(F,2)}\\) kN (compression).`}},
  ()=>({q:'Why can truss members be designed as carrying only axial force?',type:'mc',o:['Loads act only at pinned joints, so each member is a two-force member','Steel cannot bend','Triangles never bend','Bending is always small enough to ignore'],a:0,diag:[null,'Steel bends perfectly well; it is the loading arrangement that prevents bending.','The triangle keeps the shape rigid, but it is the pins and joint loads that remove bending.','That is a consequence of the idealisation, not the reason.'],why:'Pinned ends and loads only at joints make every member a two-force member: pure tension or compression.'})],
 lim:[{b:'Joints are not really pins',p:'Bolted and welded gussets transmit some moment, giving secondary bending stresses. Usually 10–20% extra; designers check them.'},
  {b:'Loads between joints',p:'A purlin resting mid-member, or a member\'s own weight, bends it. Then the member is a beam-column, not a pure axial member.'},
  {b:'Compression members buckle',p:'A truss member in compression fails by buckling long before it crushes. Long top chords need bracing (see Column buckling).'},
  {b:'Indeterminate trusses',p:'Extra diagonals or supports give more unknowns than equations, and member forces then depend on their stiffness.'}],
 sum:['Ideal truss: pinned joints, joint loads, two-force members.','\\(m + r = 2j\\) is necessary for a determinate truss, but not sufficient: the members must also be arranged to make it stable.','Joints: start with two unknowns; assume tension, negative = compression.','Sections: cut ≤ 3 members, take moments where two meet.','Shallow trusses carry larger chord forces: \\(F \\propto \\cot\\alpha\\).']};

/* ================= Frames & machines ================= */
G.frames={
 sec:{
  0:{fig:false},2:{fig:false},5:{fig:false},
  1:{fig:false,co:[{k:'tip',b:'Two-force members first',p:'Find every member loaded only at two pins. Its force lies along the pin-to-pin line, which removes one unknown per member before you start.'}]},
  3:{lad:{o:['Free-body diagram','Moment equilibrium','Force equilibrium','Geometry'],st:[
    {t:'Isolate the horizontal beam: pin A at the wall, strut force S along the strut at angle φ, load P at the tip, distance L from A.',a:0,e:'The strut is a two-force member, so its force direction is known.'},
    {t:'Moments about A:',m:'S\\sin\\phi\\;c = P\\,a',a:1,e:'Only the strut and the load have moments about A; c is where the strut attaches, a where the load acts.'},
    {t:'So',m:'S = \\frac{P\\,a}{c\\sin\\phi}',a:3,e:'A steeper strut (larger φ) or an attachment further out (larger c) reduces the strut force.'},
    {t:'Then the pin at A:',m:'A_x = S\\cos\\phi,\\qquad A_y = P - S\\sin\\phi',a:2,e:'Force balance on the beam. A negative \\(A_y\\) means the pin pulls down.'}]}},
  4:{x:`<p>Try it: raise the strut's wall point ${lv('hD')} and watch the strut force fall.</p>`},
  6:{fig:false,co:[{k:'warn',b:'Mechanical advantage is not free',p:'A machine that multiplies force divides distance by the same ratio. Work in equals work out (minus friction).'}]}},
 ex:[
  (()=>{const phi=Math.atan(1.5/2.1),S=10*3/(2.1*Math.sin(phi));return {h:'Wall bracket',set:{L:3,a:100,c:70,hD:1.5,P:10},q:'A 3 m horizontal beam is pinned to a wall at A. A strut from a point 1.5 m below A meets the beam 2.1 m out. A 10 kN load hangs at the tip. Find the strut force.',steps:[
    {s:`Strut angle: \\(\\tan\\phi = 1.5/2.1\\), \\(\\phi = ${f(phi/R,1)}^\\circ\\).`,w:Y('Why is the strut force along the strut?',['It is a two-force member','Struts are always at 45°','The wall pushes that way'],0,'Pinned at both ends with no load between: force along the pin line.')},
    {s:`Moments about A: \\(S\\sin\\phi\\times2.1 = 10\\times3\\), so \\(S = ${f(S,1)}\\) kN compression.`,w:Y('Why moments about A?',['It removes both pin reactions at A','A carries the load','Because the strut starts there'],0,'Two unknowns vanish at once.')},
    {s:`Pin at A: \\(A_x = S\\cos\\phi = ${f(S*Math.cos(phi),1)}\\) kN, \\(A_y = 10 - S\\sin\\phi = ${f(10-S*Math.sin(phi),2)}\\) kN, so the pin pulls the beam down.`}]}})(),
  (()=>{const phi=Math.atan(2.4/2.1),S=10*3/(2.1*Math.sin(phi));return {h:'A steeper strut',set:{L:3,a:100,c:70,hD:2.4,P:10},q:'Same bracket, but the strut now starts 2.4 m below A. Find the new strut force.',steps:[
    {s:`\\(\\tan\\phi = 2.4/2.1\\), \\(\\phi = ${f(phi/R,1)}^\\circ\\).`},
    {p:'Strut force',ans:S,unit:'kN',hint:'\\(S = Pa/(c\\sin\\phi)\\).',sol:`\\(S = 30/(2.1\\sin${f(phi/R,1)}^\\circ) = ${f(S,1)}\\) kN, about ${f(100*(1-S/24.6),0)}% less.`}]}})(),
  (()=>{const F=150*90/25;return {h:'Pliers',q:'A hand squeezes pliers with 150 N at 90 mm from the pivot. The jaws grip 25 mm from the pivot. Find the gripping force and the pin force.',steps:[
    {p:'Gripping force',ans:F,unit:'N',hint:'Moments about the pivot on one handle: \\(F\\times25 = 150\\times90\\).',sol:`\\(F = ${f(F,0)}\\) N: a mechanical advantage of 3.6.`},
    {p:'Force in the pivot pin',ans:F+150,unit:'N',hint:'Force balance on one half: hand and jaw forces act the same way relative to the pin.',sol:`\\(F_{pin} = 540 + 150 = ${f(F+150,0)}\\) N.`}]}})()],
 exam:[
  ()=>{const L=ri(2,4,0.5),c=ri(1,L,0.5),h=ri(0.5,3,0.5),P=ri(5,50,5),phi=Math.atan(h/c),S=P*L/(c*Math.sin(phi));return{q:`A horizontal ${L} m beam is pinned at a wall. A strut from ${h} m below the pin meets the beam ${c} m out. A ${P} kN load hangs at the tip. What is the strut force?`,ans:S,unit:'kN',why:`\\(\\tan\\phi = ${h}/${c}\\). Moments about the pin: \\(S\\sin\\phi\\,c = PL\\), so \\(S = ${f(S,2)}\\) kN.`}},
  ()=>{const a=ri(60,150,10),b=ri(15,40,5),F=ri(100,300,25);return{q:`Cutters: a ${F} N hand force acts ${a} mm from the pivot; the blades are ${b} mm from it. What cutting force results?`,ans:F*a/b,unit:'N',why:`\\(F_{cut} = F a/b = ${f(F*a/b,1)}\\) N.`}},
  ()=>{const L=ri(2,4,0.5),c=ri(1,L,0.5),h=ri(0.5,3,0.5),P=ri(5,50,5),phi=Math.atan(h/c),S=P*L/(c*Math.sin(phi));return{q:`Same type of bracket (${L} m beam, strut from ${h} m below meeting ${c} m out, ${P} kN at the tip). What is the horizontal reaction at the wall pin?`,ans:S*Math.cos(phi),unit:'kN',why:`\\(A_x = S\\cos\\phi = ${f(S,2)}\\cos${f(phi/R,1)}^\\circ = ${f(S*Math.cos(phi),2)}\\) kN.`}},
  ()=>({q:'When you take a frame apart at a pin, the forces on the two members at that pin are…',type:'mc',o:['equal and opposite','equal and in the same direction','unrelated','both zero'],a:0,diag:[null,'Newton\'s third law: action and reaction are opposite.','They are an action–reaction pair, so they are linked.','Only if nothing is transmitted through the pin.'],why:'Newton\'s third law: whatever member 1 does to member 2 at the pin, member 2 does the opposite to member 1.'}),
  ()=>({q:'A frame differs from a truss because…',type:'mc',o:['at least one member carries loads at more than two points, so it bends','it has no triangles','its joints are welded','it carries only vertical loads'],a:0,diag:[null,'Frames can contain triangles too.','Joint type is not the distinction; loading is.','Load direction does not matter.'],why:'A multi-force member carries bending as well as axial force, so you cannot use the method of joints alone.'})],
 lim:[{b:'Pins are frictionless',p:'Real pins have friction, which matters in mechanisms (efficiency) more than in static frames.'},
  {b:'Rigid members',p:'Bending of the beam changes the geometry slightly. For stiff frames this is negligible.'},
  {b:'Strut buckling',p:'The strut is in compression. A long, slender strut must be checked for buckling, not just for force.'}],
 sum:['Identify two-force members first: force along the pin-to-pin line.','Dismember the frame; pin forces are equal and opposite on the two parts.','Strut force: \\(S = Pa/(c\\sin\\phi)\\). Steeper and further out means less force.','Mechanical advantage = output force / input force = input distance / output distance.']};

/* ================= Centroid & moment of inertia ================= */
G.section={
 sec:{
  0:{fig:false},5:{fig:false},6:{fig:false},
  2:{fig:false,lad:{o:['Definition','Integration','Algebra','Geometry'],st:[
    {t:'Second moment of area about the centroidal axis:',m:'I = \\int_A y^2\\,dA',a:0,e:'Each bit of area weighted by the square of its distance from the axis.'},
    {t:'For a rectangle b × h, take strips of width b and height dy:',m:'I = \\int_{-h/2}^{h/2} y^2\\,b\\,dy',a:1,e:'\\(dA = b\\,dy\\).'},
    {t:'Integrate:',m:'I = b\\left[\\tfrac{y^3}{3}\\right]_{-h/2}^{h/2} = \\frac{bh^3}{12}',a:2,e:'\\(2\\times(h/2)^3/3 = h^3/12\\).'}]}},
  3:{fig:false,lad:{o:['Definition','Algebra','Centroid property','Geometry'],st:[
    {t:'Measure y from the centroid and shift the axis a distance d:',m:'I_{axis} = \\int (y+d)^2\\,dA',a:0,e:'Every point is now d further from the new axis.'},
    {t:'Expand:',m:'= \\int y^2 dA + 2d\\int y\\,dA + d^2\\int dA',a:1,e:'Ordinary algebra inside the integral.'},
    {t:'The middle term vanishes because y is measured from the centroid:',m:'I_{axis} = I_c + A d^2',a:2,e:'\\(\\int y\\,dA = 0\\) about a centroidal axis: that is what the centroid is.'}]},co:[{k:'warn',b:'Only from the centroid',p:'\\(I = I_c + Ad^2\\) shifts <i>from the centroidal axis</i>. Shifting between two non-centroidal axes needs two steps.'}]},
  4:{x:`<p>Try it: with flange width ${lv('B')} and depth ${lv('H')}, compare how much I changes for a 10% change in each.</p>`},
  1:{fig:false,co:[{k:'tip',b:'Use a table',p:'Columns: part, A, ȳ, Aȳ, I_c, d, Ad². Sum the columns. It is the single most reliable way to do composite sections in an exam.'}]}},
 ex:[
  (()=>{const p=[[150*20,140,150*20**3/12],[20*130,65,20*130**3/12]],A=p.reduce((s,x)=>s+x[0],0),yb=p.reduce((s,x)=>s+x[0]*x[1],0)/A,I=p.reduce((s,x)=>s+x[2]+x[0]*(x[1]-yb)**2,0);
   return {h:'Centroid and I of a T',set:{sh:'T',B:150,H:150,tf:20,tw:20},q:'A T-section has a 150 × 20 mm flange on a 20 × 130 mm web. Find its centroid and its second moment of area about the centroidal axis.',steps:[
    {s:'Areas: flange 3000 mm² at y = 140 mm; web 2600 mm² at y = 65 mm (from the bottom).',w:Y('Why measure from the bottom?',['Any reference works, as long as it is the same for both parts','The centroid is always at the bottom','It makes the answer smaller'],0,'The reference cancels in the end; pick one that keeps numbers positive.')},
    {s:`\\(\\bar y = \\dfrac{3000\\times140 + 2600\\times65}{5600} = ${f(yb,1)}\\) mm.`,w:Y('Why is it above mid-depth?',['The flange holds more area and is higher up','The web is thinner','Centroids are always above the middle'],0,'A weighted average pulled towards the bigger area.')},
    {s:`\\(I = \\dfrac{150\\cdot20^3}{12} + 3000(${f(140-yb,1)})^2 + \\dfrac{20\\cdot130^3}{12} + 2600(${f(65-yb,1)})^2 = ${f(I/1e6,2)}\\times10^6\\) mm⁴.`,w:Y('Why add \\(Ad^2\\) for each part?',['Each part\'s own I is about its own centroid','To include the weight','To account for shear'],0,'Parallel axis theorem for each part.')}]}})(),
  (()=>{const p=[[200*20,290,200*20**3/12],[12*260,150,12*260**3/12],[200*20,10,200*20**3/12]],A=p.reduce((s,x)=>s+x[0],0),I=p.reduce((s,x)=>s+x[2]+x[0]*(x[1]-150)**2,0);
   return {h:'An I-section',set:{sh:'I',B:200,H:300,tf:20,tw:12},q:'An I-section is 300 mm deep with 200 × 20 mm flanges and a 12 mm web. Find I about the horizontal centroidal axis.',steps:[
    {s:'By symmetry the centroid is at mid-depth, 150 mm up.'},
    {s:'Each flange: \\(A = 4000\\) mm², \\(d = 140\\) mm. Web: 12 × 260 mm, \\(d = 0\\).'},
    {p:'I of the section (in 10⁶ mm⁴)',ans:I/1e6,unit:'× 10⁶ mm⁴',hint:'\\(2\\left(\\frac{200\\cdot20^3}{12} + 4000\\cdot140^2\\right) + \\frac{12\\cdot260^3}{12}\\).',sol:`\\(I = ${f(I/1e6,1)}\\times10^6\\) mm⁴. The flanges supply ${f(100*2*(4000*140**2)/I,0)}% of it.`}]}})(),
  (()=>{const A=40*10+10*60,xb=(400*20+600*5)/1000,yb=(400*5+600*40)/1000;return {h:'An angle section',set:{sh:'L',B:40,H:70,tf:10,tw:10},q:'An L-section has a 70 mm vertical leg and a 40 mm horizontal leg, both 10 mm thick. Find its centroid.',steps:[
    {s:'Split into a 10 × 70 vertical leg (A = 700) and a 30 × 10 horizontal piece (A = 300)… or, as here, a 40 × 10 bottom leg (A = 400, centre at x = 20, y = 5) plus a 10 × 60 upright (A = 600, centre at x = 5, y = 40).'},
    {p:'x̄ from the left edge',ans:xb,unit:'mm',hint:'\\(\\bar x = (400\\times20 + 600\\times5)/1000\\).',sol:`\\(\\bar x = ${f(xb,1)}\\) mm.`},
    {p:'ȳ from the bottom',ans:yb,unit:'mm',hint:'\\(\\bar y = (400\\times5 + 600\\times40)/1000\\).',sol:`\\(\\bar y = ${f(yb,1)}\\) mm. The centroid lies outside the metal: common for angles.`}]}})()],
 exam:[
  ()=>{const b=ri(50,300,10),h=ri(50,400,10);return{q:`What is the second moment of area of a ${b} × ${h} mm rectangle about its horizontal centroidal axis (h is the vertical side)? Give it in 10⁶ mm⁴.`,ans:b*h**3/12/1e6,unit:'× 10⁶ mm⁴',why:`\\(I = bh^3/12 = ${f(b*h**3/12/1e6,3)}\\times10^6\\) mm⁴.`}},
  ()=>{const bf=ri(100,200,10),tf=ri(10,30,5),tw=ri(10,30,5),hw=ri(80,200,10),A1=bf*tf,A2=tw*hw,yb=(A1*(hw+tf/2)+A2*hw/2)/(A1+A2);return{q:`A T-section: ${bf} × ${tf} mm flange on a ${tw} × ${hw} mm web. Where is its centroid, measured from the bottom of the web?`,ans:yb,unit:'mm',why:`\\(\\bar y = \\dfrac{${A1}\\times${hw+tf/2} + ${A2}\\times${hw/2}}{${A1+A2}} = ${f(yb,2)}\\) mm.`}},
  ()=>{const b=ri(50,200,10),h=ri(50,300,10),I=b*h**3/12+b*h*(h/2)**2;return{q:`What is I of a ${b} × ${h} mm rectangle about its <b>base</b>, in 10⁶ mm⁴?`,ans:I/1e6,unit:'× 10⁶ mm⁴',why:`\\(I = bh^3/12 + A(h/2)^2 = bh^3/3 = ${f(I/1e6,3)}\\times10^6\\) mm⁴.`}},
  ()=>{const d=ri(20,200,10);return{q:`What is I of a solid circle of diameter ${d} mm about a diameter, in 10⁶ mm⁴?`,ans:Math.PI*d**4/64/1e6,unit:'× 10⁶ mm⁴',why:`\\(I = \\pi d^4/64 = ${f(Math.PI*d**4/64/1e6,4)}\\times10^6\\) mm⁴.`}},
  ()=>{const b=ri(100,200,10),tf=ri(10,25,5),tw=ri(6,15,1),H=ri(200,500,50),hw=H-2*tf,I=(b*H**3-(b-tw)*hw**3)/12;return{q:`An I-section is ${H} mm deep with ${b} × ${tf} mm flanges and a ${tw} mm web. What is I about the strong axis, in 10⁶ mm⁴?`,ans:I/1e6,unit:'× 10⁶ mm⁴',why:`Outer rectangle minus the two side voids: \\(I = [${b}\\cdot${H}^3 - ${b-tw}\\cdot${hw}^3]/12 = ${f(I/1e6,2)}\\times10^6\\) mm⁴.`}},
  ()=>{const b=ri(50,150,10),h=ri(100,300,10);const Ic=b*h**3/12;return{q:`A ${b} × ${h} mm rectangle. A student writes I about the base as bh³/12 + A·h². Which is correct about the base?`,type:'mc',o:[f(b*h**3/3/1e6,3)+' × 10⁶ mm⁴',f((Ic+b*h*h*h)/1e6,3)+' × 10⁶ mm⁴',f(Ic/1e6,3)+' × 10⁶ mm⁴',f(b*h**3/6/1e6,3)+' × 10⁶ mm⁴'],a:0,diag:[null,'The shift d is the distance from the centroid to the base, h/2, not h.','That is about the centroid, not the base.','That would need d² = h²/12, which isn\'t the distance to the base.'],why:'\\(d = h/2\\), so \\(I_{base} = bh^3/12 + bh(h/2)^2 = bh^3/3\\).'}},
  ()=>{const A=ri(2000,10000,500),I=ri(5,200,5);return{q:`A section has A = ${A} mm² and I = ${I} × 10⁶ mm⁴. What is its radius of gyration?`,ans:Math.sqrt(I*1e6/A),unit:'mm',why:`\\(r = \\sqrt{I/A} = ${f(Math.sqrt(I*1e6/A),2)}\\) mm.`}}],
 lim:[{b:'Thin-walled approximations',p:'Many tables treat flanges and webs as lines. Fine for thin sections; for thick ones use the exact rectangles.'},
  {b:'Unsymmetric sections bend sideways',p:'For an angle or a Z-section, the axes of greatest and least I are tilted. Bending about the "obvious" axes then needs the product of inertia \\(I_{xy}\\).'},
  {b:'Fillets and holes',p:'Rolled sections have root fillets that add area near the web; bolt holes remove it. Section tables account for both; hand calculations usually don\'t.'}],
 sum:['Centroid: \\(\\bar y = \\sum A_i y_i/\\sum A_i\\).','Rectangle: \\(I = bh^3/12\\); circle: \\(\\pi d^4/64\\).','Parallel axis: \\(I = I_c + Ad^2\\), shifting from the centroid only.','Section modulus \\(Z = I/c\\); radius of gyration \\(r = \\sqrt{I/A}\\).','Depth counts cubed: put area far from the axis.']};

/* ================= Virtual work ================= */
G.virtual={
 out:{Q:v=>f(v.P/(2*Math.tan(v.th*R)),1)+' N'},
 sec:{
  2:{lad:{o:['Virtual work principle','Geometry','Calculus','Algebra'],st:[
    {t:'For the two-bar linkage: P acts down at the middle joint B, Q pushes horizontally at the slider C. Positions: \\(y_B = L\\sin\\theta\\), \\(x_C = 2L\\cos\\theta\\).',a:1,e:'Write coordinates of the points where the forces act, measured from a fixed point.'},
    {t:'Give θ a small virtual change δθ:',m:'\\delta y_B = L\\cos\\theta\\,\\delta\\theta,\\qquad \\delta x_C = -2L\\sin\\theta\\,\\delta\\theta',a:2,e:'Differentiate each coordinate.'},
    {t:'Total virtual work is zero in equilibrium:',m:'-P\\,\\delta y_B - Q\\,\\delta x_C = 0',a:0,e:'P acts down (opposite to +y), Q acts in −x.'},
    {t:'Substitute and cancel δθ:',m:'Q = \\frac{P\\cos\\theta}{2\\sin\\theta} = \\frac{P}{2\\tan\\theta}',a:3,e:'One equation, no reactions needed.'}]},x:`<p>Live: at θ = ${lv('th')} with P = ${lv('P')}, it takes Q = ${out('Q')}.</p>`},
  0:{fig:false},1:{fig:false},4:{fig:false},5:{fig:false},
  3:{fig:false,co:[{k:'tip',b:'Why reactions vanish',p:'A smooth support does no work because it moves only perpendicular to its own reaction. Only active forces appear in the equation.'}]},
  6:{fig:false,co:[{k:'warn',b:'Near-flat linkages',p:'As θ → 0, Q → ∞ in the formula. Toggle clamps exploit this, but small manufacturing errors then cause huge forces.'}]}},
 ex:[
  (()=>{const Q=500/(2*Math.tan(40*R));return {h:'Holding the linkage',set:{th:40,P:500,L:1},q:'Two 1 m bars form a linkage at θ = 40°. A 500 N load acts down at the middle pin. What horizontal force at the slider holds it?',steps:[
    {s:'Coordinates: \\(y_B = \\sin\\theta\\), \\(x_C = 2\\cos\\theta\\) (L = 1 m).',w:Y('Why write positions first?',['Virtual displacements are their derivatives','The forces are unknown','To find the reactions'],0,'Geometry first, then differentiate.')},
    {s:'\\(\\delta y_B = \\cos\\theta\\,\\delta\\theta\\), \\(\\delta x_C = -2\\sin\\theta\\,\\delta\\theta\\).',w:Y('Why is δx_C negative?',['Raising B pulls the slider inwards','Because Q is negative','It is a sign error'],0,'As θ increases the bars stand up and C moves towards A.')},
    {s:`\\(-500\\cos40^\\circ + 2Q\\sin40^\\circ = 0\\), so \\(Q = ${f(Q,1)}\\) N.`,w:Y('Why could we ignore the pin reaction at A?',['A does not move, so its reaction does no work','It is zero','It is vertical'],0,'Forces at fixed points do no virtual work.')}]}})(),
  (()=>{const Q=500/(2*Math.tan(15*R));return {h:'Nearly flat',set:{th:15,P:500,L:1},q:'Same linkage at θ = 15°. Find Q.',steps:[
    {p:'Holding force Q',ans:Q,unit:'N',hint:'\\(Q = P/(2\\tan\\theta)\\).',sol:`\\(Q = 500/(2\\tan15^\\circ) = ${f(Q,0)}\\) N, nearly twice the load.`},
    {s:'The flatter the linkage, the larger Q. This is the toggle effect.'}]}})(),
  (()=>{const F=20000*1.5/(2*Math.PI*1000)*1000;return {h:'Screw jack by energy',q:'A screw jack with a 6 mm lead lifts 20 kN. The handle radius is 300 mm. Ignoring friction, what force at the handle is needed?',steps:[
    {s:'One turn of the handle moves the hand \\(2\\pi\\times0.3 = 1.885\\) m and raises the load 6 mm.'},
    {p:'Handle force',ans:20000*0.006/(2*Math.PI*0.3),unit:'N',hint:'Virtual work: \\(F\\times1.885 = 20\\,000\\times0.006\\).',sol:`\\(F = ${f(20000*0.006/(2*Math.PI*0.3),1)}\\) N.`},
    {s:'Real screw jacks need 3–4 times more because of thread friction.'}]}})()],
 exam:[
  ()=>{const P=ri(100,2000,50),th=ri(15,75,5);return{q:`A two-bar linkage (equal bars) carries ${P} N downward at its middle pin. At θ = ${th}° above the horizontal, what horizontal force at the slider holds it?`,ans:P/(2*Math.tan(th*R)),unit:'N',why:`\\(Q = P/(2\\tan\\theta) = ${f(P/(2*Math.tan(th*R)),1)}\\) N.`}},
  ()=>{const W=ri(5,50,5)*1000,lead=ri(3,12),r=ri(150,500,50);return{q:`A frictionless screw jack (lead ${lead} mm, handle radius ${r} mm) lifts ${W/1000} kN. What handle force is needed?`,ans:W*lead/(2*Math.PI*r),unit:'N',why:`\\(F\\cdot2\\pi r = W\\cdot\\text{lead}\\), so \\(F = ${f(W*lead/(2*Math.PI*r),1)}\\) N.`}},
  ()=>{const a=ri(0.2,1,0.1),b=ri(1,3,0.5),P=ri(100,1000,50);return{q:`A lever pivots at O. A ${P} N load sits ${a} m from O on one side. Using virtual work, what force ${b} m from O on the other side holds it?`,ans:P*a/b,unit:'N',why:`Rotate by δθ: \\(F b\\,\\delta\\theta = P a\\,\\delta\\theta\\), so \\(F = ${f(P*a/b,2)}\\) N.`}},
  ()=>({q:'Which forces can you leave out of a virtual-work equation for a frictionless mechanism?',type:'mc',o:['Reactions at fixed supports and smooth guides','All gravity forces','Applied loads','Spring forces'],a:0,diag:[null,'Gravity does work whenever its point of application moves vertically.','Applied loads are exactly what the equation balances.','A spring does work as it stretches; include it.'],why:'Workless constraints (fixed pins, smooth guides) do no virtual work.'}),
  ()=>{const n=pick([2,3,4]),W=ri(100,1000,100);return{q:`A pulley system lifts a ${W} N load. Pulling the rope 1 m raises the load ${1/n} m. Ignoring friction, what pull is needed?`,ans:W/n,unit:'N',why:`Virtual work: \\(F\\times1 = W\\times${f(1/n,3)}\\), so \\(F = ${f(W/n,1)}\\) N.`}}],
 lim:[{b:'Ideal, frictionless systems',p:'Friction does negative work and must be added as an active force. Then the simple equalities become inequalities.'},
  {b:'One degree of freedom at a time',p:'With several independent coordinates, you need one virtual-work equation per coordinate.'},
  {b:'Small displacements',p:'Virtual displacements are infinitesimal; you cannot use finite movements of a mechanism whose geometry changes.'}],
 sum:['Equilibrium ⇔ total virtual work of active forces = 0 for every admissible δ.','Write positions, differentiate, then balance work.','Workless reactions drop out: fixed pins, smooth guides, rolling contacts.','Linkage: \\(Q = P/(2\\tan\\theta)\\); screw: \\(F\\cdot2\\pi r = W\\cdot\\text{lead}\\).']};

/* ================= Kinematics ================= */
const kR=v=>{const vx=v.v0*Math.cos(v.ang*R),vy=v.v0*Math.sin(v.ang*R),T=(vy+Math.sqrt(vy*vy+2*9.81*v.h0))/9.81;return{vx,vy,T,R:vx*T,H:v.h0+vy*vy/(2*9.81)}};
G.kinematics={
 out:{R:v=>f(kR(v).R,1)+' m',H:v=>f(kR(v).H,1)+' m'},
 sec:{
  0:{fig:false},2:{fig:false},6:{fig:false},
  1:{fig:false,lad:{o:['Definition','Calculus','Algebra','Substitution'],st:[
    {t:'Constant acceleration means',m:'\\frac{dv}{dt} = a \\;\\Rightarrow\\; v = u + at',a:1,e:'Integrate once with \\(v(0)=u\\).'},
    {t:'Velocity is the rate of change of position:',m:'\\frac{ds}{dt} = u + at \\;\\Rightarrow\\; s = ut + \\tfrac12at^2',a:1,e:'Integrate again with \\(s(0)=0\\).'},
    {t:'Eliminate t between the two:',m:'v^2 = u^2 + 2as',a:3,e:'Substitute \\(t = (v-u)/a\\) into the second equation.'}]},co:[{k:'warn',b:'Only for constant acceleration',p:'These three equations fail the moment a changes, for example with air drag or a spring. Then integrate a(t) directly.'}]},
  4:{x:`<p>Live: at ${lv('v0')} and ${lv('ang')}, the range is ${out('R')} and the peak height ${out('H')}.</p>`,lad:{o:['Kinematics','Algebra','Trig identity'],st:[
    {t:'Time to land back at launch height: \\(y = v_0\\sin\\theta\\,t - \\tfrac12gt^2 = 0\\):',m:'T = \\frac{2v_0\\sin\\theta}{g}',a:0,e:'The non-zero root of the quadratic.'},
    {t:'Range is horizontal speed times flight time:',m:'R = v_0\\cos\\theta\\cdot T = \\frac{2v_0^2\\sin\\theta\\cos\\theta}{g}',a:1,e:'Horizontal velocity is constant.'},
    {t:'Use \\(2\\sin\\theta\\cos\\theta = \\sin2\\theta\\):',m:'R = \\frac{v_0^2\\sin2\\theta}{g}',a:2,e:'Maximum at 45°, and complementary angles (30° and 60°) give the same range.'}]}},
  5:{fig:false,co:[{k:'tip',b:'Curvature from n–t components',p:'At the top of a trajectory the velocity is horizontal and all of g is normal, so \\(\\rho = v_x^2/g\\).'}]}},
 ex:[
  (()=>{const v=20,R0=v*v/9.81,H=v*v*0.5/(2*9.81),T=2*v*Math.sin(45*R)/9.81;return {h:'A 45° throw',set:{v0:20,ang:45,h0:0},q:'A ball leaves the ground at 20 m/s and 45°. Find its range, maximum height and flight time.',steps:[
    {s:'Components: \\(v_x = v_y = 20\\cos45^\\circ = 14.14\\) m/s.',w:Y('Why split the motion?',['Horizontal and vertical motions are independent','Gravity acts at 45°','To get smaller numbers'],0,'Gravity acts only vertically, so x and y can be treated separately.')},
    {s:`Flight time: \\(T = 2v_y/g = ${f(T,2)}\\) s.`,w:Y('Why 2v_y/g?',['Time up equals time down for the same height','It is always 2 s','Because of air resistance'],0,'Symmetric parabola: up and down take equal times.')},
    {s:`Range: \\(R = v_x T = ${f(R0,1)}\\) m. Height: \\(v_y^2/2g = ${f(H,1)}\\) m.`,w:Y('Why is the height a quarter of the range here?',['At 45°, \\(H/R = \\tan\\theta/4 = 1/4\\)','Coincidence','Gravity halves it twice'],0,'In general \\(H/R = \\tan\\theta/4\\).')}]}})(),
  (()=>{const vx=15,T=Math.sqrt(2*40/9.81);return {h:'Off a cliff',set:{v0:15,ang:0,h0:40},q:'A stone is thrown horizontally at 15 m/s from a 40 m cliff. Where does it land?',steps:[
    {p:'Time to fall 40 m',ans:T,unit:'s',hint:'Vertical motion starts at rest: \\(40 = \\tfrac12gt^2\\).',sol:`\\(t = \\sqrt{80/9.81} = ${f(T,2)}\\) s.`},
    {s:`Horizontal distance: \\(15\\times${f(T,2)} = ${f(vx*T,1)}\\) m from the base.`},
    {s:`Impact speed: \\(\\sqrt{15^2 + (9.81\\times${f(T,2)})^2} = ${f(Math.hypot(15,9.81*T),1)}\\) m/s.`}]}})(),
  (()=>{const v=25,th=30,h=10,vy=v*Math.sin(th*R),T=(vy+Math.sqrt(vy*vy+2*9.81*h))/9.81,Rg=v*Math.cos(th*R)*T;return {h:'Launching from a height',set:{v0:25,ang:30,h0:10},q:'A ball is kicked at 25 m/s, 30° above horizontal, from a 10 m high platform. How far out does it land?',steps:[
    {p:'Flight time',ans:T,unit:'s',hint:'Solve \\(-10 = v_y t - \\tfrac12gt^2\\) with \\(v_y = 12.5\\) m/s; take the positive root.',sol:`\\(t = (12.5 + \\sqrt{12.5^2 + 2\\cdot9.81\\cdot10})/9.81 = ${f(T,2)}\\) s.`},
    {p:'Horizontal distance',ans:Rg,unit:'m',hint:'\\(x = v_0\\cos\\theta\\,t\\).',sol:`\\(x = 21.65\\times${f(T,2)} = ${f(Rg,1)}\\) m.`}]}})()],
 exam:[
  ()=>{const v=ri(10,50,5),th=ri(15,75,5);return{q:`A projectile is launched at ${v} m/s and ${th}° over level ground. What is its range?`,ans:v*v*Math.sin(2*th*R)/9.81,unit:'m',why:`\\(R = v_0^2\\sin2\\theta/g = ${f(v*v*Math.sin(2*th*R)/9.81,2)}\\) m.`}},
  ()=>{const v=ri(10,50,5),th=ri(15,75,5);return{q:`Same launch, ${v} m/s at ${th}°. What is the maximum height?`,ans:(v*Math.sin(th*R))**2/(2*9.81),unit:'m',why:`\\(H = (v_0\\sin\\theta)^2/2g = ${f((v*Math.sin(th*R))**2/19.62,2)}\\) m.`}},
  ()=>{const u=ri(5,30),h=ri(10,80,5),t=Math.sqrt(2*h/9.81);return{q:`A ball rolls off a ${h} m high table at ${u} m/s. How far from the table does it land?`,ans:u*t,unit:'m',why:`Fall time \\(\\sqrt{2h/g} = ${f(t,3)}\\) s; distance \\(u t = ${f(u*t,2)}\\) m.`}},
  ()=>{const u=ri(0,20),a=ri(1,10,0.5),s=ri(10,200,10);return{q:`A car starts at ${u} m/s and accelerates uniformly at ${a} m/s². What is its speed after ${s} m?`,ans:Math.sqrt(u*u+2*a*s),unit:'m/s',why:`\\(v^2 = u^2 + 2as\\), so \\(v = ${f(Math.sqrt(u*u+2*a*s),2)}\\) m/s.`}},
  ()=>{const v=ri(10,40,5),th=ri(20,70,10),vx=v*Math.cos(th*R);return{q:`At the top of its flight, a projectile launched at ${v} m/s and ${th}° has what radius of curvature?`,ans:vx*vx/9.81,unit:'m',why:`At the top \\(v = v_x = ${f(vx,2)}\\) m/s and the normal acceleration is g, so \\(\\rho = v^2/g = ${f(vx*vx/9.81,2)}\\) m.`}},
  ()=>({q:'Two balls are launched at the same speed at 30° and 60° over level ground. Ignoring drag, which lands further away?',type:'mc',o:['They land at the same distance','The 30° ball','The 60° ball','It depends on the speed'],a:0,diag:[null,'It stays in the air for less time, which exactly offsets its faster horizontal speed.','It goes higher and stays up longer, but moves slower horizontally.','Both ranges scale with v², so speed does not change which is further.'],why:'\\(R \\propto \\sin2\\theta\\), and \\(\\sin60^\\circ = \\sin120^\\circ\\).'})],
 lim:[{b:'No air resistance',p:'Drag shortens a real cricket ball\'s range by 20–40% and moves the best angle below 45°. The parabola is the vacuum answer.'},
  {b:'Constant g',p:'Fine near the Earth\'s surface. Rockets and long-range shells need g that varies with height and a rotating Earth.'},
  {b:'Particles',p:'Spin, lift (the Magnus effect) and tumbling are ignored. A spinning ball curves; a particle cannot.'}],
 sum:['Constant a: \\(v = u+at\\), \\(s = ut+\\tfrac12at^2\\), \\(v^2=u^2+2as\\).','Projectile: x and y independent; \\(v_x\\) constant, \\(a_y = -g\\).','Level ground: \\(R = v_0^2\\sin2\\theta/g\\), \\(H = (v_0\\sin\\theta)^2/2g\\).','n–t: \\(a_n = v^2/\\rho\\), \\(a_t = dv/dt\\).']};

/* ================= Work, energy & impulse ================= */
G.energy={
 out:{E:v=>f(0.5*v.k*v.x*v.x,2)+' J',v:v=>f(Math.sqrt(v.k*v.x*v.x/v.m),2)+' m/s'},
 sec:{
  0:{fig:false},4:{fig:false},5:{fig:false},
  1:{fig:false,lad:{o:['Newton\'s 2nd law','Calculus','Definition','Algebra'],st:[
    {t:'Start from Newton\'s second law along the path:',m:'F = m\\frac{dv}{dt}',a:0,e:'Only the tangential force changes speed.'},
    {t:'Use the chain rule to swap time for distance:',m:'\\frac{dv}{dt} = \\frac{dv}{ds}\\frac{ds}{dt} = v\\frac{dv}{ds}',a:1,e:'The speed is ds/dt.'},
    {t:'Integrate along the path:',m:'\\int F\\,ds = \\int m v\\,dv = \\tfrac12mv_2^2 - \\tfrac12mv_1^2',a:3,e:'Left side is the work; right side is the change in kinetic energy.'}]}},
  2:{x:`<p>Live: a spring with \\(k\\) = ${lv('k')} compressed ${lv('x')} stores ${out('E')}. Released into a ${lv('m')} block on a smooth floor, that becomes ${out('v')}.</p>`},
  3:{fig:false,co:[{k:'tip',b:'An energy ledger',p:'Write: energy at start + work by non-conservative forces = energy at end. Friction work is always negative and turns into heat.'}]},
  6:{fig:false,lad:{o:['Newton\'s 2nd law','Calculus','Definition'],st:[
    {t:'Newton\'s second law in rate form:',m:'F = \\frac{d(mv)}{dt}',a:0,e:'Force is the rate of change of momentum.'},
    {t:'Integrate over the time the force acts:',m:'\\int_{t_1}^{t_2}F\\,dt = mv_2 - mv_1',a:1,e:'The left side is the impulse.'},
    {t:'For a short, large force the average force is impulse over time:',m:'\\bar F = \\frac{m\\,\\Delta v}{\\Delta t}',a:2,e:'Halve the contact time and you double the force: why helmets crush and cars crumple.'}]}}},
 ex:[
  (()=>{const v=Math.sqrt(1000*0.2**2/1);return {h:'Speed off a spring',set:{k:1000,x:0.2,m:1,th:0,mu:0},q:'A spring (k = 1000 N/m) compressed 0.2 m launches a 1 kg block along a smooth floor. How fast does it leave?',steps:[
    {s:'Stored energy: \\(\\tfrac12kx^2 = \\tfrac12\\times1000\\times0.04 = 20\\) J.',w:Y('Why ½kx² and not kx²?',['The spring force grows from 0 to kx, so the average is ½kx','By definition','Because of friction'],0,'Work = area under the force–compression line, a triangle.')},
    {s:`All of it becomes kinetic: \\(\\tfrac12mv^2 = 20\\), so \\(v = ${f(v,2)}\\) m/s.`,w:Y('Why is all of it kinetic?',['The floor is smooth and level','Springs are 100% efficient','Mass is 1 kg'],0,'No friction and no height change: nothing else takes energy.')}]}})(),
  (()=>{const d=20/(1*9.81*(Math.sin(30*R)+0.1*Math.cos(30*R)));return {h:'Up a rough slope',set:{k:1000,x:0.2,m:1,th:30,mu:0.1},q:'The same 20 J launches the 1 kg block up a 30° slope with μ = 0.1. How far up does it travel?',steps:[
    {s:'Along the slope it loses energy to gravity (\\(mg\\sin\\theta\\) per metre) and to friction (\\(\\mu mg\\cos\\theta\\) per metre).'},
    {p:'Distance up the slope',ans:d,unit:'m',hint:'\\(20 = d\\,mg(\\sin30^\\circ + 0.1\\cos30^\\circ)\\).',sol:`\\(d = 20/(9.81\\times0.5866) = ${f(d,2)}\\) m.`}]}})(),
  (()=>{const J=0.5*0.03+0,F=0.4*(25+15)/0.005;return {h:'A kick',q:'A 0.4 kg ball arrives at 15 m/s and leaves in the opposite direction at 25 m/s after 5 ms of contact. Find the impulse and the average force.',steps:[
    {p:'Impulse (magnitude)',ans:0.4*40,unit:'N·s',hint:'Velocity changes from −15 to +25 m/s.',sol:'\\(J = m\\Delta v = 0.4\\times40 = 16\\) N·s.'},
    {p:'Average force',ans:16/0.005,unit:'N',hint:'\\(\\bar F = J/\\Delta t\\).',sol:'\\(\\bar F = 16/0.005 = 3200\\) N, about 800 times the ball\'s weight.'}]}})()],
 exam:[
  ()=>{const k=ri(200,5000,100),x=ri(0.02,0.3,0.01),m=ri(0.2,5,0.1);return{q:`A spring of stiffness ${k} N/m, compressed ${x} m, launches a ${m} kg block on a smooth level floor. What is the launch speed?`,ans:Math.sqrt(k*x*x/m),unit:'m/s',why:`\\(\\tfrac12kx^2 = \\tfrac12mv^2\\), so \\(v = x\\sqrt{k/m} = ${f(Math.sqrt(k*x*x/m),3)}\\) m/s.`}},
  ()=>{const v=ri(2,20),mu=ri(0.1,0.6,0.05);return{q:`A block slides at ${v} m/s onto a level floor with μk = ${mu}. How far does it slide before stopping?`,ans:v*v/(2*mu*9.81),unit:'m',why:`\\(\\mu mg\\,d = \\tfrac12mv^2\\), so \\(d = v^2/(2\\mu g) = ${f(v*v/(2*mu*9.81),2)}\\) m.`}},
  ()=>{const h=ri(2,30),v0=ri(0,10);return{q:`A cart starts at ${v0} m/s at the top of a smooth ${h} m drop. What is its speed at the bottom?`,ans:Math.sqrt(v0*v0+2*9.81*h),unit:'m/s',why:`\\(v^2 = v_0^2 + 2gh\\), so \\(v = ${f(Math.sqrt(v0*v0+2*9.81*h),2)}\\) m/s. The shape of the track does not matter.`}},
  ()=>{const m=ri(0.05,1,0.05),v1=ri(5,30),v2=ri(5,30),dt=ri(1,20);return{q:`A ${m} kg ball hits a bat at ${v1} m/s and rebounds at ${v2} m/s. Contact lasts ${dt} ms. What is the average force?`,ans:m*(v1+v2)/(dt/1000),unit:'N',why:`\\(\\Delta v = ${v1}+${v2} = ${v1+v2}\\) m/s (direction reverses). \\(\\bar F = m\\Delta v/\\Delta t = ${f(m*(v1+v2)/(dt/1000),1)}\\) N.`}},
  ()=>{const m=ri(500,2000,100),v=ri(10,30),t=ri(5,20);return{q:`A ${m} kg car accelerates from rest to ${v} m/s in ${t} s on level ground. What is the average power delivered (ignoring losses), in kW?`,ans:0.5*m*v*v/t/1000,unit:'kW',why:`Energy \\(\\tfrac12mv^2 = ${f(0.5*m*v*v/1000,1)}\\) kJ over ${t} s gives ${f(0.5*m*v*v/t/1000,2)} kW.`}},
  ()=>{const v=ri(5,20);return{q:`A ball dropped from rest hits the floor at ${v} m/s. A student finds its drop height with \\(h = v/2g\\). Which is the correct height?`,type:'mc',o:[f(v*v/19.62,2)+' m',f(v/19.62,3)+' m',f(v*v/9.81,2)+' m',f(v/9.81,2)+' m'],a:0,diag:[null,'Kinetic energy depends on v², not v: \\(mgh = \\tfrac12mv^2\\).','You dropped the ½ from the kinetic energy.','That mixes up time (v/g) with height.'],why:`\\(h = v^2/2g = ${f(v*v/19.62,2)}\\) m.`}}],
 lim:[{b:'Energy hides direction and time',p:'Energy gives speeds, not where or when. For timing or direction you still need Newton\'s law or momentum.'},
  {b:'Collisions lose energy',p:'Momentum is conserved in a collision; kinetic energy usually is not. Use momentum for the impact and energy only before or after it.'},
  {b:'Conservative forces only for potential energy',p:'Friction and drag have no potential energy. Their work depends on the path and must be counted separately.'}],
 sum:['Work–energy: \\(\\sum W = \\Delta KE\\).','Spring: \\(\\tfrac12kx^2\\); gravity: \\(mgh\\).','Friction work: \\(-\\mu N d\\), always lost.','Power: \\(P = Fv = dW/dt\\).','Impulse: \\(\\int F\\,dt = m\\Delta v\\); \\(\\bar F = m\\Delta v/\\Delta t\\).']};
}
