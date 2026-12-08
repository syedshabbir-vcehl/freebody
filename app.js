/* FreeBody app: scroll-driven chapters, worked examples, practice, reflection, spaced review, routing */
{
const {$,T,fmt,shuffle,reduce}=FB;
const view=$('#view'),rail=$('#rail'),prog=$('#prog');
const PM=document.body.dataset.paths==='1',L=id=>PM?(id==='home'?'./':id+'/'):'#'+id;
const CFG=window.FB_CONFIG||{};
if(CFG.goatcounter){try{const sc=document.createElement('script');sc.async=true;sc.src='https://gc.zgo.at/count.js';sc.dataset.goatcounter='https://'+CFG.goatcounter+'.goatcounter.com/count';document.head.appendChild(sc)}catch(e){}}
const KEY='freebody:v1';
let S={};try{S=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){S={}}
S.v=S.v||{};S.p=S.p||{};S.refl=S.refl||{};S.cal=S.cal||{g:[0,0],u:[0,0],s:[0,0]};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today=()=>ymd(new Date());
const inDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
const daysTo=s=>{const [y,m,d]=s.split('-').map(Number),a=new Date(y,m-1,d),b=new Date();b.setHours(0,0,0,0);return Math.round((a-b)/864e5)};
const IV=[1,1,3,7,16,35];
const P=id=>S.p[id]||(S.p[id]={pred:0,les:0,exp:0,box:0,due:null,att:0,best:0});
const touched=id=>{const p=S.p[id];return !!(p&&(p.pred||p.les||p.att||p.exp))};
const status=id=>{if(!touched(id))return 'new';const p=S.p[id];if(p.due&&p.due<=today())return 'due';if(p.box>=3)return 'strong';return 'learning'};
const LBL={new:'New',learning:'Learning',due:'Review due',strong:'Strong'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function math(el){try{window.renderMathInElement&&renderMathInElement(el,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){}}

const SUBJ=[
 {k:'em',n:'Engineering Mechanics',t:[['forces','Resultant of forces'],['moments','Moments & equilibrium'],['fbd','Free-body diagrams'],['friction','Friction on an incline'],['truss','Trusses: method of joints'],['frames','Frames & machines'],['section','Centroid & moment of inertia'],['virtual','Virtual work'],['kinematics','Kinematics of particles'],['energy','Work, energy & impulse']]},
 {k:'som',n:'Strength of Materials',t:[['tensile','Stress–strain & Hooke’s law'],['thermal','Thermal stress'],['beam','Shear force & bending moment'],['bending','Bending stress in beams'],['shear','Shear stress in beams'],['torsion','Torsion of shafts'],['mohr',"Mohr's circle"],['deflection','Deflection methods'],['buckling','Column buckling'],['thin','Thin cylinders & strain energy']]},
 {k:'vib',n:'Vibrations',t:[['sdof','Free vibration & damping'],['forced','Forced vibration & resonance'],['rayleigh','Energy (Rayleigh) method'],['unbalance','Rotating unbalance'],['twodof','Two-DOF systems & modes'],['absorber','Vibration absorber'],['modes','Strings & beam modes'],['fft','Measuring vibration: FFT']]}];
const PATH=SUBJ.flatMap(s=>s.t.filter(t=>t[0]&&T[t[0]]).map(t=>t[0]));

let route='home',cur=null,tw=null,pending=false,steps=[],active=-1,io=null;

/* ---------- rail ---------- */
function renderRail(){
  const due=PATH.filter(id=>status(id)==='due').length;
  rail.innerHTML=`<ul><li><a href="${L('home')}" data-id="home"><span>Home &amp; your path</span></a></li><li><a href="${L('review')}" data-id="review"><span>Review</span>${due?`<i class="pill due">${due} due</i>`:''}</a></li></ul>`+SUBJ.map(s=>`<h3>${s.n}</h3><ul>${s.t.map(([id,t])=>id&&T[id]?`<li><a href="${L(id)}" data-id="${id}"><span>${t}</span><i class="dot ${status(id)}" title="${LBL[status(id)]}"></i></a></li>`:`<li class="soon">${t}<i>soon</i></li>`).join('')}</ul>`).join('');
  markRail()}
function markRail(){rail.querySelectorAll('a').forEach(a=>{if(a.dataset.id===route){a.setAttribute('aria-current','page');a.scrollIntoView({block:'nearest',inline:'nearest'})}else a.removeAttribute('aria-current')})}

/* ---------- figure values and drawing ---------- */
const vals=t=>{const o=S.v[t.id]||(S.v[t.id]={});t.c.forEach(c=>{if(o[c.id]===undefined)o[c.id]=c.v});return o};
function draw(){pending=false;if(!cur)return;let out;try{out=cur.draw(vals(cur))||{}}catch(e){console.error(e);out={ro:[],note:'Something went wrong drawing this view. Try “Reset values” in Try it.'}}
  const ro=$('#ro');if(ro)ro.innerHTML=(out.ro||[]).map(([l,val,u,k])=>`<div${k?' class="key"':''}><span>${l}</span><b>${val}${u?'&nbsp;'+u:''}</b></div>`).join('')+(out.note?`<p class="note">${out.note}</p>`:'')}
const refresh=()=>{if(!pending){pending=true;requestAnimationFrame(draw)}};
function ctl(c,val){if(c.opts)return `<label class="c"><span>${c.l}</span><select id="${c.id}">${c.opts.map(([k,t])=>`<option value="${k}"${k==val?' selected':''}>${t}</option>`).join('')}</select></label>`;
  const shown=+(+val).toFixed(4);
  return `<label class="c" for="${c.id}"><span>${c.l}</span><span class="nv"><input class="num" type="number" id="n-${c.id}" min="${c.min}" max="${c.max}" step="${c.st}" value="${shown}" aria-label="${c.l} value">${c.u?`<span class="u">${c.u}</span>`:''}</span><input type="range" id="${c.id}" min="${c.min}" max="${c.max}" step="${c.st}" value="${shown}"></label>`}
function syncAll(){if(!cur)return;const v=vals(cur);cur.c.forEach(c=>{const r=document.getElementById(c.id),n=document.getElementById('n-'+c.id),val=c.opts?v[c.id]:+(+v[c.id]).toFixed(4);if(r)r.value=val;if(n&&document.activeElement!==n)n.value=val})}
FB.setVal=(id,val)=>{if(!cur)return;const c=cur.c.find(q=>q.id===id);if(!c)return;tw=null;vals(cur)[id]=val;syncAll();save();refresh()};
const stepTarget=i=>{const t={};cur.c.forEach(c=>{t[c.id]=c.v});for(let j=0;j<=i&&j<steps.length;j++)Object.assign(t,steps[j].set||{});return t};
function tweenTo(tgt){const v=vals(cur),from={};cur.c.forEach(c=>{if(c.opts)v[c.id]=tgt[c.id];else from[c.id]=+v[c.id]});
  if(reduce){Object.assign(v,tgt);save();syncAll();refresh();return}
  tw={from,tgt,t0:performance.now(),ms:1100};refresh()}

/* ---------- chapter page ---------- */
function exCard(e,i,k){return `<section class="card ex" data-k="${k}"><h3>${e.h}</h3><p class="prob">${e.q}</p><p class="small">Try it on paper first, then reveal one step at a time.</p><ol class="steps" data-n="0">${e.steps.map(s=>`<li hidden>${s}</li>`).join('')}</ol><div class="row"><button class="btn pri reveal" type="button">Show the first step</button></div></section>`}
function showTopic(t){
  cur=t;tw=null;active=-1;const p=P(t.id),C=FB.CH[t.id]||{ch:[],ex:[],hook:''};S.last=t.id;save();
  steps=[{set:{}},...C.ch,...C.ex];
  const i=PATH.indexOf(t.id),pv=T[PATH[i-1]],nx=T[PATH[i+1]],mins=Math.max(5,Math.round((C.ch.length*0.8+C.ex.length*1.5+4)));
  let k=0;
  view.innerHTML=`<header class="chead"><h1>${t.t}</h1><p class="lede">${t.lede}</p><nav class="jump" aria-label="Jump to"><span class="small">About ${mins} minutes. Scroll, or tap any card to see it.</span><button class="chipb" data-go="read">Read</button><button class="chipb" data-go="examples">Worked examples</button><button class="chipb" data-go="try">Try it</button><button class="chipb" data-go="practice">Practice</button><button class="chipb" data-go="reflect">Reflect</button></nav></header>
  <div class="read"><div class="col">
    <section class="card hook" data-k="${k++}"><h2>Why it matters</h2><p class="big">${C.hook}</p></section>
    <section class="card pred" id="pred"><h2>Before you read: predict</h2><p class="small">Commit to a guess. Being wrong first makes the right answer stick.</p><p class="qq">${t.predict.q}</p><div class="opts">${t.predict.o.map((o,j)=>`<button class="opt" data-i="${j}" type="button">${o}</button>`).join('')}</div><div class="fbx"></div></section>
    <div id="read" class="anchor"></div>
    ${C.ch.map(s=>`<section class="card sec" data-k="${k++}"><h2>${s.h}</h2><div class="body">${s.b}</div>${s.eq?`<div class="eq">\\[${s.eq}\\]</div>`:''}${s.key?`<p class="keyl">${s.key}</p>`:''}</section>`).join('')}
    <h2 class="part" id="examples">Worked examples</h2>
    ${C.ex.map((e,j)=>exCard(e,j,k++)).join('')}
    <section class="card try" id="try" data-x="1"><h2>Try it yourself</h2><p class="small">The figure is yours now. Change anything and watch what responds.</p><div class="ctls" id="ctls"></div><div class="row"><button class="btn reset" type="button">Reset values</button></div>${t.try?`<p class="small" style="margin:6px 0 0">Challenges</p><ol class="tries">${t.try.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}</section>
    <section class="card prac" id="practice"><h2>Practice from memory</h2><p class="small">Three questions with fresh numbers every time. Answer, rate your confidence, then check. Correct sets push your next review further out.</p><div class="quiz"><div class="row"><button class="btn pri startq" type="button">Start practice</button></div></div></section>
    <section class="card refl" id="reflect"><h2>Reflect</h2><p class="small">Writing an idea in your own words, and linking it to what you know, is one of the surest ways to keep it. Notes stay in this browser.</p>${t.reflect.map((r,j)=>`<label class="rf"><span>${r}</span><textarea id="rf${j}" rows="3" placeholder="A few sentences…">${esc(S.refl[t.id+j]||'')}</textarea></label>`).join('')}<p class="small saved" aria-live="polite"></p></section>
    <section class="card sheetc"><h2>Cheat sheet</h2><div class="eq">${t.eq}</div><h3 class="sh3">Common mistakes</h3><ul>${t.mis.map(m=>`<li>${m}</li>`).join('')}</ul></section>
    <nav class="next">${pv?`<a class="btn" href="${L(pv.id)}">← ${pv.t}</a>`:'<span></span>'}${nx?`<a class="btn pri" href="${L(nx.id)}">Next: ${nx.t} →</a>`:`<a class="btn pri" href="${L('review')}">Go to review →</a>`}</nav>
  </div><aside class="stagecol" aria-label="Interactive figure"><div class="stick"><div class="figs">${t.fig()}</div><div class="ro" id="ro" aria-live="polite"></div></div></aside></div>`;
  math(view.querySelector('.col'));
  const v=vals(t);$('#ctls').innerHTML=t.c.map(c=>ctl(c,v[c.id])).join('');
  wire(t,p);
  try{t.init&&t.init()}catch(e){console.error(e)}
  Object.assign(vals(t),stepTarget(0));draw();obs.observe(view.querySelector('.figs'));
  io=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;if(el.dataset.x)activateTry(el);else activate(+el.dataset.k)})},{rootMargin:'-38% 0px -52% 0px'});
  view.querySelectorAll('[data-k],[data-x]').forEach(el=>io.observe(el));
  view.querySelectorAll('.col [data-k]').forEach(el=>{el.tabIndex=0;const go=()=>{activate(+el.dataset.k);el.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'})};el.addEventListener('click',e=>{if(e.target.closest('button,a,input,textarea,select,label'))return;go()});el.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target===el){e.preventDefault();go()}})});
  if(p.want==='practice'){delete p.want;save();setTimeout(()=>$('#practice')?.scrollIntoView({behavior:reduce?'auto':'smooth'}),50)}
}
function activate(k){if(k===active)return;active=k;view.querySelectorAll('[data-k],[data-x]').forEach(el=>el.classList.toggle('on',+el.dataset.k===k&&!el.dataset.x));tweenTo(stepTarget(k));
  if(k>=steps.length-2&&!P(cur.id).les){P(cur.id).les=1;save();renderRail()}}
function activateTry(el){active=-2;tw=null;view.querySelectorAll('[data-k]').forEach(e=>e.classList.remove('on'));el.classList.add('on');syncAll();const p=P(cur.id);if(!p.les){p.les=1;save();renderRail()}}
function wire(t,p){
  view.querySelector('.jump').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)document.getElementById(b.dataset.go)?.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})});
  const pr=$('#pred'),q=t.predict;
  pr.querySelector('.opts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const i=+b.dataset.i;
    pr.querySelectorAll('.opt').forEach((x,j)=>{x.disabled=true;if(j===q.a)x.classList.add('good');else if(j===i)x.classList.add('bad')});
    pr.querySelector('.fbx').innerHTML=`<div class="fb ${i===q.a?'good':'bad'}"><b>${i===q.a?'Good instinct.':'Not quite, and that’s useful.'}</b> ${q.why}</div>`;math(pr);P(t.id).pred=1;save();renderRail()});
  view.querySelectorAll('.ex .reveal').forEach(b=>b.addEventListener('click',()=>{const ol=b.closest('.ex').querySelector('.steps'),n=+ol.dataset.n,li=ol.children;if(n<li.length){li[n].hidden=false;ol.dataset.n=n+1}const m=+ol.dataset.n;b.textContent=m<li.length?(m===li.length-1?'Show the answer':'Show the next step'):'All steps shown';b.disabled=m>=li.length;b.classList.toggle('pri',m<li.length)}));
  const tr=$('#try');
  tr.addEventListener('input',e=>{const el=e.target,id=el.id.replace(/^n-/,''),c=t.c.find(x=>x.id===id);if(!c)return;tw=null;let val=el.value;if(!c.opts){val=parseFloat(val);if(!isFinite(val))return;val=Math.max(c.min,Math.min(c.max,val))}vals(t)[id]=val;if(!c.opts){const o=el.id.startsWith('n-')?document.getElementById(id):document.getElementById('n-'+id);if(o&&o!==el)o.value=val}if(!p.exp){p.exp=1;renderRail()}save();refresh()});
  tr.addEventListener('change',e=>{const el=e.target;if(el.id&&el.id.startsWith('n-'))syncAll()});
  tr.querySelector('.reset').addEventListener('click',()=>{tw=null;S.v[t.id]={};save();syncAll();refresh()});
  const box=$('#practice .quiz');const start=()=>{const qs=shuffle(t.quiz).slice(0,3).map(g=>prepQ(g(),t.id));runQuiz(box,qs,{onDone:res=>{const n=res.filter(r=>r.ok).length,all=n===res.length;p.att++;p.best=Math.max(p.best,n/res.length);p.box=all?Math.min(p.box+1,5):1;p.due=inDays(IV[p.box]);save();renderRail();
    box.innerHTML=`<div class="score"><b>${n} / ${res.length}</b><span>${all?'All correct.':'Mistakes are where the learning happens.'}</span></div><p>${all?`This topic comes back for review in ${IV[p.box]} day${IV[p.box]>1?'s':''}. Each clean review pushes the next one further out.`:'This topic comes back for review tomorrow: short gaps first, then longer ones.'}</p><div class="row"><button class="btn again" type="button">Another set</button></div>`;box.querySelector('.again').addEventListener('click',start)}})};
  box.querySelector('.startq').addEventListener('click',start);
  $('#reflect').addEventListener('input',e=>{const ta=e.target.closest('textarea');if(!ta)return;S.refl[t.id+ta.id.slice(2)]=ta.value;save();$('#reflect .saved').textContent='Saved in this browser.'});
}

/* ---------- quiz engine ---------- */
const parseNum=s=>parseFloat(String(s).replace(/[−–]/g,'-').replace(/,/g,'').replace(/\s/g,''));
const prepQ=(q,topic)=>{q.topic=topic;if(q.type==='mc')q.oo=shuffle(q.o.map((t,j)=>({t,c:j===q.a})));return q};
function runQuiz(el,qs,opt){let i=0;const res=[];
  const show=()=>{const q=qs[i];let sel=null,conf=null;
    el.innerHTML=`<div class="qhead"><span>Question ${i+1} of ${qs.length}</span>${opt.mixed?`<span class="pill tag" hidden>${T[q.topic].t}</span>`:''}</div><p class="qq">${q.q}</p>${q.type==='mc'?`<div class="opts">${q.oo.map((o,j)=>`<button class="opt" data-j="${j}" aria-pressed="false" type="button">${o.t}</button>`).join('')}</div>`:`<div class="numrow"><input class="ans" inputmode="decimal" autocomplete="off" aria-label="Your answer" placeholder="Your answer"><span class="u">${q.unit||''}</span></div>`}<div class="conf"><span class="small">How sure are you?</span><div class="chips">${[['g','Guessing'],['u','Fairly sure'],['s','Certain']].map(([k,t])=>`<button class="chip" data-c="${k}" aria-pressed="false" type="button">${t}</button>`).join('')}</div></div><div class="row"><button class="btn pri chk" disabled type="button">Check</button></div><div class="fbx"></div>`;
    math(el);
    const chk=el.querySelector('.chk'),upd=()=>{chk.disabled=!(sel!==null&&sel!==''&&conf)};
    if(q.type==='mc')el.querySelector('.opts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;sel=+b.dataset.j;el.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));upd()});
    else{const a=el.querySelector('.ans');a.addEventListener('input',()=>{sel=a.value.trim();upd()});a.addEventListener('keydown',e=>{if(e.key==='Enter'&&!chk.disabled)chk.click()})}
    el.querySelector('.chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b||b.disabled)return;conf=b.dataset.c;el.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));upd()});
    chk.addEventListener('click',()=>{let ok;
      if(q.type==='mc'){ok=q.oo[sel].c;el.querySelectorAll('.opt').forEach((x,j)=>{x.disabled=true;if(q.oo[j].c)x.classList.add('good');else if(j===sel)x.classList.add('bad')})}
      else{const n=parseNum(sel),tol=q.tol??0.02;ok=isFinite(n)&&(tol===0?Math.abs(n-q.ans)<1e-6:Math.abs(n-q.ans)<=Math.max(tol*Math.abs(q.ans),1e-6));el.querySelector('.ans').disabled=true}
      el.querySelectorAll('.chip').forEach(x=>{x.disabled=true});chk.parentElement.remove();
      S.cal[conf][0]+=ok?1:0;S.cal[conf][1]++;save();res.push({q,ok,conf});
      const cal=!ok&&conf==='s'?'<p class="small cal">You were certain but wrong. These are the most valuable mistakes, so this one will come back sooner.</p>':ok&&conf==='g'?'<p class="small cal">A lucky guess, or a hidden strength? It will come back to check.</p>':'';
      const tag=el.querySelector('.tag');if(tag)tag.hidden=false;
      el.querySelector('.fbx').innerHTML=`<div class="fb ${ok?'good':'bad'}"><b>${ok?'Correct.':'Not this time.'}</b>${q.type==='num'?` Answer: ${fmt(q.ans,4)} ${q.unit||''}.`:''} ${q.why}${cal}</div><div class="row"><button class="btn pri nx" type="button">${i<qs.length-1?'Next question →':'See results'}</button></div>`;
      math(el.querySelector('.fbx'));
      el.querySelector('.nx').addEventListener('click',()=>{i++;if(i<qs.length)show();else opt.onDone(res)})});
  };show()}

/* ---------- home ---------- */
const STEPS=[['Predict','Guess before you read.','Pretesting: an early wrong guess makes the right answer more memorable.'],['Read & watch','Short sections; the figure animates as you scroll.','Words and pictures together, with the moving diagram doing the explaining.'],['Worked examples','Real numbers, revealed one step at a time.','Try each step first, then check. Generating an answer beats reading one.'],['Try it','Take control of every parameter.','Exploring cause and effect builds the intuition the equations describe.'],['Practice','Answer from memory, with fresh numbers and a confidence rating.','Retrieval practice, plus calibration so you know what you really know.'],['Review','Come back at growing gaps, mixed with other topics.','Spacing and interleaving: harder in the moment, far more durable.']];
let LOOP={};
function drawLoop(){const s=$('#loop');if(!s)return;const W=s.clientWidth,H=s.clientHeight,cx=W/2,cy=H/2,R=Math.min(W*0.3,H*0.36),n=STEPS.length,cols=['var(--amber)','var(--blue)','var(--teal)','var(--blue)','var(--red)','var(--teal)'];
  let g=`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:none;stroke:var(--line);stroke-width:2"/>`;
  for(let i=0;i<n;i++){const a0=90-i*60-12,a1=90-(i+1)*60+12;g+=FB.arc(cx,cy,R,a0,a1,'var(--mut)',2)}
  ['Predict','Read','Examples','Try it','Practice','Review'].forEach((t,i)=>{const a=(90-i*60)*Math.PI/180,x=cx+R*Math.cos(a),y=cy-R*Math.sin(a),out=Math.cos(a);g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" style="fill:${cols[i]};stroke:var(--bg);stroke-width:3"/><text class="k" x="${(x+(Math.abs(out)<0.2?0:out>0?17:-17)).toFixed(1)}" y="${(y+(Math.abs(out)<0.2?(y<cy?-17:27):5)).toFixed(1)}" text-anchor="${Math.abs(out)<0.2?'middle':out>0?'start':'end'}">${i+1}. ${t}</text>`});
  g+=`<text class="k" x="${cx}" y="${cy-4}" text-anchor="middle" style="font-size:16px">every chapter</text><text x="${cx}" y="${cy+18}" text-anchor="middle">then again, days later</text><circle class="runner" r="6" style="fill:var(--teal)"/>`;
  s.innerHTML=g;LOOP={s,cx,cy,R,el:s.querySelector('.runner')};LOOP.el.setAttribute('cx',cx);LOOP.el.setAttribute('cy',cy-R)}
function showHome(){cur=null;tw=null;
  const started=PATH.filter(touched),resume=S.last&&T[S.last]?S.last:(PATH.find(id=>!P(id).les)||PATH[0]),due=PATH.filter(id=>status(id)==='due').length;
  let n=0;
  view.innerHTML=`<section class="hero"><div><h1 class="big">Mechanics you can see, and remember.</h1><p class="lede">FreeBody is a visual textbook for Engineering Mechanics, Strength of Materials and Vibrations. Every chapter moves as you read, and proven study techniques help the ideas stay with you long after the exam.</p><div class="row"><a class="btn pri" href="${L(resume)}">${started.length?'Continue: '+T[resume].t:'Start: '+T[PATH[0]].t} →</a><a class="btn" href="${L('review')}">${due?`Review (${due} due)`:'Mixed practice'}</a></div><div class="tally"><div><b>${PATH.length}</b><span>visual chapters</span></div><div><b>${started.length}</b><span>started by you</span></div><div><b>${PATH.filter(id=>status(id)==='strong').length}</b><span>strong</span></div></div></div><div class="fig" style="--h:380px;height:var(--h)"><svg id="loop" role="img" aria-label="The learning loop: predict, read and watch, worked examples, try it, practice, review"></svg></div></section>
  <section class="band2"><h2 class="sh">How every chapter works</h2><div class="method">${STEPS.map(([t,a,b],i)=>`<div><b>${i+1}. ${t}</b><p>${a}</p><p class="small">${b}</p></div>`).join('')}</div><p class="small">These techniques come from learning-science research summarised in <i>Make It Stick</i> (Brown, Roediger and McDaniel, 2014). Your progress is stored only in this browser.</p></section>
  <section><h2 class="sh">Your path</h2><div class="map">${SUBJ.map(s=>`<section><h3>${s.n}</h3><ol>${s.t.map(([id,t])=>id&&T[id]?`<li><a href="${L(id)}"><em>${++n}</em><span><b>${t}</b><small>${T[id].short}</small></span><i class="pill ${status(id)}">${LBL[status(id)]}</i></a></li>`:`<li class="soon"><span>${t}</span><i class="pill">soon</i></li>`).join('')}</ol></section>`).join('')}</div></section>`;
  drawLoop();obs.observe(view.querySelector('.hero'))}

/* ---------- review ---------- */
function showReview(){cur=null;tw=null;
  const due=PATH.filter(id=>status(id)==='due'),started=PATH.filter(touched),up=PATH.filter(id=>S.p[id]&&S.p[id].due&&status(id)!=='due').sort((a,b)=>S.p[a].due<S.p[b].due?-1:1);
  const cal=[['s','Certain'],['u','Fairly sure'],['g','Guessing']].map(([k,l])=>{const [c,t]=S.cal[k];return{l,c,t,r:t?c/t:0}});
  view.innerHTML=`<h1>Review</h1><p class="lede">Short, mixed retrieval sessions at growing intervals. Mixing topics feels harder than practising one at a time, and that effort is exactly what makes it stick.</p>
  <div class="rgrid"><div class="card"><h2 class="sh2">Mixed practice</h2><p class="small">${started.length?`Six questions drawn from the ${started.length} chapter${started.length>1?'s':''} you have started, in random order. Each question’s topic is revealed only after you answer, so you have to recognise what kind of problem it is.`:'You haven’t started a chapter yet, so this session mixes all of them.'}</p><div class="quiz"><div class="row"><button class="btn pri start" type="button">Start a mixed session</button></div></div></div>
  <div><h2 class="sh2">Due today</h2>${due.length?`<ul class="dl">${due.map(id=>`<li><a href="${L(id)}" data-rev="${id}">${T[id].t}</a><span class="pill due">due</span></li>`).join('')}</ul>`:'<p class="small">Nothing is due. Come back tomorrow, or run a mixed session.</p>'}
  <h2 class="sh2">Coming up</h2>${up.length?`<ul class="dl">${up.slice(0,8).map(id=>{const d=daysTo(S.p[id].due);return `<li><a href="${L(id)}">${T[id].t}</a><span class="small">in ${d} day${d===1?'':'s'}</span></li>`}).join('')}</ul>`:'<p class="small">Finish a practice set and your reviews will be scheduled here.</p>'}
  <h2 class="sh2">Your confidence calibration</h2>${cal.some(c=>c.t)?`<div class="bars">${cal.map(c=>`<div><span>${c.l}</span><div class="bar"><i style="width:${(c.r*100).toFixed(0)}%"></i></div><b>${c.t?Math.round(c.r*100)+'%':'—'}</b><small>${c.t} answer${c.t===1?'':'s'}</small></div>`).join('')}</div><p class="small">How often you were right at each confidence level. Well-calibrated learners are right almost every time they feel certain. If “Certain” is well below 90%, slow down on the answers that feel easy.</p>`:'<p class="small">Answer a few questions and you’ll see how often you’re right when you feel certain.</p>'}</div></div>`;
  view.querySelectorAll('[data-rev]').forEach(a=>a.addEventListener('click',()=>{P(a.dataset.rev).want='practice';save()}));
  view.insertAdjacentHTML('beforeend',`<section class="card xfer"><h2 class="sh2">Move your progress to another device</h2><p class="small">Progress is saved in this browser only. Copy your progress code here, then paste it into FreeBody on your other phone or laptop.</p><div class="row"><button class="btn copyc" type="button">Copy my progress code</button></div><textarea id="pcode" rows="3" placeholder="Paste a progress code here to restore it" aria-label="Progress code"></textarea><div class="row"><button class="btn restc" type="button">Restore from code</button><span class="small msg" aria-live="polite"></span></div></section>`);
  const xf=view.querySelector('.xfer'),msg=xf.querySelector('.msg'),ta=xf.querySelector('#pcode');let armed=false;
  xf.querySelector('.copyc').addEventListener('click',async()=>{const code=btoa(unescape(encodeURIComponent(JSON.stringify(S))));try{await navigator.clipboard.writeText(code);msg.textContent='Copied. Paste it on your other device.'}catch(e){ta.value=code;ta.select();msg.textContent='Select the code in the box and copy it.'}});
  xf.querySelector('.restc').addEventListener('click',()=>{let d;try{d=JSON.parse(decodeURIComponent(escape(atob(ta.value.trim()))));if(!d||typeof d!=='object'||!d.p)throw 0}catch(e){msg.textContent='That doesn’t look like a FreeBody progress code.';armed=false;return}
    if(!armed){armed=true;msg.textContent='This replaces the progress on this device. Press Restore again to confirm.';return}
    S=Object.assign({v:{},p:{},refl:{},cal:{g:[0,0],u:[0,0],s:[0,0]}},d);save();renderRail();showReview();window.scrollTo(0,0)});
  const box=view.querySelector('.quiz');
  box.querySelector('.start').addEventListener('click',()=>{const pool=started.length?started:PATH,qs=[];let order=[];
    while(qs.length<6){if(!order.length)order=shuffle(pool);const id=order.pop(),g=FB.pick(T[id].quiz);qs.push(prepQ(g(),id))}
    runQuiz(box,qs,{mixed:1,onDone:res=>{res.forEach(r=>{const p=P(r.q.topic);if(!r.ok){p.box=1;p.due=inDays(1)}else if(!p.due||p.due<=today()){p.box=Math.min(Math.max(p.box,0)+1,5);p.due=inDays(IV[p.box])}});save();renderRail();
      const n=res.filter(r=>r.ok).length;box.innerHTML=`<div class="score"><b>${n} / ${res.length}</b><span>mixed practice</span></div><ul class="dl">${res.map(r=>`<li><a href="${L(r.q.topic)}">${T[r.q.topic].t}</a><span class="${r.ok?'okc':'badc'}">${r.ok?'✓ correct':'✗ back tomorrow'}</span></li>`).join('')}</ul><div class="row"><button class="btn pri again" type="button">Another mixed session</button></div>`;
      box.querySelector('.again').addEventListener('click',()=>showReview())}})})}

/* ---------- routing, layout, loop ---------- */
const obs=new ResizeObserver(()=>{if(cur)refresh();else if(route==='home')drawLoop()});
function setTop(){const h=$('.top').getBoundingClientRect().height,r=getComputedStyle(rail).position==='sticky'&&innerWidth<=900?rail.getBoundingClientRect().height:0;document.documentElement.style.setProperty('--top',(h+r)+'px')}
function onScroll(){if(!cur){prog.style.width='0';return}const col=view.querySelector('.col');if(!col)return;const r=col.getBoundingClientRect(),tot=r.height-innerHeight*0.6,f=Math.max(0,Math.min(1,-r.top/Math.max(tot,1)));prog.style.width=(f*100).toFixed(1)+'%'}
function go(){obs.disconnect();if(io){io.disconnect();io=null}const id=(location.hash||'').slice(1)||window.FB_START||'home';route=T[id]?id:id==='review'?'review':'home';
  if(T[id])showTopic(T[id]);else if(id==='review')showReview();else showHome();
  if(!PM)document.title=T[id]?T[id].t+' · FreeBody':id==='review'?'Review · FreeBody':'FreeBody: mechanics you can see';
  markRail();window.scrollTo(0,0);setTop();onScroll()}
window.addEventListener('hashchange',go);
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',setTop);
renderRail();go();
const loop=t=>{
  if(tw&&cur){const k=Math.min(1,(t-tw.t0)/tw.ms),e=k<0.5?4*k*k*k:1-((-2*k+2)**3)/2,v=vals(cur);cur.c.forEach(c=>{if(!c.opts&&tw.tgt[c.id]!==undefined)v[c.id]=k>=1?tw.tgt[c.id]:tw.from[c.id]+(tw.tgt[c.id]-tw.from[c.id])*e});draw();if(k>=1){tw=null;save();syncAll()}}
  if(cur&&cur.tick&&!reduce){try{cur.tick(t/1000)}catch(e){}}
  if(FB.frame3)FB.frame3(reduce?0:t/1000);
  if(!cur&&route==='home'&&LOOP.el&&LOOP.el.isConnected&&!reduce){const a=(90-(t/1000%12)/12*360)*Math.PI/180;LOOP.el.setAttribute('cx',(LOOP.cx+LOOP.R*Math.cos(a)).toFixed(1));LOOP.el.setAttribute('cy',(LOOP.cy-LOOP.R*Math.sin(a)).toFixed(1))}
  requestAnimationFrame(loop)};
requestAnimationFrame(loop);
}
