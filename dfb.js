// Draw-the-free-body-diagram exercise. Mounted in the browser only (not prerendered).
(function(){
const FB=window.FB=window.FB||{};
const INK='var(--ink)',MU='var(--mut)',AMB='var(--amber)',RED='var(--red)';
const f1=x=>(Math.round(x*10)/10).toString();
const ln=(x1,y1,x2,y2,c=INK,w=2,ex='')=>`<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="stroke:${c};stroke-width:${w};stroke-linecap:round${ex}"/>`;
const pg=(pts,st)=>`<polygon points="${pts.map(p=>f1(p[0])+','+f1(p[1])).join(' ')}" style="${st}"/>`;
const tx=(x,y,s,a='start',k='')=>`<text${k?' class="k"':''} x="${f1(x)}" y="${f1(y)}" text-anchor="${a}">${s}</text>`;
const ar=(x1,y1,x2,y2,c,w=2.5,h=10)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,bx=x2-ux*h,by=y2-uy*h,px=-uy*h*.45,py=ux*h*.45;return ln(x1,y1,bx,by,c,w)+pg([[x2,y2],[bx+px,by+py],[bx-px,by-py]],`fill:${c}`)};
// hatching: ground below y (x1..x2), wall left of x (y1..y2), ceiling above y
const gnd=(x1,x2,y)=>{let g=ln(x1,y,x2,y,INK,2);for(let x=x1+4;x<x2;x+=12)g+=ln(x,y,x-8,y+8,MU,1);return g};
const wal=(x,y1,y2)=>{let g=ln(x,y1,x,y2,INK,2);for(let y=y1+4;y<y2;y+=12)g+=ln(x,y,x-8,y+8,MU,1);return g};
const cei=(x1,x2,y)=>{let g=ln(x1,y,x2,y,INK,2);for(let x=x1+4;x<x2;x+=12)g+=ln(x,y,x-8,y-8,MU,1);return g};
const D=Math.PI/180,U=a=>[Math.cos(a*D),-Math.sin(a*D)];

const TY={W:{n:'Weight',c:'var(--red)'},N:{n:'Normal force',c:'var(--ink)'},F:{n:'Friction',c:'var(--amber)'},T:{n:'Tension',c:'var(--blue)'},P:{n:'Applied force',c:'var(--teal)'},R:{n:'Support reaction',c:'var(--blue)'},M:{n:'Moment',c:'var(--teal)'}};
const ORDER=['W','N','F','T','P','R','M'];
const GEN={W:'Only one weight acts, at the centre of gravity.',N:'Nothing pushes on the body here. A normal force needs a surface touching the body at this point.',F:'No friction acts here. Friction needs a rough surface touching the body at this point.',T:'No cable or rope is attached here, so there is no tension.',P:'Nobody pushes or pulls here, and no load is applied at this point.',R:'There is no pin or built-in support here. Use R only where a support holds the body.',M:'Nothing here can twist the body. Only a built-in (fixed) end supplies a moment.'};
const WHERE={W:'Right force, wrong place. Weight acts at the centre of gravity, G.'};

// ---------- scenarios ----------
const ladder=(()=>{const A=[250,235],B=[250-105,235-181.9],G=[(A[0]+B[0])/2,(A[1]+B[1])/2];
 let rungs='';for(let r=1;r<10;r++){const q=r/10;rungs+=`<circle cx="${f1(A[0]+(B[0]-A[0])*q)}" cy="${f1(A[1]+(B[1]-A[1])*q)}" r="1.8" style="fill:var(--bg)"/>`}
 const sA=[155,180],sB=[70,180-147.2];let srung='';for(let r=1;r<9;r++){const q=r/9;srung+=`<circle cx="${f1(sA[0]+(sB[0]-sA[0])*q)}" cy="${f1(sA[1]+(sB[1]-sA[1])*q)}" r="1.6" style="fill:var(--bg)"/>`}
 return{id:'ladder',t:'Ladder',q:'A uniform ladder leans against a <b>smooth</b> wall, with its foot on a <b>rough</b> floor. Nobody is on it. Draw every force acting on the ladder.',
 sit:wal(70,18,180)+gnd(70,330,180)+ln(...sA,...sB,AMB,6)+srung+tx(sA[0]+6,sA[1]-8,'A',0,1)+tx(sB[0]+10,sB[1]+6,'B',0,1)+tx(100,60,'smooth wall')+tx(215,172,'rough floor')+tx(sA[0]-46,sA[1]-6,'60°'),
 body:ln(...A,...B,INK,6)+rungs,
 pts:{A:[...A,'foot of the ladder'],G:[...G,'centre of the ladder'],B:[...B,'top of the ladder']},
 exp:[{t:'W',at:'G',d:270,hint:'One force acts on every body without any contact. Where does it act on a uniform ladder?',dw:'Weight always acts straight down.'},
  {t:'N',at:'A',d:90,hint:'The floor touches the foot at A. What does a floor do to something resting on it?',dw:'A floor pushes perpendicular to itself: straight up.',opp:'The floor pushes up on the ladder. A downward force would mean the floor pulls it.'},
  {t:'F',at:'A',d:180,hint:'The floor is rough. Which way would the foot slide if the floor were ice?',dw:'Friction acts along the floor, against the way the foot would slide.',opp:'The foot tends to slide away from the wall, so friction on it points towards the wall.'},
  {t:'N',at:'B',d:0,hint:'The top rests against the wall at B. The wall is smooth, so what is the only thing it can do?',dw:'A smooth wall pushes perpendicular to itself: horizontally, away from the wall.',opp:'A wall can only push, never pull. Its force on the ladder points away from the wall.'}],
 bad:{'F@B':'The wall is smooth, so it can only push straight out from its surface. There is no friction at B.','T@*':'No rope or cable is attached to the ladder.'},
 note:'Four forces with three unknowns (N<sub>A</sub>, F<sub>A</sub>, N<sub>B</sub>): exactly what equilibrium in 2D can solve. Taking moments about A gets N<sub>B</sub> in one line.'}})();

const incline=(()=>{const G=[170,130],u=U(30),n=U(120),c=(a,b)=>[G[0]+a*u[0]+b*n[0],G[1]+a*u[1]+b*n[1]],C=c(35,-45);
 const sb=[40,186],su=[310,186-155.9],sp=(s,h)=>[sb[0]+s*u[0]+h*n[0],sb[1]+s*u[1]+h*n[1]];
 return{id:'incline',t:'Block on a slope',q:'A block rests on a <b>rough</b> slope at 30° and does not slide. Draw every force acting on the block.',
 sit:pg([sb,[310,186],su],'fill:var(--panel);stroke:var(--ink);stroke-width:2')+pg([sp(120,0),sp(180,0),sp(180,38),sp(120,38)],'fill:var(--amber);stroke:var(--ink);stroke-width:1.5')+tx(92,180,'30°')+tx(205,150,'rough slope'),
 body:ln(...c(-175,-45),...c(175,-45),MU,1.2,';stroke-dasharray:4 5')+tx(...c(-170,-53),'slope direction, for reference')+pg([c(-75,-45),c(75,-45),c(75,45),c(-75,45)],'fill:color-mix(in srgb,var(--amber) 35%,var(--bg));stroke:var(--ink);stroke-width:2'),
 pts:{G:[...G,'centre of the block'],C:[...C,'on the base, where the slope touches']},
 exp:[{t:'W',at:'G',d:270,tol:15,hint:'One force needs no contact at all.',dw:'Weight always acts straight down, whatever the slope.',near:[[300,'Weight points straight down, not into the slope. It is the normal force that is perpendicular to the slope.']]},
  {t:'N',at:'C',d:120,tol:15,hint:'The slope touches the block along its base, at C. What does a surface do to something resting on it?',dw:'The normal force is perpendicular to the surface, pointing out of the slope.',opp:'The slope pushes the block away from itself. It cannot pull.',near:[[90,'Vertical is only right on level ground. On a 30° slope the normal force tilts 30° from vertical, perpendicular to the surface.']]},
  {t:'F',at:'C',d:30,tol:15,hint:'The slope is rough and the block stays put. What stops it sliding?',dw:'Friction acts along the contact surface: here, along the slope.',opp:'Without friction the block would slide down the slope, so friction points up it.'}],
 bad:{'N@G':'Right force, wrong place. The slope pushes where it touches the block, at C.','F@G':'Right force, wrong place. Friction acts where the slope touches the block, at C.','P@*':'Nobody pushes the block. Its tendency to slide comes from its own weight.'},
 note:'N and F are perpendicular to and along the slope. Choosing axes along the slope makes each equation one line: F = W sin 30° and N = W cos 30°.'}})();

const beam=(()=>{const y=130,A=[30,y],C=[200,y],B=[330,y];
 return{id:'beam',t:'Beam on supports',q:'A beam rests on a <b>pin</b> at A and a <b>roller</b> at B, and carries a load P at C. Ignore the beam’s own weight. Draw every force acting on the beam.',
 sit:pg([[50,84],[310,84],[310,96],[50,96]],'fill:var(--panel);stroke:var(--ink);stroke-width:1.5')+pg([[50,96],[37,120],[63,120]],'fill:var(--bg);stroke:var(--ink);stroke-width:1.5')+gnd(26,74,120)+pg([[310,96],[300,112],[320,112]],'fill:var(--bg);stroke:var(--ink);stroke-width:1.5')+`<circle cx="303" cy="116" r="4" style="fill:var(--bg);stroke:var(--ink);stroke-width:1.5"/><circle cx="317" cy="116" r="4" style="fill:var(--bg);stroke:var(--ink);stroke-width:1.5"/>`+gnd(288,334,120)+ar(200,30,200,82,'var(--teal)',3)+tx(208,44,'P',0,1)+tx(46,146,'A',0,1)+tx(196,112,'C',0,1)+tx(306,146,'B',0,1)+tx(36,170,'pin')+tx(290,170,'roller'),
 body:pg([[30,y-7],[330,y-7],[330,y+7],[30,y+7]],'fill:color-mix(in srgb,var(--panel) 60%,var(--bg));stroke:var(--ink);stroke-width:2'),
 pts:{A:[...A,'pin end'],C:[...C,'load point'],B:[...B,'roller end']},
 exp:[{t:'P',at:'C',d:270,hint:'Start with what is given: the load on the beam.',dw:'The load acts straight down, as drawn in the situation.'},
  {t:'R',at:'A',d:'any',max:2,hint:'The pin at A stops the beam moving in any direction. What does that take?'},
  {t:'N',at:'B',d:90,alt:['R'],altNote:'Fine: a roller’s reaction is a single force perpendicular to the surface it rolls on.',hint:'Something holds the beam up at B.',dw:'A roller can only push perpendicular to the surface it rolls on: straight up here.',opp:'A roller on the ground pushes. It cannot pull the beam down.'}],
 bad:{'M@A':'A pin lets the beam rotate freely, so it cannot supply a moment.','M@B':'A roller lets the beam rotate, so there is no moment at B.','F@B':'A roller rolls, so it cannot resist sideways movement. There is no friction at B.','N@A':'At a pin, draw the reaction R. It can point in any direction, or you can draw it as two R components.','F@A':'At a pin, draw the reaction R. It can point in any direction, or you can draw it as two R components.','W@*':'The question says to ignore the beam’s own weight.'},
 note:'Three unknowns: two pin components and the roller force. With no sideways load the pin’s horizontal part turns out to be zero, but you draw it anyway and let the equations decide.'}})();

const knot=(()=>{const K=[180,140];let stubs='';for(const a of [135,30,270]){const v=U(a),e=[K[0]+v[0]*92,K[1]+v[1]*92],p=U(a+90);stubs+=ln(...K,...e,MU,1.4,';stroke-dasharray:5 5')+ln(e[0]-p[0]*6,e[1]-p[1]*6,e[0]+p[0]*6,e[1]+p[1]*6,MU,1.4)}
 return{id:'knot',t:'Knot in cables',q:'A lamp hangs from a knot K, held by two cables at 45° and 30°. Draw every force acting on the <b>knot</b>.',
 sit:cei(30,330,25)+ln(80,25,160,105,INK,2)+ln(160,105,298.6,25,INK,2)+ln(160,105,160,152,INK,2)+`<circle cx="160" cy="105" r="4" style="fill:var(--ink)"/>`+pg([[146,152],[174,152],[184,170],[136,170]],'fill:var(--amber);stroke:var(--ink);stroke-width:1.5')+tx(168,108,'K',0,1)+tx(92,46,'45°')+tx(256,46,'30°')+tx(192,166,'lamp'),
 body:stubs+tx(-30,300,'Dashed: the cables, cut free of the knot')+`<circle cx="${K[0]}" cy="${K[1]}" r="5" style="fill:var(--ink)"/>`,
 pts:{K:[...K,'the knot']},
 exp:[{t:'T',at:'K',d:135,hint:'Every cable attached to the knot pulls on it. How many cables meet at K?',dw:'Each cable pulls along its own line.',opp:'Cables can only pull. On the knot, each pull points away from the knot, along the cable.'},
  {t:'T',at:'K',d:30,hint:'Every cable attached to the knot pulls on it. How many cables meet at K?',dw:'Each cable pulls along its own line.',opp:'Cables can only pull. On the knot, each pull points away from the knot, along the cable.'},
  {t:'T',at:'K',d:270,alt:['W'],altNote:'Accepted. Strictly, the lamp’s weight acts on the lamp. On the knot it is the vertical cable’s tension, which equals that weight.',hint:'Every cable attached to the knot pulls on it. How many cables meet at K?',dw:'Each cable pulls along its own line.',opp:'Cables can only pull. On the knot, each pull points away from the knot, along the cable.'}],
 bad:{'N@K':'Nothing pushes on the knot. Only cables touch it, and cables pull.','F@K':'No surface touches the knot, so there is no friction.','M@K':'Forces through a single point cannot twist it, and nothing here applies a moment.'},
 note:'Three forces through one point: a knot cannot have a moment, so the two force equations are enough to find both cable tensions.'}})();

const crate=(()=>{const G=[180,150],H=[100,95],C=[222,240];
 return{id:'crate',t:'Pushing a crate',q:'A person pushes a crate with their arms angled 30° below horizontal. The floor is rough and the crate <b>does not move</b>. Draw every force acting on the crate.',
 sit:gnd(20,340,175)+pg([[170,105],[260,105],[260,175],[170,175]],'fill:var(--amber);stroke:var(--ink);stroke-width:1.5')+`<circle cx="118" cy="82" r="9" style="fill:var(--ink)"/>`+ln(116,92,108,140,INK,4)+ln(108,140,96,175,INK,4)+ln(108,140,124,175,INK,4)+ln(114,104,170,125,INK,3)+ln(146,125,186,125,MU,1,';stroke-dasharray:3 3')+tx(124,123,'30°')+tx(200,96,'does not move'),
 body:pg([[100,60],[260,60],[260,240],[100,240]],'fill:color-mix(in srgb,var(--amber) 35%,var(--bg));stroke:var(--ink);stroke-width:2'),
 pts:{G:[...G,'centre of the crate'],H:[...H,'where the hands push'],C:[...C,'on the base, where the floor touches']},
 exp:[{t:'W',at:'G',d:270,hint:'One force needs no contact at all.',dw:'Weight always acts straight down.'},
  {t:'P',at:'H',d:330,tol:15,hint:'The person’s hands push on the crate at H.',dw:'The push acts along the person’s arms: 30° below horizontal, into the crate.',opp:'That would be the crate pushing the person. On the crate, the push points into the crate, away from the person.'},
  {t:'N',at:'C',d:90,hint:'The floor holds the crate up.',dw:'The floor pushes perpendicular to itself: straight up.',opp:'The floor pushes up on the crate. It cannot pull it down.'},
  {t:'F',at:'C',d:180,hint:'The crate is pushed but stays put. What holds it?',dw:'Friction acts along the floor.',opp:'The push tends to slide the crate to the right, so friction on the crate points left, against it.'}],
 bad:{'T@*':'Nothing pulls on a rope here. The person pushes.','N@H':'Use P for the push from the hands.','N@G':'The floor pushes where it touches the crate, at C.','F@G':'Friction acts where the floor touches the crate, at C.'},
 note:'The push tilts down, so its vertical part adds to the weight: N comes out larger than W. That’s why pushing down on a heavy crate is harder than pulling it with an upward-tilted rope.'}})();

const cant=(()=>{const y=130,A=[40,y],G=[190,y],B=[340,y];
 return{id:'cant',t:'Cantilever',q:'A uniform beam is built into a wall at A and carries a load P at its free end B. <b>Include</b> the beam’s own weight. Draw every force acting on the beam.',
 sit:wal(60,30,170)+pg([[60,84],[300,84],[300,96],[60,96]],'fill:var(--panel);stroke:var(--ink);stroke-width:1.5')+ar(300,28,300,82,'var(--teal)',3)+tx(308,42,'P',0,1)+tx(66,116,'A',0,1)+tx(286,116,'B',0,1)+tx(70,160,'built in')+tx(160,120,'uniform beam'),
 body:pg([[40,y-7],[340,y-7],[340,y+7],[40,y+7]],'fill:color-mix(in srgb,var(--panel) 60%,var(--bg));stroke:var(--ink);stroke-width:2'),
 pts:{A:[...A,'built-in end'],G:[...G,'centre of the beam'],B:[...B,'free end']},
 exp:[{t:'W',at:'G',d:270,hint:'The question asks you to include the beam’s own weight. Where does it act?',dw:'Weight always acts straight down.'},
  {t:'P',at:'B',d:270,hint:'Start with what is given: the load at the free end.',dw:'The load acts straight down, as drawn in the situation.'},
  {t:'R',at:'A',d:'any',max:2,hint:'The wall holds the beam up at A. What kind of force does that take?'},
  {t:'M',at:'A',d:'any',hint:'Forces at A alone cannot stop the beam rotating about A. What else does a built-in end supply?'}],
 bad:{'N@A':'At a built-in end, draw the reaction R (any direction, or two components) plus a moment.','F@A':'At a built-in end, draw the reaction R (any direction, or two components) plus a moment.','M@B':'The free end is not held, so nothing there can supply a moment.','M@G':'Nothing at G applies a moment. The beam’s weight is a force.'},
 note:'A built-in end supplies three reactions: two forces and a moment. That’s why a cantilever can stand on one support, and why the wall end is where it’s most likely to crack.'}})();

FB.DFB={fbd:[ladder,incline,beam,knot,crate,cant]};

// ---------- checking ----------
const adiff=(a,b)=>{const d=Math.abs((((a-b)%360)+360)%360);return d>180?360-d:d};
const dirOf=(e,a)=>{if(e.d==='any')return 0;const ds=Array.isArray(e.d)?e.d:[e.d];return Math.min(...ds.map(x=>adiff(x,a.d)))};
function check(sc,arr){
 const res=arr.map(()=>null),er=sc.exp.map(()=>null),cnt=sc.exp.map(()=>0),pairs=[];
 sc.exp.forEach((e,i)=>arr.forEach((a,j)=>{if(a.at!==e.at)return;const alt=a.t!==e.t;if(alt&&!(e.alt||[]).includes(a.t))return;pairs.push({i,j,alt,d:a.t==='M'?0:dirOf(e,a),any:e.d==='any'})}));
 pairs.sort((x,y)=>(x.any-y.any)||(x.d-y.d)||(x.alt-y.alt));
 // pass 1: arrows within tolerance; pass 2: pair what is left, to explain the wrong directions
 const p2=[...pairs].sort((x,y)=>(x.any-y.any)||(Math.min(x.d,180-x.d)-Math.min(y.d,180-y.d))||(x.alt-y.alt));
 for(const pass of [1,2])for(const p of (pass===1?pairs:p2)){const e=sc.exp[p.i],a=arr[p.j],good=p.d<=(e.tol||20);if(res[p.j]||cnt[p.i]>=(e.max||1)||(pass===1&&!good))continue;cnt[p.i]++;
  if(good){res[p.j]={ok:1,msg:p.alt?e.altNote:''};er[p.i]='ok'}
  else{let m='';for(const [ang,msg] of (e.near||[]))if(adiff(ang,a.d)<=15)m=msg;res[p.j]={ok:0,msg:m||(p.d>135&&e.opp)||e.dw||'Right force, wrong direction.'};if(!er[p.i])er[p.i]='dir'}}
 arr.forEach((a,j)=>{if(res[j])return;
  const same=sc.exp.findIndex(e=>e.at===a.at&&(e.t===a.t||(e.alt||[]).includes(a.t)));
  if(same>=0){res[j]={ok:0,msg:(sc.exp[same].max||1)>1?'A support like this needs at most two force components.':'You have drawn this force twice. Each contact gives one force of each kind.'};return}
  const b=(sc.bad||{})[a.t+'@'+a.at]||(sc.bad||{})[a.t+'@*'];if(b){res[j]={ok:0,msg:b};return}
  const el=sc.exp.findIndex((e,i)=>!er[i]&&e.t===a.t);
  if(el>=0){er[el]='place';res[j]={ok:0,msg:WHERE[a.t]||'Right kind of force, but it does not act at this point.'};return}
  res[j]={ok:0,msg:GEN[a.t]}});
 const ok=res.every(r=>r.ok)&&er.every(x=>x==='ok');
 return{res,er,ok}}
FB.DFB_CHECK=check;

// ---------- UI ----------
const LS='fb.dfb';const done=()=>{try{return JSON.parse(localStorage.getItem(LS)||'[]')}catch(e){return[]}};
const markDone=id=>{try{const d=done();if(!d.includes(id)){d.push(id);localStorage.setItem(LS,JSON.stringify(d))}}catch(e){}};
const LEN=52;
function arrowSVG(a,i,sc,st){const p=sc.pts[a.at],c=TY[a.t].c,lab=a.t+'<tspan dy="4" style="font-size:.72em">'+a.at+'</tspan>';let g='',hx,hy;
 if(a.t==='M'){const r=24,s=a.s||1,a0=s>0?200:340,a1=s>0?470:70;let d='';for(let k=0;k<=24;k++){const t=(a0+(a1-a0)*k/24)*D;d+=(k?'L':'M')+f1(p[0]+r*Math.cos(t))+' '+f1(p[1]-r*Math.sin(t))}
  const te=a1*D,ex=p[0]+r*Math.cos(te),ey=p[1]-r*Math.sin(te),tg=[-Math.sin(te)*s,-Math.cos(te)*s],h=9,px=-tg[1]*h*.45,py=tg[0]*h*.45,bx=ex-tg[0]*h,by=ey-tg[1]*h;
  g+=`<path d="${d}" style="fill:none;stroke:${c};stroke-width:2.6"/>`+pg([[ex+tg[0]*2,ey+tg[1]*2],[bx+px,by+py],[bx-px,by-py]],`fill:${c}`);hx=p[0]-34;hy=p[1]-26;
  g+=`<path d="${d}" class="hit" style="fill:none;stroke:transparent;stroke-width:20"/>`}
 else{const v=U(a.d),e=[p[0]+v[0]*LEN,p[1]+v[1]*LEN];g+=ar(p[0],p[1],e[0],e[1],c,3,11)+ln(p[0],p[1],e[0]+v[0]*6,e[1]+v[1]*6,'transparent',22);hx=e[0]+v[0]*16;hy=e[1]+v[1]*16+5}
 const badge=st?(st.ok?`<text class="k" x="${f1(hx+12)}" y="${f1(hy-10)}" style="fill:var(--teal-t)">✓</text>`:`<text class="k" x="${f1(hx+12)}" y="${f1(hy-10)}" style="fill:var(--red-t)">✗</text>`):'';
 return `<g class="arw${a.sel?' sel':''}" data-i="${i}" tabindex="0" role="button" aria-label="${TY[a.t].n} at ${a.at}, ${a.t==='M'?(a.s>0?'anticlockwise':'clockwise'):'pointing '+a.d+'°'}. Arrow keys rotate, Delete removes.">${a.sel?`<circle cx="${f1(sc.pts[a.at][0])}" cy="${f1(sc.pts[a.at][1])}" r="${a.t==='M'?30:LEN+8}" style="fill:color-mix(in srgb,var(--teal) 7%,transparent);stroke:var(--teal);stroke-width:1;stroke-dasharray:3 4"/>`:''}${g}<text class="k" x="${f1(hx)}" y="${f1(hy)}" text-anchor="middle" style="fill:${c}">${lab}</text>${badge}</g>`}
function answerSVG(sc){let g='';for(const e of sc.exp){const p=sc.pts[e.at];
 if(e.t==='M'){g+=arrowSVG({t:'M',at:e.at,s:1},-1,sc,null)+`<text x="${f1(p[0]-4)}" y="${f1(p[1]+46)}" text-anchor="middle">either sense</text>`;continue}
 const ds=e.d==='any'?[0,90]:[Array.isArray(e.d)?e.d[0]:e.d];for(const d of ds)g+=arrowSVG({t:e.t,at:e.at,d},-1,sc,null);
 if(e.d==='any')g+=`<text x="${f1(p[0]+LEN+14)}" y="${f1(p[1]-LEN+6)}">any direction,</text><text x="${f1(p[0]+LEN+14)}" y="${f1(p[1]-LEN+22)}">or two parts</text>`}
 return `<g class="ans" pointer-events="none" aria-hidden="true">${g.replace(/ tabindex="0" role="button"/g,'')}</g>`}

function mount(root,cid){const list=FB.DFB[cid];if(!list||root.querySelector('.dfb'))return;
 const pr=root.querySelector('#practice');if(!pr)return;
 const box=document.createElement('div');box.className='box dfb';box.id='dfb';
 box.innerHTML=`<h3>Draw the free-body diagram</h3><p class="small">Pick a kind of force, tap the point where it acts, then drag the arrow to point it. Draw every force acting <i>on</i> the body, and nothing else. Arrows start at the point where the force acts.</p><div class="dfbtabs" role="tablist" aria-label="Exercises"></div><div class="dfbq"></div><div class="dfbwrap"><figure class="dfbsit"><figcaption class="small">The situation</figcaption><svg viewBox="0 0 360 200" role="img"></svg></figure><figure class="dfbcv"><figcaption class="small">Your free-body diagram</figcaption><svg viewBox="-40 -40 440 360"></svg></figure></div><div class="dfbpal" role="group" aria-label="Kind of force"></div><div class="dfbctl"><button class="pill rot" data-r="15" type="button" aria-label="Rotate selected arrow anticlockwise">⟲ Rotate</button><button class="pill rot" data-r="-15" type="button" aria-label="Rotate selected arrow clockwise">⟳ Rotate</button><button class="pill del" type="button">Delete arrow</button><button class="pill clr" type="button">Start again</button></div><div class="row"><button class="btn pri chk" type="button">Check my diagram</button><button class="btn shw" type="button" hidden>Show the answer</button></div><div class="dfbres" aria-live="polite"></div>`;
 pr.parentNode.insertBefore(box,pr);
 let si=0,ty=null,arr=[],chk=null,showAns=false;
 const $=s=>box.querySelector(s),cv=$('.dfbcv svg'),sit=$('.dfbsit svg');
 const tabs=()=>{const d=done();$('.dfbtabs').innerHTML=list.map((s,j)=>`<button class="pill${j===si?' on':''}" role="tab" aria-selected="${j===si}" data-j="${j}" type="button">${j+1}. ${s.t}${d.includes(s.id)?' ✓':''}</button>`).join('')};
 $('.dfbpal').innerHTML=ORDER.map(k=>`<button class="pill" data-t="${k}" aria-pressed="false" type="button"><span class="dot" style="background:${TY[k].c}"></span>${TY[k].n} <b>${k}</b></button>`).join('');
 const draw=()=>{const sc=list[si];let pts='';
  for(const [k,p] of Object.entries(sc.pts))pts+=`<g class="pt" data-p="${k}" tabindex="0" role="button" aria-label="Point ${k}, ${p[2]}${ty?': add '+TY[ty].n.toLowerCase()+' here':''}"><circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="12" style="fill:transparent"/><circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="5.5" style="fill:var(--bg);stroke:var(--ink);stroke-width:2"/><text class="k" x="${f1(p[0]-10)}" y="${f1(p[1]+20)}" text-anchor="end">${k}</text></g>`;
  cv.innerHTML=sc.body+(showAns?answerSVG(sc):arr.map((a,i)=>arrowSVG(a,i,sc,chk&&chk.res[i])).join(''))+pts;$('.dfbcv figcaption').textContent=showAns?'The answer':'Your free-body diagram';
  const any=arr.some(a=>a.sel);box.querySelectorAll('.rot,.del').forEach(b=>b.disabled=!any)};
 const load=j=>{si=j;arr=[];chk=null;showAns=false;const sc=list[j];$('.dfbq').innerHTML=`<p>${sc.q}</p>`;sit.innerHTML=sc.sit;sit.setAttribute('aria-label','Situation: '+sc.q.replace(/<[^>]+>/g,''));$('.shw').hidden=true;$('.dfbres').innerHTML='';tabs();draw()};
 const changed=()=>{if(chk){chk=null;$('.dfbres').innerHTML=''}draw()};
 const sel=i=>{arr.forEach((a,k)=>a.sel=k===i)};
 const add=p=>{if(!ty){$('.dfbres').innerHTML='<p class="small">First pick a kind of force below the diagram.</p>';return}
  if(showAns){showAns=false;$('.shw').textContent='Show the answer'}const a={t:ty,at:p,d:45,sel:true};if(ty==='M')a.s=1;arr.forEach(x=>x.sel=false);arr.push(a);changed()};
 const rot=(i,dd)=>{const a=arr[i];if(!a)return;if(a.t==='M')a.s=dd>0?1:-1;else a.d=((a.d+dd)%360+360)%360;changed()};
 const del=i=>{if(i<0)return;arr.splice(i,1);changed()};
 const cur=()=>arr.findIndex(a=>a.sel);
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.j!=null)load(+b.dataset.j);
  else if(b.dataset.t){ty=ty===b.dataset.t?null:b.dataset.t;box.querySelectorAll('.dfbpal .pill').forEach(x=>{const on=x.dataset.t===ty;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});draw()}
  else if(b.classList.contains('rot'))rot(cur(),+b.dataset.r);
  else if(b.classList.contains('del'))del(cur());
  else if(b.classList.contains('clr')){arr=[];showAns=false;changed()}
  else if(b.classList.contains('chk'))doCheck();
  else if(b.classList.contains('shw')){showAns=!showAns;b.textContent=showAns?'Back to my diagram':'Show the answer';draw()}});
 // pointer: points add; arrows select + drag to rotate
 let drag=null;
 const toSvg=e=>{const pt=cv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(cv.getScreenCTM().inverse())};
 cv.addEventListener('pointerdown',e=>{const pt=e.target.closest('.pt');if(pt){e.preventDefault();add(pt.dataset.p);return}
  const g=e.target.closest('.arw');if(!g)return;e.preventDefault();const i=+g.dataset.i,ws=!!(arr[i]&&arr[i].sel);sel(i);drag={i,moved:false,wasSel:ws};try{cv.setPointerCapture(e.pointerId)}catch(_){}draw()});
 cv.addEventListener('pointermove',e=>{if(!drag)return;const a=arr[drag.i];if(!a||a.t==='M')return;const q=toSvg(e),p=list[si].pts[a.at],dx=q.x-p[0],dy=p[1]-q.y;if(Math.hypot(dx,dy)<14)return;
  const d=((Math.round(Math.atan2(dy,dx)/D/5)*5)%360+360)%360;if(d!==a.d){a.d=d;drag.moved=true;if(chk){chk=null;$('.dfbres').innerHTML=''}draw()}});
 const up=()=>{if(drag){const a=arr[drag.i];if(a&&a.t==='M'&&!drag.moved&&drag.wasSel)a.s=-a.s;drag=null;draw()}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{drag=null});
 cv.addEventListener('keydown',e=>{const pt=e.target.closest('.pt');if(pt&&(e.key==='Enter'||e.key===' ')){e.preventDefault();add(pt.dataset.p);const g=cv.querySelector('.arw.sel');g&&g.focus();return}
  const g=e.target.closest('.arw');if(!g)return;const i=+g.dataset.i,st=e.shiftKey?15:5;
  if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();sel(i);rot(i,st)}else if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();sel(i);rot(i,-st)}else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();del(i);return}else return;
  const h=cv.querySelector(`.arw[data-i="${i}"]`);h&&h.focus()});
 function doCheck(){const sc=list[si];if(!arr.length){$('.dfbres').innerHTML='<p>Your diagram is empty. Start with the forces you are surest about.</p>';return}
  chk=check(sc,arr);const items=[],hints=new Set();
  arr.forEach((a,i)=>{const r=chk.res[i],nm=`<b style="color:${TY[a.t].c}">${a.t}<sub>${a.at}</sub></b>`;if(!r.ok)items.push(`<li class="bad">✗ ${nm}: ${r.msg}</li>`);else if(r.msg)items.push(`<li class="good">✓ ${nm}: ${r.msg}</li>`)});
  chk.er.forEach((x,i)=>{if(!x)hints.add(sc.exp[i].hint)});
  const nOk=chk.er.filter(x=>x==='ok').length,miss=chk.er.filter(x=>!x).length;
  let h=chk.ok?(typeof coHTML==='function'?coHTML({k:'tip',b:'Complete. Every force is there and pointing the right way.',p:sc.note}):`<div class="co tip"><div><b>Complete.</b><p>${sc.note}</p></div></div>`):`<p><b>${nOk} of ${sc.exp.length} forces right.</b>${miss?` ${miss===1?'One force is':miss+' forces are'} missing.`:''}</p>`;
  if(items.length)h+=`<ul>${items.join('')}</ul>`;if(!chk.ok&&hints.size)h+=`<p class="small"><b>Hint:</b> ${[...hints].join(' ')}</p>`;
  if(chk.ok){markDone(sc.id);tabs();if(window.goatcounter&&goatcounter.count){try{goatcounter.count({path:'dfb-'+sc.id,title:'FBD exercise completed',event:true})}catch(e){}}}
  $('.dfbres').innerHTML=h;$('.shw').hidden=chk.ok;draw()}
 load(0)}
FB.DFB_MOUNT=mount;
})();
