/* Deep content: Strength of Materials (Bending has its own hand-built chapter). */
{
const G=FB.DEEP=FB.DEEP||{},{ri,pick}=FB,{f,lv,out,Y}=FB.dh,R=Math.PI/180;

/* ================= Stress–strain ================= */
G.tensile={
 sec:{
  7:{fig:false},
  0:{fig:false,co:[{k:'tip',b:'Engineering vs true stress',p:'Engineering stress divides by the original area. Once the bar necks, the real (true) stress in the neck is much higher, which is why the engineering curve appears to fall before fracture.'}]},
  1:{fig:false,lad:{o:['Definition','Material law','Algebra','Compatibility'],st:[
    {t:'Stress is force per original area:',m:'\\sigma = \\frac{P}{A}',a:0,e:'Uniform over the cross-section of a straight bar under axial load.'},
    {t:'Strain is extension per original length:',m:'\\varepsilon = \\frac{\\delta}{L}',a:0,e:'Dimensionless; often in micro-strain (10⁻⁶).'},
    {t:'In the elastic range the two are proportional:',m:'\\sigma = E\\varepsilon',a:1,e:'Hooke\'s law; E is the slope of the initial straight line.'},
    {t:'Combine to get the extension of a bar:',m:'\\delta = \\frac{PL}{AE}',a:2,e:'The most used formula in axially loaded members. Note the parallel with a spring: \\(k = AE/L\\).'}]}},
  2:{fig:false,co:[{k:'warn',b:'Poisson is not optional',p:'Stretching a bar makes it thinner: \\(\\varepsilon_{lat} = -\\nu\\varepsilon\\). Bolted joints, press fits and strain-gauge readings all depend on it. For steel ν ≈ 0.3.'}]},
  6:{fig:false,co:[{k:'tip',b:'Two energies, two uses',p:'Resilience (area up to yield, \\(\\sigma_y^2/2E\\)) is energy you get back, so springs want it. Toughness (area to fracture) is energy absorbed before breaking, so crash structures want it.'}]},
  8:{fig:false,lad:{o:['Definition','Design rule','Algebra'],st:[
    {t:'Pick a factor of safety n for the application (typically 1.5–3 for steel structures):',m:'\\sigma_{allow} = \\frac{\\sigma_y}{n}',a:1,e:'n covers uncertainty in loads, material and analysis.'},
    {t:'Require the working stress to stay below it:',m:'\\frac{P}{A} \\le \\sigma_{allow}',a:0,e:'Stress check.'},
    {t:'Size the bar:',m:'A \\ge \\frac{nP}{\\sigma_y}',a:2,e:'For a round bar, \\(d = \\sqrt{4A/\\pi}\\).'}]}}},
 ex:[
  (()=>{const A=Math.PI*20**2/4,s=50000/A,d=50000*2000/(A*200000);return {h:'Stretch of a steel rod',set:{mat:'steel',e:0.5},q:'A 20 mm steel rod, 2 m long, carries 50 kN in tension (E = 200 GPa, σy = 250 MPa). Find the stress, the extension, and the factor of safety against yield.',steps:[
    {s:`\\(A = \\pi\\cdot20^2/4 = ${f(A,1)}\\) mm², so \\(\\sigma = 50\\,000/${f(A,1)} = ${f(s,1)}\\) MPa.`,w:Y('Why use N and mm²?',['N/mm² is exactly MPa','It is the SI base unit','Smaller numbers'],0,'Keeping N and mm makes stress come out in MPa with no conversion.')},
    {s:`\\(\\delta = PL/AE = ${f(d,3)}\\) mm.`,w:Y('Why is Hooke\'s law valid here?',['159 MPa is below the 250 MPa yield stress','Steel always obeys it','The rod is long'],0,'Below yield, stress and strain are proportional.')},
    {s:`Factor of safety: \\(250/${f(s,1)} = ${f(250/s,2)}\\).`}]}})(),
  (()=>{const A=1.8*80000/250,d=Math.sqrt(4*A/Math.PI);return {h:'Sizing a rod',set:{mat:'steel',e:0.12},q:'A steel tie (σy = 250 MPa) must carry 80 kN with a factor of safety of 1.8. What diameter is needed?',steps:[
    {s:'Allowable stress: \\(250/1.8 = 138.9\\) MPa.'},
    {p:'Required area',ans:A,unit:'mm²',hint:'\\(A = P/\\sigma_{allow}\\).',sol:`\\(A = 80\\,000/138.9 = ${f(A,0)}\\) mm².`},
    {s:`\\(d = \\sqrt{4A/\\pi} = ${f(d,1)}\\) mm, so choose a 28 mm bar.`}]}})(),
  (()=>{const A=25*25,dl=30000*500/(A*70000),eps=dl/500,lat=-0.33*eps*25;return {h:'Aluminium block: length and width',set:{mat:'al',e:0.3},q:'A 25 × 25 mm aluminium bar, 500 mm long, carries 30 kN (E = 70 GPa, ν = 0.33). Find the extension and the change in width.',steps:[
    {p:'Extension',ans:dl,unit:'mm',hint:'\\(\\delta = PL/AE\\) with A = 625 mm².',sol:`\\(\\delta = ${f(dl,3)}\\) mm.`},
    {p:'Change in width (negative = shrinks)',ans:lat,unit:'mm',tol:0.03,hint:'Axial strain \\(\\delta/L\\); lateral strain \\(-\\nu\\) times that; multiply by 25 mm.',sol:`\\(\\varepsilon = ${f(eps*1e6,0)}\\times10^{-6}\\); width change \\(= -0.33\\times\\varepsilon\\times25 = ${f(lat,4)}\\) mm.`}]}})()],
 exam:[
  ()=>{const P=ri(10,200,10),d=ri(10,50,2),L=ri(500,5000,250),E=pick([200,70,105]);const A=Math.PI*d*d/4;return{q:`A ${d} mm diameter bar, ${L} mm long, with E = ${E} GPa carries ${P} kN in tension. What is its extension?`,ans:P*1000*L/(A*E*1000),unit:'mm',why:`\\(\\delta = PL/AE = ${P}\\times10^3\\times${L}/(${f(A,1)}\\times${E}\\times10^3) = ${f(P*1000*L/(A*E*1000),3)}\\) mm.`}},
  ()=>{const P=ri(20,300,10),sy=pick([250,350,450]),n=pick([1.5,2,2.5,3]),A=n*P*1000/sy;return{q:`A round tie must carry ${P} kN with a factor of safety of ${n} on a yield stress of ${sy} MPa. What is the minimum diameter?`,ans:Math.sqrt(4*A/Math.PI),unit:'mm',why:`\\(A = nP/\\sigma_y = ${f(A,1)}\\) mm², \\(d = \\sqrt{4A/\\pi} = ${f(Math.sqrt(4*A/Math.PI),2)}\\) mm.`}},
  ()=>{const s=ri(50,240,10),E=200000;return{q:`A steel bar (E = 200 GPa) is stressed to ${s} MPa. What is the strain, in micro-strain (×10⁻⁶)?`,ans:s/E*1e6,unit:'µε',why:`\\(\\varepsilon = \\sigma/E = ${s}/200\\,000 = ${f(s/E*1e6,0)}\\times10^{-6}\\).`}},
  ()=>{const sy=pick([250,350]),E=200000;return{q:`What is the modulus of resilience of a steel with σy = ${sy} MPa and E = 200 GPa (in kJ/m³)?`,ans:sy*sy/(2*E)*1000,unit:'kJ/m³',why:`\\(u = \\sigma_y^2/2E = ${f(sy*sy/(2*E),4)}\\) MPa = ${f(sy*sy/(2*E)*1000,1)} kJ/m³.`}},
  ()=>{const b=ri(20,60,5),P=ri(10,100,10),E=pick([200,70]),nu=E===200?0.3:0.33,L=ri(200,1000,100),A=b*b;const lat=-nu*P*1000/(A*E*1000)*b;return{q:`A ${b} × ${b} mm square bar (E = ${E} GPa, ν = ${nu}) carries ${P} kN tension. By how much does its width change (in µm, negative if it shrinks)?`,ans:lat*1000,unit:'µm',tol:0.03,why:`Axial strain \\(P/AE = ${f(P*1000/(A*E*1000)*1e6,1)}\\times10^{-6}\\); lateral \\(-\\nu\\) times that, times ${b} mm: ${f(lat*1000,2)} µm.`}},
  ()=>({q:'A steel bar is loaded past yield to 300 MPa and then unloaded. Which describes the unloading path?',type:'mc',o:['A straight line parallel to the elastic line, leaving permanent strain','Back down the same curve to zero','A horizontal line at 300 MPa','Straight to the origin'],a:0,diag:[null,'That would mean no permanent deformation, which is true only below yield.','The stress drops as the load is removed.','The elastic part recovers, but the plastic part does not.'],why:'Unloading is elastic with slope E; the plastic strain remains as permanent set.'}),
  ()=>({q:'Two rods of the same steel and length, one twice the diameter of the other, carry the same load. The thick rod stretches…',type:'mc',o:['one quarter as much','half as much','the same','twice as much'],a:0,diag:[null,'Extension depends on area, which grows with d², not d.','Same material and load, but the stress is not the same.','A thicker rod is stiffer, not more flexible.'],why:'\\(\\delta = PL/AE\\) and \\(A \\propto d^2\\), so doubling d quarters δ.'})],
 lim:[{b:'Hooke\'s law ends at the proportional limit',p:'Beyond it, use the measured curve. Aluminium and many plastics have no sharp yield point; designers use a 0.2% offset.'},
  {b:'Tension tests are slow and at room temperature',p:'At high strain rates or low temperatures, steels get stronger but more brittle. Ships have broken in half because of it.'},
  {b:'Uniform stress needs a uniform bar',p:'Near holes, threads and shoulders, the local stress can be 2–3 times P/A (stress concentration).'},
  {b:'Small strain',p:'All formulas here assume small strains. Rubber and soft tissue need large-strain (hyperelastic) models.'}],
 sum:['\\(\\sigma = P/A\\), \\(\\varepsilon = \\delta/L\\), \\(\\sigma = E\\varepsilon\\), so \\(\\delta = PL/AE\\).','Poisson: \\(\\varepsilon_{lat} = -\\nu\\varepsilon\\).','Yield ends elastic behaviour; unloading is parallel to the elastic line.','Resilience \\(\\sigma_y^2/2E\\); toughness = area under the whole curve.','Design: \\(\\sigma \\le \\sigma_y/n\\).']};

/* ================= Thermal stress ================= */
const TM={steel:[12e-6,200],al:[23e-6,70],cu:[17e-6,110],conc:[10e-6,30]};
G.thermal={
 out:{free:v=>f(TM[v.mat][0]*v.L*1000*v.dT,2)+' mm',sig:v=>{const[a,E]=TM[v.mat],fr=a*v.L*1000*v.dT,ex=Math.max(0,fr-v.gap);return f(E*1000*ex/(v.L*1000),1)+' MPa'}},
 sec:{
  0:{fig:false},5:{fig:false},
  1:{x:`<p>Live: a ${lv('L')} bar heated by ${lv('dT')} grows ${out('free')} if nothing stops it.</p>`},
  2:{lad:{o:['Compatibility','Material law','Superposition','Algebra'],st:[
    {t:'Imagine the bar free: heating would lengthen it by',m:'\\delta_T = \\alpha\\,\\Delta T\\,L',a:2,e:'Split the problem: first let it expand freely…'},
    {t:'…then the walls push it back by the force P, shortening it by',m:'\\delta_P = \\frac{PL}{AE}',a:1,e:'Hooke\'s law for the mechanical part.'},
    {t:'The walls do not move, so the two must cancel:',m:'\\alpha\\,\\Delta T\\,L = \\frac{PL}{AE}',a:0,e:'Compatibility: total change in length = 0.'},
    {t:'Divide by A:',m:'\\sigma = \\frac{P}{A} = E\\alpha\\,\\Delta T',a:3,e:'The length and the area cancel. A short rail and a long rail get the same stress.'}]}},
  3:{x:`<p>With a ${lv('gap')} gap, the stress is ${out('sig')}.</p>`,co:[{k:'tip',b:'Gap problems in two stages',p:'First find the ΔT that closes the gap: \\(\\Delta T_c = \\delta_{gap}/(\\alpha L)\\). Only the temperature rise beyond that causes stress.'}]},
  6:{fig:false,lad:{o:['Equilibrium','Compatibility','Material law','Algebra'],st:[
    {t:'A steel bolt through an aluminium sleeve, heated together: the aluminium wants to grow more. With no external load:',m:'P_s = P_a',a:0,e:'The bolt is pulled in tension by exactly the force that compresses the sleeve.'},
    {t:'They end up the same length:',m:'\\alpha_s\\Delta T L + \\frac{P L}{A_sE_s} = \\alpha_a\\Delta T L - \\frac{P L}{A_aE_a}',a:1,e:'Each member: free thermal growth plus its mechanical change.'},
    {t:'Solve:',m:'P = \\frac{(\\alpha_a-\\alpha_s)\\,\\Delta T}{\\frac{1}{A_sE_s}+\\frac{1}{A_aE_a}}',a:3,e:'Only the <i>difference</i> in α matters.'}]}}},
 ex:[
  {h:'A restrained rail',set:{mat:'steel',L:10,dT:40,gap:0,A:1000},q:'A steel rail (α = 12×10⁻⁶ /°C, E = 200 GPa) is welded between fixed points and heated by 40 °C. Find the stress.',steps:[
    {s:'Free expansion would be \\(\\alpha\\Delta T L\\), but the ends cannot move.',w:Y('What does "cannot move" give you?',['A compatibility condition: total change in length = 0','Zero stress','An equilibrium equation'],0,'Restraint is a statement about deformation, not force.')},
    {s:'\\(\\sigma = E\\alpha\\Delta T = 200\\,000\\times12\\times10^{-6}\\times40 = 96\\) MPa, compression.',w:Y('Why compression?',['The walls push back on a bar that wants to grow','Heat always causes compression','Steel is brittle'],0,'The bar is squeezed shorter than its free length.')},
    {s:'The length never appeared: a 1 m rail and a 100 m rail get the same 96 MPa.'}]},
  (()=>{const dTc=2/(12e-6*10000),s=200000*(12e-6*10000*40-2)/10000;return {h:'With a 2 mm gap',set:{mat:'steel',L:10,dT:40,gap:2,A:1000},q:'The same 10 m rail has a 2 mm gap at one end. Find the stress after a 40 °C rise.',steps:[
    {p:'Temperature rise that closes the gap',ans:dTc,unit:'°C',hint:'\\(\\Delta T_c = \\delta/(\\alpha L) = 2/(12\\times10^{-6}\\times10\\,000)\\).',sol:`\\(\\Delta T_c = ${f(dTc,1)}\\) °C.`},
    {p:'Stress',ans:s,unit:'MPa',hint:'Only the remaining rise causes stress: \\(\\sigma = E\\alpha(\\Delta T - \\Delta T_c)\\).',sol:`\\(\\sigma = 200\\,000\\times12\\times10^{-6}\\times${f(40-dTc,2)} = ${f(s,1)}\\) MPa.`}]}})(),
  (()=>{const As=Math.PI*20**2/4,Aa=Math.PI*(40**2-20**2)/4,Es=200000,Ea=70000,P=(23e-6-12e-6)*100/(1/(As*Es)+1/(Aa*Ea));return {h:'Bolt and sleeve',q:'A 20 mm steel bolt passes through an aluminium sleeve (20 mm bore, 40 mm outside). The nut is snug at room temperature; the assembly is heated by 100 °C. Find the stress in the bolt.',steps:[
    {s:`Areas: bolt \\(A_s = ${f(As,0)}\\) mm², sleeve \\(A_a = ${f(Aa,0)}\\) mm².`},
    {p:'Force between them',ans:P/1000,unit:'kN',hint:'\\(P = (\\alpha_a-\\alpha_s)\\Delta T/(1/A_sE_s + 1/A_aE_a)\\) with α_a = 23×10⁻⁶, α_s = 12×10⁻⁶.',sol:`\\(P = ${f(P/1000,2)}\\) kN.`},
    {p:'Bolt stress',ans:P/As,unit:'MPa',hint:'\\(\\sigma_s = P/A_s\\).',sol:`\\(\\sigma_s = ${f(P/As,1)}\\) MPa tension; the sleeve carries ${f(P/Aa,1)} MPa compression.`}]}})()],
 exam:[
  ()=>{const m=pick(Object.keys(TM)),dT=ri(10,100,5),[a,E]=TM[m];return{q:`A ${({steel:'steel',al:'aluminium',cu:'copper',conc:'concrete'})[m]} bar (α = ${a*1e6}×10⁻⁶ /°C, E = ${E} GPa) is fully restrained and heated by ${dT} °C. What is the thermal stress?`,ans:E*1000*a*dT,unit:'MPa',why:`\\(\\sigma = E\\alpha\\Delta T = ${f(E*1000*a*dT,2)}\\) MPa compression.`}},
  ()=>{const L=ri(5,30),g=ri(1,10),dT=ri(30,100,5),a=12e-6,E=200000,fr=a*L*1000*dT,ex=Math.max(0,fr-g);return{q:`A ${L} m steel rail (α = 12×10⁻⁶ /°C, E = 200 GPa) has a ${g} mm expansion gap. What stress does a ${dT} °C rise cause?`,ans:E*ex/(L*1000),unit:'MPa',tol:0.02,why:`Free growth ${f(fr,2)} mm; ${ex>0?`the excess ${f(ex,2)} mm is suppressed: \\(\\sigma = E\\,\\delta_{ex}/L = ${f(E*ex/(L*1000),2)}\\) MPa`:'less than the gap, so no stress'}.`}},
  ()=>{const L=ri(5,30),g=ri(1,10);return{q:`What temperature rise closes a ${g} mm gap at the end of a ${L} m steel rail (α = 12×10⁻⁶ /°C)?`,ans:g/(12e-6*L*1000),unit:'°C',why:`\\(\\Delta T = \\delta/(\\alpha L) = ${f(g/(12e-6*L*1000),2)}\\) °C.`}},
  ()=>{const dT=ri(20,80,10),E=200000,a=12e-6,A=ri(500,5000,500);return{q:`A restrained steel bar (A = ${A} mm², E = 200 GPa, α = 12×10⁻⁶) is heated by ${dT} °C. What force does it push on the walls?`,ans:E*a*dT*A/1000,unit:'kN',why:`\\(\\sigma = E\\alpha\\Delta T = ${f(E*a*dT,1)}\\) MPa; force \\(\\sigma A = ${f(E*a*dT*A/1000,2)}\\) kN.`}},
  ()=>({q:'A restrained bar is cooled instead of heated. What happens?',type:'mc',o:['It goes into tension','It goes into compression','Nothing: cooling causes no stress','It buckles'],a:0,diag:[null,'Heating compresses a restrained bar; cooling does the opposite.','Restraint stops it shrinking, so the walls pull on it.','Buckling needs compression, and cooling gives tension.'],why:'The bar wants to shorten; the walls hold it at its original length, stretching it.'}),
  ()=>({q:'Doubling the length of a fully restrained bar changes its thermal stress by a factor of…',type:'mc',o:['1 (no change)','2','4','1/2'],a:0,diag:[null,'Free expansion doubles, but so does the length it is spread over: the strain is the same.','Stress depends on strain, not on extension.','Nothing in σ = EαΔT depends on L.'],why:'\\(\\sigma = E\\alpha\\Delta T\\) contains no length.'})],
 lim:[{b:'Restrained bars in compression can buckle',p:'Hot railway track kinks sideways ("sun kink") long before the steel yields. Check buckling as well as stress.'},
  {b:'α and E change with temperature',p:'Over a few hundred degrees both vary noticeably; fire design uses temperature-dependent properties.'},
  {b:'Uniform temperature only',p:'A temperature gradient through the thickness bends the member even with no restraint, as in a bimetallic strip.'},
  {b:'Elastic range',p:'Large ΔT can push the stress past yield. Then the bar deforms permanently and may be loose when it cools back.'}],
 sum:['Free thermal strain \\(\\alpha\\Delta T\\) causes no stress.','Full restraint: \\(\\sigma = E\\alpha\\Delta T\\), independent of L.','Gap: subtract the closing temperature \\(\\delta/(\\alpha L)\\) first.','Compound bars: equal and opposite forces; equal final lengths.','Heating a restrained bar → compression; cooling → tension.']};

/* ================= Shear force & bending moment ================= */
G.beam={
 sec:{
  0:{fig:false},3:{fig:false},7:{fig:false},
  1:{fig:false,lad:{o:['Free-body diagram','Equilibrium','Sign convention','Algebra'],st:[
    {t:'Cut the beam at x and keep the left piece. At the cut, the right piece acts on it with a shear force V and a moment M.',a:0,e:'Internal forces become external on the free body you keep.'},
    {t:'Choose a convention: V positive upward on the left face, M positive sagging.',a:2,e:'Any convention works if you stick to it. Sagging-positive matches what the beam looks like.'},
    {t:'Vertical balance of the left piece:',m:'V = R_A - \\sum(\\text{loads left of }x)',a:1,e:'\\(\\sum F_y = 0\\).'},
    {t:'Moments about the cut:',m:'M = R_A\\,x - \\sum(\\text{load}\\times\\text{distance to }x)',a:1,e:'\\(\\sum M = 0\\) about the cut eliminates V.'}]}},
  4:{fig:false,lad:{o:['Equilibrium','Calculus','Definition'],st:[
    {t:'Take a slice dx carrying load w per metre. Vertical balance:',m:'V - (V + dV) - w\\,dx = 0 \\;\\Rightarrow\\; \\frac{dV}{dx} = -w',a:0,e:'The load per metre is the slope of the shear diagram.'},
    {t:'Moments about the right face (dropping the second-order term \\(w\\,dx^2/2\\)):',m:'\\frac{dM}{dx} = V',a:0,e:'The shear is the slope of the moment diagram.'},
    {t:'So M is largest where V crosses zero, and the change in M between two points is the area of the shear diagram between them.',a:1,e:'Integrating dM/dx = V.'}]},co:[{k:'tip',b:'Sketch without equations',p:'Point load: V jumps, M kinks. UDL: V slopes, M is a parabola. No load: V flat, M straight. Check that M = 0 at pin and free ends.'}]},
  6:{fig:false,co:[{k:'warn',b:'Cantilever moments are hogging',p:'For a cantilever with downward loads, M is negative (hogging) everywhere and largest at the wall. Many students draw it the wrong way up.'}]}},
 ex:[
  (()=>{const RB=(30*2.8+5*8*4)/8,RA=30+40-RB,x0=RA/5;return {h:'Point load plus UDL',set:{sp:'ss',L:8,P:30,ap:35,w:5},q:'An 8 m simply supported beam carries a 30 kN point load 2.8 m from A plus 5 kN/m over the whole span. Find the reactions and the maximum moment.',steps:[
    {s:`Moments about A: \\(8R_B = 30\\times2.8 + 40\\times4\\), so \\(R_B = ${f(RB,2)}\\) kN and \\(R_A = ${f(RA,2)}\\) kN.`,w:Y('Why replace the UDL by 40 kN at 4 m?',['For reactions, a UDL acts like its total at its centroid','UDLs always act at the middle','To simplify the shear diagram'],0,'Equivalent force system for the whole beam.')},
    {s:`Shear just right of the point load: \\(${f(RA,2)} - 5\\times2.8 - 30 = ${f(RA-14-30,2)}\\) kN: negative, so V crossed zero at the point load.`,w:Y('Why does that matter?',['M is maximum where V crosses zero','It means an error','The beam fails there'],0,'dM/dx = V, so M peaks where V changes sign.')},
    {s:`\\(M_{max} = ${f(RA,2)}\\times2.8 - 5\\times2.8^2/2 = ${f(RA*2.8-5*2.8*2.8/2,1)}\\) kN·m, under the point load.`}]}})(),
  {h:'Balcony cantilever',set:{sp:'cant',L:2,P:10,ap:100,w:4},q:'A 2 m balcony cantilever carries 4 kN/m and a 10 kN railing load at its tip. Find the wall reactions.',steps:[
    {s:'Shear at the wall: \\(V = 10 + 4\\times2 = 18\\) kN.'},
    {p:'Wall moment (magnitude)',ans:10*2+4*2*2/2,unit:'kN·m',hint:'\\(M = PL + wL^2/2\\).',sol:'\\(M = 20 + 8 = 28\\) kN·m, hogging.'}]},
  (()=>{const L=6,a=2,P=24,w=6,RB=(P*a+w*L*L/2)/L,RA=P+w*L-RB,M1=RA*a-w*a*a/2,x0=(RA-P)/w,M2=RA*x0-w*x0*x0/2-P*(x0-a);const Mm=Math.max(M1,x0>a?M2:0);return {h:'Find the peak yourself',set:{sp:'ss',L:6,P:24,ap:33,w:6},q:'A 6 m simply supported beam carries 6 kN/m everywhere and 24 kN at 2 m from A. Find the reactions, where V = 0, and the maximum moment.',steps:[
    {p:'Reaction at A',ans:RA,unit:'kN',hint:'Moments about B: \\(6R_A = 24\\times4 + 36\\times3\\).',sol:`\\(R_A = ${f(RA,2)}\\) kN (and \\(R_B = ${f(RB,2)}\\) kN).`},
    {p:'Distance from A where V = 0',ans:x0,unit:'m',hint:'Beyond the point load: \\(V = R_A - 24 - 6x = 0\\).',sol:`\\(x = (${f(RA,1)} - 24)/6 = ${f(x0,3)}\\) m.`},
    {p:'Maximum moment',ans:Mm,unit:'kN·m',hint:'\\(M = R_Ax - 6x^2/2 - 24(x-2)\\) at that x.',sol:`\\(M_{max} = ${f(Mm,2)}\\) kN·m.`}]}})()],
 exam:[
  ()=>{const L=ri(4,12),P=ri(10,80,5),a=ri(1,L-1);return{q:`A simply supported beam of span ${L} m carries ${P} kN at ${a} m from A. What is the maximum bending moment?`,ans:P*a*(L-a)/L,unit:'kN·m',why:`\\(M_{max} = Pab/L = ${P}\\times${a}\\times${L-a}/${L} = ${f(P*a*(L-a)/L,2)}\\) kN·m, under the load.`}},
  ()=>{const L=ri(3,12),w=ri(2,20);return{q:`A simply supported ${L} m beam carries ${w} kN/m. What is the maximum shear force?`,ans:w*L/2,unit:'kN',why:`At either support: \\(wL/2 = ${f(w*L/2,2)}\\) kN.`}},
  ()=>{const L=6,a=2,P=ri(10,40,2),w=ri(2,10),RB=(P*a+w*L*L/2)/L,RA=P+w*L-RB;let x0=(RA-P)/w;let M;if(x0>a)M=RA*x0-w*x0*x0/2-P*(x0-a);else{x0=RA/w;M=x0<a?RA*x0-w*x0*x0/2:RA*a-w*a*a/2}const Ma=RA*a-w*a*a/2;M=Math.max(M,Ma);return{q:`A 6 m simply supported beam carries ${w} kN/m everywhere and ${P} kN at 2 m from A. What is the maximum bending moment?`,ans:M,unit:'kN·m',why:`\\(R_A = ${f(RA,2)}\\) kN. Find where V = 0 and evaluate M there (or under the point load): \\(M_{max} = ${f(M,2)}\\) kN·m.`}},
  ()=>{const L=ri(1,5,0.5),w=ri(2,15),P=ri(0,20,5);return{q:`A ${L} m cantilever carries ${w} kN/m${P?` and ${P} kN at its tip`:''}. What is the bending moment at the wall (magnitude)?`,ans:w*L*L/2+P*L,unit:'kN·m',why:`\\(M = wL^2/2${P?' + PL':''} = ${f(w*L*L/2+P*L,2)}\\) kN·m, hogging.`}},
  ()=>{const L=ri(4,10),w=ri(2,10),x=ri(1,L-1);return{q:`For a simply supported ${L} m beam with ${w} kN/m, what is the bending moment at ${x} m from a support?`,ans:w*x*(L-x)/2,unit:'kN·m',why:`\\(M(x) = \\tfrac{w x}{2}(L-x) = ${f(w*x*(L-x)/2,2)}\\) kN·m.`}},
  ()=>({q:'Over a stretch of beam with no load at all, the bending moment diagram is…',type:'mc',o:['a straight line','a parabola','constant','zero'],a:0,diag:[null,'A parabola needs a uniform load (w ≠ 0).','Constant M needs V = 0 there, which is only true in special cases.','M is zero only at free and pinned ends.'],why:'w = 0 means V is constant, and dM/dx = V gives a straight line.'}),
  ()=>({q:'Where is the bending moment largest on a simply supported beam?',type:'mc',o:['Where the shear force crosses zero','Where the shear force is largest','At the supports','Always at mid-span'],a:0,diag:[null,'The shear force is largest at the supports, where M is zero.','Pinned supports have zero moment.','Only for symmetric loading.'],why:'dM/dx = V, so M is stationary where V = 0.'})],
 lim:[{b:'Statically determinate beams only',p:'With extra supports (continuous beams, propped cantilevers), reactions depend on deflection, and you need the methods in Deflection methods.'},
  {b:'Small deflections',p:'Equilibrium is written on the undeformed beam. Very flexible members (cables, thin strips) need large-deflection theory.'},
  {b:'Loads idealised',p:'Real point loads have width, and real supports have size. The diagrams are exact for the idealised loads only; peaks are slightly rounded in reality.'}],
 sum:['Cut, keep one side, balance it: V from ΣF, M from ΣM about the cut.','\\(dV/dx = -w\\), \\(dM/dx = V\\).','M is maximum where V = 0; ΔM = area of the shear diagram.','SS beam: \\(PL/4\\) (central point), \\(wL^2/8\\) (UDL).','Cantilever: \\(PL\\), \\(wL^2/2\\), hogging, at the wall.']};

/* ================= Shear stress in beams ================= */
G.shear={
 out:{tm:v=>f(1.5*v.V*1000/(v.b*v.h),2)+' MPa'},
 sec:{
  0:{fig:false},1:{fig:false},6:{fig:false},
  2:{fig:false,lad:{o:['Equilibrium','Bending formula','Definition','Algebra'],st:[
    {t:'Cut a slice dx long and keep the part above level y. The bending stresses on its two ends differ because M changes along the beam:',m:'dF = \\int_{y}^{c}\\frac{dM\\,y\'}{I}\\,dA = \\frac{dM}{I}Q',a:1,e:'Bending stress \\(My/I\\) on each face; Q is the first moment of the area above the cut.'},
    {t:'Only a horizontal shear on the cut face of width b can balance it:',m:'\\tau\\,b\\,dx = \\frac{dM}{I}Q',a:0,e:'Horizontal equilibrium of the slice.'},
    {t:'Divide by dx and use dM/dx = V:',m:'\\tau = \\frac{VQ}{Ib}',a:3,e:'The shear formula. Q is largest at the neutral axis, so τ is too.'}]}},
  3:{x:`<p>Live: a ${lv('b')} × ${lv('h')} rectangle carrying ${lv('V')} has a peak shear stress of ${out('tm')}, 1.5 times the average.</p>`,lad:{o:['Definition','Algebra','Calculus'],st:[
    {t:'For a rectangle, the area above y is \\(b(h/2-y)\\), with its centroid halfway up it:',m:'Q = b\\left(\\tfrac h2 - y\\right)\\cdot\\tfrac12\\left(\\tfrac h2 + y\\right) = \\tfrac b2\\left(\\tfrac{h^2}{4}-y^2\\right)',a:0,e:'First moment = area × distance of its centroid from the neutral axis.'},
    {t:'Substitute with \\(I = bh^3/12\\):',m:'\\tau = \\frac{6V}{bh^3}\\left(\\frac{h^2}{4}-y^2\\right)',a:1,e:'A parabola, zero at top and bottom.'},
    {t:'At y = 0:',m:'\\tau_{max} = \\frac{3V}{2bh} = 1.5\\,\\frac{V}{A}',a:1,e:'50% above the average.'}]}},
  4:{fig:false,co:[{k:'tip',b:'Quick web check for I-beams',p:'The web carries nearly all the shear, almost uniformly. A good estimate: \\(\\tau \\approx V/(t_w d)\\), using the full depth d and web thickness \\(t_w\\).'}]},
  5:{fig:false,co:[{k:'tip',b:'Shear flow designs the connections',p:'\\(q = VQ/I\\) (N/mm) is the force each millimetre of a joint must carry. Divide the bolt or weld capacity by q to get the spacing.'}]}},
 ex:[
  {h:'A rectangular beam',set:{V:60,sh:'rect',b:150,h:300},q:'A 150 × 300 mm rectangular beam carries a shear force of 60 kN. Find the average and maximum shear stress.',steps:[
    {s:'Average: \\(V/A = 60\\,000/45\\,000 = 1.33\\) MPa.',w:Y('Why isn\'t this the design value?',['Shear stress is not uniform: it peaks at the neutral axis','It is too small','Bending dominates'],0,'τ varies as a parabola over a rectangle.')},
    {s:'Maximum: \\(\\tau_{max} = 1.5\\times1.33 = 2.0\\) MPa at the neutral axis.',w:Y('Why at the neutral axis?',['Q, the first moment of the area beyond the cut, is largest there','The bending stress is largest there','The width is smallest there'],0,'Q grows as the cut moves towards the middle.')}]},
  (()=>{const Q=150*20*(150-10)+10*130*65,I=(150*300**3-140*260**3)/12,t=80000*Q/(I*10);return {h:'An I-beam web',set:{V:80,sh:'I',b:150,h:300},q:'An I-beam is 300 mm deep with 150 × 20 mm flanges and a 10 mm web. It carries 80 kN of shear. Find the shear stress at the neutral axis.',steps:[
    {s:`\\(I = (150\\cdot300^3 - 140\\cdot260^3)/12 = ${f(I/1e6,1)}\\times10^6\\) mm⁴.`},
    {s:`Q above the NA: flange \\(150\\times20\\times140\\) plus half the web \\(10\\times130\\times65\\), so \\(Q = ${f(Q/1e3,0)}\\times10^3\\) mm³.`},
    {p:'Shear stress at the neutral axis',ans:t,unit:'MPa',hint:'\\(\\tau = VQ/(Ib)\\) with b = 10 mm, the web thickness.',sol:`\\(\\tau = ${f(t,1)}\\) MPa. The quick estimate \\(V/(t_wd) = 26.7\\) MPa is close.`}]}})(),
  (()=>{const I=100*200**3/12,Q=100*50*75,q=15000*Q/I,s=2*5000/q;return {h:'Nailing a built-up beam',q:'Two 100 × 100 mm timbers are nailed one on top of the other to make a 100 × 200 mm beam. It carries 15 kN of shear. Each nail can carry 1.0 kN, and two nails are used per row. Find the shear flow at the joint and the nail spacing.',steps:[
    {s:`\\(I = 100\\cdot200^3/12 = ${f(I/1e6,1)}\\times10^6\\) mm⁴. Q for the top timber: \\(100\\times100\\times50\\)… measured from the NA its centroid is 50 mm up, so \\(Q = 100\\times100\\times50 = 500\\times10^3\\) mm³.`},
    {p:'Shear flow at the joint',ans:15000*500000/I,unit:'N/mm',hint:'\\(q = VQ/I\\).',sol:`\\(q = 15\\,000\\times500\\times10^3/${f(I/1e6,1)}\\times10^6 = ${f(15000*500000/I,1)}\\) N/mm.`},
    {p:'Maximum spacing of the nail rows',ans:2000/(15000*500000/I),unit:'mm',hint:'Each row carries 2 × 1000 N; spacing = row capacity / q.',sol:`\\(s = 2000/${f(15000*500000/I,1)} = ${f(2000/(15000*500000/I),1)}\\) mm.`}]}})()],
 exam:[
  ()=>{const V=ri(10,200,10),b=ri(50,300,25),h=ri(100,600,50);return{q:`A ${b} × ${h} mm rectangular beam carries a shear force of ${V} kN. What is the maximum shear stress?`,ans:1.5*V*1000/(b*h),unit:'MPa',why:`\\(\\tau_{max} = 1.5V/A = 1.5\\times${V}\\times10^3/${b*h} = ${f(1.5*V*1000/(b*h),3)}\\) MPa.`}},
  ()=>{const V=ri(10,200,10),b=ri(50,300,25),h=ri(100,600,50),y=ri(0,h/2-10,10),t=6*V*1000/(b*h**3)*(h*h/4-y*y);return{q:`Same kind of beam: ${b} × ${h} mm, V = ${V} kN. What is the shear stress ${y} mm from the neutral axis?`,ans:t,unit:'MPa',tol:0.02,why:`\\(\\tau = \\frac{6V}{bh^3}(h^2/4 - y^2) = ${f(t,3)}\\) MPa.`}},
  ()=>{const V=ri(50,400,25),tw=ri(6,15),d=ri(200,600,50);return{q:`Estimate the web shear stress in an I-beam ${d} mm deep with a ${tw} mm web carrying ${V} kN.`,ans:V*1000/(tw*d),unit:'MPa',why:`\\(\\tau \\approx V/(t_wd) = ${f(V*1000/(tw*d),2)}\\) MPa.`}},
  ()=>{const b=100,h=pick([150,200,250]),V=ri(5,30,5),I=b*h**3/12,Q=b*(h/2)*(h/4),q=V*1000*Q/I;return{q:`Two ${b} × ${h/2} mm timbers are joined face to face to make a ${b} × ${h} mm beam carrying ${V} kN of shear. What is the shear flow along the joint?`,ans:q,unit:'N/mm',why:`\\(Q = ${b}\\times${h/2}\\times${h/4} = ${f(Q/1e3,1)}\\times10^3\\) mm³, \\(I = ${f(I/1e6,2)}\\times10^6\\) mm⁴, \\(q = VQ/I = ${f(q,2)}\\) N/mm.`}},
  ()=>({q:'Where is the shear stress zero in a rectangular beam?',type:'mc',o:['At the top and bottom surfaces','At the neutral axis','Nowhere','At the supports only'],a:0,diag:[null,'That is where it is largest.','There is no area beyond the outer surface, so Q = 0 there.','Shear stress depends on the position in the section, not just along the beam.'],why:'Q = 0 at the outer fibres (no area beyond them), so τ = 0.'}),
  ()=>{const V=ri(20,100,10),b=ri(100,200,50),h=ri(200,400,100),av=V*1000/(b*h);return{q:`A ${b} × ${h} mm beam carries ${V} kN of shear. A student reports a maximum shear stress of ${f(av,3)} MPa. What should it be?`,type:'mc',o:[f(1.5*av,3)+' MPa',f(av,3)+' MPa',f(2*av,3)+' MPa',f(3*av,3)+' MPa'],a:0,diag:[null,'That is the average V/A; the peak at the neutral axis is 1.5 times larger.','Twice the average is too high. For a rectangle the peak is 1.5 times the average; a factor of 2 would apply to a thin-walled tube.','Too large: you may have used 3V/bh without the ½.'],why:'For a rectangle, \\(\\tau_{max} = 1.5V/A\\).'}},
  ()=>{const d=ri(50,200,10),V=ri(10,100,10);return{q:`A solid circular shaft of diameter ${d} mm carries a transverse shear of ${V} kN. What is the maximum shear stress? (For a circle, τmax = 4V/3A.)`,ans:4/3*V*1000/(Math.PI*d*d/4),unit:'MPa',why:`\\(\\tau_{max} = \\tfrac43 V/A = ${f(4/3*V*1000/(Math.PI*d*d/4),3)}\\) MPa.`}}],
 lim:[{b:'Thin rectangles and webs only',p:'τ = VQ/Ib assumes τ is uniform across the width b. That is accurate for narrow sections and webs, poor for wide flanges, where the real distribution is more complicated.'},
  {b:'Short beams',p:'Shear governs short, deep, heavily loaded beams and timber. For long slender beams, bending stress almost always governs.'},
  {b:'Shear in thin-walled open sections twists them',p:'Channels and angles carry shear flow around their walls; unless the load passes through the shear centre, they twist as well as bend.'}],
 sum:['\\(\\tau = VQ/(Ib)\\); Q = first moment of the area beyond the cut.','Rectangle: parabolic, \\(\\tau_{max} = 1.5V/A\\) at the neutral axis.','Circle: \\(\\tau_{max} = \\tfrac43V/A\\).','I-beam: web carries the shear, \\(\\tau \\approx V/(t_wd)\\).','Shear flow \\(q = VQ/I\\) sizes bolts, nails and welds.']};

/* ================= Torsion ================= */
const Jof=v=>{const ro=v.d/2,rin=v.ri*ro;return Math.PI/2*(ro**4-rin**4)};
G.torsion={
 out:{tau:v=>f(v.T*1e6*(v.d/2)/Jof(v),1)+' MPa',th:v=>f(v.T*1e6*v.L*1000/(v.G*1000*Jof(v))/R,2)+'°'},
 sec:{
  0:{fig:false},2:{fig:false},
  1:{co:[{k:'tip',b:'Plane sections stay plane, again',p:'For circular shafts, cross-sections stay flat and rotate as rigid discs. That single observation gives everything in this chapter, just as it did for bending.'}]},
  3:{lad:{o:['Geometry','Material law','Equilibrium','Definition'],st:[
    {t:'A line on the surface of length dx rotates as the end twists by dφ. At radius r its shear strain is',m:'\\gamma = r\\frac{d\\phi}{dx}',a:0,e:'Arc length r dφ over length dx: strain grows linearly with r.'},
    {t:'Hooke\'s law in shear:',m:'\\tau = G\\gamma = G r\\frac{d\\phi}{dx}',a:1,e:'G is the shear modulus; for steel about 80 GPa.'},
    {t:'The shear stresses on the cross-section add up to the torque:',m:'T = \\int_A \\tau r\\,dA = G\\frac{d\\phi}{dx}\\int_A r^2\\,dA',a:2,e:'Each bit of area carries τ dA at lever arm r.'},
    {t:'Name the integral \\(J\\) and combine:',m:'\\frac{T}{J} = \\frac{\\tau}{r} = \\frac{G\\phi}{L}',a:3,e:'The torsion formula. Compare \\(M/I = \\sigma/y = E/\\rho\\) for bending.'}]},x:`<p>Live: ${lv('T')} on a ${lv('d')} shaft gives \\(\\tau_{max}\\) = ${out('tau')} and twists ${out('th')} over its length.</p>`},
  5:{fig:false,co:[{k:'tip',b:'Why hollow shafts win',p:'The material near the centre carries almost no stress. Removing it saves weight for little loss of strength: a tube with inner diameter 0.6× outer keeps 87% of the strength with 64% of the material.'}]},
  6:{fig:false,lad:{o:['Definition','Algebra','Units'],st:[
    {t:'Power is torque times angular speed:',m:'P = T\\omega',a:0,e:'The rotational form of P = Fv.'},
    {t:'With speed N in rpm:',m:'\\omega = \\frac{2\\pi N}{60}',a:2,e:'Revolutions per minute to radians per second.'},
    {t:'So the torque a shaft must carry is',m:'T = \\frac{60P}{2\\pi N}',a:1,e:'Low speed means high torque for the same power: why gearbox output shafts are thick.'}]}}},
 ex:[
  (()=>{const J=Math.PI*80**4/32,t=5e6*40/J,th=5e6*2000/(80000*J);return {h:'Stress and twist',set:{T:5,L:2,d:80,ri:0,G:80},q:'A solid 80 mm shaft, 2 m long (G = 80 GPa), carries 5 kN·m. Find τmax and the angle of twist.',steps:[
    {s:`\\(J = \\pi d^4/32 = ${f(J/1e6,2)}\\times10^6\\) mm⁴.`,w:Y('Why πd⁴/32 rather than πd⁴/64?',['J is the polar moment: twice the I about a diameter','It is a different shape','To convert units'],0,'\\(J = I_x + I_y = 2I\\) for a circle.')},
    {s:`\\(\\tau_{max} = Tr/J = 5\\times10^6\\times40/J = ${f(t,1)}\\) MPa.`,w:Y('Why use r = 40 mm?',['Stress is largest at the outer surface','It is the radius of gyration','40 mm is the wall thickness'],0,'τ grows linearly with r.')},
    {s:`\\(\\phi = TL/GJ = ${f(th,4)}\\) rad = ${f(th/R,2)}°.`}]}})(),
  (()=>{const T=60*150e3/(2*Math.PI*1450),d=Math.cbrt(16*T*1e3/(Math.PI*40));return {h:'Designing a motor shaft',set:{T:1,d:Math.min(200,Math.max(20,Math.round(d))),N:1450,L:1,G:80,ri:0},q:'A motor delivers 150 kW at 1450 rpm. Size a solid steel shaft for an allowable shear stress of 40 MPa.',steps:[
    {p:'Torque',ans:T,unit:'N·m',hint:'\\(T = 60P/(2\\pi N)\\).',sol:`\\(T = 60\\times150\\,000/(2\\pi\\times1450) = ${f(T,0)}\\) N·m.`},
    {p:'Minimum diameter',ans:d,unit:'mm',hint:'\\(\\tau = 16T/(\\pi d^3)\\) for a solid shaft; T in N·mm.',sol:`\\(d = \\sqrt[3]{16T/(\\pi\\tau)} = ${f(d,1)}\\) mm, so choose 50 mm.`}]}})(),
  (()=>{const ds=60,J=Math.PI*ds**4/32,T=40*J/(ds/2),Do=Math.cbrt(16*T/(Math.PI*40*(1-0.6**4))),ws=ds*ds,wh=Do*Do*(1-0.36);return {h:'Solid vs hollow',q:'A solid 60 mm shaft is to be replaced by a hollow one with d_i = 0.6 d_o, carrying the same torque at the same maximum stress. Find d_o and the weight saving.',steps:[
    {s:'Same torque and stress means the same \\(J/r\\): \\(\\pi d^3/16 = \\pi d_o^3(1-0.6^4)/16\\).'},
    {p:'Outer diameter of the hollow shaft',ans:Do,unit:'mm',hint:'\\(d_o = 60/\\sqrt[3]{1-0.6^4}\\).',sol:`\\(d_o = ${f(Do,1)}\\) mm (inner ${f(0.6*Do,1)} mm).`},
    {p:'Hollow weight as a percentage of solid',ans:100*wh/ws,unit:'%',hint:'Areas: \\(d_o^2(1-0.6^2)\\) vs \\(60^2\\).',sol:`${f(100*wh/ws,1)}%: a saving of about ${f(100-100*wh/ws,0)}%.`}]}})()],
 exam:[
  ()=>{const T=ri(0.5,20,0.5),d=ri(20,150,5);return{q:`A solid shaft of diameter ${d} mm carries ${T} kN·m. What is the maximum shear stress?`,ans:16*T*1e6/(Math.PI*d**3),unit:'MPa',why:`\\(\\tau = 16T/(\\pi d^3) = ${f(16*T*1e6/(Math.PI*d**3),2)}\\) MPa.`}},
  ()=>{const T=ri(0.5,10,0.5),d=ri(30,120,10),L=ri(0.5,4,0.5),G=pick([80,27]),J=Math.PI*d**4/32,th=T*1e6*L*1000/(G*1000*J)/R;return{q:`A solid ${d} mm shaft, ${L} m long (G = ${G} GPa), carries ${T} kN·m. What is the angle of twist in degrees?`,ans:th,unit:'°',why:`\\(\\phi = TL/GJ = ${f(th*R,5)}\\) rad = ${f(th,3)}°.`}},
  ()=>{const P=ri(5,500,5),N=ri(300,3000,50);return{q:`What torque does a shaft transmit at ${P} kW and ${N} rpm?`,ans:60*P*1000/(2*Math.PI*N),unit:'N·m',why:`\\(T = 60P/(2\\pi N) = ${f(60*P*1000/(2*Math.PI*N),1)}\\) N·m.`}},
  ()=>{const P=ri(10,300,10),N=ri(500,3000,100),ta=pick([30,40,50,60]),T=60*P*1000/(2*Math.PI*N);return{q:`Size a solid shaft for ${P} kW at ${N} rpm with an allowable shear stress of ${ta} MPa. What is the minimum diameter?`,ans:Math.cbrt(16*T*1000/(Math.PI*ta)),unit:'mm',why:`\\(T = ${f(T,1)}\\) N·m; \\(d = \\sqrt[3]{16T/(\\pi\\tau)} = ${f(Math.cbrt(16*T*1000/(Math.PI*ta)),2)}\\) mm.`}},
  ()=>{const Do=ri(50,150,10),k=pick([0.5,0.6,0.7,0.8]),T=ri(1,20);const J=Math.PI*Do**4*(1-k**4)/32;return{q:`A hollow shaft has outer diameter ${Do} mm and inner diameter ${f(k*Do,0)} mm. It carries ${T} kN·m. What is τmax?`,ans:T*1e6*(Do/2)/J,unit:'MPa',why:`\\(J = \\pi(d_o^4-d_i^4)/32 = ${f(J/1e6,3)}\\times10^6\\) mm⁴; \\(\\tau = T r_o/J = ${f(T*1e6*(Do/2)/J,2)}\\) MPa.`}},
  ()=>({q:'Doubling the diameter of a solid shaft (same torque) changes the maximum shear stress by a factor of…',type:'mc',o:['1/8','1/4','1/2','1/16'],a:0,diag:[null,'That would follow if stress depended on d², but τ = 16T/πd³.','Stress falls much faster than in proportion to d.','1/16 is the change in twist angle (J ∝ d⁴), not stress.'],why:'\\(\\tau \\propto 1/d^3\\).'}),
  ()=>{const d=ri(40,100,10),T=ri(1,10),tau=16*T*1e6/(Math.PI*d**3);return{q:`A ${d} mm solid shaft carries ${T} kN·m. What is the shear stress halfway between the centre and the surface?`,type:'mc',o:[f(tau/2,2)+' MPa',f(tau,2)+' MPa',f(tau/4,2)+' MPa','0 MPa'],a:0,diag:[null,'That is the surface value; stress grows linearly from zero at the centre.','Stress is linear in r, not quadratic.','Only the centre is unstressed.'],why:`\\(\\tau \\propto r\\): at half the radius it is half of ${f(tau,2)} MPa.`}}],
 lim:[{b:'Circular sections only',p:'Square, rectangular and open sections warp under torsion: plane sections do not stay plane, and τ = Tr/J is wrong. Thin open sections (I-beams, channels) are very weak in torsion.'},
  {b:'Away from keyways and shoulders',p:'Keyways and sudden diameter changes concentrate stress; shafts usually fail in fatigue there, not in the plain section.'},
  {b:'Elastic, static loading',p:'Real shafts rotate under bending as well, so each point sees fully reversed bending stress every revolution. Design combines torsion, bending and fatigue.'}],
 sum:['\\(T/J = \\tau/r = G\\phi/L\\).','Solid: \\(J = \\pi d^4/32\\), \\(\\tau_{max} = 16T/(\\pi d^3)\\).','Hollow: \\(J = \\pi(d_o^4-d_i^4)/32\\).','Twist \\(\\phi = TL/GJ\\) (radians).','Power: \\(P = T\\omega = 2\\pi NT/60\\).']};

/* ================= Mohr's circle ================= */
const mc=v=>{const C=(v.sx+v.sy)/2,Rr=Math.hypot((v.sx-v.sy)/2,v.tx);return{C,R:Rr,s1:C+Rr,s2:C-Rr}};
G.mohr={
 out:{s1:v=>f(mc(v).s1,1)+' MPa',s2:v=>f(mc(v).s2,1)+' MPa',tm:v=>f(mc(v).R,1)+' MPa'},
 sec:{
  5:{fig:false},6:{fig:false},
  1:{fig:false,lad:{o:['Equilibrium','Geometry','Trig identity','Algebra'],st:[
    {t:'Cut a small wedge with one face at angle θ. Balance forces normal to the inclined face, using face areas \\(dA\\cos\\theta\\) and \\(dA\\sin\\theta\\):',m:'\\sigma_{x\'} = \\sigma_x\\cos^2\\theta + \\sigma_y\\sin^2\\theta + 2\\tau_{xy}\\sin\\theta\\cos\\theta',a:0,e:'Stresses times areas give forces; resolve them normal to the cut.'},
    {t:'Use double-angle identities:',m:'\\sigma_{x\'} = \\frac{\\sigma_x+\\sigma_y}{2} + \\frac{\\sigma_x-\\sigma_y}{2}\\cos2\\theta + \\tau_{xy}\\sin2\\theta',a:2,e:'\\(\\cos^2\\theta = (1+\\cos2\\theta)/2\\), \\(2\\sin\\theta\\cos\\theta = \\sin2\\theta\\).'},
    {t:'Balancing along the face gives',m:'\\tau_{x\'y\'} = -\\frac{\\sigma_x-\\sigma_y}{2}\\sin2\\theta + \\tau_{xy}\\cos2\\theta',a:0,e:'Tangential equilibrium of the same wedge.'},
    {t:'Square and add the two: θ disappears, leaving a circle with centre C and radius R:',m:'(\\sigma_{x\'}-C)^2 + \\tau_{x\'y\'}^2 = R^2',a:3,e:'Every plane through the point lies on this circle: Mohr\'s circle.'}]}},
  4:{x:`<p>Live: with \\(\\sigma_x\\) = ${lv('sx')}, \\(\\sigma_y\\) = ${lv('sy')} and \\(\\tau_{xy}\\) = ${lv('tx')}, the principal stresses are ${out('s1')} and ${out('s2')}, and the maximum in-plane shear is ${out('tm')}.</p>`,co:[{k:'warn',b:'Double the angle',p:'A rotation of θ on the element is 2θ on the circle. Forgetting the factor 2 is the classic Mohr\'s circle error.'}]},
  2:{co:[{k:'tip',b:'Absolute maximum shear',p:'In-plane τmax = R. But if σ1 and σ2 have the same sign, the largest shear acts out of the plane: \\(\\tau_{abs} = \\sigma_1/2\\) (using σ3 = 0).'}]}},
 ex:[
  (()=>{const v={sx:80,sy:-40,tx:50},m=mc(v),tp=Math.atan2(2*50,120)/2/R;return {h:'Principal stresses',set:{sx:80,sy:-40,tx:50,th:20},q:'At a point, σx = 80 MPa, σy = −40 MPa and τxy = 50 MPa. Find the principal stresses, their direction and the maximum shear.',steps:[
    {s:'Centre \\(C = (80-40)/2 = 20\\) MPa.',w:Y('Why the average?',['The centre is the mean normal stress, the same on every plane','It is the larger stress','The circle passes through it'],0,'\\(\\sigma_{x\'}+\\sigma_{y\'}\\) is invariant, so its average is fixed.')},
    {s:`Radius \\(R = \\sqrt{60^2+50^2} = ${f(m.R,1)}\\) MPa.`,w:Y('Why 60?',['Half the difference of σx and σy','The centre value','σx minus τ'],0,'Horizontal distance from the centre to the point (σx, τxy).')},
    {s:`\\(\\sigma_{1,2} = 20 \\pm ${f(m.R,1)} = ${f(m.s1,1)}\\) and \\(${f(m.s2,1)}\\) MPa; \\(\\tau_{max} = ${f(m.R,1)}\\) MPa.`},
    {s:`\\(\\tan2\\theta_p = 2\\tau_{xy}/(\\sigma_x-\\sigma_y) = 100/120\\), so \\(\\theta_p = ${f(tp,1)}^\\circ\\).`,w:Y('Why halve the angle?',['Angles on the circle are twice those on the element','The formula needs it','For the other principal plane'],0,'2θ on the circle ↔ θ on the element.')}]}})(),
  (()=>{const s=32*2e6/(Math.PI*60**3),t=16*1.5e6/(Math.PI*60**3),Rr=Math.hypot(s/2,t),s1=s/2+Rr;return {h:'A shaft in bending and torsion',set:{sx:Math.round(s),sy:0,tx:Math.round(t),th:0},q:'A 60 mm solid shaft carries a bending moment of 2 kN·m and a torque of 1.5 kN·m. Find the largest principal stress at the surface.',steps:[
    {s:`Bending: \\(\\sigma = 32M/\\pi d^3 = ${f(s,1)}\\) MPa. Torsion: \\(\\tau = 16T/\\pi d^3 = ${f(t,1)}\\) MPa. \\(\\sigma_y = 0\\).`},
    {p:'Radius of the circle',ans:Rr,unit:'MPa',hint:'\\(R = \\sqrt{(\\sigma/2)^2+\\tau^2}\\).',sol:`\\(R = ${f(Rr,1)}\\) MPa.`},
    {p:'Largest principal stress',ans:s1,unit:'MPa',hint:'\\(\\sigma_1 = \\sigma/2 + R\\).',sol:`\\(\\sigma_1 = ${f(s1,1)}\\) MPa, bigger than the bending stress alone.`}]}})(),
  (()=>{const v={sx:-30,sy:90,tx:-40},m=mc(v),th=30,c2=Math.cos(2*th*R),s2=Math.sin(2*th*R),sxp=m.C+(v.sx-v.sy)/2*c2+v.tx*s2,txp=-(v.sx-v.sy)/2*s2+v.tx*c2;return {h:'Stress on a weld line',set:{sx:-30,sy:90,tx:-40,th:30},q:'A plate has σx = −30, σy = 90, τxy = −40 MPa. A weld runs at 30° to x. Find the normal and shear stress on it, and the principal stresses.',steps:[
    {p:'Normal stress on the 30° plane',ans:sxp,unit:'MPa',hint:'\\(\\sigma_{x\'} = C + \\frac{\\sigma_x-\\sigma_y}{2}\\cos60^\\circ + \\tau_{xy}\\sin60^\\circ\\), C = 30.',sol:`\\(\\sigma_{x\'} = ${f(sxp,2)}\\) MPa.`},
    {p:'Shear stress on that plane',ans:txp,unit:'MPa',tol:0.03,hint:'\\(\\tau = -\\frac{\\sigma_x-\\sigma_y}{2}\\sin60^\\circ + \\tau_{xy}\\cos60^\\circ\\).',sol:`\\(\\tau_{x\'y\'} = ${f(txp,2)}\\) MPa.`},
    {p:'Largest principal stress',ans:m.s1,unit:'MPa',hint:'\\(C + \\sqrt{60^2+40^2}\\).',sol:`\\(\\sigma_1 = 30 + 72.1 = ${f(m.s1,1)}\\) MPa.`}]}})()],
 exam:[
  ()=>{const sx=ri(-150,150,10),sy=ri(-150,150,10),tx=ri(-100,100,10),m=mc({sx,sy,tx});return{q:`σx = ${sx} MPa, σy = ${sy} MPa, τxy = ${tx} MPa. What is the major principal stress σ1?`,ans:m.s1,unit:'MPa',tol:0.01,why:`\\(C = ${f(m.C,1)}\\), \\(R = ${f(m.R,2)}\\), \\(\\sigma_1 = C+R = ${f(m.s1,2)}\\) MPa.`}},
  ()=>{const sx=ri(-150,150,10),sy=ri(-150,150,10),tx=ri(-100,100,10),m=mc({sx,sy,tx});if(m.R<5)return G.mohr.exam[1]();return{q:`For σx = ${sx}, σy = ${sy}, τxy = ${tx} MPa, what is the maximum in-plane shear stress?`,ans:m.R,unit:'MPa',why:`\\(\\tau_{max} = R = \\sqrt{((\\sigma_x-\\sigma_y)/2)^2+\\tau_{xy}^2} = ${f(m.R,2)}\\) MPa.`}},
  ()=>{let sx,sy,tx;do{sx=ri(-100,150,10);sy=ri(-100,150,10);tx=ri(10,100,10)}while(sx===sy);const tp=Math.atan(2*tx/(sx-sy))/2/R;return{q:`σx = ${sx}, σy = ${sy}, τxy = ${tx} MPa. What angle θp (from x, between −45° and 45°) satisfies tan 2θp = 2τxy/(σx − σy)?`,ans:tp,unit:'°',tol:0.01,why:`\\(2\\theta_p = \\tan^{-1}(${2*tx}/${sx-sy}) = ${f(2*tp,2)}^\\circ\\), so \\(\\theta_p = ${f(tp,2)}^\\circ\\).`}},
  ()=>{const s=ri(20,200,10);return{q:`A bar in uniaxial tension carries σ = ${s} MPa. What is the maximum shear stress, and on which planes?`,type:'mc',o:[`${s/2} MPa, at 45° to the axis`,`${s} MPa, at 90° to the axis`,`${s/2} MPa, along the axis`,'0 MPa'],a:0,diag:[null,'Perpendicular to the axis is a principal plane: zero shear.','Planes along the axis carry no stress at all.','Shear exists on inclined planes even though none acts on the cross-section.'],why:'The circle has C = R = σ/2; the top of the circle is at 2θ = 90°, so θ = 45°.'}},
  ()=>{const t=ri(20,150,10);return{q:`An element is in pure shear, τxy = ${t} MPa. What are the principal stresses?`,type:'mc',o:[`+${t} and −${t} MPa at 45°`,`${t} and 0 MPa`,`${t/2} and −${t/2} MPa`,'0 and 0 MPa'],a:0,diag:[null,'The circle is centred at the origin, so the principal stresses are equal and opposite.','The radius is τ, not τ/2.','Pure shear has non-zero principal stresses: it is why brittle shafts break on 45° helices.'],why:'C = 0, R = τ, so σ1,2 = ±τ on planes at 45°.'}},
  ()=>{const M=ri(1,5,0.5),T=ri(1,5,0.5),d=ri(40,100,10),s=32*M*1e6/(Math.PI*d**3),t=16*T*1e6/(Math.PI*d**3);return{q:`A ${d} mm shaft carries M = ${M} kN·m and T = ${T} kN·m. What is the maximum shear stress at the surface?`,ans:Math.hypot(s/2,t),unit:'MPa',why:`\\(\\sigma = ${f(s,2)}\\), \\(\\tau = ${f(t,2)}\\) MPa; \\(\\tau_{max} = \\sqrt{(\\sigma/2)^2+\\tau^2} = ${f(Math.hypot(s/2,t),2)}\\) MPa.`}}],
 lim:[{b:'Plane stress only',p:'Mohr\'s circle as drawn here is for 2D stress. Thick parts and surfaces under contact need the full 3D state: three circles.'},
  {b:'Stress at a point',p:'The circle describes one point. Elsewhere in the part the stresses, and the circle, are different.'},
  {b:'Principal stresses are not failure by themselves',p:'Ductile metals fail by shear (Tresca, von Mises), brittle ones by tension. Mohr\'s circle feeds a failure criterion; it is not one.'}],
 sum:['\\(C = (\\sigma_x+\\sigma_y)/2\\), \\(R = \\sqrt{((\\sigma_x-\\sigma_y)/2)^2+\\tau_{xy}^2}\\).','\\(\\sigma_{1,2} = C \\pm R\\); in-plane \\(\\tau_{max} = R\\).','\\(\\tan2\\theta_p = 2\\tau_{xy}/(\\sigma_x-\\sigma_y)\\); circle angles are doubled.','Uniaxial: \\(\\tau_{max} = \\sigma/2\\) at 45°. Pure shear: \\(\\sigma = \\pm\\tau\\) at 45°.']};

/* ================= Deflection ================= */
G.deflection={
 sec:{
  5:{fig:false},6:{fig:false},
  0:{lad:{o:['Geometry','Bending result','Calculus','Approximation'],st:[
    {t:'From bending, the curvature of the beam is',m:'\\frac{1}{\\rho} = \\frac{M}{EI}',a:1,e:'Derived in Bending stress in beams.'},
    {t:'Exact curvature of a curve y(x):',m:'\\frac{1}{\\rho} = \\frac{y\'\'}{(1+y\'^2)^{3/2}}',a:0,e:'Pure geometry.'},
    {t:'Real beams have tiny slopes, so \\(y\'^2 \\ll 1\\):',m:'EI\\,\\frac{d^2y}{dx^2} = M(x)',a:3,e:'The small-slope approximation: the basis of every method in this chapter.'}]}},
  1:{fig:false,lad:{o:['Bending moment','Calculus','Boundary conditions','Algebra'],st:[
    {t:'Simply supported beam, UDL w: \\(M = \\tfrac{wx}{2}(L-x)\\). Integrate once:',m:'EI\\,y\' = \\frac{wLx^2}{4} - \\frac{wx^3}{6} + C_1',a:1,e:'First integration gives the slope.'},
    {t:'Integrate again:',m:'EI\\,y = \\frac{wLx^3}{12} - \\frac{wx^4}{24} + C_1x + C_2',a:1,e:'Second integration gives the deflection.'},
    {t:'Supports: y(0) = 0 gives C₂ = 0; y(L) = 0 gives',m:'C_1 = -\\frac{wL^3}{24}',a:2,e:'One condition for each constant.'},
    {t:'At mid-span:',m:'y_{max} = -\\frac{5wL^4}{384EI}',a:3,e:'Substitute x = L/2. The famous 5/384.'}]}},
  4:{fig:false,co:[{k:'tip',b:'Superposition in practice',p:'Deflections from separate loads simply add, as long as the beam stays elastic and deflections are small. Look up each standard case and sum them.'}]},
  3:{fig:false,co:[{k:'warn',b:'Units, units, units',p:'Most deflection errors are unit slips. Work in N and mm (E in N/mm², I in mm⁴), or in kN and m with EI in kN·m². Never mix.'}]}},
 ex:[
  (()=>{const EI=20000,d1=20*6**3/(48*EI)*1000,d2=5*5*6**4/(384*EI)*1000;return {h:'Two loads, one beam',set:{sp:'ss',L:6,P:20,ap:50,w:5,EI:20000},q:'A 6 m simply supported beam (EI = 20 000 kN·m²) carries 20 kN at mid-span and 5 kN/m along its length. Find the mid-span deflection.',steps:[
    {s:`Point load: \\(PL^3/48EI = 20\\times216/(48\\times20\\,000) = ${f(d1,2)}\\) mm.`,w:Y('Why can we treat the loads separately?',['The beam is linear-elastic, so effects add','Because both are downward','The loads are far apart'],0,'Superposition holds for linear systems.')},
    {s:`UDL: \\(5wL^4/384EI = ${f(d2,2)}\\) mm.`},
    {s:`Total: \\(${f(d1+d2,2)}\\) mm, which is L/${f(6000/(d1+d2),0)}: comfortably inside a typical L/360 limit.`,w:Y('Why compare with L/360?',['Serviceability: floors that sag more feel bouncy and crack finishes','It is the strength limit','Codes require L/100'],0,'Deflection limits are about use, not collapse.')}]}})(),
  (()=>{const EI=20000,d=10*3**3/(3*EI)*1000+4*3**4/(8*EI)*1000;return {h:'Cantilever tip',set:{sp:'cant',L:3,P:10,ap:100,w:4,EI:20000},q:'A 3 m cantilever (EI = 20 000 kN·m²) carries 10 kN at its tip and 4 kN/m along its length. Find the tip deflection.',steps:[
    {s:'Tip load: \\(PL^3/3EI\\); UDL: \\(wL^4/8EI\\).'},
    {p:'Tip deflection',ans:d,unit:'mm',hint:'\\(10\\times27/(3\\times20\\,000) + 4\\times81/(8\\times20\\,000)\\), in m; multiply by 1000.',sol:`\\(\\delta = ${f(10*27/60000*1000,2)} + ${f(4*81/160000*1000,2)} = ${f(d,2)}\\) mm.`}]}})(),
  (()=>{const E=200,I=8000e4,EI=E*1e6*I*1e-12,L=8,w=12,d=5*w*L**4/(384*EI)*1000,Ireq=5*w*L**4/(384*E*1e6*(L*1000/360/1000))/1e-12;return {h:'Choose a beam for stiffness',q:'A steel floor beam (E = 200 GPa) spans 8 m and carries 12 kN/m. The deflection limit is L/360. What is the minimum I?',steps:[
    {s:'Limit: \\(8000/360 = 22.2\\) mm.'},
    {p:'Required I (in 10⁶ mm⁴)',ans:5*12*8000**4/(384*200000*22.222)/1e6,unit:'× 10⁶ mm⁴',tol:0.03,hint:'\\(I = 5wL^4/(384E\\delta)\\) with w = 12 N/mm, L = 8000 mm, E = 200 000 MPa.',sol:`\\(I = ${f(5*12*8000**4/(384*200000*22.222)/1e6,1)}\\times10^6\\) mm⁴. An ISMB 400 (204 × 10⁶ mm⁴) passes.`}]}})()],
 exam:[
  ()=>{const L=ri(2,10),P=ri(5,100,5),EI=ri(5000,50000,5000);return{q:`A simply supported beam of span ${L} m (EI = ${EI} kN·m²) carries ${P} kN at mid-span. What is the mid-span deflection?`,ans:P*L**3/(48*EI)*1000,unit:'mm',why:`\\(\\delta = PL^3/48EI = ${f(P*L**3/(48*EI)*1000,3)}\\) mm.`}},
  ()=>{const L=ri(2,10),w=ri(2,20),EI=ri(5000,50000,5000);return{q:`A simply supported ${L} m beam (EI = ${EI} kN·m²) carries ${w} kN/m. What is the maximum deflection?`,ans:5*w*L**4/(384*EI)*1000,unit:'mm',why:`\\(\\delta = 5wL^4/384EI = ${f(5*w*L**4/(384*EI)*1000,3)}\\) mm.`}},
  ()=>{const L=ri(1,5,0.5),P=ri(2,30),EI=ri(2000,30000,1000);return{q:`A ${L} m cantilever (EI = ${EI} kN·m²) carries ${P} kN at its tip. What is the tip deflection?`,ans:P*L**3/(3*EI)*1000,unit:'mm',why:`\\(\\delta = PL^3/3EI = ${f(P*L**3/(3*EI)*1000,3)}\\) mm.`}},
  ()=>{const L=ri(1,5,0.5),w=ri(2,20),EI=ri(2000,30000,1000);return{q:`A ${L} m cantilever (EI = ${EI} kN·m²) carries ${w} kN/m. What is the tip slope in milliradians?`,ans:w*L**3/(6*EI)*1000,unit:'mrad',why:`\\(\\theta = wL^3/6EI = ${f(w*L**3/(6*EI)*1000,3)}\\) mrad.`}},
  ()=>{const L=ri(4,12),w=ri(5,20),E=200000;const Ireq=5*w*(L*1000)**4/(384*E*(L*1000/360));return{q:`A steel beam (E = 200 GPa) spans ${L} m with ${w} kN/m. For a deflection limit of L/360, what is the minimum I in 10⁶ mm⁴?`,ans:Ireq/1e6,unit:'× 10⁶ mm⁴',why:`\\(I = 5wL^4/(384E\\delta)\\) with \\(\\delta = L/360\\): ${f(Ireq/1e6,2)} × 10⁶ mm⁴.`}},
  ()=>({q:'Doubling the span of a simply supported beam under a UDL (same w, same section) multiplies the deflection by…',type:'mc',o:['16','8','4','2'],a:0,diag:[null,'L³ applies to a point load; under a UDL the total load also doubles.','Moment goes as L², but deflection integrates it twice more.','Far more than that: deflection is very sensitive to span.'],why:'\\(\\delta \\propto wL^4\\), and \\(2^4 = 16\\).'}),
  ()=>({q:'Which boundary conditions apply at a fixed (built-in) end?',type:'mc',o:['y = 0 and y′ = 0','y = 0 only','M = 0 and V = 0','y′ = 0 only'],a:0,diag:[null,'A pin allows rotation; a fixed end does not.','Those apply at a free end.','A fixed end also stops vertical movement.'],why:'A fixed end prevents both deflection and rotation.'})],
 lim:[{b:'Small slopes',p:'\\(EIy\'\' = M\\) assumes slopes much less than 1. Fine for almost every structural beam; wrong for fishing rods and thin strips.'},
  {b:'Shear deformation ignored',p:'Short, deep beams and sandwich panels deflect extra because of shear. Timoshenko beam theory adds it.'},
  {b:'Linear elastic material',p:'Concrete cracks and creeps, timber creeps: long-term deflections can be 2–3 times the elastic value.'},
  {b:'Superposition needs linearity',p:'If deflections are large enough to change the geometry (or the material yields), effects no longer simply add.'}],
 sum:['\\(EI\\,y\'\' = M(x)\\); integrate twice, fix constants with supports.','SS point at centre: \\(PL^3/48EI\\); SS UDL: \\(5wL^4/384EI\\).','Cantilever tip load: \\(PL^3/3EI\\); UDL: \\(wL^4/8EI\\).','Superposition: add deflections from separate loads.','Serviceability: typically L/360 for floors.']};

/* ================= Buckling ================= */
G.buckling={
 out:{Pcr:v=>{const I=Math.PI*v.d**4/64,Le=(+v.K)*v.L*1000;return f(Math.PI**2*v.E*1000*I/Le**2/1000,1)+' kN'}},
 sec:{
  0:{fig:false},2:{fig:false},3:{fig:false},5:{fig:false},
  1:{lad:{o:['Equilibrium of the bent shape','Bending result','Differential equations','Boundary conditions'],st:[
    {t:'A pinned column bent slightly into shape y(x) under load P has a bending moment at x of',m:'M = -P\\,y',a:0,e:'The load\'s lever arm about the section is the deflection itself.'},
    {t:'Combine with the beam equation \\(EIy\'\' = M\\):',m:'EI\\,y\'\' + P\\,y = 0',a:1,e:'Bending deflection relation from the last chapter.'},
    {t:'With \\(k^2 = P/EI\\), the solution is',m:'y = A\\sin kx + B\\cos kx',a:2,e:'Simple harmonic, like a mass on a spring.'},
    {t:'y(0) = 0 gives B = 0. y(L) = 0 needs \\(\\sin kL = 0\\) for a non-zero bent shape, so \\(kL = \\pi\\):',m:'P_{cr} = \\frac{\\pi^2EI}{L^2}',a:3,e:'The smallest load that allows a bent equilibrium.'}]},x:`<p>Live: a ${lv('d')} steel bar ${lv('L')} long with end condition ${lv('K')} buckles at ${out('Pcr')}.</p>`},
  4:{co:[{k:'tip',b:'Buckle about the weak axis',p:'Use the smaller I (and smaller r) of the section unless the column is braced in that direction. An I-section column almost always buckles about its minor axis.'}]},
  6:{fig:false,co:[{k:'warn',b:'Euler is unconservative near λc',p:'Real columns have imperfections and residual stresses. Near the transition slenderness, real capacity is well below both Euler and squash; design codes use curves (e.g. Perry–Robertson, Johnson).'}]}},
 ex:[
  (()=>{const I=Math.PI*60**4/64,P=Math.PI**2*200000*I/3000**2/1000,sq=250*Math.PI*900/1000;return {h:'A pinned steel strut',set:{K:'1',L:3,d:60,E:200,fy:250},q:'A 60 mm solid steel strut, 3 m long, pinned at both ends (E = 200 GPa, σy = 250 MPa). Will it buckle or crush, and at what load?',steps:[
    {s:`\\(I = \\pi d^4/64 = ${f(I/1e4,1)}\\times10^4\\) mm⁴.`},
    {s:`Euler: \\(P_{cr} = \\pi^2EI/L^2 = ${f(P,1)}\\) kN.`,w:Y('Why L and not 2L?',['Pinned–pinned: K = 1, effective length = actual length','Struts always use L','Because it is steel'],0,'K depends only on the end conditions.')},
    {s:`Squash load \\(\\sigma_yA = ${f(sq,0)}\\) kN is far higher, so it <b>buckles</b> at ${f(P,0)} kN.`,w:Y('How do you know which governs?',['The smaller of the two loads governs','The larger governs','Always Euler'],0,'Whichever failure happens first.')},
    {s:'Slenderness \\(\\lambda = L/r = 3000/15 = 200\\), well above \\(\\lambda_c = \\pi\\sqrt{E/\\sigma_y} = 88.9\\).'}]}})(),
  (()=>{const I=Math.PI*60**4/64,P=Math.PI**2*200000*I/(2*3000)**2/1000;return {h:'Same strut as a flagpole',set:{K:'2',L:3,d:60,E:200,fy:250},q:'The same strut is fixed at its base and free at its top. Find the buckling load.',steps:[
    {s:'Fixed–free: K = 2, so \\(L_e = 6\\) m.'},
    {p:'Buckling load',ans:P,unit:'kN',hint:'\\(P_{cr} = \\pi^2EI/(KL)^2\\).',sol:`\\(P_{cr} = ${f(P,1)}\\) kN, a quarter of the pinned value.`}]}})(),
  (()=>{const P=200,n=2,Le=0.7*4000,I=n*P*1000*Le**2/(Math.PI**2*200000),d=Math.pow(64*I/Math.PI,0.25);return {h:'Size a column',set:{K:'0.7',L:4,d:Math.round(d),E:200,fy:250},q:'A 4 m steel column, fixed at the base and pinned at the top, must carry 200 kN with a factor of safety of 2 against buckling. Find the minimum solid diameter.',steps:[
    {s:'K = 0.7, so \\(L_e = 2.8\\) m. Required \\(P_{cr} = 2\\times200 = 400\\) kN.'},
    {p:'Required I (in 10⁴ mm⁴)',ans:I/1e4,unit:'× 10⁴ mm⁴',hint:'\\(I = P_{cr}L_e^2/(\\pi^2E)\\) in N and mm.',sol:`\\(I = ${f(I/1e4,1)}\\times10^4\\) mm⁴.`},
    {p:'Minimum diameter',ans:d,unit:'mm',hint:'\\(d = (64I/\\pi)^{1/4}\\).',sol:`\\(d = ${f(d,1)}\\) mm. Check the squash load: \\(250\\times\\pi d^2/4 \\approx ${f(250*Math.PI*d*d/4/1000,0)}\\) kN, so buckling governs.`}]}})()],
 exam:[
  ()=>{const d=ri(20,100,5),L=ri(1,6,0.5),K=pick([1,2,0.7,0.5]),I=Math.PI*d**4/64,P=Math.PI**2*200000*I/(K*L*1000)**2/1000;return{q:`A solid steel column (E = 200 GPa), ${d} mm diameter and ${L} m long, has K = ${K}. What is its Euler buckling load?`,ans:P,unit:'kN',why:`\\(I = ${f(I/1e4,2)}\\times10^4\\) mm⁴, \\(L_e = ${K*L}\\) m, \\(P_{cr} = \\pi^2EI/L_e^2 = ${f(P,2)}\\) kN.`}},
  ()=>{const d=ri(20,100,5),L=ri(0.5,6,0.5),K=pick([1,2,0.7,0.5]);return{q:`What is the slenderness ratio of a ${d} mm solid bar, ${L} m long, with K = ${K}?`,ans:K*L*1000/(d/4),unit:'',why:`\\(r = d/4 = ${d/4}\\) mm; \\(\\lambda = KL/r = ${f(K*L*1000/(d/4),1)}\\).`}},
  ()=>{const fy=pick([250,350,450]),E=pick([200,70]);return{q:`What is the transition slenderness λc for a material with E = ${E} GPa and σy = ${fy} MPa?`,ans:Math.PI*Math.sqrt(E*1000/fy),unit:'',why:`\\(\\lambda_c = \\pi\\sqrt{E/\\sigma_y} = ${f(Math.PI*Math.sqrt(E*1000/fy),1)}\\).`}},
  ()=>{const d=ri(30,80,5),L=ri(0.3,3,0.1),fy=250,A=Math.PI*d*d/4,I=Math.PI*d**4/64,Pe=Math.PI**2*200000*I/(L*1000)**2/1000,Ps=fy*A/1000,cap=Math.min(Pe,Ps);return{q:`A pinned steel bar (E = 200 GPa, σy = 250 MPa), ${d} mm diameter and ${f(L,1)} m long. What is the smaller of its Euler and squash loads (its simple capacity)?`,ans:cap,unit:'kN',why:`Euler ${f(Pe,1)} kN, squash ${f(Ps,1)} kN: ${Pe<Ps?'it buckles':'it crushes'} at ${f(cap,1)} kN.`}},
  ()=>({q:'A pinned–pinned column is changed to fixed–fixed. Its buckling load becomes…',type:'mc',o:['4 times larger','2 times larger','the same','half'],a:0,diag:[null,'K halves from 1 to 0.5, and P_cr goes as 1/K², not 1/K.','Fixing the ends greatly stiffens it against buckling.','Fixity increases, not decreases, the capacity.'],why:'\\(P \\propto 1/(KL)^2\\): K from 1 to 0.5 gives 4×.'}),
  ()=>({q:'An I-section column is not braced. About which axis does it buckle?',type:'mc',o:['The axis with the smaller I','The axis with the larger I','Both at once','The axis along the column'],a:0,diag:[null,'It buckles the easy way: the stiffer axis needs more load.','Buckling picks the lowest critical load.','Buckling is bending sideways, about an axis in the cross-section.'],why:'The column fails at the lowest P_cr, which uses the minor-axis I.'}),
  ()=>{const L=ri(1,5),d=ri(20,60,5);return{q:`Halving the length of a ${d} mm, ${L} m pinned column multiplies its Euler load by…`,type:'mc',o:['4','2','8','1/4'],a:0,diag:[null,'P_cr goes as 1/L², not 1/L.','8 would need L³.','Shorter columns are stronger.'],why:'\\(P \\propto 1/L^2\\).'}}],
 lim:[{b:'Perfectly straight, centrally loaded',p:'Real columns are slightly crooked and loads are off-centre. They start bending immediately and fail below the Euler load, especially near λc.'},
  {b:'Elastic buckling only',p:'For intermediate columns the material yields before Euler buckling; use tangent-modulus or code curves.'},
  {b:'Ideal end conditions',p:'Truly pinned or fixed ends do not exist. Codes give practical K values (e.g. 0.65 instead of 0.5 for "fixed–fixed").'},
  {b:'Local buckling',p:'Thin plates in a section (flanges, tube walls) can crinkle locally before the whole column buckles.'}],
 sum:['\\(P_{cr} = \\pi^2EI/(KL)^2\\); K = 1, 2, 0.7, 0.5.','Slenderness \\(\\lambda = KL/r\\), \\(r = \\sqrt{I/A}\\).','\\(\\lambda_c = \\pi\\sqrt{E/\\sigma_y}\\): above it buckles, below it crushes.','Use the minor-axis I unless braced.','Capacity = min(Euler, squash), reduced in practice for imperfections.']};

/* ================= Thin cylinders ================= */
G.thin={
 out:{h:v=>f(v.p*v.d/(2*v.t),1)+' MPa',l:v=>f(v.p*v.d/(4*v.t),1)+' MPa'},
 sec:{
  4:{fig:false},6:{fig:false},
  1:{fig:false,lad:{o:['Free-body diagram','Equilibrium','Geometry','Algebra'],st:[
    {t:'Cut the cylinder in half lengthwise and keep one half, of length L.',a:0,e:'The two cut walls now carry the hoop stress as an external force.'},
    {t:'The pressure acting on the curved inside surface has a net force equal to pressure times the projected area:',m:'F_p = p\\,d\\,L',a:2,e:'Only the component perpendicular to the cut survives; its total equals p times the flat projected area.'},
    {t:'Two walls, each of area tL, resist it:',m:'2\\sigma_h t L = p d L',a:1,e:'\\(\\sum F = 0\\) on the half-cylinder.'},
    {t:'So',m:'\\sigma_h = \\frac{pd}{2t}',a:3,e:'The length cancels.'}]},x:`<p>Live: at ${lv('p')} in a ${lv('d')} vessel with ${lv('t')} walls, the hoop stress is ${out('h')} and the longitudinal stress ${out('l')}.</p>`},
  2:{lad:{o:['Free-body diagram','Equilibrium','Geometry','Algebra'],st:[
    {t:'Cut across the cylinder. Pressure on the end cap pushes with',m:'F = p\\,\\frac{\\pi d^2}{4}',a:2,e:'Pressure times the circular area.'},
    {t:'The ring of wall, area \\(\\pi d t\\), resists:',m:'\\sigma_l\\,\\pi d t = p\\,\\frac{\\pi d^2}{4}',a:1,e:'Axial equilibrium.'},
    {t:'So',m:'\\sigma_l = \\frac{pd}{4t} = \\tfrac12\\sigma_h',a:3,e:'Half the hoop stress: why sausages and pipes split lengthwise.'}]}},
  0:{fig:false,co:[{k:'tip',b:'When is a wall thin?',p:'Thin-wall formulas are within about 5% when t < d/20. Beyond that, the stress varies through the wall and you need Lamé\'s thick-cylinder equations.'}]},
  5:{fig:false,co:[{k:'warn',b:'Sudden loads double the stress',p:'A load applied suddenly (not gradually) gives twice the static stress and extension. Impact from a height gives more still: the energy method shows how much.'}]}},
 ex:[
  (()=>{const h=2*1000/(2*10),l=h/2;return {h:'A pressure pipe',set:{shape:'cyl',p:2,d:1000,t:10,L:3},q:'A 1 m diameter pipe with 10 mm walls carries water at 2 MPa. Find the hoop and longitudinal stresses.',steps:[
    {s:'Thin? \\(t/d = 1/100\\): yes.',w:Y('Why check?',['The formulas assume uniform stress through the wall','Pipes are always thin','For the units'],0,'Thin-wall theory is only accurate when t is small compared with d.')},
    {s:`\\(\\sigma_h = pd/2t = 2\\times1000/20 = ${h}\\) MPa.`,w:Y('Why 2t?',['Two walls resist the split of a half-cylinder','The pipe has two layers','Safety factor'],0,'The cut passes through the wall twice.')},
    {s:`\\(\\sigma_l = pd/4t = ${l}\\) MPa: half the hoop stress, so pipes split lengthwise.`}]}})(),
  (()=>{const t=1.5*2*2000/(2*250),ts=1.5*2*2000/(4*250);return {h:'Sizing the wall',set:{shape:'cyl',p:2,d:2000,t:12,L:3},q:'A 2 m diameter air receiver works at 2 MPa. The steel allows 250 MPa and a factor of safety of 1.5. Find the wall thickness for a cylinder, and for a sphere.',steps:[
    {p:'Cylinder wall thickness',ans:t,unit:'mm',hint:'Hoop governs: \\(t = pd\\,n/(2\\sigma_y)\\).',sol:`\\(t = 2\\times2000\\times1.5/500 = ${f(t,1)}\\) mm.`},
    {p:'Sphere wall thickness',ans:ts,unit:'mm',hint:'A sphere has \\(\\sigma = pd/4t\\) in every direction.',sol:`\\(t = ${f(ts,1)}\\) mm: half the cylinder, which is why large gas tanks are spheres.`}]}})(),
  (()=>{const p=2,d=1000,t=10,E=200000,nu=0.3,sh=p*d/(2*t),sl=sh/2,eh=(sh-nu*sl)/E,dd=eh*d;return {h:'How much does it grow?',set:{shape:'cyl',p:2,d:1000,t:10,E:200,nu:0.3},q:'The 1 m pipe (10 mm wall, 2 MPa, E = 200 GPa, ν = 0.3). By how much does its diameter increase?',steps:[
    {s:'Hoop strain includes Poisson\'s effect from the longitudinal stress: \\(\\varepsilon_h = (\\sigma_h - \\nu\\sigma_l)/E\\).'},
    {p:'Hoop strain (×10⁻⁶)',ans:eh*1e6,unit:'µε',hint:'\\((100 - 0.3\\times50)/200\\,000\\).',sol:`\\(\\varepsilon_h = ${f(eh*1e6,0)}\\times10^{-6}\\).`},
    {p:'Increase in diameter',ans:dd,unit:'mm',hint:'\\(\\delta d = \\varepsilon_h d\\).',sol:`\\(\\delta d = ${f(dd,3)}\\) mm.`}]}})()],
 exam:[
  ()=>{const p=ri(0.5,10,0.5),d=ri(200,3000,100),t=ri(4,30,2);if(t>d/20)return G.thin.exam[0]();return{q:`A thin cylinder of diameter ${d} mm and wall ${t} mm holds ${p} MPa. What is the hoop stress?`,ans:p*d/(2*t),unit:'MPa',why:`\\(\\sigma_h = pd/2t = ${f(p*d/(2*t),2)}\\) MPa.`}},
  ()=>{const p=ri(0.5,10,0.5),d=ri(200,3000,100),t=ri(4,30,2);return{q:`Same kind of cylinder: d = ${d} mm, t = ${t} mm, p = ${p} MPa. What is the longitudinal stress?`,ans:p*d/(4*t),unit:'MPa',why:`\\(\\sigma_l = pd/4t = ${f(p*d/(4*t),2)}\\) MPa.`}},
  ()=>{const p=ri(0.5,5,0.5),d=ri(500,3000,100),sa=pick([100,120,150]);return{q:`A spherical tank of diameter ${d} mm holds ${p} MPa. What wall thickness keeps the stress at ${sa} MPa?`,ans:p*d/(4*sa),unit:'mm',why:`\\(t = pd/(4\\sigma) = ${f(p*d/(4*sa),2)}\\) mm.`}},
  ()=>{const p=ri(1,5),d=ri(500,2000,100),t=ri(6,20,2),E=200000,nu=0.3,sh=p*d/(2*t),sl=sh/2,eh=(sh-nu*sl)/E;return{q:`A steel cylinder (E = 200 GPa, ν = 0.3), d = ${d} mm, t = ${t} mm, at ${p} MPa. How much does the diameter increase?`,ans:eh*d,unit:'mm',why:`\\(\\varepsilon_h = (\\sigma_h - \\nu\\sigma_l)/E = ${f(eh*1e6,1)}\\times10^{-6}\\); \\(\\delta d = ${f(eh*d,4)}\\) mm.`}},
  ()=>{const P=ri(5,50,5),A=ri(100,1000,100),L=ri(500,3000,500),E=200000;return{q:`A ${P} kN load is suddenly applied to a steel bar (A = ${A} mm², E = 200 GPa). What is the maximum stress?`,ans:2*P*1000/A,unit:'MPa',why:`Sudden load: \\(\\sigma = 2P/A = ${f(2*P*1000/A,2)}\\) MPa, twice the gradual value.`}},
  ()=>({q:'A thin pipe under pressure is most likely to split…',type:'mc',o:['along its length','around its circumference','at 45°','at the end caps only'],a:0,diag:[null,'The circumferential cut is resisted by the longitudinal stress, which is only half the hoop stress.','That is torsion\'s signature, not pressure\'s.','Ends can fail, but the barrel\'s hoop stress is the larger one.'],why:'Hoop stress (which opens a lengthwise crack) is twice the longitudinal stress.'})],
 lim:[{b:'Thin walls only',p:'For t > d/20 the stress varies through the wall and is highest at the inner surface: use Lamé\'s equations.'},
  {b:'Away from ends and openings',p:'Where the cylinder meets its end caps, nozzles or supports, local bending stresses add to the membrane stresses. Pressure-vessel codes handle these.'},
  {b:'External pressure is different',p:'Under external pressure (submarines, vacuum vessels) thin shells fail by buckling at stresses far below yield.'},
  {b:'Brittle fracture',p:'Cracks in pressure vessels can run catastrophically at low temperatures. Stress alone does not tell the whole story: fracture toughness matters.'}],
 sum:['Hoop \\(\\sigma_h = pd/2t\\); longitudinal \\(\\sigma_l = pd/4t\\).','Sphere: \\(pd/4t\\) everywhere, so half the thickness.','Thin if \\(t < d/20\\).','Strain: \\(\\varepsilon_h = (\\sigma_h - \\nu\\sigma_l)/E\\).','Sudden load: 2× the static stress.']};
}
