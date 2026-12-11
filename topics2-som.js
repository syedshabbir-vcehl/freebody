/* New Strength of Materials chapters: thermal stress, shear stress in beams, deflection methods, thin cylinders & strain energy */
{
const {$,D2R,reduce,fmt,n0,arrow,tip,hatch,arc,chart,fig,ri,pick,add}=FB;const CH=FB.CH=FB.CH||{};

/* ---------- Thermal stress ---------- */
const MT={steel:['Steel',12e-6,200],al:['Aluminium',23e-6,70],cu:['Copper',17e-6,117],conc:['Concrete',10e-6,30]};
add({id:'thermal',s:'som',t:'Thermal stress',short:'Expansion, restraint, gaps and stress without any load.',
lede:'Heat a bar sitting between two walls. Free, it simply grows. Blocked, it builds up stress with no load applied at all.',
c:[{id:'mat',l:'Material',v:'steel',opts:[['steel','Steel'],['al','Aluminium'],['cu','Copper'],['conc','Concrete']]},{id:'L',l:'Length L',min:1,max:20,st:0.5,v:10,u:'m'},{id:'dT',l:'Temperature change ΔT',min:-50,max:150,st:1,v:40,u:'°C'},{id:'gap',l:'Gap at the end',min:0,max:10,st:0.1,v:2,u:'mm'},{id:'A',l:'Cross-section area',min:100,max:5000,st:50,v:1000,u:'mm²'}],
predict:{q:"Two railway tracks are welded so they cannot grow: one short, one very long. On a hot day, which one is pushed harder inside?",o:["Both are pushed equally hard","The long one","The short one","Neither: nothing is pushing on them"],a:0,why:"Every bit of rail wants to grow by the same fraction when it heats up. Held in place, every bit is squeezed back by that same fraction, so the stress is the same whatever the length. That is why welded track needs care on hot days."},
eq:'\\[\\varepsilon_T=\\alpha\\,\\Delta T,\\qquad \\delta_T=\\alpha\\,\\Delta T\\,L\\]\\[\\sigma=-E\\alpha\\Delta T\\ \\text{(fully restrained)}\\]\\[\\sigma=-\\frac{E\\,(\\alpha\\Delta T L-\\text{gap})}{L}\\ \\text{(once the gap closes)}\\]',
mis:['Expecting stress in a bar that is free to expand. Stress appears only when expansion is resisted.','Forgetting to convert the gap and length into the same units.'],
try:['Raise ΔT until the gap closes: watch the stress line kink.','Compare aluminium and steel at the same ΔT.','Set the gap to zero and cool the bar.'],
reflect:['Why do bridges have expansion joints and railway lines have long welded rails held by heavy sleepers?','A glass dish cracks when you pour boiling water into it. Explain using this chapter.'],
quiz:[
 ()=>{const L=ri(5,30,5),dT=ri(20,60,5);return{q:`A ${L} m steel bridge girder (α = 12×10⁻⁶ /°C) warms by ${dT} °C. How much does it expand if free?`,type:'num',ans:12e-6*dT*L*1000,unit:'mm',why:`δ = αΔTL = 12×10⁻⁶ × ${dT} × ${L*1000} = ${fmt(12e-6*dT*L*1000)} mm.`}},
 ()=>{const dT=ri(10,60,5);return{q:`A steel bar (E = 200 GPa, α = 12×10⁻⁶ /°C) is fully restrained and heated by ${dT} °C. What stress develops?`,type:'num',ans:200000*12e-6*dT,unit:'MPa',why:`σ = EαΔT = 200000 × 12×10⁻⁶ × ${dT} = ${fmt(200000*12e-6*dT)} MPa (compression).`}},
 ()=>{const L=ri(5,20,5),gap=ri(1,5,1);return{q:`A ${L} m steel bar has a ${gap} mm gap at one end. By how much must it warm for the gap to close? (α = 12×10⁻⁶ /°C)`,type:'num',ans:gap/(12e-6*L*1000),unit:'°C',why:`ΔT = gap/(αL) = ${gap}/(12×10⁻⁶ × ${L*1000}) = ${fmt(gap/(12e-6*L*1000))} °C.`}},
 ()=>({q:'A bar fixed between rigid walls is cooled. The stress in it is…',type:'mc',o:['tension','compression','zero','shear only'],a:0,why:'It wants to shrink but the walls hold it at its original length, so it is stretched relative to its natural length: tension.'})],
fig:()=>fig('th1',230)+`<p class="ft">Stress as the temperature rises</p>`+fig('th2',220)+`<p class="cap">Top: the bar, coloured by temperature. The dashed outline is how long it would be if free. Bottom: stress against ΔT. It stays at zero until the gap closes, then rises in a straight line.</p>`,
draw(v){
  const [nm,al,Eg]=MT[v.mat],E=Eg*1000,L=v.L*1000,free=al*v.dT*L,attached=v.gap<=1e-9;
  const sig=dT=>{const f=al*dT*L;if(dT>=0){const ex=f-v.gap;return ex>0?-E*ex/L:0}return attached?-E*f/L:0};
  const s=sig(v.dT),F=s*v.A/1000,dTc=v.gap/(al*L);
  const sv=$('#th1'),W=sv.clientWidth,H=sv.clientHeight,x0=40,x1=W-40,cy=H/2+8,gapPx=Math.min(60,(x1-x0)*0.12),barL=x1-x0-gapPx-10,vis=barL*0.22/Math.max(Math.abs(al*150*L),1e-9);
  const t=Math.max(-1,Math.min(1,v.dT/120)),col=t>=0?`color-mix(in srgb,var(--red) ${Math.round(t*100)}%,var(--panel))`:`color-mix(in srgb,var(--blue) ${Math.round(-t*100)}%,var(--panel))`;
  const gapV=v.gap*vis,freeLen=barL+free*vis,actual=s<-1e-9?barL+gapV:s>1e-9?barL:freeLen;
  let g=hatch(x0-18,cy-50,18,100)+hatch(x0+barL+gapV,cy-50,18,100);
  g+=`<rect x="${x0}" y="${cy-20}" width="${Math.max(10,freeLen).toFixed(1)}" height="40" rx="3" style="fill:none;stroke:var(--mut);stroke-dasharray:5 4"/>`;
  g+=`<rect x="${x0}" y="${cy-20}" width="${Math.max(10,actual).toFixed(1)}" height="40" rx="3" style="fill:${col};stroke:var(--ink);stroke-width:1.5"/>`;
  g+=`<text class="k" x="${x0+8}" y="${cy-30}">${nm}, ΔT = ${fmt(v.dT)} °C</text>`;
  if(s<-1e-6){g+=arrow(x0+actual+46,cy,x0+actual+6,cy,'var(--red)',3,11)+arrow(x0-46,cy,x0-6,cy,'var(--red)',3,11)+`<text class="k" x="${x0+actual/2}" y="${cy+40}" text-anchor="middle" style="fill:var(--red)">walls push back: ${fmt(-F)} kN</text>`}
  else if(s>1e-6){g+=arrow(x0+actual-6,cy,x0+actual+40,cy,'var(--blue)',3,11)+arrow(x0+6,cy,x0-40,cy,'var(--blue)',3,11)+`<text class="k" x="${x0+actual/2}" y="${cy+40}" text-anchor="middle" style="fill:var(--blue)">walls pull: ${fmt(F)} kN</text>`}
  else g+=`<text x="${x0+actual/2}" y="${cy+40}" text-anchor="middle">free to move: no stress</text>`;
  sv.innerHTML=g;
  const xs=[],ys=[];for(let d=-50;d<=150;d+=1){xs.push(d);ys.push(sig(d))}
  chart($('#th2'),{x:xs,series:[{y:ys,c:'var(--red)',w:2.8}],xl:'ΔT (°C)',yl:'stress (MPa), compression negative',mk:[{x:v.dT,y:s,c:'var(--amber)',t:`${fmt(s)} MPa`}],vl:v.gap>0&&dTc<=150?[{x:dTc,t:'gap closes'}]:[]});
  return{ro:[['Stress',`${fmt(Math.abs(s))} MPa ${s<-1e-6?'compression':s>1e-6?'tension':''}`,'',1],['Free expansion',fmt(free),'mm'],['Gap',fmt(v.gap),'mm'],['Force on the walls',fmt(Math.abs(F)),'kN'],['ΔT to close the gap',v.gap>0?fmt(dTc):'0','°C'],['α',fmt(al*1e6),'×10⁻⁶ /°C']],note:v.gap>0?'With a gap, the bar is not attached at that end, so cooling causes no stress.':'With no gap, the bar is attached to both walls.'}
}});
CH.thermal={hook:'Railway lines buckle on hot days, bridges sit on rollers, and long pipelines have loops in them. Heat makes materials grow, and if you stop them growing, stress appears from nowhere.',
ch:[
 {h:'Thermal strain',set:{mat:'steel',L:10,dT:40,gap:10,A:1000},b:'Warm a material and its atoms vibrate harder and sit slightly further apart. The strain is proportional to the temperature change, set by the coefficient α.<table class="kt"><tr><td>Steel</td><td>12 ×10⁻⁶ /°C</td></tr><tr><td>Aluminium</td><td>23 ×10⁻⁶ /°C</td></tr><tr><td>Concrete</td><td>10 ×10⁻⁶ /°C</td></tr></table>',eq:'\\varepsilon_T=\\alpha\\,\\Delta T'},
 {h:'Free expansion: no stress',set:{},b:'With a big gap, the bar simply grows by αΔTL. It is longer, but nothing resists it, so the stress is zero. Strain without stress is perfectly possible.',eq:'\\delta_T=\\alpha\\,\\Delta T\\,L'},
 {h:'Fully restrained',set:{gap:0},b:'Now fix both ends. The walls push the bar back to its original length, squeezing out the thermal strain with an equal mechanical strain. The stress depends only on E, α and ΔT, not on length.',eq:'\\sigma=-E\\,\\alpha\\,\\Delta T',key:'Restrained thermal stress does not depend on length.'},
 {h:'Gaps and expansion joints',set:{gap:2},b:'A gap lets the bar grow freely until it touches. Only the expansion beyond the gap is squeezed out, so the stress line in the graph stays flat, then kinks upward.',eq:'\\sigma=-\\frac{E\\,(\\alpha\\Delta TL-\\text{gap})}{L}'},
 {h:'Cooling a restrained bar',set:{gap:0,dT:-40},b:'If the bar is attached at both ends and cools, it wants to shrink but can’t. It is held stretched: tension. Brittle materials like concrete crack this way, which is why pavements have joints.'},
 {h:'Different materials, different stresses',set:{mat:'al',dT:40},b:'Aluminium expands twice as much as steel but is a third as stiff, so its restrained stress is lower than you might guess. Bolting aluminium to steel builds up stress at the joint every time the temperature changes.'},
 {h:'Compound bars',set:{mat:'steel'},b:'Bond two materials together (concrete and steel, a bimetallic strip) and they must share one length. The one that wants to grow more is squeezed, the other stretched, and the forces balance. A bimetallic strip bends: that is how old thermostats switched.'}],
ex:[
 {h:'A restrained rail',set:{mat:'steel',L:10,dT:40,gap:0,A:1000},q:'A steel rail (E = 200 GPa, α = 12 ×10⁻⁶ /°C) is fully restrained and warms by 40 °C. Find the stress.',steps:['\\(\\sigma = E\\alpha\\Delta T = 200000\\times12\\times10^{-6}\\times40\\).','\\(\\sigma = 96\\) MPa compression.','On a 7000 mm² rail that is about 670 kN, which is why rails are anchored to heavy sleepers.']},
 {h:'With a 2 mm gap',set:{mat:'steel',L:10,dT:40,gap:2,A:1000},q:'The same 10 m rail has a 2 mm gap at one end. Find the stress at ΔT = 40 °C.',steps:['Free expansion: \\(12\\times10^{-6}\\times40\\times10000 = 4.8\\) mm.','Excess over the gap: \\(4.8 - 2 = 2.8\\) mm.','\\(\\sigma = 200000\\times2.8/10000 = 56\\) MPa compression.']}]};

/* ---------- Shear stress in beams ---------- */
const parts=(sh,b,h)=>sh==='rect'?[{w:b,h,yc:0}]:(()=>{const tf=0.12*h,tw=Math.max(0.1*b,6);return[{w:b,h:tf,yc:h/2-tf/2},{w:tw,h:h-2*tf,yc:0},{w:b,h:tf,yc:-h/2+tf/2}]})();
const width=(P,y)=>P.reduce((s,p)=>s+(Math.abs(y-p.yc)<=p.h/2+1e-9?p.w:0),0);
add({id:'shear',s:'som',t:'Shear stress in beams',short:'Why layers slide: τ = VQ/(Ib), parabolas and webs.',
lede:'Beams don’t only bend. Their layers also try to slide over each other. See where that shear stress peaks, and why the web of an I-beam carries almost all of it.',
c:[{id:'V',l:'Shear force V',min:0,max:200,st:1,v:60,u:'kN'},{id:'sh',l:'Cross-section',v:'rect',opts:[['rect','Rectangle'],['I','I-section']]},{id:'b',l:'Width b',min:50,max:400,st:5,v:150,u:'mm'},{id:'h',l:'Depth h',min:100,max:600,st:5,v:300,u:'mm'},{id:'yp',l:'Cut height y',min:-100,max:100,st:1,v:50,u:'% of h/2'}],
predict:{q:"Bend a stack of playing cards and their ends slide past each other. If you glued the cards together, where would the glue work hardest?",o:["In the middle of the stack","At the top and bottom cards","Equally everywhere","Nowhere: glue makes no difference"],a:0,why:"The glue’s job is to stop the layers sliding, and the urge to slide is biggest in the middle of the stack and zero at the outer faces. That is why beams need the most shear strength halfway down."},
eq:'\\[\\tau=\\frac{V\\,Q}{I\\,b},\\qquad Q=\\int_y^{c}y\\,dA\\]\\[\\tau_{max}=\\frac{3}{2}\\frac{V}{A}\\ \\text{(rectangle)}\\]\\[q=\\frac{VQ}{I}\\ \\text{(shear flow)}\\]',
mis:['Using V/A as the maximum: it is the average, and the rectangle peak is 1.5 times that.','Using the flange width for b when the cut is in the web.'],
try:['Move the cut from the top to the neutral axis and watch Q grow.','Switch to an I-section: see the jump where the web meets the flange.','Double the depth: τmax halves.'],
reflect:['Explain the stack-of-cards picture to a friend: why do glued cards resist bending so much better than loose ones?','Where in a timber floor joist would you expect a shear crack?'],
quiz:[
 ()=>{const V=ri(10,120,10),b=ri(100,250,25),h=ri(200,500,25);return{q:`A ${b} × ${h} mm rectangular beam carries V = ${V} kN. What is the maximum shear stress?`,type:'num',ans:1.5*V*1000/(b*h),unit:'MPa',why:`τmax = 1.5 V/A = 1.5 × ${V*1000}/(${b} × ${h}) = ${fmt(1.5*V*1000/(b*h))} MPa.`}},
 ()=>{const V=ri(10,120,10),b=ri(100,250,25),h=ri(200,500,25);return{q:`What is the average shear stress V/A in a ${b} × ${h} mm section carrying ${V} kN?`,type:'num',ans:V*1000/(b*h),unit:'MPa',why:`V/A = ${V*1000}/${b*h} = ${fmt(V*1000/(b*h))} MPa. The peak is 1.5 times this.`}},
 ()=>{const b=ri(100,300,25),h=ri(200,500,25);return{q:`What is Q at the neutral axis of a ${b} × ${h} mm rectangle? (×10³ mm³)`,type:'num',ans:b*h*h/8/1e3,unit:'×10³ mm³',why:`Q = (b h/2)(h/4) = b h²/8 = ${fmt(b*h*h/8/1e3)} × 10³ mm³.`}},
 ()=>({q:'In an I-beam, most of the vertical shear force is carried by…',type:'mc',o:['the web','the flanges','the welds','the neutral axis alone'],a:0,why:'Shear stress is high and nearly uniform across the narrow web. That is why τ ≈ V/(web area) is a good quick check.'})],
fig:()=>fig('shr',360)+`<p class="cap">Left: the section. The amber shading is the area above the cut, which sets Q. Right: shear stress across the depth.</p>`,
draw(v){
  const P=parts(v.sh,v.b,v.h),c=v.h/2,A=P.reduce((s,p)=>s+p.w*p.h,0),I=P.reduce((s,p)=>s+p.w*p.h**3/12+p.w*p.h*p.yc**2,0),Vn=v.V*1000;
  const N=240,ys=[],tau=[];let Qacc=0;const dy=v.h/N;const Qs=new Array(N+1).fill(0);
  for(let i=N-1;i>=0;i--){const y=-c+dy*(i+0.5);Qacc+=y*width(P,y)*dy;Qs[i]=Qacc}
  for(let i=0;i<=N;i++){const y=-c+dy*i,b=width(P,Math.min(c-1e-6,Math.max(-c+1e-6,y))),Q=i<N?Qs[i]:0;ys.push(y);tau.push(b>0?Vn*Q/(I*b):0)}
  const yp=v.yp/100*c,ip=Math.round((yp+c)/dy),Qp=ip<N?Qs[ip]:0,bp=width(P,Math.min(c-1e-6,Math.max(-c+1e-6,yp))),tp=bp>0?Vn*Qp/(I*bp):0,tmax=Math.max(...tau);
  const sv=$('#shr'),W=sv.clientWidth,H=sv.clientHeight,ks=Math.min((H-90)/v.h,(W*0.3)/v.b),scx=W*0.22,scy=H/2+6,ax=W*0.58,kx=Math.min(W*0.34,W-ax-20)/Math.max(tmax,1e-9),Y=y=>scy-y*ks;
  let g='';P.forEach(p=>{g+=`<rect x="${(scx-p.w*ks/2).toFixed(1)}" y="${Y(p.yc+p.h/2).toFixed(1)}" width="${(p.w*ks).toFixed(1)}" height="${(p.h*ks).toFixed(1)}" style="fill:var(--blue);fill-opacity:.25;stroke:var(--ink);stroke-width:1.5"/>`;
    const top=p.yc+p.h/2,bot=Math.max(p.yc-p.h/2,yp);if(top>bot)g+=`<rect x="${(scx-p.w*ks/2).toFixed(1)}" y="${Y(top).toFixed(1)}" width="${(p.w*ks).toFixed(1)}" height="${((top-bot)*ks).toFixed(1)}" style="fill:var(--amber);fill-opacity:.45"/>`});
  g+=`<line x1="${scx-v.b*ks/2-14}" x2="${ax+kx*tmax+10}" y1="${scy}" y2="${scy}" style="stroke:var(--mut);stroke-dasharray:5 5"/><line x1="${ax}" x2="${ax}" y1="${Y(c)-12}" y2="${Y(-c)+12}" style="stroke:var(--ink);stroke-width:1.5"/>`;
  let d=`M${ax},${Y(c).toFixed(1)}`;for(let i=N;i>=0;i--)d+=`L${(ax+tau[i]*kx).toFixed(1)},${Y(ys[i]).toFixed(1)}`;d+=`L${ax},${Y(-c).toFixed(1)}Z`;
  g+=`<path d="${d}" style="fill:var(--teal);fill-opacity:.3;stroke:var(--teal);stroke-width:2"/>`;
  for(let k=-4;k<=4;k++){const y=c*k/4.6,i=Math.round((y+c)/dy);if(tau[i]*kx>8)g+=arrow(ax,Y(y),ax+tau[i]*kx,Y(y),'var(--teal)',1.6,7)}
  g+=`<line x1="${scx-v.b*ks/2-10}" x2="${(ax+Math.max(tp*kx,0)+8).toFixed(1)}" y1="${Y(yp).toFixed(1)}" y2="${Y(yp).toFixed(1)}" style="stroke:var(--amber);stroke-width:2"/><circle cx="${(ax+tp*kx).toFixed(1)}" cy="${Y(yp).toFixed(1)}" r="5" style="fill:var(--amber);stroke:var(--bg);stroke-width:2"/>`;
  g+=`<text class="k" x="16" y="24">Section</text><text class="k" x="${W-16}" y="24" text-anchor="end">Shear stress τ</text><text class="k" x="${(ax+tmax*kx).toFixed(1)}" y="${scy-10}" text-anchor="end">${fmt(tmax)} MPa</text>`;
  sv.innerHTML=g;
  return{ro:[['Maximum shear stress',fmt(tmax),'MPa',1],['Average V/A',fmt(Vn/A),'MPa'],['Peak / average',fmt(tmax/(Vn/A)),''],['τ at the cut',fmt(tp),'MPa'],['Q above the cut',fmt(Qp/1e3),'× 10³ mm³'],['Second moment I',fmt(I/1e6),'× 10⁶ mm⁴']]}
}});
CH.shear={hook:'Bending stress isn’t the whole story. Bend a stack of loose cards and they slide past each other. Glue them and they resist. Beams fail this way too: timber splits along the middle, and short, deep beams crack near their supports.',
ch:[
 {h:'Layers want to slide',set:{V:60,sh:'rect',b:150,h:300,yp:100},b:'Wherever the bending moment changes along a beam, the bending stresses on two neighbouring slices don’t quite balance. The difference must be carried by horizontal shear between the layers, which is exactly what glue does in the card stack.'},
 {h:'Complementary shear',set:{},b:'Shear on a horizontal plane is always matched by equal shear on the vertical plane at that point. So finding the horizontal shear between layers also gives the vertical shear stress that carries V.',key:'Horizontal and vertical shear stresses are equal at any point.'},
 {h:'The shear formula',set:{yp:50},b:'Cut the beam horizontally at height y. The force that layer must carry depends on how much area lies beyond the cut and how far it is from the neutral axis: the first moment Q (the amber area in the figure).',eq:'\\tau=\\frac{V\\,Q}{I\\,b},\\qquad Q=\\int_y^{c}y\\,dA=A^{*}\\bar y^{*}'},
 {h:'A rectangle gives a parabola',set:{yp:0},b:'At the top face there is no area beyond the cut, so Q = 0 and τ = 0. At the neutral axis Q is largest. For a rectangle the profile is a parabola peaking at 1.5 times the average.',eq:'\\tau_{max}=\\frac{3V}{2A}'},
 {h:'The I-beam’s web does the work',set:{sh:'I',yp:0},b:'In an I-section, b suddenly shrinks from the flange width to the web width, so τ jumps up at the junction. Across the web it is almost constant and carries most of V. Quick check: τ ≈ V / (web area).'},
 {h:'Shear flow',set:{yp:70},b:'Per unit length of beam, the horizontal force that must cross a cut is the shear flow q = VQ/I. It sizes the welds, bolts or nails that join flanges to webs, and the glue lines in timber beams.',eq:'q=\\frac{VQ}{I}'},
 {h:'Where shear governs',set:{sh:'rect',yp:0},b:'Shear matters most in short, deep, heavily loaded beams; close to supports, where V is largest; in timber, which splits along the grain; and in thin webs, which can buckle in shear.'}],
ex:[
 {h:'A rectangular beam',set:{V:60,sh:'rect',b:150,h:300,yp:0},q:'A 150 × 300 mm beam carries V = 60 kN. Find the average and maximum shear stress.',steps:['\\(A = 45000\\) mm², so the average is \\(V/A = 1.33\\) MPa.','\\(\\tau_{max} = 1.5\\times1.33 = 2.0\\) MPa at the neutral axis.','Check via Q: \\(Q = 150\\times150\\times75 = 1.69\\times10^6\\) mm³ and \\(I = 337.5\\times10^6\\) mm⁴, so \\(\\tau = 60000\\times1.69\\times10^6/(337.5\\times10^6\\times150) = 2.0\\) MPa.']},
 {h:'Quick web check',set:{V:60,sh:'I',b:150,h:300,yp:0},q:'For the I-section shown (web 15 mm thick, flanges 36 mm thick, 300 mm deep), estimate the web shear stress.',steps:['Web height \\(\\approx 300 - 2\\times36 = 228\\) mm, so web area \\(= 15\\times228 = 3420\\) mm².','\\(\\tau \\approx 60000/3420 = 17.5\\) MPa.','The exact peak (see the readout) is a little higher, because the web stress isn’t perfectly uniform.']}]};

/* ---------- Deflection methods (superposition) ---------- */
function defl(L,P,a,w,EI,ss){const N=300,x=[],M=[];let RA=ss?P*(L-a)/L+w*L/2:P+w*L;for(let i=0;i<=N;i++){const s=L*i/N;x.push(s);M.push(ss?RA*s-w*s*s/2-(s>a?P*(s-a):0):-(w*(L-s)**2/2+(s<a?P*(a-s):0)))}
  const th=[0],y=[0];for(let i=1;i<=N;i++){const dx=x[i]-x[i-1];th.push(th[i-1]+(M[i]+M[i-1])/2*dx/EI);y.push(y[i-1]+(th[i]+th[i-1])/2*dx)}
  const c1=ss?-y[N]/L:0;return{x,M,th:th.map(q=>(q+c1)*1000),y:y.map((q,i)=>(q+c1*x[i])*1000)}}
add({id:'deflection',s:'som',t:'Deflection methods',short:'Elastic curve, Macaulay, standard cases and superposition.',
lede:'Strength stops a beam breaking. Stiffness stops floors bouncing and doors jamming. See how loads add up, curve by curve, into the final deflected shape.',
c:[{id:'sp',l:'Supports',v:'ss',opts:[['ss','Simply supported'],['cant','Cantilever (fixed at left)']]},{id:'L',l:'Span L',min:2,max:12,st:0.5,v:6,u:'m'},{id:'P',l:'Point load P',min:0,max:100,st:1,v:20,u:'kN'},{id:'ap',l:'Load position',min:0,max:100,st:1,v:50,u:'% of L'},{id:'w',l:'UDL w',min:0,max:30,st:0.5,v:5,u:'kN/m'},{id:'EI',l:'Flexural rigidity EI',min:5000,max:100000,st:1000,v:20000,u:'kN·m²'}],
predict:{q:"A shelf sags a little under some books and a little under a vase. With both on it, how much does it sag?",o:["The two sags added together, as long as it is not overloaded","Always more than the two added together","Only as much as the bigger of the two","Less, because the loads support each other"],a:0,why:"For an elastic material bending only slightly, each load’s effect simply adds on. This is called superposition, and it stops working once the shelf starts to yield or bends a lot."},
eq:'\\[EI\\frac{d^2y}{dx^2}=M,\\qquad \\theta=\\frac{dy}{dx}\\]\\[\\frac{PL^3}{48EI},\\ \\ \\frac{5wL^4}{384EI},\\ \\ \\frac{PL^3}{3EI},\\ \\ \\frac{wL^4}{8EI}\\]\\[\\Delta\\theta_{AB}=\\int_A^B\\frac{M}{EI}dx\\]',
mis:['Mixing kN with m and EI in kN·m²: keep units consistent, and the deflection comes out in m.','Using simply supported boundary conditions for a cantilever (y = 0 and θ = 0 at the wall).'],
try:['Set w = 0 and P at mid-span: check PL³/48EI.','Turn on both loads and watch the dashed curves add up.','Halve EI: everything doubles except M.'],
reflect:['Why might a floor that is perfectly strong still be unacceptable to the people using it?','In your own words, what does the M/EI diagram tell you about the shape of the beam?'],
quiz:[
 ()=>{const P=ri(5,50,5),L=ri(3,8,1),EI=ri(10000,50000,5000);return{q:`A simply supported beam (L = ${L} m, EI = ${n0(EI)} kN·m²) carries ${P} kN at mid-span. What is its maximum deflection in mm?`,type:'num',ans:P*L**3/(48*EI)*1000,unit:'mm',why:`δ = PL³/(48EI) = ${P} × ${L}³/(48 × ${EI}) = ${fmt(P*L**3/(48*EI)*1000)} mm.`}},
 ()=>{const P=ri(2,20,1),L=ri(1,4,0.5),EI=ri(5000,30000,5000);return{q:`A cantilever (L = ${L} m, EI = ${n0(EI)} kN·m²) carries ${P} kN at its tip. What is the tip deflection in mm?`,type:'num',ans:P*L**3/(3*EI)*1000,unit:'mm',why:`δ = PL³/(3EI) = ${fmt(P*L**3/(3*EI)*1000)} mm.`}},
 ()=>{const w=ri(2,20,1),L=ri(3,8,1),EI=ri(10000,50000,5000);return{q:`A simply supported beam (L = ${L} m, EI = ${n0(EI)} kN·m²) carries w = ${w} kN/m. What is its maximum deflection in mm?`,type:'num',ans:5*w*L**4/(384*EI)*1000,unit:'mm',why:`δ = 5wL⁴/(384EI) = ${fmt(5*w*L**4/(384*EI)*1000)} mm.`}},
 ()=>({q:'For a cantilever fixed at x = 0, the boundary conditions for the elastic curve are…',type:'mc',o:['y = 0 and dy/dx = 0 at x = 0','y = 0 at both ends','M = 0 at both ends','dy/dx = 0 at the free end'],a:0,why:'The wall stops both deflection and rotation.'})],
fig:()=>`<p class="ft" style="margin-top:0">Deflected shape (mm): solid total, dashed each load alone</p>`+fig('df1',220)+`<p class="ft">Slope (milliradians)</p>`+fig('df2',170)+`<p class="ft">M/EI diagram (moment-area)</p>`+fig('df3',170),
draw(v){
  const ss=v.sp==='ss',a=v.ap/100*v.L,A=defl(v.L,v.P,a,0,v.EI,ss),B=defl(v.L,0,a,v.w,v.EI,ss),T=defl(v.L,v.P,a,v.w,v.EI,ss);
  let id=0;T.y.forEach((q,i)=>{if(Math.abs(q)>Math.abs(T.y[id]))id=i});const mx=i=>T.y.reduce((m,q,j)=>Math.abs(q)>Math.abs(m)?q:m,0);
  const dP=A.y.reduce((m,q)=>Math.abs(q)>Math.abs(m)?q:m,0),dW=B.y.reduce((m,q)=>Math.abs(q)>Math.abs(m)?q:m,0);
  chart($('#df1'),{x:T.x,series:[{y:T.x.map(()=>0),c:'var(--mut)',w:1,dash:'3 4'},{y:A.y,c:'var(--red)',w:1.8,dash:'6 4'},{y:B.y,c:'var(--blue)',w:1.8,dash:'6 4'},{y:T.y,c:'var(--ink)',w:3}],xl:'x (m)',yl:'y (mm)',mk:[{x:T.x[id],y:T.y[id],c:'var(--amber)',t:`${fmt(T.y[id])} mm`}]});
  chart($('#df2'),{x:T.x,series:[{y:T.th,c:'var(--teal)',w:2.5}],xl:'x (m)',yl:'θ (mrad)'});
  chart($('#df3'),{x:T.x,series:[{y:T.M.map(m=>m/v.EI*1000),c:'var(--red)',fill:1,w:2.2}],xl:'x (m)',yl:'M/EI (×10⁻³ /m)'});
  const std=ss?(Math.abs(v.ap-50)<0.5?['PL³/48EI',v.P*v.L**3/(48*v.EI)*1000]:null):(v.ap>=99.5?['PL³/3EI',v.P*v.L**3/(3*v.EI)*1000]:null),stdw=ss?['5wL⁴/384EI',5*v.w*v.L**4/(384*v.EI)*1000]:['wL⁴/8EI',v.w*v.L**4/(8*v.EI)*1000];
  const ro=[['Maximum deflection',fmt(T.y[id]),'mm',1],['From P alone (coral)',fmt(dP),'mm'],['From w alone (blue)',fmt(dW),'mm'],['Span / deflection',Math.abs(T.y[id])>1e-9?'L/'+Math.round(v.L*1000/Math.abs(T.y[id])):'—',''],['Slope at the left end',fmt(T.th[0]),'mrad'],['Slope at the right end',fmt(T.th[T.th.length-1]),'mrad']];
  if(std&&v.P>0)ro.push(['Formula '+std[0],fmt(std[1]),'mm']);if(v.w>0)ro.push(['Formula '+stdw[0],fmt(stdw[1]),'mm']);
  return{ro,note:'A common serviceability limit for floors is L/360.'}
}});
CH.deflection={hook:'Strength keeps a beam from breaking, but stiffness keeps floors from bouncing, ceilings from cracking and doors from jamming. Building codes limit deflection, often to span/360. Here are the tools to calculate it.',
ch:[
 {h:'The elastic curve',set:{sp:'ss',L:6,P:20,ap:50,w:0,EI:20000},b:'Bending curves the beam: curvature equals M/EI. For small slopes, curvature is the second derivative of the deflection y(x), which gives the governing equation.',eq:'\\frac{1}{R}=\\frac{M}{EI}\\approx\\frac{d^2y}{dx^2}'},
 {h:'Double integration',set:{},b:'Integrate M/EI once to get the slope, and again to get the deflection. Each integration brings a constant, fixed by the supports: y = 0 at each pin or roller, and both y = 0 and θ = 0 at a fixed end.',eq:'EI\\,\\theta=\\int M\\,dx+C_1,\\qquad EI\\,y=\\iint M\\,dx\\,dx+C_1x+C_2'},
 {h:'Macaulay’s method',set:{ap:30},b:'With several loads, M changes formula at every load. Macaulay brackets ⟨x − a⟩ switch a term on only after the load, so one equation covers the whole beam and there are just two constants.',eq:'M=R_Ax-P\\langle x-a\\rangle,\\qquad \\langle x-a\\rangle=0\\ \\text{for}\\ x\\lt a'},
 {h:'Standard cases',set:{ap:50},b:'<table class="kt"><tr><td>Simply supported, central P</td><td>PL³/48EI</td></tr><tr><td>Simply supported, UDL</td><td>5wL⁴/384EI</td></tr><tr><td>Cantilever, tip P</td><td>PL³/3EI</td></tr><tr><td>Cantilever, UDL</td><td>wL⁴/8EI</td></tr></table>Note the powers: deflection grows with L³ or L⁴, so doubling the span makes a beam 8–16 times bouncier.',key:'Deflection grows with span cubed (or to the fourth power).'},
 {h:'Superposition',set:{w:5},b:'For a linear elastic beam, deflections from different loads simply add. The dashed curves are each load on its own; the solid curve is their sum. Tables of standard cases plus superposition solve most real beams.'},
 {h:'Moment-area theorems',set:{},b:'Read the M/EI diagram geometrically. The change in slope between two points equals the area under it; the deviation of one point from the tangent at another equals that area’s first moment. Handy for quick hand checks.',eq:'\\theta_B-\\theta_A=\\int_A^B\\frac{M}{EI}\\,dx'},
 {h:'Cantilevers',set:{sp:'cant',L:3,P:10,ap:100,w:0},b:'Fixed at one end, the slope and deflection start at zero and grow toward the free end, where both are largest. Balconies and diving boards are designed against this tip deflection.'}],
ex:[
 {h:'Two loads, one beam',set:{sp:'ss',L:6,P:20,ap:50,w:5,EI:20000},q:'A 6 m simply supported beam (EI = 20 000 kN·m²) carries 20 kN at mid-span plus 5 kN/m. Find the mid-span deflection.',steps:['Point load: \\(PL^3/48EI = 20\\times216/(48\\times20000) = 4.50\\) mm.','UDL: \\(5wL^4/384EI = 5\\times5\\times1296/(384\\times20000) = 4.22\\) mm.','Both peak at mid-span, so the total is \\(8.72\\) mm, about L/690. Fine for a floor (L/360 = 16.7 mm).']},
 {h:'Cantilever tip',set:{sp:'cant',L:3,P:10,ap:100,w:0,EI:20000},q:'A 3 m cantilever (EI = 20 000 kN·m²) carries 10 kN at its tip. Find the tip deflection and slope.',steps:['\\(\\delta = PL^3/3EI = 10\\times27/(3\\times20000) = 4.5\\) mm.','\\(\\theta = PL^2/2EI = 10\\times9/(2\\times20000) = 2.25\\) mrad.','Compare the figure’s readouts.']}]};

/* ---------- Thin cylinders & strain energy (with 3D) ---------- */
add({id:'thin',s:'som',t:'Thin cylinders & strain energy',short:'Hoop and longitudinal stress, spheres, and stored energy.',
lede:'Gas cylinders, boilers and pipelines are thin shells under pressure. Two short force balances explain why they always split lengthwise.',
c:[{id:'shape',l:'Vessel',v:'cyl',opts:[['cyl','Cylinder'],['sph','Sphere']]},{id:'p',l:'Internal pressure p',min:0,max:10,st:0.1,v:2,u:'MPa'},{id:'d',l:'Diameter d',min:100,max:3000,st:10,v:1000,u:'mm'},{id:'t',l:'Wall thickness t',min:2,max:50,st:0.1,v:10,u:'mm'},{id:'L',l:'Length (cylinder)',min:0.5,max:10,st:0.1,v:3,u:'m'},{id:'E',l:'Young’s modulus E',min:50,max:210,st:1,v:200,u:'GPa'},{id:'nu',l:'Poisson’s ratio ν',min:0.2,max:0.5,st:0.01,v:0.3,u:''}],
predict:{q:"An overfilled water pipe bursts. Which way does the crack run?",o:["Along the length of the pipe","Around the pipe, like a ring","Diagonally","In a random direction"],a:0,why:"Pressure stretches the pipe wall around its circumference twice as hard as along its length, and a crack opens across the biggest stretch. That is why burst pipes, and sausages in a pan, split lengthwise."},
eq:'\\[\\sigma_h=\\frac{pd}{2t},\\qquad \\sigma_l=\\frac{pd}{4t}\\]\\[\\sigma_{sphere}=\\frac{pd}{4t}\\]\\[U=\\frac{\\sigma^2}{2E}\\times\\text{volume}\\ \\text{(uniaxial)}\\]',
mis:['Using the radius in pd/2t, or the diameter in pr/t: be consistent.','Applying thin-wall formulas when t is more than about d/20.'],
try:['Switch to a sphere at the same p, d and t: the stress halves.','Find the thickness that keeps σh below 120 MPa at 4 MPa.','Watch the change in diameter as you raise the pressure.'],
reflect:['Why are gas storage tanks often spherical, while pipelines are cylinders?','Why do engineers pressure-test vessels with water rather than air?'],
quiz:[
 ()=>{const p=ri(0.5,5,0.5),d=ri(200,2000,100),t=ri(4,20,1);return{q:`A thin cylinder (d = ${d} mm, t = ${t} mm) holds ${p} MPa. What is the hoop stress?`,type:'num',ans:p*d/(2*t),unit:'MPa',why:`σh = pd/(2t) = ${p} × ${d}/(2 × ${t}) = ${fmt(p*d/(2*t))} MPa.`}},
 ()=>{const p=ri(0.5,5,0.5),d=ri(200,2000,100),t=ri(4,20,1);return{q:`For the same kind of vessel (p = ${p} MPa, d = ${d} mm, t = ${t} mm), what is the longitudinal stress?`,type:'num',ans:p*d/(4*t),unit:'MPa',why:`σl = pd/(4t) = ${fmt(p*d/(4*t))} MPa, half the hoop stress.`}},
 ()=>{const p=ri(1,5,0.5),d=ri(500,3000,100),s=ri(80,160,10);return{q:`A spherical tank of diameter ${d} mm must hold ${p} MPa with an allowable stress of ${s} MPa. What is the minimum wall thickness?`,type:'num',ans:p*d/(4*s),unit:'mm',why:`t = pd/(4σ) = ${fmt(p*d/(4*s))} mm. A cylinder would need twice that.`}},
 ()=>({q:'A load is applied suddenly to a bar rather than gradually. The peak stress is…',type:'mc',o:['twice the static value','the same as the static value','half the static value','four times the static value'],a:0,why:'Equating the work done by a suddenly applied load (P·δ) with the stored strain energy (½Pδ for the static case) gives double the stress.'})],
fig:()=>FB.fig3('x3-thin',280)+fig('tc',260)+`<p class="cap">Cut the vessel and balance forces. Left: a lengthwise cut gives the hoop stress. Right: a cut across gives the longitudinal stress. (With 3D on, a view of the whole vessel with a stressed wall element appears above.)</p>`,
draw(v){
  const sph=v.shape==='sph',E=v.E*1000,sh=sph?v.p*v.d/(4*v.t):v.p*v.d/(2*v.t),sl=v.p*v.d/(4*v.t),eh=(sh-v.nu*sl)/E,el=(sl-v.nu*sh)/E,ev=sph?3*eh:2*eh+el;
  const Vin=sph?Math.PI*v.d**3/6:Math.PI*v.d*v.d/4*v.L*1000,dV=ev*Vin/1e6,dd=eh*v.d,wallV=sph?Math.PI*v.d*v.d*v.t:Math.PI*v.d*v.t*v.L*1000,U=wallV*(sh*sh+sl*sl-2*v.nu*sh*sl)/(2*E)/1000,ok=v.d/v.t>=20;
  const sv=$('#tc'),W=sv.clientWidth,H=sv.clientHeight,wide=W>=520,pw=wide?W/2:W;let g='';
  const R=Math.min(pw*0.28,H*0.32),cx=pw/2,cy=H/2+10,tw=Math.max(4,R*v.t/v.d*6);
  g+=`<text class="k" x="16" y="24">Cut lengthwise: hoop stress</text><path d="M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R},${cy}" style="fill:var(--blue);fill-opacity:.12;stroke:var(--ink);stroke-width:${tw.toFixed(1)}"/>`;
  for(let k=1;k<10;k++){const a=Math.PI*k/10,x=cx-R*Math.cos(a)*0.95,y=cy-R*Math.sin(a)*0.95;g+=arrow(cx-R*Math.cos(a)*0.45,cy-R*Math.sin(a)*0.45,x,y,'var(--amber)',1.6,7)}
  g+=arrow(cx-R,cy+8,cx-R,cy+52,'var(--blue)',3.5,11)+arrow(cx+R,cy+8,cx+R,cy+52,'var(--blue)',3.5,11)+`<text class="k" x="${cx}" y="${cy+44}" text-anchor="middle">σh t on each wall</text><text x="${cx}" y="${cy-R-14}" text-anchor="middle" style="fill:var(--amber)">p acting on d</text>`;
  if(wide){const ox=pw,bx=ox+pw*0.25,bw=pw*0.5,bh=R*1.6,by=cy-bh/2;g+=`<line x1="${pw}" x2="${pw}" y1="14" y2="${H-14}" class="gl"/><text class="k" x="${ox+16}" y="24">${sph?'Sphere: the same cut, any way':'Cut across: longitudinal stress'}</text>`;
    g+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${sph?bh/2:10}" style="fill:var(--blue);fill-opacity:.12;stroke:var(--ink);stroke-width:${tw.toFixed(1)}"/>`;
    for(let k=1;k<6;k++){const y=by+bh*k/6;g+=arrow(bx+bw*0.45,y,bx+6,y,'var(--amber)',1.6,7)}
    g+=arrow(bx+bw+6,by+8,bx+bw+48,by+8,'var(--blue)',3.5,11)+arrow(bx+bw+6,by+bh-8,bx+bw+48,by+bh-8,'var(--blue)',3.5,11)+`<text class="k" x="${bx+bw/2}" y="${by+bh+24}" text-anchor="middle">p·πd²/4 = σl·πd·t</text>`}
  sv.innerHTML=g;
  const i=FB.v3('x3-thin');if(i){const T3=i.T3;i.clear();const r0=0.85,ex=1+Math.min(0.12,eh*60),r=r0*ex,len=sph?0:Math.min(3.2,0.8+v.L*0.4);
    const geo=sph?new T3.SphereGeometry(r,48,32):new T3.CylinderGeometry(r,r,len,64,1,true);const shell=new T3.Mesh(geo,i.mat(i.col('teal'),{transparent:true,opacity:0.35,depthWrite:false}));if(!sph){shell.rotation.z=Math.PI/2}i.dyn.add(shell);
    if(!sph){[-1,1].forEach(sg=>{const cap=new T3.Mesh(new T3.SphereGeometry(r,48,24,0,Math.PI*2,0,Math.PI/2),i.mat(i.col('teal'),{transparent:true,opacity:0.35,depthWrite:false}));cap.rotation.z=-sg*Math.PI/2;cap.position.x=sg*len/2;i.dyn.add(cap)})}
    const el=new T3.Mesh(new T3.PlaneGeometry(0.34,0.34),i.mat(i.col('amber'),{transparent:true,opacity:0.85}));el.position.set(0,0,r+0.005);i.dyn.add(el);
    const m=Math.max(sh,sl,1e-9),Lh=0.25+0.6*sh/m,Ll=0.25+0.6*sl/m,cB=i.col('blue'),z=r+0.02;
    i.arrow(new T3.Vector3(0,0.2,z),new T3.Vector3(0,1,0),Lh,cB);i.arrow(new T3.Vector3(0,-0.2,z),new T3.Vector3(0,-1,0),Lh,cB);
    i.arrow(new T3.Vector3(0.2,0,z),new T3.Vector3(1,0,0),Ll,cB);i.arrow(new T3.Vector3(-0.2,0,z),new T3.Vector3(-1,0,0),Ll,cB);
    i.fit(sph?5:4.6+len*0.8)}
  return{ro:[[sph?'Wall stress':'Hoop stress σh',fmt(sh),'MPa',1],[sph?'(equal in every direction)':'Longitudinal stress σl',fmt(sl),'MPa'],['Increase in diameter',fmt(dd),'mm'],['Volumetric strain',fmt(ev*1e3),'× 10⁻³'],['Increase in volume',fmt(dV),'litres'],['Strain energy in the wall',fmt(U),'J'],['d / t',fmt(v.d/v.t)+(ok?' (thin: OK)':' (too thick for thin theory)'),'']]}
}});
CH.thin={hook:'Gas cylinders, boilers, pipelines, aircraft fuselages, even soda cans: all are thin shells holding pressure. Two short force balances explain why a cylinder always splits lengthwise and never around.',
ch:[
 {h:'What makes a wall thin',set:{shape:'cyl',p:2,d:1000,t:10,L:3,E:200,nu:0.3},b:'When the wall thickness is under about a twentieth of the diameter, the stress barely varies through the wall. Treat it as uniform and simple force balances give the answer.'},
 {h:'Hoop stress',set:{},b:'Cut the cylinder lengthwise and keep the top half. The pressure pushes up on a projected area d·L. The two cut walls pull down with σ<sub>h</sub>·t·L each.',eq:'p\\,d\\,L=2\\,\\sigma_h\\,t\\,L\\ \\Rightarrow\\ \\sigma_h=\\frac{pd}{2t}'},
 {h:'Longitudinal stress',set:{},b:'Cut across instead. Pressure on the end cap, p·πd²/4, is resisted by the ring of wall, σ<sub>l</sub>·πd·t.',eq:'\\sigma_l=\\frac{pd}{4t}',key:'Hoop stress is twice longitudinal stress, so cylinders split lengthwise.'},
 {h:'Spheres are twice as efficient',set:{shape:'sph'},b:'A sphere has no preferred direction: every cut looks like the end-cap cut. Its stress is pd/4t in all directions, so it needs half the wall thickness of a cylinder. That’s why large gas tanks are often spheres.'},
 {h:'How much does it grow?',set:{shape:'cyl',p:6},b:'Each stress causes strain, reduced by the Poisson effect of the other. The diameter and length grow, and the volume increases. This matters for pipelines and for measuring pressure with strain gauges.',eq:'\\varepsilon_h=\\frac{\\sigma_h-\\nu\\sigma_l}{E},\\qquad \\varepsilon_V=2\\varepsilon_h+\\varepsilon_l'},
 {h:'Strain energy',set:{p:2},b:'A loaded elastic body stores energy, like a spring: σ²/2E per unit volume for simple tension. Pressure tests use water rather than air because water is nearly incompressible, so very little energy is stored in it. A failure then leaks instead of exploding.',eq:'u=\\frac{\\sigma^2}{2E}'},
 {h:'Sudden and impact loads',set:{},b:'Drop a load onto a bar instead of easing it on. Its energy must be stored as strain energy, and the result is twice the static stress for a suddenly applied load, and far more if it falls from a height. Energy methods make this a one-line calculation.',eq:'\\sigma_{sudden}=2\\frac{P}{A}'}],
ex:[
 {h:'A pressure pipe',set:{shape:'cyl',p:2,d:1000,t:10,L:3,E:200,nu:0.3},q:'A 1 m diameter pipe with a 10 mm wall carries 2 MPa. Find the hoop and longitudinal stresses.',steps:['\\(\\sigma_h = 2\\times1000/(2\\times10) = 100\\) MPa.','\\(\\sigma_l = 2\\times1000/(4\\times10) = 50\\) MPa.','d/t = 100, so thin-wall theory applies.']},
 {h:'Sizing the wall',set:{shape:'cyl',p:2,d:1000,t:8.3,L:3,E:200,nu:0.3},q:'What thickness keeps the hoop stress at 120 MPa? What would a sphere of the same diameter need?',steps:['Cylinder: \\(t = pd/(2\\sigma) = 2\\times1000/240 = 8.33\\) mm.','Sphere: \\(t = pd/(4\\sigma) = 4.17\\) mm.','The sphere uses half the wall for the same pressure.']}]};
}
