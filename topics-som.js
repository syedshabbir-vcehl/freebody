/* Strength of Materials topics */
{
const {$,D2R,reduce,fmt,n0,arrow,tip,hatch,arc,chart,fig,ri,pick,add}=FB;

/* ---------- Stress-strain (tensile test) ---------- */
const MAT={steel:{n:'Mild steel',E:200000,sy:250,su:410,esh:0.015,eu:0.2,ef:0.3,sf:330,type:'d'},al:{n:'Aluminium alloy',E:69000,sp:240,su:310,eu:0.1,ef:0.17,sf:260,type:'r'},ci:{n:'Cast iron',E:100000,ef:0.0035,su:200,type:'b'}};
function sig(m,e){
  if(m.type==='d'){const ey=m.sy/m.E;if(e<=ey)return m.E*e;if(e<=m.esh)return m.sy;if(e<=m.eu){const t=(e-m.esh)/(m.eu-m.esh);return m.sy+(m.su-m.sy)*(1-(1-t)**2.2)}const t=Math.min(1,(e-m.eu)/(m.ef-m.eu));return m.su-(m.su-m.sf)*t**1.6}
  if(m.type==='r'){const ep=m.sp/m.E,k=0.012;if(e<=ep)return m.E*e;if(e<=m.eu)return m.sp+(m.su-m.sp)*(1-Math.exp(-(e-ep)/k))/(1-Math.exp(-(m.eu-ep)/k));const t=Math.min(1,(e-m.eu)/(m.ef-m.eu));return m.su-(m.su-m.sf)*t**1.6}
  return m.E*e-1.2245e7*e*e}
function yieldOf(m){if(m.type==='d')return m.sy;if(m.type==='b')return null;let a=m.sp/m.E,b=m.eu;for(let i=0;i<50;i++){const c=(a+b)/2;if(sig(m,c)-m.E*(c-0.002)>0)a=c;else b=c}return sig(m,a)}
add({id:'tensile',s:'som',t:'Stress–strain & Hooke’s law',short:'The tensile test: elastic, yield, hardening, necking, fracture.',
lede:'Pull a bar until it breaks and watch its stress–strain curve trace out live, from elastic stretch to the neck that finally snaps.',
c:[{id:'mat',l:'Material',v:'steel',opts:[['steel','Mild steel'],['al','Aluminium alloy'],['ci','Cast iron']]},{id:'e',l:'Test progress',min:0,max:100,st:0.1,v:40,u:'%'},{id:'zoom',l:'Graph view',v:'full',opts:[['full','Whole test'],['el','Zoom on the elastic start']]}],
predict:{q:"You bend a paper clip a little and let go: it springs back. Now you bend it a lot and let go. What happens?",o:["It springs back fully again","It stays partly bent","It snaps straight away","It keeps bending on its own"],a:1,why:"Small bends are elastic: the metal springs back. Bend it past its yield point and part of the bend becomes permanent. When you let go, only the elastic part recovers."},
lesson:[
 {set:{mat:'steel',e:0.3,zoom:'el'},say:'Pull a steel bar and plot stress \\(\\sigma = F/A_0\\) against strain \\(\\varepsilon = \\Delta L/L_0\\). Zoomed in on the start, it is a straight line: <b>Hooke’s law</b>, \\(\\sigma = E\\varepsilon\\).'},
 {set:{e:0.38},say:'Let go anywhere on this line and the bar springs back exactly: the deformation is <b>elastic</b>. The slope is Young’s modulus, <b class="cb">E = 200 GPa</b> for steel.'},
 {set:{zoom:'full',e:3},say:'Zoom out. At the <b class="ca">yield stress</b> (250 MPa) the line breaks and the bar stretches with no extra load. Unload now and it keeps a <i>permanent set</i>: the dashed line drops back parallel to the elastic slope.'},
 {set:{e:55},say:'<b>Strain hardening</b>: the metal gets stronger as it deforms, up to the <b class="cr">ultimate tensile strength</b> at the top of the curve.'},
 {set:{e:88},say:'Past the peak, a <b>neck</b> forms and the area shrinks locally. Engineering stress falls until the bar breaks. The shaded area is the energy absorbed per unit volume: <b>toughness</b>.'},
 {set:{mat:'ci',e:100},say:'Cast iron is <b>brittle</b>. It breaks with almost no plastic strain and absorbs very little energy. Same test, very different behaviour.'}],
eq:'\\[\\sigma=\\frac{F}{A_0},\\qquad \\varepsilon=\\frac{\\Delta L}{L_0},\\qquad \\sigma = E\\,\\varepsilon\\ \\text{(elastic)}\\]\\[\\delta=\\frac{PL}{AE}\\]\\[u_r=\\frac{\\sigma_y^2}{2E}\\ \\text{(modulus of resilience)}\\]',
mis:['Using Hooke’s law beyond the yield point.','Mixing up strength (the peak stress) with stiffness (the slope E).','Dividing by the necked area when asked for the engineering stress. Engineering stress always uses the original area.','Thinking a stiffer material is necessarily stronger. E sets stiffness; yield and UTS set strength.','Forgetting that strain has no units: a 1 mm stretch of a 2 m bar is a strain of 0.0005, not 0.5.','Mixing MPa and GPa: E for steel is 200 GPa = 200 000 MPa.'],
try:['Stop just past yield and read the permanent set.','Compare the toughness of steel and aluminium at fracture.','Switch to cast iron and look for a yield point.'],
reflect:['Explain the difference between stiffness, strength and toughness with one everyday example of each.','Why might a designer prefer a ductile material to a stronger but brittle one?'],
quiz:[
 ()=>{const F=ri(10,60,5),d=ri(10,25,1);return{q:`A ${d} mm diameter rod carries a tensile load of ${F} kN. What is the normal stress?`,type:'num',ans:F*1000/(Math.PI*d*d/4),unit:'MPa',mis:[[F*1000/(Math.PI*d*d),'Area of a circle from the diameter is πd²/4, not πd².'],[F*1000/(Math.PI*d*d/2),'Area from the diameter is πd²/4. (πr² with r = d/2.)'],[F/(Math.PI*d*d/4),'kN must become N: N/mm² = MPa.']],why:`A = πd²/4 = ${fmt(Math.PI*d*d/4)} mm², so σ = F/A = ${fmt(F*1000/(Math.PI*d*d/4))} MPa.`}},
 ()=>{const P=ri(10,50,5),L=ri(1,3,0.5),A=ri(200,800,50);return{q:`A steel bar (E = 200 GPa), ${L} m long with area ${A} mm², carries ${P} kN in tension. How much does it stretch?`,type:'num',ans:P*1000*L*1000/(A*200000),unit:'mm',mis:[[P*1000*L/(A*200000),'The length must be in mm (N, mm and MPa together): '+L+' m = '+L*1000+' mm.'],[P*L*1000/(A*200000),'The load must be in N: '+P+' kN = '+P*1000+' N.']],why:`δ = PL/(AE) = ${P*1000} × ${L*1000} / (${A} × 200000) = ${fmt(P*1000*L*1000/(A*200000))} mm.`}},
 ()=>({q:'On a stress–strain curve, the slope of the initial straight part is…',type:'mc',o:['Young’s modulus E','the yield stress','the ultimate strength','the toughness'],a:0,diag:[null,'Yield is where the straight part ends, not its slope.','The ultimate strength is the peak of the curve.','Toughness is the area under the whole curve.'],why:'In the elastic region σ = Eε, so the slope is E, a measure of stiffness.'}),
 ()=>{const sy=pick([250,300,350]),E=200000;return{q:`A steel has yield stress ${sy} MPa and E = 200 GPa. What is its modulus of resilience, in kJ/m³?`,type:'num',ans:sy*sy/(2*E)*1000,unit:'kJ/m³',mis:[[sy*sy/E*1000,'You left out the ½: u = σy² / 2E.'],[sy/(2*E)*1000,'The yield stress is squared: u = σy² / 2E.']],why:`u = σy²/(2E) = ${sy}² / 400000 = ${fmt(sy*sy/(2*E))} MJ/m³ = ${fmt(sy*sy/(2*E)*1000)} kJ/m³.`}}],
fig:()=>fig('ts',150)+`<p class="ft">Stress–strain curve</p>`+fig('ts2',300)+`<p class="cap">The amber dot is where the test is now; the shaded area is the energy absorbed so far. The dashed line shows the path back to zero load if you unloaded at this point.</p>`,
draw(v){
  const m=MAT[v.mat],ef=m.ef,e=v.e/100*ef,s=sig(m,e),fr=v.e>=99.95,ey=m.type==='d'?m.sy/m.E:m.type==='r'?m.sp/m.E:ef;
  const yS=yieldOf(m),uts=m.type==='b'?sig(m,ef):m.su;
  let region;if(fr)region='Fractured';else if(m.type==='b')region='Elastic, close to brittle';else if(e<=ey)region='Elastic';else if(m.type==='d'&&e<=m.esh)region='Yielding';else if(e<=m.eu)region='Strain hardening';else region='Necking';
  const zoom=v.zoom==='el',xr=zoom?Math.min(ef,3*ey):ef,ks=[0,ey,m.esh,m.eu,xr].filter(q=>q!=null&&q<=xr);let qs=[];for(let i=0;i<=400;i++)qs.push(xr*i/400);qs=[...new Set(qs.concat(ks))].sort((a,b)=>a-b);const xs=qs.map(q=>q*100),ys=qs.map(q=>sig(m,q));let U=0;
  for(let i=1;i<=200;i++){const a=e*(i-1)/200,b=e*i/200;U+=(sig(m,a)+sig(m,b))/2*(b-a)}
  const xmax=xr*100,shade=xs.map((x,i)=>x<=e*100+1e-12?ys[i]:NaN);
  const ep=Math.max(0,e-s/m.E),plastic=m.type!=='b'&&e>ey*1.001&&!fr;
  chart($('#ts2'),{x:xs,xmax,ymin:0,ymax:(zoom?Math.max(...ys):(m.su||Math.max(...ys)))*1.12,series:[{y:shade,c:'var(--amber)',fill:1,fo:0.22,nostroke:1},{y:ys,c:'var(--blue)',w:2.8}],lines:plastic?[{x1:ep*100,y1:0,x2:e*100,y2:s,c:'var(--ink)',dash:'5 4'}]:[],xl:'strain ε (%)',yl:'stress σ (MPa)',mk:[{x:Math.min(e*100,xmax),y:s,c:'var(--amber)',t:`${fmt(s)} MPa`}]});
  const sv=$('#ts'),W=sv.clientWidth,H=sv.clientHeight,cy=H/2+6,L0=W*0.42,vis=0.42/ef,Ld=L0*(1+e*vis),gx0=(W-Ld)/2,gx1=gx0+Ld,w0=30,neck=m.type!=='b'&&e>(m.eu||ef)?(e-m.eu)/(ef-m.eu):0;
  const wf=x=>w0*(1-0.48*neck*Math.exp(-(((x-(gx0+gx1)/2)/(0.07*Ld))**2)));
  let top='',bot='';for(let i=0;i<=60;i++){const x=gx0+Ld*i/60;top+=(i?'L':'M')+x.toFixed(1)+','+(cy-wf(x)/2).toFixed(1);bot=`L${x.toFixed(1)},${(cy+wf(x)/2).toFixed(1)}`+bot}
  let g=`<rect x="${gx0-58}" y="${cy-30}" width="60" height="60" rx="4" style="fill:var(--mut);fill-opacity:.5"/><rect x="${gx1-2}" y="${cy-30}" width="60" height="60" rx="4" style="fill:var(--mut);fill-opacity:.5"/>`;
  g+=`<path d="${top}${bot}Z" style="fill:var(--blue);fill-opacity:.85"/>`;
  if(fr){const mx=(gx0+gx1)/2;g+=`<rect x="${mx-5}" y="${cy-w0}" width="10" height="${w0*2}" style="fill:var(--bg)"/><text class="k" x="${mx}" y="${cy-28}" text-anchor="middle" style="fill:var(--red)">fracture</text>`}
  g+=arrow(gx0-62,cy,gx0-104,cy,'var(--ink)',3,11)+arrow(gx1+62,cy,gx1+104,cy,'var(--ink)',3,11);
  g+=`<line x1="${gx0}" x2="${gx1}" y1="${cy+34}" y2="${cy+34}" style="stroke:var(--mut)"/><text x="${(gx0+gx1)/2}" y="${cy+52}" text-anchor="middle">gauge length L = L₀(1 + ε), ε = ${fmt(e*100)}%</text><text class="k" x="16" y="24">${m.n}</text>`;
  sv.innerHTML=g;
  FB._ts={e,ef,neck,fr,s,uts:Math.max(uts,1),eu:m.eu||ef};
  const ro=[['Region',region,'',1],['Stress σ',fmt(s),'MPa'],['Strain ε',fmt(e*100),'%'],['Young’s modulus E',fmt(m.E/1000),'GPa'],[m.type==='r'?'Yield (0.2% offset)':'Yield stress',yS?fmt(yS):'no clear yield',yS?'MPa':''],['Ultimate strength',fmt(uts),'MPa'],['Energy absorbed so far',fmt(U),'MJ/m³']];
  if(plastic)ro.splice(3,0,['Permanent set if unloaded',fmt(ep*100),'%']);
  return{ro}
}});

/* ---------- Shear force & bending moment ---------- */
let BM={};
add({id:'beam',s:'som',t:'Shear force & bending moment',short:'SFD, BMD and deflected shape for any point load and UDL.',
lede:'Drag the red load along the beam. The shear force diagram, bending moment diagram and deflected shape all redraw as you move it.',
c:[{id:'sp',l:'Supports',v:'ss',opts:[['ss','Simply supported'],['cant','Cantilever (fixed at left)']]},{id:'L',l:'Span L',min:2,max:12,st:0.5,v:8,u:'m'},{id:'P',l:'Point load P',min:0,max:100,st:1,v:30,u:'kN'},{id:'ap',l:'Load position a',min:0,max:100,st:1,v:35,u:'% of L'},{id:'w',l:'UDL w (full span)',min:0,max:30,st:0.5,v:5,u:'kN/m'},{id:'EI',l:'Flexural rigidity EI',min:5000,max:100000,st:1000,v:40000,u:'kN·m²'}],
predict:{q:"A heavy lorry is parked on a simple bridge. Where is the bridge bending the most?",o:["Right under the lorry","At the ends, over the supports","Always in the middle, wherever the lorry is","The same everywhere"],a:0,diag:{1:{t:'The supports push hardest, but they are pins: nothing there resists turning, so the bending moment at the ends of a simply supported beam is zero. Shear force is largest near a support; bending moment is not.'},3:{t:'The moment at a section is the turning effect of everything on one side of it. Near a support there is almost nothing on that side to turn it, so the moment there is close to zero.'},2:{t:'You may be remembering PL/4, the result for a load at the centre. Put a 40 kN load 2 m from the left support of this 8 m beam: where is the peak of the bending-moment diagram now? Then move it to 4 m and compare the two maximum moments.',set:[{l:'40 kN at 2 m',v:{sp:'ss',L:8,P:40,ap:25,w:0}},{l:'40 kN at 4 m',v:{sp:'ss',L:8,P:40,ap:50,w:0}}]}},why:"With one heavy load, the bending is greatest right under it. Move the lorry and the worst spot moves with it; it is biggest of all when the lorry is in the middle."},
lesson:[
 {set:{sp:'ss',L:8,P:40,ap:50,w:0},say:'An 8 m beam with <b class="cr">40 kN</b> at mid-span. Each support takes half: <b class="ca">20 kN</b>.'},
 {set:{},say:'Cut the beam at any x. The <b class="cb">shear force V</b> is the net vertical force to the left of the cut: +20 kN until you pass the load, then −20 kN. The jump equals the load.'},
 {set:{},say:'The <b class="cr">bending moment M</b> is the area under the shear diagram so far. It climbs linearly to \\(PL/4 = 80\\) kN·m, right where V changes sign.'},
 {set:{ap:25},say:'Move the load toward a support. The peak moment follows the load and drops: \\(M_{max} = Pab/L = 40\\times2\\times6/8 = 60\\) kN·m.'},
 {set:{P:0,w:10,ap:50},say:'Swap to a uniform load. V now slopes steadily, \\(dV/dx = -w\\), and M becomes a parabola peaking at \\(wL^2/8 = 80\\) kN·m.'},
 {set:{sp:'cant'},say:'Make it a cantilever. Everything piles up at the wall: \\(M = -wL^2/2 = -320\\) kN·m, hogging. The tip deflects most.'}],
eq:'\\[\\frac{dV}{dx}=-w,\\qquad \\frac{dM}{dx}=V,\\qquad EI\\frac{d^2y}{dx^2}=M\\]\\[M_{max}=\\frac{PL}{4},\\ \\ \\delta=\\frac{PL^3}{48EI}\\ \\ (\\text{central }P)\\]\\[M_{max}=\\frac{wL^2}{8},\\ \\ \\delta=\\frac{5wL^4}{384EI}\\ \\ (\\text{UDL})\\]',
mis:['Forgetting the jump in the SFD under a point load. It equals the load.','Assuming the largest moment is always at mid-span. Look for where V = 0.','Drawing a non-zero moment at a pin, roller or free end. None of them can hold a moment.','Using the whole UDL at mid-span when cutting the beam. For a cut at x, only the load to the left of the cut counts, acting at x/2.','Drawing a cantilever’s moment diagram the wrong way up. Downward loads make it hog, with the top in tension.','Not checking that the shear diagram closes to zero at the far end. If it doesn’t, a reaction is wrong.'],
try:['Set w = 0, drag P to mid-span, and check PL/4.','Double EI: deflection halves, but the SFD and BMD don’t change.','Cantilever with a tip load: where is M largest?'],
reflect:['Explain why the bending moment is largest where the shear force crosses zero.','Why don’t the SFD and BMD depend on what the beam is made of?'],
quiz:[
 ()=>{const P=ri(10,80,5),L=ri(2,10,1);return{q:`A simply supported beam of span ${L} m carries ${P} kN at mid-span. What is the maximum bending moment?`,type:'num',ans:P*L/4,unit:'kN·m',mis:[[P*L/8,'PL/8 is not this case. Each support carries P/2, and the moment under the load is (P/2)(L/2) = PL/4.'],[P*L/2,'The reaction is P/2 and it acts L/2 from mid-span: M = (P/2)(L/2) = PL/4.'],[P*L,'PL is a cantilever with a tip load. Here each support carries half and the arm is L/2.']],why:`M = PL/4 = ${P} × ${L} / 4 = ${fmt(P*L/4)} kN·m.`}},
 ()=>{const P=ri(10,80,5),L=ri(4,10,1),a=ri(1,L-1,1);return{q:`A ${L} m simply supported beam carries ${P} kN at ${a} m from the left support. What is the left reaction?`,type:'num',ans:P*(L-a)/L,unit:'kN',mis:[[P*a/L,'That is the right reaction. The support nearer the load carries more of it.']],why:`Take moments about the right support: R_A = P(L − a)/L = ${fmt(P*(L-a)/L)} kN.`}},
 ()=>{const w=ri(2,20,1),L=ri(3,10,1);return{q:`A simply supported beam of span ${L} m carries a UDL of ${w} kN/m. What is the maximum bending moment?`,type:'num',ans:w*L*L/8,unit:'kN·m',mis:[[w*L*L/2,'wL²/2 is a cantilever. A simply supported beam with a UDL has wL²/8 at mid-span.'],[w*L*L/4,'The total load wL is shared, so each reaction is wL/2, and the load between also pushes back: M = wL²/8.'],[w*L/8,'The span is squared: M = wL²/8.']],why:`M = wL²/8 = ${w} × ${L}² / 8 = ${fmt(w*L*L/8)} kN·m, at mid-span.`}},
 ()=>({q:'Along a beam, the bending moment reaches a maximum or minimum where…',type:'mc',o:['the shear force is zero','the shear force is largest','the load is largest','the deflection is zero'],a:0,diag:[null,'The shear force is largest near the supports, where the moment is small.','dM/dx = V, so it is the shear force, not the load, that decides.','Deflection is zero at the supports, where the moment is zero.'],why:'dM/dx = V, so M is stationary where V = 0.'})],
fig:()=>`<p class="ft" style="margin-top:0">Loading (drag the red load along the beam)</p>`+fig('bm',220)+`<p class="ft">Shear force V (kN)</p>`+fig('sfd',180)+`<p class="ft">Bending moment M (kN·m), sagging positive</p>`+fig('bmd',180)+`<p class="ft">Deflected shape (mm)</p>`+fig('dfl',160),
init(){const s=$('#bm');let drag=false;const setA=e=>{const r=s.getBoundingClientRect(),x=e.clientX-r.left;FB.setVal('ap',Math.round(Math.max(0,Math.min(100,(x-BM.x0)/(BM.x1-BM.x0)*100))))};
  s.style.cursor='ew-resize';s.addEventListener('pointerdown',e=>{drag=true;try{s.setPointerCapture(e.pointerId)}catch(_){}setA(e)});s.addEventListener('pointermove',e=>{if(drag)setA(e)});s.addEventListener('pointerup',()=>{drag=false});s.addEventListener('pointercancel',()=>{drag=false})},
draw(v){
  const L=v.L,P=v.P,a=v.ap/100*L,w=v.w,EI=v.EI,ss=v.sp==='ss',N=400;let RA,RB,MA;
  if(ss){RA=P*(L-a)/L+w*L/2;RB=P*a/L+w*L/2}else{RA=P+w*L;MA=-(P*a+w*L*L/2)}
  const pts=[];for(let i=0;i<=N;i++)pts.push([L*i/N,0]);if(a>0&&a<L){pts.push([a,-1],[a,1])}pts.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
  const x=[],V=[],M=[];
  pts.forEach(([s,sd])=>{x.push(s);if(ss){const r=s>a||(s===a&&sd>0);V.push(RA-w*s-(r?P:0));M.push(RA*s-w*s*s/2-(r?P*(s-a):0))}else{const l=s<a||(s===a&&sd<0);V.push(w*(L-s)+(l?P:0));M.push(-(w*(L-s)**2/2+(l?P*(a-s):0)))}});
  const th=[0],y=[0];for(let i=1;i<x.length;i++){const dx=x[i]-x[i-1];th.push(th[i-1]+(M[i]+M[i-1])/2*dx/EI);y.push(y[i-1]+(th[i]+th[i-1])/2*dx)}
  const c1=ss?-y[y.length-1]/L:0,ym=y.map((q,i)=>(q+c1*x[i])*1000);
  let iv=0,im=0,id=0;V.forEach((q,i)=>{if(Math.abs(q)>Math.abs(V[iv]))iv=i});M.forEach((q,i)=>{if(Math.abs(q)>Math.abs(M[im]))im=i});ym.forEach((q,i)=>{if(Math.abs(q)>Math.abs(ym[id]))id=i});
  const s=$('#bm'),W=s.clientWidth,H=s.clientHeight,x0=50,x1=W-50,yb=H*0.54,X=q=>x0+q/L*(x1-x0);BM={x0,x1};
  let g='';
  if(w>0){const n=Math.max(5,Math.round((x1-x0)/38));g+=`<line x1="${x0}" x2="${x1}" y1="${yb-42}" y2="${yb-42}" style="stroke:var(--mut);stroke-width:1.5"/>`;for(let i=0;i<=n;i++){const xx=x0+(x1-x0)*i/n;g+=arrow(xx,yb-42,xx,yb-9,'var(--mut)',1.5,7)}g+=`<text class="k" x="${x0}" y="${yb-50}">w = ${fmt(w)} kN/m</text>`}
  g+=`<rect x="${x0}" y="${yb-7}" width="${x1-x0}" height="14" rx="2" style="fill:var(--ink)"/>`;
  if(ss){g+=`<polygon points="${x0},${yb+7} ${x0-14},${yb+28} ${x0+14},${yb+28}" style="fill:var(--panel);stroke:var(--ink);stroke-width:1.5"/><polygon points="${x1},${yb+7} ${x1-12},${yb+23} ${x1+12},${yb+23}" style="fill:var(--panel);stroke:var(--ink);stroke-width:1.5"/><circle cx="${x1-6}" cy="${yb+27}" r="4" style="fill:none;stroke:var(--ink)"/><circle cx="${x1+6}" cy="${yb+27}" r="4" style="fill:none;stroke:var(--ink)"/>`;
    g+=arrow(x0,yb+76,x0,yb+32,'var(--amber)',3)+`<text class="k" x="${x0+8}" y="${yb+70}">${fmt(RA)} kN</text>`+arrow(x1,yb+76,x1,yb+33,'var(--amber)',3)+`<text class="k" x="${x1-8}" y="${yb+70}" text-anchor="end">${fmt(RB)} kN</text>`}
  else{g+=hatch(x0-18,yb-46,18,92)+arrow(x0+12,yb+70,x0+12,yb+10,'var(--amber)',3)+`<text class="k" x="${x0+20}" y="${yb+50}">R = ${fmt(RA)} kN</text><text class="k" x="${x0+20}" y="${yb+70}">M at wall = ${fmt(MA)} kN·m</text>`}
  if(P>0){const xa=X(a),r=xa>W-130;g+=arrow(xa,yb-100,xa,yb-9,'var(--red)',3.5,13)+`<circle cx="${xa}" cy="${yb-100}" r="8" style="fill:var(--red);stroke:var(--bg);stroke-width:2"/><text class="k" x="${r?xa-14:xa+14}" y="${yb-86}" text-anchor="${r?'end':'start'}">P = ${fmt(P)} kN</text>`;
    g+=`<line x1="${x0}" x2="${xa}" y1="${H-14}" y2="${H-14}" style="stroke:var(--mut)"/><line x1="${xa}" x2="${xa}" y1="${H-20}" y2="${H-8}" style="stroke:var(--mut)"/><line x1="${x0}" x2="${x0}" y1="${H-20}" y2="${H-8}" style="stroke:var(--mut)"/><text x="${((x0+xa)/2).toFixed(1)}" y="${H-19}" text-anchor="middle">a = ${fmt(a)} m</text>`}
  s.innerHTML=g;
  chart($('#sfd'),{x,series:[{y:V,c:'var(--blue)',fill:1,w:2.5}],xl:'x (m)',yl:'V (kN)',mk:[{x:x[iv],y:V[iv],c:'var(--blue)',t:fmt(V[iv])}]});
  chart($('#bmd'),{x,series:[{y:M,c:'var(--red)',fill:1,w:2.5}],xl:'x (m)',yl:'M (kN·m)',mk:[{x:x[im],y:M[im],c:'var(--red)',t:`${fmt(M[im])} at x = ${fmt(x[im])} m`}]});
  chart($('#dfl'),{x,series:[{y:x.map(()=>0),c:'var(--mut)',dash:'4 4',w:1},{y:ym,c:'var(--ink)',w:2.5}],xl:'x (m)',yl:'y (mm)',mk:[{x:x[id],y:ym[id],c:'var(--amber)',t:`${fmt(ym[id])} mm`}]});
  return{ro:[['Max bending moment',fmt(M[im]),'kN·m',1],['at x =',fmt(x[im]),'m'],[ss?'Reaction R_A':'Wall reaction R',fmt(RA),'kN'],[ss?'Reaction R_B':'Wall moment',ss?fmt(RB):fmt(MA),ss?'kN':'kN·m'],['Max shear force',fmt(Math.abs(V[iv])),'kN'],['Max deflection',fmt(ym[id]),'mm'],['at x =',fmt(x[id]),'m']]}
}});

/* ---------- Bending stress ---------- */
function secParts(sh,b,h){if(sh==='rect')return[{w:b,h,yc:0}];const tf=0.12*h,tw=Math.max(0.1*b,6);return[{w:b,h:tf,yc:h/2-tf/2},{w:tw,h:h-2*tf,yc:0},{w:b,h:tf,yc:-h/2+tf/2}]}
add({id:'bending',s:'som',t:'Bending stress in beams',short:'Plane sections, the neutral axis and σ = My/I.',
lede:'Bend a beam segment and see inside it: fibres shorten on one side, stretch on the other, and the stress grows in a straight line from the neutral axis.',
c:[{id:'M',l:'Bending moment M',min:-100,max:100,st:1,v:40,u:'kN·m'},{id:'sh',l:'Cross-section',v:'rect',opts:[['rect','Rectangle'],['I','I-section']]},{id:'b',l:'Width b',min:50,max:400,st:5,v:150,u:'mm'},{id:'h',l:'Depth h',min:100,max:600,st:5,v:300,u:'mm'},{id:'yp',l:'Probe height y',min:-100,max:100,st:1,v:70,u:'% of h/2'}],
predict:{q:"When a wooden ruler bends into a smile, its top edge gets squashed and its bottom edge stretched. Somewhere in between…",o:["there is a layer that is neither squashed nor stretched","everything is squashed","everything is stretched","the wood is pulling itself apart"],a:0,why:"Going from squashed at the top to stretched at the bottom, there must be a layer that keeps its length. That layer is the neutral axis, and it carries no bending stress."},
lesson:[
 {set:{M:0,sh:'rect',b:150,h:300,yp:70},say:'A straight beam segment with no moment. The white lines are <b>plane sections</b>: flat slices through the beam.'},
 {set:{M:40},say:'Apply a sagging moment. The beam curves. The sections stay flat but rotate, so the top fibres <b class="cr">shorten</b> and the bottom fibres <b class="cb">stretch</b>.'},
 {set:{yp:0},say:'In between, one layer keeps its length: the <b class="ca">neutral axis</b>. Strain grows in a straight line with distance y from it, and so does stress.'},
 {set:{yp:100},say:'Stress is largest at the outer fibre: \\(\\sigma = My/I\\). Using the section modulus \\(Z = I/y_{max}\\), \\(\\sigma_{max} = M/Z\\).'},
 {set:{sh:'I'},say:'Same depth, but as an I-section. Material moves to where the stress is high, and the web near the axis hardly works. The stresses rise because there is less material, but per kilogram the I is far better.'},
 {set:{M:-40},say:'Reverse the moment (hogging). Tension and compression swap sides.'}],
eq:'\\[\\frac{\\sigma}{y}=\\frac{M}{I}=\\frac{E}{R}\\]\\[\\sigma_{max}=\\frac{M}{Z},\\qquad Z_{rect}=\\frac{bh^2}{6}\\]',
mis:['Measuring y from the bottom edge instead of from the neutral axis.','Mixing units: with M in N·mm, y in mm and I in mm⁴, σ comes out in MPa.'],
try:['Double h and watch σmax fall to a quarter.','Double b: σmax only halves.','Move the probe to y = 0: stress vanishes.'],
reflect:['Why do floor joists stand on their narrow edge rather than lie flat?','Connect this to the section topic: where does the A·d² term show up here?'],
quiz:[
 ()=>{const M=ri(10,80,5),b=ri(100,300,25),h=ri(200,500,25);return{q:`A rectangular beam ${b} mm wide and ${h} mm deep carries M = ${M} kN·m. What is the maximum bending stress?`,type:'num',ans:6*M*1e6/(b*h*h),unit:'MPa',mis:[[6*M*1e6/(h*b*b),'You swapped b and h. Bending about the strong axis, Z = bh²/6 with h the depth.'],[12*M*1e6/(b*h*h),'y is the distance from the neutral axis to the outer fibre, h/2, not h.']],why:`Z = bh²/6 = ${n0(b*h*h/6)} mm³, so σ = M/Z = ${M}×10⁶ / ${n0(b*h*h/6)} = ${fmt(6*M*1e6/(b*h*h))} MPa.`}},
 ()=>{const b=ri(100,300,25),h=ri(200,500,25);return{q:`What is the section modulus Z of a ${b} × ${h} mm rectangle bent about its strong axis? (×10³ mm³)`,type:'num',ans:b*h*h/6/1e3,unit:'×10³ mm³',mis:[[h*b*b/6/1e3,'You swapped b and h: Z = bh²/6 with h the depth.'],[b*h*h/12/1e3,'Z = I / y_max = (bh³/12)/(h/2) = bh²/6.']],why:`Z = bh²/6 = ${fmt(b*h*h/6/1e3)} × 10³ mm³.`}},
 ()=>{const M=ri(20,100,10),I=ri(50,400,25),y=ri(50,200,25);return{q:`A beam section has I = ${I} × 10⁶ mm⁴ and carries M = ${M} kN·m. What is the bending stress ${y} mm from the neutral axis?`,type:'num',ans:M*y/I,unit:'MPa',why:`σ = My/I = ${M}×10⁶ × ${y} / (${I}×10⁶) = ${fmt(M*y/I)} MPa.`}},
 ()=>({q:'Across the depth of a beam in pure bending, the bending stress varies…',type:'mc',o:['linearly, zero at the neutral axis','uniformly across the section','parabolically, largest at the neutral axis','only in the flanges'],a:0,diag:[null,'Uniform stress is a pure axial load. In bending one side is stretched and the other squashed.','That is the shape of the shear stress, not the bending stress.','The web carries bending stress too, just less, being nearer the axis.'],why:'Plane sections stay plane, so strain, and hence stress, is proportional to the distance y from the neutral axis.'})],
fig:()=>`<div class="two eq2">${fig('bd1',320)}${fig('bd2',320)}</div><p class="cap">Left: a bent segment, with red for compression and blue for tension. Right: the cross-section and the stress across its depth. The amber line is your probe.</p>`,
draw(v){
  const P=secParts(v.sh,v.b,v.h),I=P.reduce((s,p)=>s+p.w*p.h**3/12+p.w*p.h*p.yc**2,0),c=v.h/2,Mn=v.M*1e6,st=y=>-Mn*y/I,yp=v.yp/100*c,Z=I/c;
  const s1=$('#bd1'),W=s1.clientWidth,H=s1.clientHeight,Ls=Math.min(W*0.56,360),hp=Math.min(H*0.3,96),cx=W/2,cy=H/2+10,Phi=0.9*v.M/100,R=Math.abs(Phi)<1e-4?null:Ls/Phi;
  const pt=(yv,s)=>R===null?[cx+s,cy-yv]:[cx+(R-yv)*Math.sin(s/R),cy-R+(R-yv)*Math.cos(s/R)];
  const line=(yv,a,b)=>{let d='';for(let i=0;i<=40;i++){const p=pt(yv,a+(b-a)*i/40);d+=(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)}return d};
  const half=(y1,y2,c)=>{let d=line(y1,-Ls/2,Ls/2);for(let i=40;i>=0;i--){const p=pt(y2,-Ls/2+Ls*i/40);d+='L'+p[0].toFixed(1)+','+p[1].toFixed(1)}return `<path d="${d}Z" style="fill:${c};fill-opacity:${Math.abs(v.M)<0.5?0.12:0.4}"/>`};
  const topC=v.M>=0?'var(--red)':'var(--blue)',botC=v.M>=0?'var(--blue)':'var(--red)';
  let g=half(hp/2,0,Math.abs(v.M)<0.5?'var(--mut)':topC)+half(0,-hp/2,Math.abs(v.M)<0.5?'var(--mut)':botC);
  g+=`<path d="${line(hp/2,-Ls/2,Ls/2)}" style="fill:none;stroke:var(--ink);stroke-width:2"/><path d="${line(-hp/2,-Ls/2,Ls/2)}" style="fill:none;stroke:var(--ink);stroke-width:2"/><path d="${line(0,-Ls/2-20,Ls/2+20)}" style="fill:none;stroke:var(--amber);stroke-width:2;stroke-dasharray:8 5"/>`;
  for(let i=0;i<=6;i++){const sx=-Ls/2+Ls*i/6,a=pt(hp/2,sx),b=pt(-hp/2,sx);g+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" style="stroke:var(--ink);stroke-width:${i%3?1:1.8}"/>`}
  const eL=pt(0,-Ls/2),eR=pt(0,Ls/2),na=pt(0,Ls/2+20);
  if(Math.abs(v.M)>=0.5){const r=hp*0.62;g+=v.M>0?arc(eL[0]-6,eL[1],r,232,128,'var(--ink)',2.5)+arc(eR[0]+6,eR[1],r,-52,52,'var(--ink)',2.5):arc(eL[0]-6,eL[1],r,128,232,'var(--ink)',2.5)+arc(eR[0]+6,eR[1],r,52,-52,'var(--ink)',2.5);g+=`<text class="k" x="${(eL[0]-6).toFixed(1)}" y="${(eL[1]-hp*0.62-10).toFixed(1)}" text-anchor="middle">M</text><text class="k" x="${(eR[0]+6).toFixed(1)}" y="${(eR[1]-hp*0.62-10).toFixed(1)}" text-anchor="middle">M</text>`}
  const tl=pt(hp/2,0),bl=pt(-hp/2,0);
  g+=`<text class="k" x="${tl[0].toFixed(1)}" y="${(tl[1]-12).toFixed(1)}" text-anchor="middle">${Math.abs(v.M)<0.5?'no moment':v.M>0?'top fibres shorten':'top fibres stretch'}</text><text class="k" x="${bl[0].toFixed(1)}" y="${(bl[1]+22).toFixed(1)}" text-anchor="middle">${Math.abs(v.M)<0.5?'':v.M>0?'bottom fibres stretch':'bottom fibres shorten'}</text><text x="16" y="24" style="fill:var(--amber)">– – neutral axis</text>`;
  s1.innerHTML=g;
  const s2=$('#bd2'),W2=s2.clientWidth,H2=s2.clientHeight,ks=Math.min((H2-120)/v.h,(W2*0.28)/v.b),scx=W2*0.2,scy=H2/2+4,ax=W2*0.67,smax=Math.max(Math.abs(st(c)),1e-9),kx=Math.min(W2*0.24,W2-ax-18)/smax,Y=y=>scy-y*ks;
  let q='';P.forEach(p=>{q+=`<rect x="${(scx-p.w*ks/2).toFixed(1)}" y="${Y(p.yc+p.h/2).toFixed(1)}" width="${(p.w*ks).toFixed(1)}" height="${(p.h*ks).toFixed(1)}" style="fill:var(--blue);fill-opacity:.3;stroke:var(--ink);stroke-width:1.5"/>`});
  q+=`<line x1="${scx-v.b*ks/2-16}" x2="${ax+kx*smax+10}" y1="${scy}" y2="${scy}" style="stroke:var(--amber);stroke-width:1.5;stroke-dasharray:6 5"/><line x1="${ax}" x2="${ax}" y1="${Y(c)-14}" y2="${Y(-c)+14}" style="stroke:var(--ink);stroke-width:1.5"/>`;
  if(Math.abs(v.M)>=0.5){const tc=st(c),bc=st(-c);q+=`<polygon points="${ax},${Y(c).toFixed(1)} ${(ax+tc*kx).toFixed(1)},${Y(c).toFixed(1)} ${ax},${scy}" style="fill:${tc<0?'var(--red)':'var(--blue)'};fill-opacity:.4"/><polygon points="${ax},${Y(-c).toFixed(1)} ${(ax+bc*kx).toFixed(1)},${Y(-c).toFixed(1)} ${ax},${scy}" style="fill:${bc<0?'var(--red)':'var(--blue)'};fill-opacity:.4"/>`;
    for(let i=-4;i<=4;i++){if(!i)continue;const y=c*i/4,sv=st(y);q+=arrow(ax,Y(y),ax+sv*kx,Y(y),sv<0?'var(--red)':'var(--blue)',1.8,7)}
    q+=`<text class="k" x="${ax}" y="${(Y(c)-10).toFixed(1)}" text-anchor="middle">${fmt(tc)} MPa</text><text class="k" x="${ax}" y="${(Y(-c)+22).toFixed(1)}" text-anchor="middle">${fmt(bc)} MPa</text>`}
  const sp=st(yp);q+=`<line x1="${scx-v.b*ks/2-10}" x2="${(ax+Math.max(sp*kx,0)+8).toFixed(1)}" y1="${Y(yp).toFixed(1)}" y2="${Y(yp).toFixed(1)}" style="stroke:var(--amber);stroke-width:2"/><circle cx="${(ax+sp*kx).toFixed(1)}" cy="${Y(yp).toFixed(1)}" r="5" style="fill:var(--amber);stroke:var(--bg);stroke-width:2"/>`;
  q+=`<text class="k" x="16" y="24">Section</text><text class="k" x="${W2-16}" y="24" text-anchor="end">Stress σ</text><text x="${W2-16}" y="${H2-12}" text-anchor="end">← compression · tension →</text>`;
  s2.innerHTML=q;
  return{ro:[['Max bending stress',fmt(Math.abs(Mn)*c/I),'MPa',1],['σ at top fibre',fmt(st(c)),'MPa'],['σ at bottom fibre',fmt(st(-c)),'MPa'],['σ at probe (y = '+fmt(yp)+' mm)',fmt(sp),'MPa'],['Second moment I',fmt(I/1e6),'× 10⁶ mm⁴'],['Section modulus Z',fmt(Z/1e3),'× 10³ mm³'],['Radius of curvature (steel)',Math.abs(v.M)<0.5?'∞':fmt(200000*I/Math.abs(Mn)/1000),Math.abs(v.M)<0.5?'':'m']],note:'Negative stress is compression. Curvature assumes E = 200 GPa.'}
}});

/* ---------- Torsion ---------- */
add({id:'torsion',s:'som',t:'Torsion of shafts',short:'Shear stress, angle of twist and why hollow shafts work.',
lede:'Twist a shaft and watch the lines on its surface wind into helices, while shear stress grows from zero at the centre to a maximum at the surface.',
c:[{id:'T',l:'Torque T',min:0,max:20,st:0.1,v:5,u:'kN·m'},{id:'L',l:'Length L',min:0.5,max:5,st:0.1,v:2,u:'m'},{id:'d',l:'Outer diameter d',min:20,max:200,st:1,v:80,u:'mm'},{id:'ri',l:'Hollowness dᵢ/d',min:0,max:0.9,st:0.01,v:0,u:''},{id:'G',l:'Shear modulus G',min:20,max:100,st:1,v:80,u:'GPa'},{id:'N',l:'Speed',min:0,max:3000,st:10,v:1000,u:'rpm'}],
predict:{q:"A solid drive shaft transmits a constant torque. You replace it with a shaft of twice the diameter, same material and length. What happens to the maximum shear stress?",o:["It falls to one eighth","It halves","It stays the same","It rises, because the shaft is heavier"],a:0,why:"At fixed torque, τ = 16T/(πd³): stress falls with the cube of the diameter, so twice as thick means one eighth of the stress. (If instead you forced both shafts through the same angle of twist, the thicker one would see twice the stress, τ = Gθd/(2L). Torque is what a drive shaft is given, so that is the case here.)"},
lesson:[
 {set:{T:0,L:2,d:80,ri:0,G:80},say:'A solid shaft fixed to a wall. Lines drawn along its surface run straight.'},
 {set:{T:5},say:'Apply a torque at the free end. Each slice rotates a little more than the one before, so the straight lines wind into helices. The end turns through \\(\\theta = TL/GJ\\) (exaggerated here).'},
 {set:{},say:'On the cross-section, the <b class="cb">shear stress</b> grows in a straight line from zero at the centre to its maximum at the surface: \\(\\tau = Tr/J\\).'},
 {set:{ri:0.6},say:'The core barely works, so remove it. A hollow shaft with \\(d_i = 0.6d\\) loses 36% of its material but only 13% of its stiffness J.'},
 {set:{L:4},say:'Double the length: twice the angle of twist, but the same stress. Stress depends on the torque and the section; twist also depends on length.'}],
eq:'\\[\\frac{\\tau}{r}=\\frac{T}{J}=\\frac{G\\theta}{L}\\]\\[J=\\frac{\\pi}{32}\\left(d^4-d_i^4\\right),\\qquad \\tau_{max}=\\frac{16T}{\\pi d^3}\\ \\text{(solid)}\\]\\[P=\\frac{2\\pi N T}{60}\\]',
mis:['Using I instead of the polar moment J = 2I.','Forgetting to convert the angle of twist from radians to degrees, or rpm to rad/s.','Using the shaft’s diameter where the formula needs the radius: τmax = Tr/J with r = d/2.','Applying the torsion formula to a square or open section. It is only valid for circular shafts.','Expecting a longer shaft to have higher stress under the same torque. Length changes the twist, not the stress.','Using the hollow shaft’s inner radius for the maximum stress. The maximum is at the outer surface.'],
try:['Double d: τmax falls by 8 and twist by 16.','Make the shaft hollow and compare stiffness with the material saved.','Find the torque that gives τmax = 80 MPa.'],
reflect:['Why are drive shafts in cars hollow tubes?','How is torsion of a shaft like bending of a beam? Compare τ = Tr/J with σ = My/I.'],
quiz:[
 ()=>{const T=ri(1,10,0.5),d=ri(30,100,5);return{q:`A solid shaft of diameter ${d} mm carries a torque of ${T} kN·m. What is the maximum shear stress?`,type:'num',ans:16*T*1e6/(Math.PI*d**3),unit:'MPa',mis:[[32*T*1e6/(Math.PI*d**3),'32 belongs to J and to bending. For shear stress, τ = Tr/J = 16T/πd³.']],why:`τ = 16T/(πd³) = 16 × ${T}×10⁶ / (π × ${d}³) = ${fmt(16*T*1e6/(Math.PI*d**3))} MPa.`}},
 ()=>{const T=ri(1,5,0.5),L=ri(1,3,0.5),d=ri(50,100,10),G=80000,J=Math.PI*d**4/32,th=T*1e6*L*1000/(G*J)/D2R;return{q:`A solid steel shaft (G = 80 GPa), ${d} mm in diameter and ${L} m long, carries ${T} kN·m. What is the angle of twist in degrees?`,type:'num',ans:th,unit:'°',mis:[[T*1e6*L*1000/(G*Math.PI*d**4/64)/D2R,'πd⁴/64 is I. The polar moment for torsion is J = πd⁴/32.']],why:`J = πd⁴/32 = ${n0(J)} mm⁴. θ = TL/(GJ) = ${fmt(th*D2R)} rad = ${fmt(th)}°.`}},
 ()=>{const N=ri(500,3000,100),T=ri(0.5,5,0.5);return{q:`A shaft turns at ${N} rpm and transmits a torque of ${T} kN·m. What power does it transmit?`,type:'num',ans:2*Math.PI*N*T/60,unit:'kW',mis:[[N*T,'Convert rpm to rad/s first: ω = 2πN/60.'],[2*Math.PI*N*T,'rpm is per minute: divide by 60 to get per second.']],why:`P = 2πNT/60 = 2π × ${N} × ${T} / 60 = ${fmt(2*Math.PI*N*T/60)} kW.`}},
 ()=>({q:'Why is a hollow shaft more efficient than a solid one of the same weight?',type:'mc',o:['Material near the centre carries little stress, so moving it outward raises J','Hollow shafts have a larger shear modulus','Shear stress is uniform across a hollow section','Hollow shafts cannot buckle'],a:0,diag:[null,'G is a property of the material; making the shaft hollow does not change it.','Shear stress still grows with radius in a hollow shaft.','Thin hollow shafts can buckle; that is what limits how thin they can be.'],why:'Shear stress and stiffness both grow with radius, so material far from the centre does far more work.'})],
fig:()=>`<div class="two wl">${fig('to1',300)}${fig('to2',300)}</div><p class="cap">Left: the shaft, with its twist exaggerated so it is visible. Right: the cross-section. Arrows show shear stress, growing from the centre outward.</p>`,
draw(v){
  const d=v.d,di=v.ri*d,J=Math.PI*(d**4-di**4)/32,Tn=v.T*1e6,tm=Tn*(d/2)/J,ti=Tn*(di/2)/J,th=Tn*v.L*1000/(v.G*1000*J),gam=(d/2)*th/(v.L*1000),Pw=2*Math.PI*v.N*v.T/60;
  const s=$('#to1'),W=s.clientWidth,H=s.clientHeight,cy=H/2,Rp=Math.min(H*0.24,64),x0=36,x1=W-Rp*0.32-Rp*0.9-34,phv=Math.max(-2.4,Math.min(2.4,th*18));
  let g=hatch(18,cy-Rp-24,18,2*Rp+48);
  g+=`<rect x="${x0}" y="${cy-Rp}" width="${x1-x0}" height="${2*Rp}" style="fill:var(--blue);fill-opacity:.14;stroke:none"/><line x1="${x0}" x2="${x1}" y1="${cy-Rp}" y2="${cy-Rp}" style="stroke:var(--ink);stroke-width:2"/><line x1="${x0}" x2="${x1}" y1="${cy+Rp}" y2="${cy+Rp}" style="stroke:var(--ink);stroke-width:2"/>`;
  for(let k=0;k<10;k++){const a0=k*Math.PI/5+0.31;let dd='',pen=false;for(let i=0;i<=60;i++){const x=x0+(x1-x0)*i/60,a=a0+phv*i/60;if(Math.sin(a)>0.02){dd+=(pen?'L':'M')+x.toFixed(1)+','+(cy-Rp*Math.cos(a)).toFixed(1);pen=true}else pen=false}if(dd)g+=`<path d="${dd}" style="fill:none;stroke:var(--ink);stroke-width:1.4;opacity:.85"/>`}
  const ex=Rp*0.32;g+=`<ellipse cx="${x1}" cy="${cy}" rx="${ex}" ry="${Rp}" style="fill:var(--panel);stroke:var(--ink);stroke-width:2"/>`;
  if(v.ri>0.01)g+=`<ellipse cx="${x1}" cy="${cy}" rx="${ex*v.ri}" ry="${Rp*v.ri}" style="fill:var(--bg);stroke:var(--ink)"/>`;
  g+=`<line x1="${x1}" y1="${cy}" x2="${x1}" y2="${cy-Rp}" style="stroke:var(--mut);stroke-dasharray:3 3"/><line x1="${x1}" y1="${cy}" x2="${(x1+ex*Math.sin(phv)).toFixed(1)}" y2="${(cy-Rp*Math.cos(phv)).toFixed(1)}" style="stroke:var(--amber);stroke-width:2.5"/>`;
  if(v.T>0.05)g+=arc(x1+ex+16,cy,Rp*0.9,-70,70,'var(--red)',3)+`<text class="k" x="${x1+ex+16}" y="${cy-Rp-8}" text-anchor="middle">T</text>`;
  g+=`<text class="k" x="44" y="22">twist at free end θ = ${fmt(th/D2R)}°</text>`;
  s.innerHTML=g;
  const s2=$('#to2'),W2=s2.clientWidth,H2=s2.clientHeight,cx=W2/2,cy2=H2/2+16,Rs=Math.min(W2,H2)*0.29;
  let q=`<circle cx="${cx}" cy="${cy2}" r="${Rs}" style="fill:var(--blue);fill-opacity:.18;stroke:var(--ink);stroke-width:2"/>`;
  if(v.ri>0.01)q+=`<circle cx="${cx}" cy="${cy2}" r="${Rs*v.ri}" style="fill:var(--bg);stroke:var(--ink);stroke-width:1.5"/>`;
  if(v.T>0.05)for(let k=0;k<8;k++){const a=k*Math.PI/4;for(let j=1;j<=4;j++){const r=Rs*(v.ri+(1-v.ri)*j/4*0.92);if(r<Rs*v.ri+2)continue;const px=cx+r*Math.cos(a),py=cy2-r*Math.sin(a),tx=-Math.sin(a),ty=-Math.cos(a),L=Rs*0.26*r/Rs;q+=arrow(px-tx*L/2,py-ty*L/2,px+tx*L/2,py+ty*L/2,'var(--blue)',2,7)}}
  q+=`<circle cx="${cx}" cy="${cy2}" r="3" style="fill:var(--ink)"/><text class="k" x="${cx}" y="${cy2-Rs-14}" text-anchor="middle">τmax = ${fmt(tm)} MPa</text><text x="${cx}" y="${cy2+Rs+24}" text-anchor="middle">${v.ri>0.01?`τ = ${fmt(ti)} MPa at the inner wall`:'τ = 0 at the centre'}</text>`;
  s2.innerHTML=q;
  const ro=[['Max shear stress τmax',fmt(tm),'MPa',1],['Angle of twist θ',fmt(th/D2R),'°'],['Polar moment J',fmt(J/1e6),'× 10⁶ mm⁴'],['Max shear strain γ',fmt(gam*1000),'× 10⁻³ rad'],['Material vs solid shaft',fmt((1-v.ri**2)*100),'%'],['Stiffness J vs solid',fmt((1-v.ri**4)*100),'%']];
  if(v.N>0)ro.push(['Power transmitted',fmt(Pw),'kW']);
  return{ro}
}});

/* ---------- Mohr's circle ---------- */
add({id:'mohr',s:'som',t:"Mohr's circle",short:'Stress transformation, principal stresses and maximum shear.',
lede:'Set the stresses on an element, then rotate it. Its point travels around Mohr’s circle, twice as fast as the element turns.',
c:[{id:'sx',l:'σx',min:-200,max:200,st:1,v:80,u:'MPa'},{id:'sy',l:'σy',min:-200,max:200,st:1,v:-40,u:'MPa'},{id:'tx',l:'τxy',min:-150,max:150,st:1,v:50,u:'MPa'},{id:'th',l:'Rotate element θ',min:-90,max:90,st:0.5,v:0,u:'°'}],
predict:{q:"A small cube deep underwater is squeezed equally from every side. If you imagine it tilted, are its tilted faces squeezed any differently?",o:["No: every face feels the same squeeze, with no sideways pull","Yes, harder on the tilted faces","Yes, more gently on the tilted faces","The tilted faces feel only a sideways pull"],a:0,why:"When the push is the same in every direction, like water pressure, turning the element changes nothing. Mohr’s circle shrinks to a single point."},
lesson:[
 {set:{sx:80,sy:-40,tx:0,th:0},say:'An element with \\(\\sigma_x = 80\\) and \\(\\sigma_y = -40\\) MPa, no shear. Its faces plot as points X and Y on the σ axis.'},
 {set:{th:30},say:'Rotate the element 30°. The stresses on its faces change. Their point moves <b>60°</b> around a circle: always twice the element’s turn.'},
 {set:{th:45},say:'At 45° the point reaches the top of the circle: maximum in-plane shear, \\(\\tau_{max} = R = 60\\) MPa.'},
 {set:{tx:50,th:0},say:'Add shear \\(\\tau_{xy} = 50\\) MPa. The circle grows, but its centre stays at \\(C = (\\sigma_x+\\sigma_y)/2 = 20\\) MPa.'},
 {set:{th:19.9},say:'Rotate to \\(\\theta_p = 19.9^\\circ\\). The shear arrows vanish: these are the <b class="cb">principal stresses</b>, \\(\\sigma_{1,2} = C \\pm R\\).'}],
eq:'\\[C=\\frac{\\sigma_x+\\sigma_y}{2},\\qquad R=\\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2+\\tau_{xy}^2}\\]\\[\\sigma_{1,2}=C\\pm R,\\quad \\tau_{max}=R,\\quad \\tan 2\\theta_p=\\frac{2\\tau_{xy}}{\\sigma_x-\\sigma_y}\\]',
mis:['Turning the element by θ but moving only θ (not 2θ) on the circle.','Calling R the absolute maximum shear. It is the largest shear in the plane; if σ₁ and σ₂ have the same sign, the largest shear acts out of the plane and equals half the bigger one.','Assuming tan 2θp always gives the σ₁ direction. It gives one of the two principal planes; check by plugging the angle back in.','Mixing shear sign conventions between the element and the circle. Here τ is plotted positive downward.','Plotting Y at (σy, +τxy). The y face carries the opposite shear sign, so Y is at (σy, −τxy).','Reporting only σ₁. A brittle part fails on σ₁, but a ductile one fails in shear; check the material before choosing what to check.'],
try:['Rotate to θp and check that the shear arrows vanish.','Add 45° to θp: maximum shear.','Pure shear (σx = σy = 0): principal planes at 45°.'],
reflect:['Why does twisting chalk make it break along a 45° spiral?','In your own words, why is the angle on the circle doubled?'],
quiz:[
 ()=>{const a=ri(-100,150,10),b=ri(-100,150,10);return{q:`σx = ${a} MPa and σy = ${b} MPa. Where is the centre of Mohr’s circle on the σ axis?`,type:'num',ans:(a+b)/2,unit:'MPa',mis:[[(a-b)/2,'(σx − σy)/2 goes into the radius. The centre is the average, (σx + σy)/2.'],[a+b,'Halve it: the centre is the average of σx and σy.']],why:`C = (σx + σy)/2 = ${fmt((a+b)/2)} MPa.`}},
 ()=>{const a=ri(40,150,10),b=ri(-80,20,10),t=ri(10,80,10);return{q:`σx = ${a}, σy = ${b} and τxy = ${t} MPa. What is the maximum in-plane shear stress?`,type:'num',ans:Math.hypot((a-b)/2,t),unit:'MPa',mis:[[Math.hypot(a-b,t),'Use half the difference: R = √[((σx − σy)/2)² + τ²].'],[(a-b)/2,'Include the shear: R = √[((σx − σy)/2)² + τ²].'],[Math.hypot((a+b)/2,t),'The radius uses the difference σx − σy, not the sum.']],why:`τmax = R = √(((σx − σy)/2)² + τ²) = ${fmt(Math.hypot((a-b)/2,t))} MPa.`}},
 ()=>{const a=ri(40,150,10),b=ri(-80,20,10),t=ri(10,80,10);return{q:`σx = ${a}, σy = ${b} and τxy = ${t} MPa. What is the major principal stress σ₁?`,type:'num',ans:(a+b)/2+Math.hypot((a-b)/2,t),unit:'MPa',mis:[[(a+b)/2-Math.hypot((a-b)/2,t),'That is σ₂, the smaller one. σ₁ = C + R.'],[Math.hypot((a-b)/2,t),'That is the radius (τmax). σ₁ = centre + radius.'],[(a+b)/2+Math.hypot(a-b,t),'Use half the difference inside the radius.']],why:`σ₁ = C + R = ${fmt((a+b)/2)} + ${fmt(Math.hypot((a-b)/2,t))} = ${fmt((a+b)/2+Math.hypot((a-b)/2,t))} MPa.`}},
 ()=>({q:'Rotating a stress element by θ moves its point on Mohr’s circle by…',type:'mc',o:['2θ','θ','θ/2','90° − θ'],a:0,diag:[null,'The transformation equations depend on 2θ, so the point moves twice as far.','It moves farther, not less: twice the rotation.','The angle on the circle is 2θ.'],why:'The transformation equations depend on 2θ, so the point travels through twice the element’s rotation.'})],
fig:()=>fig('mo',400)+`<p class="cap">3D view: the element turned by θ, with the dashed outline showing where it started. Arrows on the element: blue tension, red compression, amber shear. On the circle, X and Y are the original faces; the amber points x′ and y′ are the rotated faces.</p>`,
draw(v){
  const sx=v.sx,sy=v.sy,t=v.tx,C=(sx+sy)/2,A=(sx-sy)/2,R=Math.hypot(A,t),q=v.th*D2R;
  const sxp=C+A*Math.cos(2*q)+t*Math.sin(2*q),syp=C-A*Math.cos(2*q)-t*Math.sin(2*q),txp=-A*Math.sin(2*q)+t*Math.cos(2*q),tp=0.5*Math.atan2(2*t,sx-sy)/D2R;
  const s=$('#mo'),W=s.clientWidth,H=s.clientHeight,wide=W>=600,pw=wide?W*0.42:W,ph=wide?H:H*0.5;let g='';
  const cx=pw/2,cy=ph/2+10,sq=Math.min(pw,ph)*0.32,hs=sq/2,sm=Math.max(Math.abs(sxp),Math.abs(syp),1),nl=val=>12+Math.min(pw,ph)*0.13*Math.abs(val)/sm,co=Math.cos(q),si=Math.sin(q);
  const rot=(x,y)=>[cx+x*co+y*si,cy-x*si+y*co];
  g+=`<text x="16" y="24" class="k">Stress element</text><text x="16" y="44">θ = ${fmt(v.th)}°</text>`;
  if(Math.abs(v.th)>0.2)g+=`<rect x="${cx-hs}" y="${cy-hs}" width="${sq}" height="${sq}" style="fill:none;stroke:var(--mut);stroke-dasharray:4 4"/>`;
  let e=`<rect x="${-hs}" y="${-hs}" width="${sq}" height="${sq}" style="fill:var(--blue);fill-opacity:.14;stroke:var(--ink);stroke-width:1.5"/>`;
  const nrm=(val,dx,dy)=>{if(Math.abs(val)<0.5)return '';const c=val>0?'var(--blue)':'var(--red)',l=nl(val),a=[dx*(hs+6),dy*(hs+6)],b=[dx*(hs+6+l),dy*(hs+6+l)];return val>0?arrow(a[0],a[1],b[0],b[1],c,2.5):arrow(b[0],b[1],a[0],a[1],c,2.5)};
  e+=nrm(sxp,1,0)+nrm(sxp,-1,0)+nrm(syp,0,-1)+nrm(syp,0,1);
  if(Math.abs(txp)>0.5){const k=Math.sign(txp),o=hs+11,l=sq*0.34,c='var(--amber)';e+=arrow(o,k*l,o,-k*l,c,2.5,9)+arrow(-k*l,-o,k*l,-o,c,2.5,9)+arrow(-o,-k*l,-o,k*l,c,2.5,9)+arrow(k*l,o,-k*l,o,c,2.5,9)}
  g+=`<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${-v.th})">${e}</g>`;
  const lx=rot(hs+14+nl(sxp),0),ly=rot(0,-(hs+14+nl(syp)));
  if(Math.abs(sxp)>=0.5)g+=`<text class="k" x="${lx[0].toFixed(1)}" y="${(lx[1]+18).toFixed(1)}" text-anchor="middle">σx′ ${fmt(sxp)}</text>`;
  if(Math.abs(syp)>=0.5)g+=`<text class="k" x="${(ly[0]+8).toFixed(1)}" y="${(ly[1]+4).toFixed(1)}">σy′ ${fmt(syp)}</text>`;
  const ox=wide?pw:0,oy=wide?0:ph,pw2=wide?W-pw:W,ph2=wide?H:H-ph,lo=Math.min(C-R,0),hi=Math.max(C+R,0),span=(hi-lo)||1;
  const k=Math.min((pw2-80)/span,(ph2-80)/Math.max(2*R,1e-6)),mx=(lo+hi)/2,cxm=ox+pw2/2,cym=oy+ph2/2+10,S=z=>cxm+(z-mx)*k,T=z=>cym+z*k;
  g+=(wide?`<line x1="${pw}" x2="${pw}" y1="14" y2="${H-14}" class="gl"/>`:`<line x1="14" x2="${W-14}" y1="${ph}" y2="${ph}" class="gl"/>`)+`<text x="${ox+16}" y="${oy+24}" class="k">Mohr's circle</text>`;
  g+=arrow(ox+16,cym,ox+pw2-14,cym,'var(--mut)',1.2,8)+`<text x="${ox+pw2-16}" y="${cym-12}" text-anchor="end">σ</text>`;
  const s0=S(0);g+=arrow(s0,oy+34,s0,oy+ph2-10,'var(--mut)',1.2,8)+`<text x="${s0-8}" y="${oy+ph2-14}" text-anchor="end">τ (+ down)</text>`;
  g+=`<circle cx="${S(C).toFixed(1)}" cy="${cym}" r="${(R*k).toFixed(1)}" style="fill:var(--blue);fill-opacity:.07;stroke:var(--ink);stroke-width:2"/>`;
  const Xp=[S(sx),T(t)],Yp=[S(sy),T(-t)],X2=[S(sxp),T(txp)],Y2=[S(syp),T(-txp)];
  if(R>1e-6&&Math.abs(v.th)>0.2){const a0=Math.atan2(-(Xp[1]-cym),Xp[0]-S(C))/D2R;g+=arc(S(C),cym,Math.min(R*k*0.35,40),a0,a0+2*v.th,'var(--amber)',2)}
  g+=`<line x1="${Xp[0].toFixed(1)}" y1="${Xp[1].toFixed(1)}" x2="${Yp[0].toFixed(1)}" y2="${Yp[1].toFixed(1)}" style="stroke:var(--mut);stroke-width:1.5"/><line x1="${X2[0].toFixed(1)}" y1="${X2[1].toFixed(1)}" x2="${Y2[0].toFixed(1)}" y2="${Y2[1].toFixed(1)}" style="stroke:var(--amber);stroke-width:2.5"/>`;
  const dot=(p,c,lab,r=5,below)=>{const dx=below?0:p[0]-S(C),dy=below?1:p[1]-cym,L=Math.hypot(dx,dy)||1;return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" style="fill:${c};stroke:var(--bg);stroke-width:2"/>`+(lab?`<text class="k" x="${(p[0]+dx/L*18).toFixed(1)}" y="${(p[1]+dy/L*18+5).toFixed(1)}" text-anchor="middle">${lab}</text>`:'')};
  if(R>1e-6){g+=dot([S(C+R),cym],'var(--blue)','σ₁',5,1)+dot([S(C-R),cym],'var(--blue)','σ₂',5,1)+dot([S(C),T(-R)],'var(--mut)','',4)+`<text x="${S(C)-10}" y="${T(-R)+4}" text-anchor="end" style="fill:var(--mut);font-size:12px">τmax</text>`+dot([S(C),T(R)],'var(--mut)','',4)}
  g+=dot([S(C),cym],'var(--ink)','',3.5)+dot(Xp,'var(--ink)','X')+dot(Yp,'var(--ink)','Y')+dot(X2,'var(--amber)','x′',6)+dot(Y2,'var(--amber)','y′',6);
  s.innerHTML=g;
  return{ro:[['Principal σ₁',fmt(C+R),'MPa',1],['Principal σ₂',fmt(C-R),'MPa'],['In-plane max shear τmax',fmt(R),'MPa'],['Principal angle θp',fmt(tp),'°'],['Centre C',fmt(C),'MPa'],['On rotated face: σx′',fmt(sxp),'MPa'],['σy′',fmt(syp),'MPa'],['τx′y′',fmt(txp),'MPa']]}
}});

/* ---------- Column buckling ---------- */
add({id:'buckling',s:'som',t:'Column buckling',short:'Euler load, effective length and slenderness.',
lede:'A solid round column under axial load. Change its ends, length and size, and see whether it buckles sideways or crushes first.',
c:[{id:'K',l:'End conditions',v:'1',opts:[['1','Pinned–pinned (K = 1)'],['2','Fixed–free (K = 2)'],['0.7','Fixed–pinned (K = 0.7)'],['0.5','Fixed–fixed (K = 0.5)']]},{id:'L',l:'Length L',min:0.5,max:8,st:0.1,v:3,u:'m'},{id:'d',l:'Diameter d',min:10,max:200,st:1,v:60,u:'mm'},{id:'E',l:"Young's modulus E",min:10,max:210,st:1,v:200,u:'GPa'},{id:'fy',l:'Yield stress σy',min:100,max:500,st:5,v:250,u:'MPa'}],
predict:{q:"A thin ruler stands on a table and you press down on its top with a fingertip. If you clamp both its ends firmly instead, before it bows sideways it can take…",o:["many times more push","only slightly more push","about the same push","less push"],a:0,why:"Clamping the ends forces the ruler into a tighter S-shaped bend, as if it were much shorter. Buckling strength rises sharply as the effective length falls, so it can take many times more."},
lesson:[
 {set:{K:'1',L:3,d:60,E:200,fy:250},say:'A slender pinned steel column, 3 m long. Push hard enough and it suddenly bows into half a sine wave. That load is \\(P_{cr} = \\pi^2EI/L^2\\).'},
 {set:{K:'2'},say:'Free at the top, the shape is a quarter wave: half of a pinned column twice as long. The effective length is KL = 2L, so P<sub>cr</sub> drops to a quarter.'},
 {set:{K:'0.5'},say:'Fix both ends. The middle half buckles like a pinned column, so KL = 0.5L: <b>16 times</b> stronger than fixed–free.'},
 {set:{K:'1',L:1},say:'Shorten the column. On the right, the slenderness λ falls and the amber dot climbs the Euler curve…'},
 {set:{L:0.6},say:'…until it hits the yield line. Below \\(\\lambda_c\\), the column crushes before it can buckle, and Euler’s formula no longer applies.'}],
eq:'\\[P_{cr}=\\frac{\\pi^2 EI}{(KL)^2}\\]\\[\\lambda=\\frac{KL}{r},\\quad \\sigma_{cr}=\\frac{\\pi^2E}{\\lambda^2},\\quad r=\\sqrt{I/A}\\]\\[\\lambda_c=\\pi\\sqrt{E/\\sigma_y}\\]',
mis:['Using Euler’s formula for short columns, where it overestimates the strength.','Using the larger I of a non-circular section. Columns buckle about the weaker axis.','Expecting a higher-strength steel to raise a slender column’s buckling load. Euler’s load depends on E, not on yield strength.','Using the actual length instead of the effective length KL.','Forgetting that bracing in one direction doesn’t help buckling in the other. Check both axes with their own effective lengths.','Treating a column that has buckled as safe because its stress is below yield.'],
try:['Fixed–free to fixed–fixed: 16× the load.','Double L: P<sub>cr</sub> falls to a quarter.','Shorten until the dot reaches the yield line.'],
reflect:['Why does a long, thin ruler bend sideways when you push its ends, while a short block of the same material does not?','How do bracing members in a building change the effective length?'],
quiz:[
 ()=>{const L=ri(2,6,0.5),d=ri(40,100,10),E=200000,I=Math.PI*d**4/64;return{q:`A pinned–pinned steel column (E = 200 GPa) is ${L} m long, with a solid ${d} mm diameter. What is its Euler buckling load?`,type:'num',ans:Math.PI**2*E*I/(L*1000)**2/1000,unit:'kN',mis:[[Math.PI**2*E*(Math.PI*d**4/32)/(L*1000)**2/1000,'πd⁴/32 is the polar moment J. For bending and buckling use I = πd⁴/64.'],[Math.PI*E*I/(L*1000)**2/1000,'Euler’s formula has π², not π.']],why:`I = πd⁴/64 = ${n0(I)} mm⁴. Pcr = π²EI/L² = ${fmt(Math.PI**2*E*I/(L*1000)**2/1000)} kN.`}},
 ()=>{const k=pick([['fixed–free','pinned–pinned',4],['pinned–pinned','fixed–fixed',4],['fixed–free','fixed–fixed',16]]);return{q:`A column changes from ${k[0]} to ${k[1]} ends. By what factor does its Euler load increase?`,type:'num',ans:k[2],unit:'×',mis:k[2]===16?[[4,'P_cr ∝ 1/K². K goes from 2 to 0.5, a factor of 4, so the load rises 4² = 16 times.'],[8,'Square the ratio of K: (2/0.5)² = 16.']]:[[2,'P_cr ∝ 1/K², not 1/K: halving K multiplies the load by 4.']],why:`Pcr ∝ 1/K². The K values give a ratio of ${k[2]}.`}},
 ()=>{const L=ri(1,5,0.5),d=ri(40,120,10),K=pick([0.5,0.7,1,2]);return{q:`A solid round column, ${d} mm in diameter and ${L} m long, has K = ${K}. What is its slenderness ratio λ?`,type:'num',ans:K*L*1000/(d/4),unit:'',mis:[[K*L*1000/(d/2),'r is the radius of gyration, √(I/A) = d/4 for a solid circle, not the radius d/2.'],[L*1000/(d/4),'Include the effective-length factor: λ = KL/r.',1],[K*L*1000/d,'r = √(I/A) = d/4 for a solid circle.']],why:`r = d/4 = ${fmt(d/4)} mm, so λ = KL/r = ${fmt(K*L*1000/(d/4))}.`}},
 ()=>({q:'A rectangular column can buckle about either axis. Which second moment of area goes into Euler’s formula?',type:'mc',o:['The smaller one','The larger one','Their average','Their sum'],a:0,diag:[null,'It buckles the easy way, about the weaker axis.','Buckling happens about one axis: the one needing the least load.','Buckling happens about one axis at a time.'],why:'A column buckles the easy way, about the axis with the smaller I.'})],
fig:()=>`<div class="two">${fig('bk',380)}${fig('bk2',380)}</div><p class="cap">Left: the buckled shape for these end conditions. Right: critical stress against slenderness. The red line is what governs; the dashed line is Euler’s curve above yield.</p>`,
draw(v){
  const K=+v.K,L=v.L,d=v.d,E=v.E*1000,fy=v.fy,I=Math.PI*d**4/64,A=Math.PI*d*d/4,r=d/4,Le=K*L*1000,lam=Le/r,scr=Math.PI**2*E/lam**2,Pcr=scr*A/1000,Py=fy*A/1000,lc=Math.PI*Math.sqrt(E/fy),gov=Math.min(Pcr,Py);
  const s=$('#bk'),W=s.clientWidth,H=s.clientHeight,cx=W/2,top=74,bot=H-44,len=bot-top,q=4.4934;
  const mode=z=>K===1?Math.sin(Math.PI*z):K===2?1-Math.cos(Math.PI*z/2):K===0.5?1-Math.cos(2*Math.PI*z):Math.sin(q*z)-q*Math.cos(q*z)-q*z+q;
  const zs=[...Array(61).keys()].map(i=>i/60),mv=zs.map(mode),mm=Math.max(...mv.map(Math.abs))||1,amp=Math.min(W*0.2,60)*(lam>lc?1:0.25);
  let g=`<line x1="${cx}" x2="${cx}" y1="${top}" y2="${bot}" style="stroke:var(--mut);stroke-dasharray:4 5"/>`;
  g+=`<path d="${zs.map((z,i)=>(i?'L':'M')+(cx+mv[i]/mm*amp).toFixed(1)+','+(bot-z*len).toFixed(1)).join('')}" style="fill:none;stroke:var(--red);stroke-width:7;stroke-linecap:round"/>`;
  if(K===1)g+=`<polygon points="${cx},${bot+4} ${cx-14},${bot+24} ${cx+14},${bot+24}" style="fill:var(--panel);stroke:var(--ink);stroke-width:1.5"/>`;else g+=hatch(cx-34,bot+2,68,16);
  if(K===1||K===0.7)g+=`<circle cx="${cx}" cy="${top}" r="6" style="fill:var(--bg);stroke:var(--ink);stroke-width:2"/><line x1="${cx-22}" x2="${cx-12}" y1="${top}" y2="${top}" style="stroke:var(--ink);stroke-width:3"/><line x1="${cx+12}" x2="${cx+22}" y1="${top}" y2="${top}" style="stroke:var(--ink);stroke-width:3"/>`;
  if(K===0.5)g+=`<rect x="${cx-20}" y="${top-26}" width="7" height="34" style="fill:var(--mut)"/><rect x="${cx+13}" y="${top-26}" width="7" height="34" style="fill:var(--mut)"/>`;
  g+=arrow(cx,14,cx,top-8,'var(--ink)',3.5,12)+`<text class="k" x="${cx+12}" y="30">P</text><text class="k" x="16" y="${H-16}">K = ${K}</text><text class="k" x="${W-16}" y="${H-16}" text-anchor="end">KL = ${fmt(K*L)} m</text><text x="16" y="24">${K===2?'free top':K===0.5?'fixed top':'pinned top'}</text>`;
  s.innerHTML=g;
  const xmax=Math.max(250,lam*1.15),ls=[],eu=[],gv=[];for(let l=5;l<=xmax;l+=xmax/300){ls.push(l);const e=Math.PI**2*E/l**2;eu.push(e);gv.push(Math.min(e,fy))}
  chart($('#bk2'),{x:ls,series:[{y:eu,c:'var(--mut)',dash:'5 4',w:1.5},{y:gv,c:'var(--red)',w:2.8}],ymin:0,ymax:fy*1.8,xl:'slenderness λ = KL/r',yl:'critical stress (MPa)',mk:[{x:lam,y:Math.min(scr,fy),c:'var(--amber)',t:`λ = ${fmt(lam)}`}],vl:[{x:lc,t:'λc'}]});
  return{ro:[['Load capacity',fmt(gov),'kN',1],['Behaviour',lam>lc?'Long column: buckles (Euler)':'Short column: yields first',''],['Euler load Pcr',fmt(Pcr),'kN'],['Squash load σy·A',fmt(Py),'kN'],['Slenderness λ',fmt(lam),''],['Critical λc',fmt(lc),''],['Second moment I',fmt(I/1e4),'× 10⁴ mm⁴'],['Radius of gyration r',fmt(r),'mm']]}
}});
}
