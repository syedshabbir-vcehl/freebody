/* FreeBody app: scroll-driven chapters, worked examples, practice, reflection, spaced review, routing */
{
const {$,T,fmt,shuffle,reduce}=FB;
const view=$('#view'),prog=$('#prog');
const PM=document.body.dataset.paths==='1',L=id=>PM?(id==='home'?'./':id+'/'):'#'+id;
const CFG=window.FB_CONFIG||{};
const FBK=t=>{const u=(CFG.feedback||'').trim();if(!/^https:\/\//.test(u))return '';return u.includes('CHAPTER')?u.split('CHAPTER').join(encodeURIComponent(t)):u};
const ABOUT='FreeBody is made by <a href="https://github.com/syedshabbir-vcehl" rel="author">Syed Shabbir Ahamed</a>, PhD scholar in the Department of Applied Mechanics and Biomedical Engineering, IIT Madras.';
if(CFG.goatcounter){try{const sc=document.createElement('script');sc.async=true;sc.src='https://gc.zgo.at/count.js';sc.dataset.goatcounter='https://'+CFG.goatcounter+'.goatcounter.com/count';document.head.appendChild(sc)}catch(e){}}
const KEY='freebody:v1';
{const ft=document.getElementById('foot');if(ft)ft.innerHTML=`<div class="fin"><p>${ABOUT}</p><p>${FBK('General')?`<a href="${FBK('General').replace(/"/g,'&quot;')}" target="_blank" rel="noopener">Send feedback ↗</a> · `:''}Progress is saved only in this browser.</p></div>`}
let S={};try{S=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){S={}}
S.v=S.v||{};S.p=S.p||{};S.refl=S.refl||{};S.cal=S.cal||{g:[0,0],u:[0,0],s:[0,0]};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today=()=>ymd(new Date());
const inDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
const daysTo=s=>{const [y,m,d]=s.split('-').map(Number),a=new Date(y,m-1,d),b=new Date();b.setHours(0,0,0,0);return Math.round((a-b)/864e5)};
const IV=[1,1,3,7,16,35];
const P=id=>S.p[id]||(S.p[id]={pred:0,les:0,exp:0,box:0,due:null,att:0,best:0});
const touched=id=>{const p=S.p[id];return !!(p&&(p.pred||p.les||p.att||p.exp||(p.at&&p.at!=='s0')))};
const status=id=>{if(!touched(id))return 'new';const p=S.p[id];if(p.due&&p.due<=today())return 'due';if(p.box>=3)return 'strong';return 'learning'};
const LBL={new:'New',learning:'Learning',due:'Review due',strong:'Strong'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function math(el){try{window.renderMathInElement&&renderMathInElement(el,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){}}

const SUBJ=[
 {k:'em',n:'Engineering Mechanics',t:[['forces','Resultant of forces'],['moments','Moments & equilibrium'],['fbd','Free-body diagrams'],['friction','Friction on an incline'],['truss','Trusses: method of joints'],['frames','Frames & machines'],['section','Centroid & moment of inertia'],['virtual','Virtual work'],['kinematics','Kinematics of particles'],['kinetics','Rigid-body kinetics'],['energy','Work, energy & impulse'],['impact','Impulse, momentum & impact']]},
 {k:'som',n:'Strength of Materials',t:[['tensile','Stress–strain & Hooke’s law'],['thermal','Thermal stress'],['beam','Shear force & bending moment'],['bending','Bending stress in beams'],['unsym','Unsymmetric bending & shear centre'],['shear','Shear stress in beams'],['torsion','Torsion of shafts'],['mohr',"Mohr's circle"],['combined','Combined loading & stress concentrations'],['curved','Curved beams'],['springs','Helical springs'],['deflection','Deflection methods'],['energym','Energy methods & Castigliano'],['indet','Statically indeterminate beams'],['buckling','Column buckling'],['thin','Thin cylinders & strain energy'],['fatigue','Fatigue']]},
 {k:'vib',n:'Vibrations',t:[['sdof','Free vibration & damping'],['forced','Forced vibration & resonance'],['transient','Transient response & Duhamel’s integral'],['rayleigh','Energy (Rayleigh) method'],['unbalance','Rotating unbalance'],['whirl','Rotor whirl & critical speeds'],['twodof','Two-DOF systems & modes'],['absorber','Vibration absorber'],['mdof','MDOF systems & modal superposition'],['modes','Strings & beam modes'],['waves','Axial & torsional vibration of bars'],['fft','Measuring vibration: FFT'],['frf','Frequency response & modal testing']]}];
const PATH=SUBJ.flatMap(s=>s.t.filter(t=>t[0]&&T[t[0]]).map(t=>t[0]));
/* one chapter identifier everywhere: subject code + number within the subject (EM 01, SOM 07, VIB 13) */
const CODEP={em:'EM',som:'SOM',vib:'VIB'},codeOf=id=>{const sb=SUBJ.find(x=>x.t.some(y=>y[0]===id));if(!sb)return null;return [CODEP[sb.k],String(sb.t.findIndex(y=>y[0]===id)+1).padStart(2,'0')]},CODE=id=>{const c=codeOf(id);return c?c.join(' '):''},CODEH=id=>{const c=codeOf(id);return c?`<small>${c[0]}</small>${c[1]}`:''};FB.CODE=CODE;

let route='home',cur=null,tw=null,pending=false,steps=[],active=-1,io=null;

/* ---------- figure values and drawing ---------- */
const vals=t=>{const o=S.v[t.id]||(S.v[t.id]={});t.c.forEach(c=>{if(o[c.id]===undefined)o[c.id]=c.v});return o};
function draw(){pending=false;if(!cur)return;try{updLV()}catch(e){}try{labelFigs()}catch(e){}let out;try{out=cur.draw(vals(cur))||{}}catch(e){console.error(e);out={ro:[],note:'Something went wrong drawing this view. Try “Reset values” in Try it.'}}
  FB.LASTOUT=out;if(FB.after3)try{FB.after3(cur.id,vals(cur),out)}catch(e){console.warn(e)}
  const ro=$('#ro');if(ro)ro.innerHTML=(out.ro||[]).map(([l,val,u,k])=>`<div${k?' class="key"':''}><span>${l}</span><b>${val}${u?'&nbsp;'+u:''}</b></div>`).join('')+(out.note?`<p class="note">${out.note}</p>`:'')}
const refresh=()=>{if(!pending){pending=true;requestAnimationFrame(draw)}};
function ctl(c,val){if(c.opts)return `<label class="c"><span>${c.l}</span><select id="${c.id}">${c.opts.map(([k,t])=>`<option value="${k}"${k==val?' selected':''}>${t}</option>`).join('')}</select></label>`;
  const shown=+(+val).toFixed(4);
  return `<label class="c" for="${c.id}"><span>${c.l}</span><span class="nv"><input class="num" type="number" id="n-${c.id}" min="${c.min}" max="${c.max}" step="${c.st}" value="${shown}" aria-label="${c.l} value">${c.u?`<span class="u">${c.u}</span>`:''}</span><input type="range" id="${c.id}" min="${c.min}" max="${c.max}" step="${c.st}" value="${shown}" aria-label="${c.l}${c.u?' ('+c.u+')':''}"></label>`}
function syncAll(){if(!cur)return;const v=vals(cur);cur.c.forEach(c=>{const r=document.getElementById(c.id),n=document.getElementById('n-'+c.id),val=c.opts?v[c.id]:+(+v[c.id]).toFixed(4);if(r)r.value=val;if(n&&document.activeElement!==n)n.value=val})}
FB.vals=()=>cur?vals(cur):{};FB.curC=()=>cur?cur.c:[];
FB.setVal=(id,val)=>{if(!cur)return;const c=cur.c.find(q=>q.id===id);if(!c)return;tw=null;vals(cur)[id]=val;syncAll();save();refresh()};
const stepTarget=i=>{const t={};cur.c.forEach(c=>{t[c.id]=c.v});for(let j=0;j<=i&&j<steps.length;j++)Object.assign(t,steps[j].set||{});return t};
function tweenTo(tgt){const v=vals(cur),from={};cur.c.forEach(c=>{if(c.opts)v[c.id]=tgt[c.id];else from[c.id]=+v[c.id]});
  if(reduce){Object.assign(v,tgt);save();syncAll();refresh();return}
  tw={from,tgt,t0:performance.now(),ms:1100};refresh()}

/* ---------- rail replacement: breadcrumb, search, mode ---------- */
function renderRail(){
  const cr=$('#crumb');if(cr){const s=cur?SUBJ.find(x=>x.t.some(y=>y[0]===cur.id)):null;cr.innerHTML=cur?`<a href="${L('home')}">Home</a> › ${s?`<a href="${L(SLUG[s.k])}">${s.n}</a>`:''} › ${esc(cur.t)}`:route==='review'?`<a href="${L('home')}">Home</a> › Review`:SUBP[route]?`<a href="${L('home')}">Home</a> › ${SUBJ.find(x=>x.k===SUBP[route]).n}`:''}
  document.body.classList.toggle('inch',!!cur);
  const md=$('#mode');if(md)md.hidden=!cur;if(!cur)document.body.classList.remove('refresher');
}
function markRail(){}
/* Search: shows every matching chapter with its code and subject; Enter opens a chapter only when the match is unambiguous. */
function findCh(q){q=q.trim().toLowerCase();if(!q)return [];const tk=q.split(/\s+/),cq=q.replace(/\s+/g,'');
  return PATH.map((id,ix)=>{const t=T[id].t.toLowerCase(),sh=(T[id].short||'').toLowerCase(),c=CODE(id).toLowerCase(),cn=c.replace(' ','').replace(/0(\d)$/,'$1');let sc=0;
   const al=' '+((FB.ALIAS||{})[id]||'').toLowerCase(),wp=(txt,w)=>(' '+txt.replace(/[^a-z0-9/=\-]+/g,' ')).includes(' '+w);
   if(t===q)sc=100;else if(c.replace(' ','')===cq||cn===cq)sc=95;else if(t.startsWith(q))sc=60;else if(tk.every(w=>t.includes(w)))sc=40;else if(al.includes(' '+q+' ')||(al+' ').endsWith(' '+q+' '))sc=35;else if(tk.every(w=>wp(al,w)))sc=30;else if(tk.every(w=>(t+' '+sh+al).includes(w)))sc=20;return {id,sc,ix}}).filter(r=>r.sc>0).sort((a,b)=>b.sc-a.sc||a.ix-b.ix)}
function wireSearch(inp,list,onGo){if(!inp||!list)return;let all=[],res=[],on=-1,more=false;const LIM=8,sub=id=>{const sb=SUBJ.find(x=>x.t.some(y=>y[0]===id));return sb?sb.n:''};
  const cut=()=>{res=more?all:all.slice(0,LIM)};
  const show=()=>{const extra=!more&&all.length>LIM;list.innerHTML=res.length?res.map((r,i)=>`<li role="option" id="${list.id}-${i}" aria-selected="${i===on}"${i===on?' class="on"':''}><a href="${L(r.id)}"><b>${esc(T[r.id].t)}</b><span>${CODE(r.id)} · ${sub(r.id)}</span></a></li>`).join('')+(extra?`<li role="option" id="${list.id}-${res.length}" aria-selected="${on===res.length}" class="more${on===res.length?' on':''}"><button type="button" tabindex="-1">Show all ${all.length} matches</button></li>`:''):(inp.value.trim()?'<li class="none">No chapter matches. Try another word.</li>':'');
   list.hidden=!list.innerHTML;inp.setAttribute('aria-expanded',String(!list.hidden));if(on>=0)inp.setAttribute('aria-activedescendant',list.id+'-'+on);else inp.removeAttribute('aria-activedescendant')};
  const go=id=>{inp.value='';all=res=[];on=-1;show();onGo&&onGo();location.href=L(id)};
  const expand=()=>{more=true;cut();show();inp.focus()};
  inp.addEventListener('input',()=>{all=findCh(inp.value);more=false;cut();on=-1;show()});
  inp.addEventListener('keydown',e=>{const n=res.length+(!more&&all.length>LIM?1:0);if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!n)return;e.preventDefault();on=(on+(e.key==='ArrowDown'?1:-1)+n)%n;show();const el=document.getElementById(list.id+'-'+on);el&&el.scrollIntoView({block:'nearest'})}
   else if(e.key==='Enter'){e.preventDefault();if(on===res.length&&n>res.length){const k=on;expand();on=k;show();return}if(on>=0&&res[on])return go(res[on].id);if(all.length===1||(all[0]&&all[0].sc>=95))return go(all[0].id);if(res.length){on=0;show()}}
   else if(e.key==='Escape'){all=res=[];on=-1;show()}});
  list.addEventListener('click',e=>{if(e.target.closest('li.more')){e.preventDefault();e.stopPropagation();expand();return}const a=e.target.closest('a');if(a){inp.value='';all=res=[];show();onGo&&onGo()}});
  document.addEventListener('click',e=>{if(!list.hidden&&!list.contains(e.target)&&e.target!==inp){list.hidden=true;inp.setAttribute('aria-expanded','false')}})}
wireSearch($('#srch'),$('#srres'));
/* Phone menu: search, subjects, review, all chapters (grouped, with codes) */
{const btn=$('#mnbtn'),mn=$('#menu');if(btn&&mn){
  const build=()=>{mn.innerHTML=`<div class="mn-in"><label class="mn-s"><span class="sr">Search chapters</span><input id="msrch" type="search" placeholder="Search chapters…" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="msres" aria-autocomplete="list"></label><ul class="srres mn-res" id="msres" role="listbox" hidden></ul>
   <nav class="mn-links" aria-label="Main"><a href="${L('home')}">Home</a>${SUBJ.map(x=>`<a href="${L(SLUG[x.k])}">${x.n}</a>`).join('')}<a href="${L('review')}">Review &amp; mixed practice</a></nav>
   ${cur&&view.querySelector('.toc ol')?`<details class="mn-all mn-toc" open><summary>On this page</summary><ol>${[...view.querySelectorAll('.toc ol li')].filter(li=>!(li.classList.contains('novice')&&document.body.classList.contains('refresher'))).map(li=>`<li>${li.innerHTML}</li>`).join('')}</ol></details>`:''}
   <details class="mn-all"><summary>All chapters</summary>${SUBJ.map(x=>`<h4>${x.n}</h4><ol>${x.t.filter(t=>T[t[0]]).map(([id,tt])=>`<li><a href="${L(id)}"${cur&&cur.id===id?' aria-current="page"':''}><em>${CODE(id)}</em>${esc(tt)}</a></li>`).join('')}</ol>`).join('')}</details></div>`;
   wireSearch($('#msrch'),$('#msres'),close)};
  const open=()=>{build();const hd=$('header.top');if(hd)mn.style.top=Math.max(0,hd.getBoundingClientRect().bottom)+'px';mn.hidden=false;btn.setAttribute('aria-expanded','true');document.body.classList.add('mnopen');setTimeout(()=>{const i=$('#msrch');i&&i.focus()},30)};
  function close(){mn.hidden=true;btn.setAttribute('aria-expanded','false');document.body.classList.remove('mnopen')}
  btn.addEventListener('click',()=>mn.hidden?open():close());
  mn.addEventListener('click',e=>{if(e.target.closest('a'))close();else if(e.target===mn)close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mn.hidden){close();btn.focus()}});
  window.addEventListener('hashchange',close)}}
/* Reading mode: a two-option radio group. Switching keeps the reader on the section they were reading. */
function anchorSec(){const top=document.querySelector('header.top').getBoundingClientRect().bottom+8,all=[...document.querySelectorAll('.rd section :is(p,h2,h3,figure,ul,ol,table,.card,.box,details)')].filter(e=>!e.parentElement.closest('p,figure,ul,ol,table,.card,.box,details'));for(let k=0;k<all.length;k++){const e=all[k];if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.top>=top-4&&r.top<innerHeight)return {e,off:r.top-top,all,k}}return null}
function setMode(m,keep){const a=keep?anchorSec():null;S.mode=m;save();document.body.classList.toggle('refresher',m==='ref');$$('#mode button').forEach(b=>{const on=b.dataset.m===m;b.setAttribute('aria-checked',String(on));b.tabIndex=on?0:-1});
  if(a){let e=a.e;if(!e.offsetParent){e=a.all.slice(a.k+1).find(x=>x.offsetParent)||a.all.slice(0,i).reverse().find(x=>x.offsetParent)}if(e){const want=e===a.e?a.off:0,t0=performance.now(),fix=()=>{const top=$('header.top').getBoundingClientRect().bottom+8,d=e.getBoundingClientRect().top-top-want;if(Math.abs(d)>1)window.scrollTo({top:window.scrollY+d,behavior:'instant'});if(performance.now()-t0<900)requestAnimationFrame(fix)};fix()}}}
document.querySelectorAll('#mode button').forEach(b=>{b.addEventListener('click',()=>setMode(b.dataset.m,true));b.addEventListener('keydown',e=>{if(!/Arrow(Left|Right|Up|Down)/.test(e.key))return;e.preventDefault();const bs=$$('#mode button'),n=bs[(bs.indexOf(b)+1)%bs.length];setMode(n.dataset.m,true);n.focus()})});
function $$(s){return [...document.querySelectorAll(s)]}

/* ---------- chapter page: reading column with inline figures ---------- */
const ICO={warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 2 21h20L12 3zM12 10v5M12 18h.01"/></svg>',tip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/></svg>'};
let live=null,snaps={},liveK=null;
function snapHTML(k){const c=live.cloneNode(true);c.querySelectorAll('canvas').forEach(e=>{const n=document.createElement('p');n.className='n3d';n.textContent='3D view: live when you reach this section';e.replaceWith(n)});c.querySelectorAll('.fbar,.l3,.hud3').forEach(e=>e.remove());let h=c.innerHTML;
  h=h.replace(/\bid="([^"]+)"/g,`id="s${k}-$1"`).replace(/url\(#([^)]+)\)/g,`url(#s${k}-$1)`).replace(/href="#([^"]+)"/g,`href="#s${k}-$1"`).replace(/\bfor="([^"]+)"/g,`for="s${k}-$1"`);
  return `<div class="snapc" role="button" tabindex="0" aria-label="Make this figure live"><div class="snap" aria-hidden="true">${h}</div></div>`}
function placeLive(k){const slot=view.querySelector(`.slot[data-s="${k}"]`);if(!slot||liveK===k)return;
  const old=liveK!==null?view.querySelector(`.slot[data-s="${liveK}"]`):null;
  if(old){old.style.minHeight=old.offsetHeight+'px';old.innerHTML=snaps[liveK]||''}
  slot.style.minHeight=slot.offsetHeight+'px';slot.innerHTML='';slot.appendChild(live);liveK=k;
  refresh()}
function exCard2(e,j,k,n){const first=j===0;return `<div class="exx" id="ex${j}"><div class="exh"><b>Example ${j+1} · ${e.h}</b><span class="tag">${first?'Worked step by step':'Try it first'}</span></div><div class="exb"><p style="margin:0 0 6px"><b>${e.q}</b></p>
  <div class="slot wide" data-s="${k}"></div>
  ${first?`<p class="small">Before each reveal, write the next step yourself. Then check.</p><ol class="steps" data-n="0">${e.steps.map(s=>`<li hidden>${s}</li>`).join('')}</ol><div class="row"><button class="btn pri reveal" type="button">Show the first step</button></div>`
  :`<p class="small">Work it on paper first. Use the hint only if you're stuck.</p><textarea rows="2" placeholder="Your answer or working (optional)" aria-label="Your working"></textarea><ol class="steps" data-n="0">${e.steps.map(s=>`<li hidden>${s}</li>`).join('')}</ol><div class="row"><button class="btn hint" type="button">Hint: show the first step</button><button class="btn pri sol" type="button">Show the full solution</button></div>`}
  </div></div>`}
const PRIN=['Geometry','Definition','Equilibrium','Material law','Compatibility','Algebra'];
const fmtv=(x)=>{if(!isFinite(x))return '∞';const a=Math.abs(x);return x.toLocaleString('en-US',{maximumFractionDigits:a>=100?0:a>=10?1:2})};
function ladHTML(L){const o=L.o||PRIN;return `<ol class="ladder" data-o="${esc(JSON.stringify(o))}">${L.st.map((s,i)=>`<li class="${i?'hid':''}"><div>${s.t}</div>${s.m?`\\[${s.m}\\]`:''}<div class="why"><div class="q">Which idea does this step use?</div><div class="chips">${o.map((p,j)=>`<button class="chip" type="button" data-j="${j}" data-a="${s.a}">${p}</button>`).join('')}</div><div class="exw">${s.e}</div></div></li>`).join('')}${L.st.length>1?'<li class="more"><button class="btn" type="button">Next step</button></li>':''}</ol>`}
function storyHTML(id){const S=(FB.STORY||{})[id];if(!S)return '';const I=S.img;
  return `<details class="story novice" data-story="${id}"><summary>${I?`<img class="sthumb" src="${I.src}" alt="" aria-hidden="true" loading="lazy" decoding="async">`:''}<span class="sk">The story behind it</span><span class="st">${S.t}</span><span class="sm">About two minutes · optional</span></summary><div class="sb">${I?`<figure class="sfig"><img src="${I.src}" alt="${esc(I.alt)}" loading="lazy" decoding="async"><figcaption>${I.cap}</figcaption></figure>`:''}${S.p.map(x=>`<p>${x}</p>`).join('')}<div class="ssrc"><b>Sources</b><ol>${S.src.map(x=>`<li>${x}</li>`).join('')}</ol></div></div></details>`}
/* Story: inline <details> on narrow screens. From 1100px it sits as a teaser card in the right margin and opens in a reading panel. Same markup either way. */
const STW=matchMedia('(min-width:1100px)');
function storyCount(d){if(window.goatcounter&&goatcounter.count){try{goatcounter.count({path:'story-'+d.dataset.story,title:'Story opened',event:true})}catch(e){}}}
function placeStory(){const d=document.querySelector('.rd>section#s0>details.story');if(d){const s0=d.parentElement,h=s0.querySelector(':scope>h2');
  if(STW.matches){d.open=false;if(h&&h.nextElementSibling!==d)h.after(d)}else if(s0.lastElementChild!==d)s0.appendChild(d)}
  /* Everyday boxes: end of their section on narrow screens; top of the right margin (under any margin notes) on wide screens. */
  document.querySelectorAll('.rd>section.s>details.every').forEach(e=>{const sec=e.parentElement,h=sec.querySelector(':scope>h2'),nt=sec.querySelector(':scope>aside.snotes'),at=nt||h;
   if(STW.matches){e.open=false;if(at&&at.nextElementSibling!==e)at.after(e)}else if(sec.lastElementChild!==e)sec.appendChild(e)})}
STW.addEventListener('change',placeStory);
function openStory(d){let dl=document.querySelector('dialog.storydlg');if(!dl){dl=document.createElement('dialog');dl.className='storydlg';dl.setAttribute('aria-labelledby','storydlg-h');document.body.appendChild(dl);
   dl.addEventListener('click',e=>{if(e.target===dl||e.target.closest('.x'))dl.close()});dl.addEventListener('close',()=>{document.body.classList.remove('dlgopen');dl.innerHTML='';const r=dl._from;if(r){const sm=r.querySelector('summary');sm&&sm.focus()}})}
  dl._from=d;const ev=d.classList.contains('every'),t=d.querySelector(ev?'.eq2':'.st'),sb=d.querySelector(ev?'.eb':'.sb').cloneNode(true),kk=ev?(d.querySelector('.ek')||{}).textContent:'The story behind it';
  dl.innerHTML=`<div class="dh"><div><span class="sk"></span><h2 id="storydlg-h"></h2></div><button class="x" type="button" aria-label="Close">×</button></div>`;dl.querySelector('.sk').textContent=kk;dl.querySelector('h2').innerHTML=t?t.innerHTML:'';dl.appendChild(sb);
  const im=sb.querySelector('img');if(im){im.loading='eager';im.addEventListener('error',()=>{const f=im.closest('figure');if(f)f.remove()})}
  document.body.classList.add('dlgopen');dl.showModal();dl.scrollTop=0;(ev?everyCount:storyCount)(d)}
function everyCount(d){if(window.goatcounter&&goatcounter.count){try{goatcounter.count({path:'every-'+d.dataset.every,title:'Everyday box opened',event:true})}catch(e){}}}
function wireStory(root){root.querySelectorAll('details.story').forEach(d=>{
  d.querySelectorAll('img').forEach(im=>im.addEventListener('error',()=>{if(im.classList.contains('sthumb'))im.remove();else{const f=im.closest('figure');if(f)f.remove()}}));
  d.querySelector('summary').addEventListener('click',e=>{if(!STW.matches||typeof HTMLDialogElement==='undefined')return;e.preventDefault();openStory(d)});
  d.addEventListener('toggle',()=>{if(d.open)storyCount(d)})});placeStory()}
function everyHTML(id,j){const E=(FB.EVERY||{})[id];if(!E||E.after!==j)return '';const sb=SUBJ.find(x=>x.t.some(y=>y[0]===id)),kk=E.k||(sb&&sb.k==='vib'?'Everyday vibrations':sb&&sb.k==='em'?'Everyday mechanics':'Everyday structures');
  return `<details class="every novice" data-every="${id}"><summary><span class="ek">${kk}</span><span class="eq2">${E.q}</span><span class="eh">Think about it, then open</span></summary><div class="eb">${E.p.map(x=>`<p>${x}</p>`).join('')}${E.note?`<p class="en">${E.note}</p>`:''}</div></details>`}
function coHTML(c){return `<div class="co ${c.k==='stop'?'stop':c.k==='tip'?'tip':'warn'}">${ICO[c.k==='stop'?'stop':c.k==='tip'?'tip':'warn']}<div><b>${c.b}</b><p>${c.p}</p></div></div>`}
ICO.stop='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>';
function deepExHTML(e,j,k){const tag=['Fully worked','One step for you','Mostly yours'][Math.min(j,2)];return `<div class="exx" id="ex${j}"><div class="exh"><b>Example ${j+1} · ${e.h}</b><span class="tag">${tag}</span></div><div class="exb"><p style="margin:0 0 6px">${e.q}</p>${e.set?`<div class="slot wide" data-s="${k}"></div>`:''}<p class="adapt" hidden></p><ol class="dsteps"></ol></div></div>`}
function fillEx(box,e,j){const ol=box.querySelector('.dsteps');ol.innerHTML='';const helped=cur&&S.exh&&S.exh[cur.id];
  if(j===2&&S.exh&&S.exh[cur.id]!==undefined){const a=box.querySelector('.adapt');a.hidden=false;a.textContent=helped?'Example 2 needed some help, so the first step here is worked for you.':'You did Example 2 without help, so every step here is yours.'}
  let firstBlank=true;
  e.steps.forEach(st=>{const li=document.createElement('li');
    const isBlank=st.p!==undefined;const showWorked=!isBlank||(j===0)||(j===2&&helped&&firstBlank&&isBlank);
    if(isBlank&&!showWorked){firstBlank=false;
      li.innerHTML=`<div class="blank"><div>${st.p}</div><div class="row"><input class="ans" inputmode="decimal" aria-label="Your answer"><span class="u">${st.unit||''}</span><button class="btn chkb" type="button">Check</button><button class="lnk h" type="button">Hint</button><button class="lnk s" type="button">Show step</button></div><div class="fbk"></div></div>`;
      const inp=li.querySelector('input'),fb=li.querySelector('.fbk');let used=false;
      const done=ok=>{if(j===1&&cur){S.exh=S.exh||{};if(S.exh[cur.id]===undefined){S.exh[cur.id]=used||!ok;save();const b2=view.querySelector('#ex2');const D=FB.DEEP[cur.id];if(b2&&D.ex[2]){fillEx(b2,D.ex[2],2)}}}};
      li.querySelector('.chkb').onclick=()=>{const v=parseNum(inp.value);if(!isFinite(v)){fb.innerHTML='Enter a number.';return}const ok=Math.abs(v-st.ans)<=Math.max(Math.abs(st.ans)*(st.tol??0.02),1e-9);fb.innerHTML=ok?`<span class="okc">Correct.</span> ${st.sol}`:'<span class="badc">Not yet.</span> Check your working, or take a hint.';math(fb);if(ok)done(true)};
      li.querySelector('.h').onclick=()=>{used=true;fb.innerHTML=st.hint||st.sol;math(fb)};
      li.querySelector('.s').onclick=()=>{used=true;fb.innerHTML=st.sol;math(fb);done(false)};
    }else if(isBlank){if(j===2)firstBlank=false;li.innerHTML=`<div>${st.p}: ${st.sol}</div>`}
    else{li.innerHTML=`<div>${st.s}</div>${st.w?`<div class="why"><div class="q">${st.w.q}</div><div class="chips">${st.w.o.map((o,jj)=>`<button class="chip" type="button" data-j="${jj}" data-a="${st.w.a}">${o}</button>`).join('')}</div><div class="exw">${st.w.e}</div></div>`:''}`}
    ol.appendChild(li)});
  math(ol)}
const tagOpt=(x,t)=>{if(!x.querySelector('.otag'))x.insertAdjacentHTML('beforeend',`<span class="otag">${t}</span>`)};
function wireWhy(root){root.addEventListener('click',e=>{const b=e.target.closest('.why .chip');if(!b)return;const w=b.closest('.why');if(w.classList.contains('done'))return;const a=+b.dataset.a,j=+b.dataset.j;w.querySelectorAll('.chip').forEach(x=>{x.disabled=true;if(+x.dataset.j===a)x.classList.add('good')});if(j!==a)b.classList.add('bad');const ex=w.querySelector('.exw');ex.insertAdjacentHTML('afterbegin',j===a?'<span class="okc">Yes.</span> ':'<span class="badc">Not quite.</span> ');w.classList.add('done')});
  root.addEventListener('click',e=>{const b=e.target.closest('.ladder .more button');if(!b)return;const ol=b.closest('.ladder'),h=ol.querySelector('li.hid');if(h)h.classList.remove('hid');if(!ol.querySelector('li.hid'))b.parentElement.remove()})}
/* live variables in prose, bound to the chapter figure */
function lvText(k){const c=cur.c.find(x=>x.id===k);if(!c)return '';const v=vals(cur)[k];return c.opts?(c.opts.find(o=>o[0]==v)||[0,''])[1]:fmtv(+v)+(c.u?' '+c.u:'')}
function ariaLV(e){const c=cur.c.find(x=>x.id===e.dataset.k);if(!c||c.opts)return;const v=+vals(cur)[c.id];e.setAttribute('aria-valuemin',String(c.min));e.setAttribute('aria-valuemax',String(c.max));e.setAttribute('aria-valuenow',isFinite(v)?String(parseFloat(fmtv(v).replace(/,/g,''))):'0');e.setAttribute('aria-valuetext',c.l+' '+lvText(c.id))}
function updLV(){if(!cur)return;view.querySelectorAll('.lv').forEach(e=>{e.textContent=lvText(e.dataset.k);if(e.getAttribute('role')==='slider')ariaLV(e)});const D=FB.DEEP&&FB.DEEP[cur.id];if(D&&D.out)view.querySelectorAll('.out').forEach(e=>{try{e.textContent=D.out[e.dataset.o](vals(cur))}catch(x){}})}
function wireLV(){view.querySelectorAll('.lv').forEach(e=>{const k=e.dataset.k,c=cur.c.find(x=>x.id===k);if(!c||c.opts)return;e.tabIndex=0;e.setAttribute('role','slider');e.setAttribute('aria-label',c.l);ariaLV(e);
  const sec=e.closest('[data-k]');const bring=()=>{if(sec&&liveK!==+sec.dataset.k){goK(+sec.dataset.k);tw=null}};
  const setv=v=>{v=Math.max(c.min,Math.min(c.max,Math.round(v/c.st)*c.st));v=+v.toFixed(6);vals(cur)[k]=v;tw=null;syncAll();save();refresh()};
  let x0=0,v0=0,d=false;const span=(c.max-c.min)/160;
  e.addEventListener('pointerdown',ev=>{d=true;x0=ev.clientX;v0=+vals(cur)[k];e.setPointerCapture(ev.pointerId);e.classList.add('drag');bring();tw=null});
  e.addEventListener('pointermove',ev=>{if(d)setv(v0+(ev.clientX-x0)*span)});
  const end=()=>{d=false;e.classList.remove('drag')};e.addEventListener('pointerup',end);e.addEventListener('pointercancel',end);
  e.addEventListener('keydown',ev=>{const K=ev.key;if(K==='Home'||K==='End'){ev.preventDefault();bring();setv(K==='Home'?c.min:c.max);return}const s=K==='ArrowRight'||K==='ArrowUp'||K==='PageUp'?1:K==='ArrowLeft'||K==='ArrowDown'||K==='PageDown'?-1:0;if(s){ev.preventDefault();bring();setv(+vals(cur)[k]+s*Math.max(c.st,span*4)*(ev.shiftKey||K.startsWith('Page')?5:1))}})})}
const DEEPER={"forces": ["order", "lami", "cables"], "moments": ["hyper", "varignon", "rhr", "udl"], "fbd": ["cg", "shelf", "safe"], "friction": ["asperity", "stick", "window", "jack", "capstan"], "truss": ["axial", "joint", "depth"], "frames": ["bmd", "pliers", "cutter"], "section": ["strips", "zmod", "principal"], "virtual": ["zero", "fd", "toggle"], "kinematics": ["dr", "comp", "nt"], "energy": ["fx", "power", "impulse"], "tensile": ["poisson", "true", "areas"], "thermal": ["mats", "bolt"], "beam": ["canti", "defl"], "shear": ["elem", "web", "nails", "gov"], "torsion": ["pw"], "mohr": ["fail"], "deflection": ["chain", "marea"], "buckling": ["mirror", "curve"], "thin": ["lame", "grow", "impact"], "sdof": ["springs", "phasor", "phase", "meas"], "forced": ["start", "peak", "forces", "iso"], "rayleigh": ["effm", "shapes"], "unbalance": ["runup", "ft"], "twodof": ["fbd2", "det", "ortho", "chain"], "absorber": ["band", "fixed"], "modes": ["pulse", "ladder", "scale"], "fft": ["alias"]};
function miniBlock(list,cid){list=list||[];const dp=DEEPER[cid]||[],core=list.filter(m=>m.gate||!dp.includes(m.id)),ext=list.filter(m=>!m.gate&&dp.includes(m.id));return core.map(miniHTML).join('')+(ext.length?`<details class="deeper"><summary><span class="dl">Go deeper</span><span class="dn">${ext.length===1?'1 more figure':ext.length+' more figures'}</span><span class="dt">${ext.map(m=>m.title).join(' · ')}</span></summary>${ext.map(miniHTML).join('')}</details>`:'')}
function miniHTML(m){const ctl=(m.c||[]).map(c=>c.opts?`<span class="mpills"><span class="lab">${c.l}</span>${c.opts.map(([v,l])=>`<button class="pill" type="button" data-k="${c.k}" data-val="${v}" aria-pressed="${v==c.v}">${l}</button>`).join('')}</span>`:`<label class="mc"><span>${c.l}</span><input type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.st}" value="${c.v}" aria-label="${c.l}${c.u?' ('+c.u+')':''}"><b class="mv" data-k="${c.k}"></b></label>`).join('');
  const act=m.act?`<span class="mact">${Object.entries(m.act).map(([k,a],i)=>`${a.br?'<span class="mbr"></span>':''}<button class="btn sm${(Object.values(m.act).some(x=>x.pri)?a.pri:!i)?' pri':''}" type="button" data-act="${k}">${a.l}</button>`).join('')}</span>`:'';
  return `<figure class="wide mini${m.drag?' mdrag':''}" data-m="${m.id}"><div class="fig"><button class="fsbtn" type="button" aria-label="Show this figure full screen" title="Full screen (for teaching)">⛶</button>${m.gate?'<div class="mgate">Make your guess above, then this figure unlocks.</div>':''}${ctl?`<div class="ftool">${ctl}</div>`:''}<div class="msv"><svg role="img" aria-label="${esc(m.title)}"></svg></div><div class="ro mro"></div><div class="mmsg"></div>${act?`<div class="mactw">${act}</div>`:''}</div><figcaption><b>${m.title}${/[?!.]$/.test(m.title)?'':'.'}</b> ${m.cap||''}</figcaption>${m.task?`<p class="task">${m.task}</p>`:''}</figure>`}
const MV={};
/* sliders glide: the figure eases to the new value, so motion reads as motion. Whole-number controls still jump. */
const GL=new WeakMap();
function glide(fig,key,m,k,to){const c=m.c.find(x=>x.k===k),fine=c&&(c.max-c.min)/c.st>=20&&!reduce;if(!fine){MV[key][k]=to;drawMini(fig);return}
  let g=GL.get(fig);if(!g){g={};GL.set(fig,g)}const run=!Object.keys(g).length;g[k]=to;if(!run)return;
  const st=()=>{if(!fig.isConnected)return;const v=MV[key];for(const q in g){const d=g[q]-v[q],cc=m.c.find(x=>x.k===q);if(Math.abs(d)<=(cc.max-cc.min)*0.002){v[q]=g[q];delete g[q]}else v[q]+=d*0.32}const more=Object.keys(g).length>0;drawMini(fig,more?g:null);if(more)requestAnimationFrame(st)};requestAnimationFrame(st)}
/* a play button on every slider: sweeps it through its whole range and back to where it was */
function sweep(btn,inp,setv){if(btn._on){btn._on=false;return}const a=+inp.min,b=+inp.max,v0=+inp.value,st=+inp.step||1,D=Math.min(7000,Math.max(3600,(b-a)/st*60)),u0=(v0-a)/((b-a)||1);let t0=0;btn._on=true;btn.classList.add('on');btn.textContent='■';btn.setAttribute('aria-label','Stop');
  const f=t=>{if(!t0)t0=t;const k=(t-t0)/D,done=k>=1||!btn._on||!btn.isConnected;let u=u0+k*2;u=u%2;u=u>1?2-u:u;const v=done?(btn._on?v0:null):a+Math.round(u*(b-a)/st)*st;if(v!==null){const q=+v.toFixed(6);if(+inp.value!==q||done){inp.value=q;setv(q)}}if(done){btn._on=false;btn.classList.remove('on');btn.textContent='▶';btn.setAttribute('aria-label','Play: sweep this value');return}requestAnimationFrame(f)};requestAnimationFrame(f)}
function playBtn(inp,setv,where){const b=document.createElement('button');b.type='button';b.className='playb';b.textContent='▶';b.title='Sweep this value';b.setAttribute('aria-label','Play: sweep this value');b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();sweep(b,inp,setv)});inp.addEventListener('pointerdown',()=>{b._on=false});where(b)}
function addPlay(fig,key,m){if(reduce)return;fig.querySelectorAll('.ftool label.mc input[type=range]').forEach(i=>{if(i._pl)return;i._pl=1;playBtn(i,v=>{MV[key][i.dataset.k]=v;drawMini(fig)},b=>i.before(b))})}
/* Classroom mode: any mini figure, or the Try-it-yourself figure with its sliders, fills the screen */
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement||document.querySelector('.presenting');
function present(el){const cur0=fsEl();
  if(cur0){if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{cur0.classList.remove('presenting');document.body.classList.remove('noscroll');setTimeout(()=>dispatchEvent(new Event('resize')),30)}return}
  const rq=el.requestFullscreen||el.webkitRequestFullscreen;
  if(rq){try{const r=rq.call(el);if(r&&r.catch)r.catch(()=>{el.classList.add('presenting');document.body.classList.add('noscroll')})}catch(e){el.classList.add('presenting');document.body.classList.add('noscroll')}}
  else{el.classList.add('presenting');document.body.classList.add('noscroll')}
  setTimeout(()=>dispatchEvent(new Event('resize')),60)}
document.addEventListener('click',e=>{const b=e.target.closest('.fsbtn');if(!b)return;e.preventDefault();const el=b.classList.contains('fsmain')?b.closest('section'):b.closest('figure.mini');if(!el)return;if(b.classList.contains('fsmain')&&!fsEl()&&typeof goTry==='function')goTry();present(el)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const p=document.querySelector('.presenting');if(p){p.classList.remove('presenting');document.body.classList.remove('noscroll');dispatchEvent(new Event('resize'))}}});
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{const on=!!fsEl();document.querySelectorAll('.fsmain').forEach(b=>b.textContent=on?'Exit full screen':'Present full screen');document.querySelectorAll('figure.mini .fsbtn').forEach(b=>b.textContent=on&&b.closest('figure')===fsEl()?'✕':'⛶');setTimeout(()=>{dispatchEvent(new Event('resize'));document.querySelectorAll('figure.mini').forEach(f=>{try{drawMini(f)}catch(x){}});if(typeof refresh==='function')refresh()},80)}));
function drawMini(fig,gl){const id=fig.dataset.m,cid=fig.dataset.c||(cur&&cur.id),m=((FB.MINI||{})[cid]||[]).find(x=>x.id===id);if(!m)return;const v=MV[fig.dataset.key||cid+':'+id];const nar=fig.dataset.nar?true:innerWidth<700,W=nar?460:900,H=(m.h||[320,420])[nar?1:0];
  const pred=fig.dataset.free?true:!!P(cid).pred;fig.classList.toggle('locked',!!m.gate&&!pred);fig.querySelectorAll('.ftool input,.ftool button,.mact button').forEach(b=>b.disabled=!!m.gate&&!pred);
  let o;try{o=m.draw({v,W,H,nar,pred})||{}}catch(e){console.error(e);o={svg:''}}
  const svg=fig.querySelector('svg');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=o.svg||'';
  fig.querySelector('.mro').innerHTML=(o.ro||[]).map(([l,val])=>`<div><span>${l}</span><b>${val}</b></div>`).join('');
  fig.querySelectorAll('.mact [data-act]').forEach(b=>{if(o.on)b.classList.toggle('on',o.on.includes(b.dataset.act))});const mm=fig.querySelector('.mmsg');mm.innerHTML=o.msg||'';if(o.msg)math(mm);
  (m.c||[]).forEach(c=>{if(c.opts){fig.querySelectorAll(`.pill[data-k="${c.k}"]`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.val==v[c.k])))}else{const b=fig.querySelector(`.mv[data-k="${c.k}"]`);if(b)b.textContent=fx2(gl&&gl[c.k]!==undefined?gl[c.k]:v[c.k])+(c.u?' '+c.u:'');const inp=fig.querySelector(`input[data-k="${c.k}"]`);if(!gl&&inp&&+inp.value!==+v[c.k])inp.value=v[c.k]}})}
const fx2=x=>{const a=Math.abs(x);return (+(+x).toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toLocaleString('en-US')};
function wireMinis(){view.querySelectorAll('figure.mini').forEach(wireMini)}
function wireMini(fig){{const id=fig.dataset.m,cid=fig.dataset.c||cur.id,m=FB.MINI[cid].find(x=>x.id===id),key=fig.dataset.key||cid+':'+id;MV[key]=MV[key]||Object.fromEntries((m.c||[]).map(c=>[c.k,c.v]));
  fig.addEventListener('input',e=>{const el=e.target.closest('input[data-k]');if(!el)return;glide(fig,key,m,el.dataset.k,+el.value)});addPlay(fig,key,m);
  fig.addEventListener('click',e=>{const ab=e.target.closest('[data-act]');if(ab&&m.act){const k=ab.dataset.act,a=m.act[k],vv=MV[key];if(a.f)a.f(vv);else{vv.on=vv.on||[];const i=vv.on.indexOf(k);if(i<0)vv.on.push(k);else vv.on.splice(i,1);vv.chk=0}drawMini(fig);return}const b=e.target.closest('.pill[data-k]');if(!b)return;const c=m.c.find(c=>c.k===b.dataset.k);MV[key][c.k]=typeof c.v==='number'?+b.dataset.val:b.dataset.val;drawMini(fig)});
  if(m.drag){const svg=fig.querySelector('svg');let on=false;const pt=e=>{const q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const r=q.matrixTransform(svg.getScreenCTM().inverse());return {x:r.x,y:r.y,nar:fig.dataset.nar?true:innerWidth<700}};
    svg.addEventListener('pointerdown',e=>{if(fig.classList.contains('locked'))return;if(m.drag(MV[key],pt(e),'start')){on=true;svg.setPointerCapture(e.pointerId);e.preventDefault();drawMini(fig)}});
    svg.addEventListener('pointermove',e=>{if(on){m.drag(MV[key],pt(e),'move');drawMini(fig)}});
    const end=()=>{if(on){on=false;m.drag(MV[key],{},'end');drawMini(fig)}};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end)}
  drawMini(fig)}}
let miniNar=innerWidth<700;window.addEventListener('resize',()=>{const n=innerWidth<700;if(n!==miniNar){miniNar=n;view.querySelectorAll('figure.mini').forEach(drawMini)}});
/* Shareable setups: ?set=key:value,key:value restores the main figure's sliders */
const shareRead=t=>{try{const q=new URLSearchParams(location.search).get('set');if(!q)return null;const o={};q.split(',').forEach(kv=>{const [k,val]=kv.split(':');const c=t.c.find(x=>x.id===k);if(!c||val===undefined)return;
  if(c.opts){const op=c.opts.find(x=>String(x[0])===val);if(op)o[k]=op[0]}else{const n=parseFloat(val);if(isFinite(n))o[k]=Math.max(c.min,Math.min(c.max,n))}});return Object.keys(o).length?o:null}catch(e){return null}};
const shareURL=t=>{const v=vals(t),q=t.c.map(c=>c.id+':'+(c.opts?v[c.id]:+(+v[c.id]).toPrecision(6))).join(',');
  return PM?location.origin+location.pathname+'?set='+encodeURIComponent(q).replace(/%3A/g,':').replace(/%2C/g,','):location.origin+location.pathname+'?set='+encodeURIComponent(q).replace(/%3A/g,':').replace(/%2C/g,',')+'#'+t.id};
let shared=null;
let rsT=null,rsOn=null;
function secHead(el){const h=el&&el.querySelector('h2');return h?[...h.childNodes].filter(n=>!(n.classList&&n.classList.contains('n'))).map(n=>n.textContent).join('').trim():''}
function resumeWire(t){const p=P(t.id);if(rsOn)removeEventListener('scroll',rsOn);
  const at=p.at&&document.getElementById(p.at);if(at&&p.at!=='s0'&&(!location.hash||location.hash==='#'+t.id)&&!shared){const h=secHead(at);if(h){const d=document.createElement('div');d.className='resume';d.setAttribute('role','region');d.setAttribute('aria-label','Resume reading');
    d.innerHTML=`<span>You were reading this chapter.</span><button class="btn pri" type="button">Continue at ${esc(h)} →</button><button class="btn rsx" type="button">Start from the top</button>`;
    const s0=document.getElementById('s0');s0.parentNode.insertBefore(d,s0);
    d.querySelector('.pri').addEventListener('click',()=>{d.remove();const el=document.getElementById(p.at);if(el){el.scrollIntoView({behavior:'smooth',block:'start'});const h2=el.querySelector('h2');if(h2){h2.tabIndex=-1;setTimeout(()=>h2.focus({preventScroll:true}),400)}}});
    d.querySelector('.rsx').addEventListener('click',()=>d.remove())}}
  rsOn=()=>{clearTimeout(rsT);rsT=setTimeout(()=>{if(cur!==t)return;const y=innerHeight*0.35,ss=[...document.querySelectorAll('.rd section.s[id]')].filter(el=>el.offsetParent!==null);let best=null;for(const el of ss){if(el.getBoundingClientRect().top<y)best=el;else break}
    if(best&&best.id!==p.at){p.at=best.id;p.atH=secHead(best);save()}},350)};addEventListener('scroll',rsOn,{passive:true})}
function showTopic(t){
  shared=shareRead(t);if(shared){Object.assign(vals(t),shared);save()}
  cur=t;tw=null;active=-1;liveK=null;snaps={};const p=P(t.id),C=FB.CH[t.id]||{ch:[],ex:[],hook:''},D=(FB.DEEP&&FB.DEEP[t.id])||null;S.last=t.id;save();
  // sections: chapter text, with deep additions merged and extra sections inserted
  let secs=C.ch.map((s,j)=>Object.assign({},s,D&&D.sec&&D.sec[j]||{},{mini:((FB.MINI||{})[t.id]||[]).filter(m=>m.after===j)}));if(FB.linkRefs)secs.forEach(s=>{s.b=FB.linkRefs(s.b,t.id,L)});
  if(D&&D.add)[...D.add].sort((a,b)=>b.after-a.after).forEach(a=>secs.splice(a.after+1,0,Object.assign({set:{}},a,{mini:((FB.MINI||{})[t.id]||[]).filter(m=>m.after==='+'+a.after)})));
  const exs=D&&D.ex?D.ex:C.ex;
  steps=[{set:{}},...secs,...exs.map(e=>({set:e.set||{}}))];
  const i=PATH.indexOf(t.id),pv=T[PATH[i-1]],nx=T[PATH[i+1]],subj=SUBJ.find(s=>s.t.some(y=>y[0]===t.id)),num=subj.t.findIndex(y=>y[0]===t.id)+1;
  const nS=secs.length,sMis=nS+1,sLim=D&&D.lim?nS+2:0,b=sLim?1:0,sEx=nS+2+b,sTry=nS+3+b,sPr=nS+4+b,sSum=nS+5+b;
  const mins=Math.max(15,Math.round(nS*3.5+exs.length*5+(D?20:12)));
  const pnHTML=`<div class="pn">${pv?`<a href="${L(pv.id)}"><small>← Previous</small>${pv.t}</a>`:'<span></span>'}${nx?`<a href="${L(nx.id)}" style="text-align:right"><small>Next →</small>${nx.t}</a>`:`<a href="${L('review')}" style="text-align:right"><small>Next →</small>Review</a>`}</div>`;
  const pncHTML=`<p class="pnc">${pv?`<a href="${L(pv.id)}">← ${pv.t}</a>`:''}${pv?'<span aria-hidden="true"> · </span>':''}<a href="${nx?L(nx.id):L('review')}">${nx?nx.t:'Review'} →</a></p>`;
  let k=1;const RL=(window.FB_REL||{})[t.id];
  view.innerHTML=`<article class="rd">
  <header class="ch"><nav class="crumbs" aria-label="Breadcrumb"><a href="${L('home')}">FreeBody</a> › <a href="${L(SLUG[subj.k])}">${subj.k==='vib'?'Mechanical Vibrations':subj.n}</a> › <span aria-current="page">${t.t}</span></nav><h1>${t.t}</h1><p class="sub">${D&&D.sub||t.lede}</p>
   <div class="meta">${subj.n} · ${CODE(t.id)} · about ${mins} minutes${RL&&RL.pre.length?` · Builds on: ${RL.pre.filter(x=>T[x]).map(x=>`<a href="${L(x)}">${T[x].t}</a>`).join(', ')}`:pv?` · Before this: <a href="${L(pv.id)}">${pv.t}</a>`:' · No prerequisites: a good place to start'}</div>${KT(t.id)}${pncHTML}
   <details class="toc"${innerWidth>=900?' open':''}><summary><b>On this page</b></summary><ol start="0"><li class="novice"><a href="#s0">Try this first</a></li>${secs.map((s,j)=>`<li><a href="#s${j+1}">${s.h}</a></li>`).join('')}<li><a href="#s${sMis}">Watch out for</a></li>${sLim?`<li><a href="#s${sLim}">Where it breaks down</a></li>`:''}<li><a href="#s${sEx}">Worked examples</a></li><li><a href="#s${sTry}">Try it yourself</a></li><li><a href="#s${sPr}">Problems</a></li><li><a href="#s${sSum}">Summary &amp; review</a></li></ol></details>
  </header>
  <div class="expert keyb" style="font-weight:400"><b style="display:block;margin-bottom:4px">Refresher: the chapter in brief</b>${D&&D.sum?`<ul style="margin:0;padding-left:20px">${D.sum.map(x=>`<li>${x}</li>`).join('')}</ul>`:t.eq}${D&&D.lim?`<p style="margin:8px 0 0"><b>Holds only if you remember:</b> ${D.lim.map(c=>c.b.replace(/\.$/,'')).join(' · ')}.</p>`:''}<p style="margin:8px 0 0"><a href="#s${sEx}">Jump to the examples</a> · <a href="#s${sPr}">Jump to the problems</a></p></div>
  <section class="s novice" id="s0"><h2><span class="n">0</span>Try this first</h2><p>${C.hook}</p>
   <div class="box" id="pred"><h3>Predict before you read</h3><p class="small" style="margin-bottom:8px">Commit to a guess. Wrestling with a question before the explanation makes the explanation stick better, even when the guess is wrong.</p><p class="qq">${t.predict.q}</p><div class="opts">${t.predict.o.map((o,j)=>`<button class="opt" data-i="${j}" type="button">${o}</button>`).join('')}</div><div class="fbx"></div></div>${((FB.MINI||{})[t.id]||[]).filter(m=>m.after===-1).map(miniHTML).join('')}${storyHTML(t.id)}</section>
  ${secs.map((s,j)=>`<section class="s" id="s${j+1}" data-k="${k}"><h2><span class="n">${j+1}</span>${s.h}</h2>${(s.co||[]).length?`<aside class="snotes">${s.co.map(coHTML).join('')}</aside>`:''}<div class="sbody novice">${s.b}${s.x?`<div class="xtra">${s.x}</div>`:''}</div>${s.fig===false?'':`<div class="slot wide" data-s="${k}"></div>`}${(k++,'')}${s.eq?`<div class="eqb">\\[${s.eq}\\]</div>`:''}${s.key?`<p class="keyb">${s.key}</p>`:''}${miniBlock(s.mini,t.id)}${s.lad?`<p class="small novice" style="margin-top:6px">Step through the reasoning. Before each explanation, pick the idea you think the step uses.</p>${ladHTML(s.lad)}`:''}${(s.co||[]).length?`<div class="inotes">${s.co.map(coHTML).join('')}</div>`:''}${s.task?`<p class="task">${s.task}</p>`:''}${everyHTML(t.id,j)}</section>`).join('')}
  <section class="s" id="s${sMis}"><h2><span class="n">${sMis}</span>Watch out for</h2>${t.mis.map(m=>coHTML({k:'warn',b:'Common mistake',p:m})).join('')}</section>
  ${sLim?`<section class="s" id="s${sLim}"><h2><span class="n">${sLim}</span>Where it breaks down</h2><p>Every result in this chapter rests on assumptions. Knowing when they fail is what separates using a formula from understanding it.</p>${D.lim.map(c=>coHTML({k:'stop',b:c.b,p:c.p})).join('')}</section>`:''}
  <section class="s" id="s${sEx}"><h2><span class="n">${sEx}</span>Worked examples</h2>${D&&D.ex?`<p class="novice">The first example is fully worked: answer the "why" at each step. The second leaves one step for you; the third leaves most of it, and how much help it gives depends on how the second went.</p>${exs.map((e,j)=>`<div data-k="${k}">${deepExHTML(e,j,e.set?k:-1)}</div>${(k++,'')}`).join('')}`:`<p class="novice">The first example is worked one step at a time. For the others, try the whole problem before looking.</p>${exs.map((e,j)=>`<div data-k="${k}">${exCard2(e,j,k++,exs.length)}</div>`).join('')}`}</section>
  <section class="s" id="s${sTry}" data-x="1"><h2><span class="n">${sTry}</span>Try it yourself</h2><p>The figure is yours now. Change anything and watch what responds.</p><div class="slot wide" data-s="try"></div><div class="ctls" id="ctls"></div>${shared?`<p class="shared small">You opened a shared setup. Change anything you like; “Reset values” goes back to the defaults.</p>`:''}<div class="row"><button class="btn reset" type="button">Reset values</button><button class="btn share" type="button">Copy a link to this setup</button><button class="btn fsbtn fsmain" type="button">Present full screen</button><span class="small shmsg" aria-live="polite"></span></div>${t.try?t.try.map(x=>`<p class="task">${x}</p>`).join(''):''}</section>
  <section class="s" id="s${sPr}"><h2><span class="n">${sPr}</span>Problems</h2><p>${D&&D.exam?`Ten problems with fresh numbers every time: three core, five at exam level, and two from earlier chapters, all mixed together.`:'Five questions with fresh numbers: three from this chapter and two from earlier chapters, mixed in.'} Mixing kinds is harder than doing ten of the same, and that's why it works: you practise recognising which idea a problem needs. Rate how sure you are before you check.</p><div class="box" id="practice"><div class="quiz"><div class="row"><button class="btn pri startq" type="button">Start the problems</button></div></div></div></section>
  <section class="s" id="s${sSum}"><h2><span class="n">${sSum}</span>Summary &amp; review</h2>
   <div class="keyb" style="font-weight:400"><b style="display:block;margin-bottom:4px">Cheat sheet</b>${D&&D.sum?`<ul style="margin:0 0 6px;padding-left:20px">${D.sum.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${t.eq}</div>
   <div id="reflect"><h3 style="font-size:19px;margin:18px 0 4px">Explain it in your own words</h3><p class="small">Writing an explanation, rather than rereading one, is one of the strongest ways to make it stick. Notes stay in this browser.</p>${t.reflect.map((r,j)=>`<label class="rf"><span>${r}</span><textarea id="rf${j}" rows="3" placeholder="A few sentences…">${esc(S.refl[t.id+j]||'')}</textarea></label>`).join('')}<p class="small saved" aria-live="polite"></p></div>
   ${RL?`<div class="relx">${LEADS(t.id).length?`<div><h3>Where this leads</h3><p>${LEADS(t.id).map(x=>`<a href="${L(x)}">${T[x].t}</a>`).join(' · ')}</p></div>`:''}${MORE(t.id,subj,pv,nx)}<div><h3>Further reading</h3><ul>${RL.read.map(([a,b,c])=>`<li>${a}, <i>${b}</i>: ${c}.</li>`).join('')}</ul></div></div>`:''}
   ${FBK(t.t)?`<div class="chfb"><b>How was this chapter?</b><p>A confusing step, a mistake, or an idea for a better figure? Two minutes of feedback makes it better for the next student.</p><a class="btn" href="${esc(FBK(t.t))}" target="_blank" rel="noopener">Give feedback on this chapter ↗</a></div>`:''}
   ${coHTML({k:'tip',b:'Come back to this',p:`Memory fades fastest in the first few days. Finish the problems and this chapter is scheduled for review: tomorrow if you missed something, then at growing gaps. The <a href="${L('review')}">Review page</a> keeps track.`})}
   ${pnHTML}
  </section></article>`;
  {const ol=view.querySelector('.toc ol');if(ol){const sd=document.createElement('nav');sd.className='sidetoc';sd.setAttribute('aria-label','Chapter outline');sd.innerHTML='<b>'+t.t+'</b>';sd.appendChild(ol.cloneNode(true));view.querySelector('article.rd').prepend(sd)}}
  if(PM)view.querySelectorAll('a[href^="#"]').forEach(x=>x.setAttribute('href',L(t.id)+x.getAttribute('href')));
  if(D&&D.ex)exs.forEach((e,j)=>fillEx(view.querySelector('#ex'+j),e,j));
  wireStory(view);if(FB.DFB_MOUNT)try{FB.DFB_MOUNT(view,t.id)}catch(e){console.error(e)}if(FB.LAB_MOUNT)try{FB.LAB_MOUNT(view,t.id);FB.HEAR_MOUNT(view,t.id)}catch(e){console.error(e)}
  view.querySelectorAll('details.every').forEach(d=>{d.querySelector('summary').addEventListener('click',e=>{if(!STW.matches||typeof HTMLDialogElement==='undefined')return;e.preventDefault();openStory(d)});d.addEventListener('toggle',()=>{if(d.open)everyCount(d)})});placeStory();
  math(view);
  const fh=t.fig(),has3=fh.includes('f3d');live=document.createElement('div');live.className='livefig';live.innerHTML=`${has3?'<div class="fbar"><button class="pill3" type="button"></button></div>':''}<div class="figs">${fh}</div><div class="ro" id="ro" aria-live="polite"></div>`;
  const art=view.querySelector('.rd'),set3=on=>{S.show3d=on;save();art.classList.toggle('hide3d',!on);view.querySelectorAll('.slot').forEach(x=>x.style.minHeight='');const bt=live.querySelector('.pill3');if(bt)bt.textContent=on?'Hide the 3D view':'Show the 3D view';refresh()};if(has3){set3(!!S.show3d);live.querySelector('.pill3').addEventListener('click',()=>set3(!S.show3d))}
  const s1=view.querySelector('.slot[data-s]:not([data-s="try"])')||view.querySelector('.slot[data-s="try"]');s1.appendChild(live);liveK=s1.dataset.s==='try'?'try':+s1.dataset.s;
  const v=vals(t);$('#ctls').innerHTML=t.c.map(c=>ctl(c,v[c.id])).join('');if(!reduce)$('#ctls').querySelectorAll('input[type=range]').forEach(i=>playBtn(i,x=>FB.setVal(i.id,x),b=>{i.closest('label').classList.add('haspl');i.before(b)}));
  wire(t,p);wireWhy(view);wireLV();wireMinis();
  try{t.init&&t.init()}catch(e){console.error(e)}
  const saved={...v};
  const keys=[...view.querySelectorAll('.slot[data-s]')].map(s=>s.dataset.s);
  keys.forEach(kk=>{if(kk==='try')Object.assign(v,saved);else Object.assign(v,stepTarget(+kk));draw();snaps[kk]=snapHTML(kk)});
  keys.forEach(kk=>{if(kk!==String(liveK)){const sl=view.querySelector(`.slot[data-s="${kk}"]`);sl.innerHTML=snaps[kk]}});
  Object.assign(v,stepTarget(liveK==='try'?0:liveK));draw();obs.observe(live);
  view.querySelectorAll('.slot').forEach(sl=>sl.addEventListener('click',e=>{if(!e.target.closest('.snapc'))return;const kk=sl.dataset.s;kk==='try'?goTry():goK(+kk)}));
  view.querySelectorAll('.slot').forEach(sl=>sl.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.snapc')){e.preventDefault();const kk=sl.dataset.s;kk==='try'?goTry():goK(+kk)}}));
  io=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;if(el.dataset.x)goTry();else if(view.querySelector(`.slot[data-s="${el.dataset.k}"]`))goK(+el.dataset.k)})},{rootMargin:'-40% 0px -45% 0px'});
  view.querySelectorAll('[data-k],[data-x]').forEach(el=>io.observe(el));
  setMode(S.mode||'new');updLV();resumeWire(t);
  const hm=(location.hash||'').match(/^#(s\d+|ex\d+)$/);
  if(hm){const el=document.getElementById(hm[1]);if(el)setTimeout(()=>{el.scrollIntoView();const kk=el.closest('[data-k]')||el.querySelector('[data-k]');if(el.dataset.x)goTry();else if(kk&&view.querySelector(`.slot[data-s="${kk.dataset.k}"]`))goK(+kk.dataset.k)},60)}
  if(shared){const el=view.querySelector('[data-x]'),sh=shared,apply=()=>{if(cur!==t)return;tw=null;Object.assign(vals(t),sh);active=-1;goTry();syncAll()};setTimeout(()=>{el.scrollIntoView({block:'start'});apply()},80);setTimeout(apply,450)}
  if(p.want==='practice'){delete p.want;save();setTimeout(()=>$('#practice')?.scrollIntoView({behavior:reduce?'auto':'smooth'}),50)}
}
function goK(k){if(!cur||k===active&&liveK===k)return;active=k;placeLive(k);tweenTo(stepTarget(k));
  if(k>=steps.length-2&&!P(cur.id).les){P(cur.id).les=1;save()}}
function goTry(){if(!cur)return;active=-2;tw=null;placeLive('try');syncAll();refresh();const p=P(cur.id);if(!p.les){p.les=1;save()}}
function activate(k){goK(k)}
function wire(t,p){
  const pr=$('#pred'),q=t.predict;
  pr.querySelector('.opts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const i=+b.dataset.i;
    pr.querySelectorAll('.opt').forEach((x,j)=>{x.disabled=true;if(j===q.a){x.classList.add('good');tagOpt(x,j===i?'Your choice · Correct':'Correct')}else if(j===i){x.classList.add('bad');tagOpt(x,'Your choice')}});
    const dq=i!==q.a&&q.diag&&q.diag[i],dg=dq?`<div class="co warn" style="margin:8px 0">${ICO.warn}<div><b>Test that idea</b><p>${dq.t||dq}</p>${dq.set?`<div class="row">${dq.set.map((x,k)=>`<button class="btn dset" type="button" data-k="${k}">${x.l}</button>`).join('')}</div>`:''}</div></div>`:'';
    pr.querySelector('.fbx').innerHTML=`<div class="fb ${i===q.a?'good':'bad'}"><b>${i===q.a?'Good instinct.':'Not quite, and that’s useful.'}</b>${dg} ${q.why}</div>`;math(pr);P(t.id).pred=1;save();view.querySelectorAll('figure.mini').forEach(drawMini);
    if(dq&&dq.set)pr.querySelectorAll('.dset').forEach(bt=>bt.addEventListener('click',()=>{const x=dq.set[+bt.dataset.k];Object.entries(x.v).forEach(([k,v])=>FB.setVal(k,v));pr.querySelectorAll('.dset').forEach(y=>y.setAttribute('aria-pressed',String(y===bt)));const ro=$('#ro');if(ro){const r=ro.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)ro.scrollIntoView({behavior:'smooth',block:'center'})}}))});
  const lbl=(n,m)=>m<n?(m===n-1?'Show the answer':'Show the next step'):'All steps shown';
  view.querySelectorAll('.exx').forEach(ex=>{const ol=ex.querySelector('.steps');if(!ol)return;const li=ol.children,n=li.length;
    const rv=ex.querySelector('.reveal');if(rv)rv.addEventListener('click',()=>{const m=+ol.dataset.n;if(m<n){li[m].hidden=false;ol.dataset.n=m+1}const mm=+ol.dataset.n;rv.textContent=lbl(n,mm);rv.disabled=mm>=n;rv.classList.toggle('pri',mm<n)});
    const h=ex.querySelector('.hint'),so=ex.querySelector('.sol');
    if(h)h.addEventListener('click',()=>{li[0].hidden=false;ol.dataset.n=Math.max(1,+ol.dataset.n);h.disabled=true});
    if(so)so.addEventListener('click',()=>{[...li].forEach(x=>x.hidden=false);ol.dataset.n=n;so.disabled=true;if(h)h.disabled=true})});
  const tr=view.querySelector('[data-x]');
  tr.addEventListener('input',e=>{const el=e.target,id=el.id.replace(/^n-/,''),c=t.c.find(x=>x.id===id);if(!c)return;tw=null;if(liveK!=='try')goTry();let val=el.value;if(!c.opts){val=parseFloat(val);if(!isFinite(val))return;val=Math.max(c.min,Math.min(c.max,val))}vals(t)[id]=val;if(!c.opts){const o=el.id.startsWith('n-')?document.getElementById(id):document.getElementById('n-'+id);if(o&&o!==el)o.value=val}if(!p.exp){p.exp=1}save();refresh()});
  tr.addEventListener('change',e=>{const el=e.target;if(el.id&&el.id.startsWith('n-'))syncAll()});
  tr.querySelector('.reset').addEventListener('click',()=>{tw=null;S.v[t.id]={};save();syncAll();refresh()});
  tr.querySelector('.share').addEventListener('click',()=>{const u=shareURL(t),m=tr.querySelector('.shmsg'),done=ok=>{m.innerHTML=ok?'Link copied. Paste it anywhere: it opens this chapter with these exact settings.':`Copy this link: <input class="shurl" readonly value="${esc(u)}" style="width:100%;margin-top:4px">`;if(!ok){const i=m.querySelector('input');i.focus();i.select()}};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(()=>done(true),()=>done(false));else done(false)});
  const box=$('#practice .quiz');
  const D=FB.DEEP&&FB.DEEP[t.id];
  const start=()=>{const own=[...shuffle(t.quiz).slice(0,3).map(g=>prepQ(g(),t.id)),...(D&&D.exam?shuffle(D.exam).slice(0,5).map(g=>{const q=prepQ(g(),t.id);q.lvl='exam';return q}):[])];
    const idx=PATH.indexOf(t.id),pool=(idx>=2?PATH.slice(0,idx):PATH.filter(x=>x!==t.id));
    const mix=shuffle(pool).slice(0,2).map(id=>{const q=prepQ(FB.pick(T[id].quiz)(),id);q.from=CODE(id)+" "+T[id].t;return q});
    const qs=shuffle([...own,...mix]);
    runQuiz(box,qs,{onDone:res=>{const mine=res.filter(r=>!r.q.from),n=mine.filter(r=>r.ok).length,all=n===mine.length,tot=res.filter(r=>r.ok).length;p.att++;p.best=Math.max(p.best,n/mine.length);p.box=all?Math.min(p.box+1,5):1;p.due=inDays(IV[p.box]);
    res.filter(r=>r.q.from&&!r.ok).forEach(r=>{const pp=P(r.q.topic);pp.box=1;pp.due=inDays(1)});save();
    box.innerHTML=`<div class="score"><b>${tot} / ${res.length}</b><span>${n} of ${mine.length} from this chapter</span></div><p>${all?`This chapter comes back for review in ${IV[p.box]} day${IV[p.box]>1?'s':''}. Each clean review pushes the next one further out.`:'This chapter comes back for review tomorrow: short gaps first, then longer ones.'}${res.some(r=>r.q.from&&!r.ok)?' The earlier chapters you missed are scheduled for tomorrow too.':''}</p><div class="row"><button class="btn again" type="button">Another set</button></div>`;box.querySelector('.again').addEventListener('click',start)}})};
  box.querySelector('.startq').addEventListener('click',start);
  $('#reflect').addEventListener('input',e=>{const ta=e.target.closest('textarea');if(!ta)return;S.refl[t.id+ta.id.slice(2)]=ta.value;save();$('#reflect .saved').textContent='Saved in this browser.'});
}

/* ---------- quiz engine ---------- */
const parseNum=s=>parseFloat(String(s).replace(/[−–]/g,'-').replace(/,/g,'').replace(/\s/g,''));
const prepQ=(q,topic)=>{q.topic=topic;if(q.type==='mc')q.oo=shuffle(q.o.map((t,j)=>({t,c:j===q.a,j})));return q};
/* Mistake-specific feedback for numeric answers. q.mis lists [value, message] for typical slips, computed from the same numbers as the answer;
   a slip is recognised within the marking tolerance (at least 3%) and never when it would also match the right answer. Then three general checks. */
function slipOf(q,n){const A=q.ans,tol=Math.max(q.tol??0.02,0.03),near=(x,y)=>Math.abs(x-y)<=Math.max(tol*Math.abs(y),1e-6);
  for(const m of (q.mis||[]))if(isFinite(m[0])&&near(n,m[0])&&!near(m[0],A))return m[1];
  if(Math.abs(A)>1e-9){if(near(n,-A))return 'Right size, wrong sign. Check which direction you took as positive, and whether the quantity is in tension or compression, up or down.';
   for(const [f,w] of [[1e3,'1,000'],[1e-3,'1,000'],[1e6,'a million'],[1e-6,'a million']])if(near(n,A*f))return `Your answer is ${w} times ${f>1?'too large':'too small'}: almost certainly a units slip. Check mm against m, kN against N, MPa against Pa (N/mm² = MPa), and the unit asked for.`;
   if(q.unit==='°'&&near(n,A*Math.PI/180))return 'That is the right angle in radians. The question asks for degrees: multiply by 180/π.';
   if(q.unit==='rad'&&near(n,A*180/Math.PI))return 'That is the right angle in degrees. The question asks for radians: multiply by π/180.'}
  return ''}
function runQuiz(el,qs,opt){let i=0;const res=[];
  const show=()=>{const q=qs[i];let sel=null,conf=null;
    el.innerHTML=`<div class="qhead"><span>Question ${i+1} of ${qs.length}</span>${opt.mixed?`<span class="pill tag" hidden>${CODE(q.topic)} · ${T[q.topic].t}</span>`:q.from?`<span class="itag">from: ${q.from}</span>`:q.lvl==='exam'?'<span class="itag" style="color:var(--red)">exam level</span>':''}</div><p class="qq">${q.q}</p>${q.type==='mc'?`<div class="opts">${q.oo.map((o,j)=>`<button class="opt" data-j="${j}" aria-pressed="false" type="button">${o.t}</button>`).join('')}</div>`:`<div class="numrow"><input class="ans" inputmode="decimal" autocomplete="off" aria-label="Your answer" placeholder="Your answer"><span class="u">${q.unit||''}</span></div>`}<div class="conf"><span class="small">How sure are you?</span><div class="chips">${[['g','Guessing'],['u','Fairly sure'],['s','Certain']].map(([k,t])=>`<button class="chip" data-c="${k}" aria-pressed="false" type="button">${t}</button>`).join('')}</div></div><div class="row"><button class="btn pri chk" disabled type="button">Check</button></div><div class="fbx"></div>`;
    math(el);
    const chk=el.querySelector('.chk'),upd=()=>{chk.disabled=!(sel!==null&&sel!==''&&conf)};
    if(q.type==='mc')el.querySelector('.opts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;sel=+b.dataset.j;el.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));upd()});
    else{const a=el.querySelector('.ans');a.addEventListener('input',()=>{sel=a.value.trim();upd()});a.addEventListener('keydown',e=>{if(e.key==='Enter'&&!chk.disabled)chk.click()})}
    el.querySelector('.chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b||b.disabled)return;conf=b.dataset.c;el.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));upd()});
    chk.addEventListener('click',()=>{let ok;
      if(q.type==='mc'){ok=q.oo[sel].c;el.querySelectorAll('.opt').forEach((x,j)=>{x.disabled=true;if(q.oo[j].c){x.classList.add('good');tagOpt(x,j===sel?'Your choice · Correct':'Correct')}else if(j===sel){x.classList.add('bad');tagOpt(x,'Your choice')}})}
      else{const n=parseNum(sel),tol=q.tol??0.02;ok=isFinite(n)&&(tol===0?Math.abs(n-q.ans)<1e-6:Math.abs(n-q.ans)<=Math.max(tol*Math.abs(q.ans),1e-6));el.querySelector('.ans').disabled=true;if(!ok&&isFinite(n))q._slip=slipOf(q,n)}
      el.querySelectorAll('.chip').forEach(x=>{x.disabled=true});chk.parentElement.remove();
      S.cal[conf][0]+=ok?1:0;S.cal[conf][1]++;save();res.push({q,ok,conf});
      const cal=!ok&&conf==='s'?'<p class="small cal">You were certain but wrong. These are the most valuable mistakes, so this one will come back sooner.</p>':ok&&conf==='g'?'<p class="small cal">A lucky guess, or a hidden strength? It will come back to check.</p>':'';
      const tag=el.querySelector('.tag');if(tag)tag.hidden=false;
      const wm=ok?'':q.type==='mc'?(q.diag&&q.diag[q.oo[sel].j]):q._slip,dg=wm?`<div class="co warn" style="margin:8px 0">${ICO.warn}<div><b>What went wrong</b><p>${wm}</p></div></div>`:'';
      el.querySelector('.fbx').innerHTML=`<div class="fb ${ok?'good':'bad'}"><b>${ok?'Correct.':'Not this time.'}</b>${dg}${q.type==='num'?` Answer: ${fmt(q.ans,4)} ${q.unit||''}.`:''} ${q.why}${cal}</div><div class="row"><button class="btn pri nx" type="button">${i<qs.length-1?'Next question →':'See results'}</button></div>`;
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
const DEMOS=[['moments','balance','Balance a lever','Drag the 40 N weight along the bar until it sits level.','Lever'],['buckling','ends','Buckle a column','Change how the ends are held and compare the loads they can carry.','Buckling'],['modes','touch','Play a harmonic','Touch the string at different points and see which notes survive.','Harmonics']];
const AROUND=[['truss','rigid','Why are bridges built from triangles?'],['fbd','climb','Why does a ladder slip as you climb it?'],['thermal','rails','Why do railway tracks need gaps?'],['torsion','profile','Why are drive shafts hollow?'],['thin','water','Why are pressure tests done with water, not air?'],['unbalance','orbit','Why does a washing machine walk across the floor?'],['forced','tune','Why are soldiers told to break step on bridges?'],['absorber','still','How can a small mass stop a big machine shaking?']];
function thumb(c,id){const m=(FB.MINI[c]||[]).find(x=>x.id===id);if(!m)return '';const v=Object.fromEntries((m.c||[]).map(k=>[k.k,k.v])),H=(m.h||[320,420])[1];let o;try{o=m.draw({v,W:460,H,nar:true,pred:true})||{}}catch(e){o={svg:''}}return `<svg viewBox="0 0 460 ${Math.min(H,300)}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${o.svg||''}</svg>`}
function showDemo(i){const box=view.querySelector('.demo');if(!box)return;const [c,id,,say]=DEMOS[i],m=FB.MINI[c].find(x=>x.id===id);box.querySelectorAll('[role=tab]').forEach((b,j)=>{b.setAttribute('aria-selected',String(j===i));b.tabIndex=j===i?0:-1});
  const w=box.querySelector('.dfig');w.innerHTML=miniHTML(m);const fig=w.querySelector('figure');fig.classList.remove('wide');fig.dataset.c=c;fig.dataset.key='home:'+c+':'+id;fig.dataset.free='1';fig.dataset.nar='1';fig.querySelectorAll('figcaption,.mgate').forEach(e=>e.remove());
  box.querySelector('.dsay').textContent=say;box.querySelector('.dgo').setAttribute('href',L(c));box.querySelector('.dgo').textContent='Open “'+T[c].t+'” →';wireMini(fig);box.style.minHeight='';const hh=box.getBoundingClientRect().height;box._mh=Math.max(box._mh||0,hh);box.style.minHeight=box._mh+'px'}
const SUBP={mechanics:'em',strength:'som',vibrations:'vib'},SLUG={em:'mechanics',som:'strength',vib:'vibrations'};
const SUBINFO=FB.SUBINFO;
const KT=id=>{const x=((FB.SEO||{}).ch||{})[id];return x&&x.terms?`<p class="meta kt">Key terms: ${x.terms.map(esc).join(' · ')}</p>`:''};
const MORE=(id,sj,pv,nx)=>{const R=(window.FB_REL||{})[id]||{},ld=LEADS(id),all=sj.t.map(x=>x[0]).filter(x=>x&&T[x]),sib=all.filter(x=>x!==id&&x!==(pv&&pv.id)&&x!==(nx&&nx.id)&&!ld.includes(x)&&!(R.pre||[]).includes(x)).slice(0,4);return `<div><h3>More in ${sj.n}</h3><p>${sib.map(x=>`<a href="${L(x)}">${T[x].t}</a>`).join(' · ')}${sib.length?' · ':''}<a href="${L(SLUG[sj.k])}">all ${all.length} chapters</a></p></div>`};
const LEADS=id=>{const R=window.FB_REL||{},n=((R[id]||{}).next||[]).filter(x=>T[x]),rv=Object.keys(R).filter(x=>x!==id&&T[x]&&(R[x].pre||[]).includes(id)&&!n.includes(x));return [...n,...rv]};
function labelFigs(){if(!cur)return;view.querySelectorAll('svg[role=img][aria-label="interactive figure"]').forEach((s,i)=>{const f=s.closest('.fig'),pr=f&&f.previousElementSibling,ft=pr&&pr.classList.contains('ft')?pr.textContent.trim():'',cap=f&&f.parentElement&&f.parentElement.querySelector('p.cap');
  s.setAttribute('aria-label',cur.t+': '+(ft?ft.toLowerCase()+' (live figure)':'live figure')+'. Values are listed in the readout.');if(cap){if(!cap.id)cap.id='cap-'+cur.id+'-'+i;s.setAttribute('aria-describedby',cap.id)}})}
function mountDemo(box,c,id,say,anim){const m=(FB.MINI[c]||[]).find(x=>x.id===id);if(!m)return;const w=box.querySelector('.dfig');w.innerHTML=miniHTML(m);const fig=w.querySelector('figure');fig.classList.remove('wide');fig.dataset.c=c;fig.dataset.key='page:'+c+':'+id;fig.dataset.free='1';fig.dataset.nar='1';fig.querySelectorAll('figcaption,.mgate').forEach(e=>e.remove());
  const sy=box.querySelector('.dsay');if(sy)sy.textContent=say;const go=box.querySelector('.dgo');if(go){go.setAttribute('href',L(c));go.textContent='Open “'+T[c].t+'” →'}wireMini(fig);if(anim&&anim.init){Object.assign(MV[fig.dataset.key],anim.init);drawMini(fig)}
  if(anim&&anim.dps&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let last=0;const st=ts=>{if(!fig.isConnected)return;const v=MV[fig.dataset.key];if(v&&last){v[anim.k]=((v[anim.k]||0)+anim.dps*(ts-last)/1000)%360;drawMini(fig)}last=ts;requestAnimationFrame(st)};requestAnimationFrame(st)}}
function showSubject(slug){cur=null;tw=null;const SO=((FB.SEO||{}).sub||{})[slug]||{},k=SUBP[slug],S=SUBJ.find(x=>x.k===k),I=SUBINFO[k],ids=S.t.filter(t=>t[0]&&T[t[0]]).map(t=>t[0]),first=ids.find(id=>!P(id).les)||ids[0],started=ids.filter(touched).length,others=SUBJ.filter(x=>x.k!==k);
  const off=PATH.indexOf(ids[0]);
  view.innerHTML=`<section class="hero2 subhero"><div class="htext"><p class="eyebrow">${S.n} · ${ids.length} free interactive chapters</p><h1 class="big">${SO.h1||I.q}</h1><p class="sans"><b>${I.q}</b> ${I.a}</p><p class="lede">${I.intro}</p>
   <div class="row"><a class="btn pri" href="${L(first)}">${started?'Continue: '+T[first].t:'Start with “'+T[ids[0]].t+'”'} →</a><a class="btn" href="#path">See the ${ids.length} chapters</a></div></div>
   <div class="demo"><p class="dsay"></p><div class="dfig"></div><a class="dgo" href="#"></a></div></section>
  ${SO.over?`<section class="sover"><h2 class="sh">What the course covers</h2><p>${SO.over}</p></section>`:''}
  <section class="around"><h2 class="sh">Where you’ll see it</h2><p class="small">Every question below is answered in a chapter, with a figure you can play with.</p><div class="acards">${I.around.map(([c,id,q])=>T[c]?`<a class="acard" href="${L(c)}"><div class="ath">${thumb(c,id)}</div><b>${q}</b><span>${T[c].t} →</span></a>`:'').join('')}</div></section>
  <section class="able"><h2 class="sh">By the end, you’ll be able to</h2><ul class="ticks">${I.able.map(a=>`<li>${a}</li>`).join('')}</ul></section>
  <section id="path" class="journey"><h2 class="sh">Your path through ${S.n}</h2><ol>${ids.map((id,i)=>`<li class="${status(id)}"><a href="${L(id)}"><em>${CODEH(id)}</em><span><b>${T[id].t}</b><small>${T[id].short}</small></span>${status(id)==='new'?'':`<i class="pill ${status(id)}">${LBL[status(id)]}</i>`}</a></li>`).join('')}</ol></section>
  <section class="leads"><h2 class="sh">Where it leads</h2><p>${I.leads}</p><div class="others">${others.map(o=>`<a class="other" href="${L(SLUG[o.k])}"><small>Also on FreeBody</small><b>${o.n}</b><span>${SUBINFO[o.k].q} →</span></a>`).join('')}</div></section>`;
  view.querySelectorAll('a[href="#path"]').forEach(x=>x.addEventListener('click',e=>{e.preventDefault();view.querySelector('#path').scrollIntoView({behavior:'smooth'})}));
  mountDemo(view.querySelector('.demo'),I.hero[0],I.hero[1],I.hero[2],I.hero[3]);gcCounter()}
function gcCounter(){const el=view.querySelector('.gc');if(!el||!CFG.goatcounter)return;const code=String(CFG.goatcounter).replace(/[^a-z0-9-]/gi,'');if(!code)return;
  const show=n=>{const txt=n.toLocaleString('en-IN'),od=el.querySelector('.odo');od.innerHTML=[...txt].map(ch=>/\d/.test(ch)?`<span class="dg"><span class="st">${'0123456789'.split('').map(d=>`<i>${d}</i>`).join('')}</span></span>`:`<span class="sep">${ch}</span>`).join('');el.setAttribute('aria-label',txt+' visits so far');el.hidden=false;
    const dgs=[...od.querySelectorAll('.st')],digs=[...txt].filter(c=>/\d/.test(c));requestAnimationFrame(()=>requestAnimationFrame(()=>dgs.forEach((s,i)=>{s.style.transitionDelay=(i*90)+'ms';s.style.transform='translateY(-'+(+digs[i])+'em)'})))};
  if(gcCounter.n!==undefined){if(gcCounter.n>0)show(gcCounter.n);return}
  fetch('https://'+code+'.goatcounter.com/counter/TOTAL.json').then(r=>r.ok?r.json():null).then(j=>{const n=j?parseInt(String(j.count).replace(/[^0-9]/g,''),10):0;gcCounter.n=n||0;if(n>0&&el.isConnected)show(n)}).catch(()=>{gcCounter.n=0})}
function showHome(){cur=null;tw=null;
  const started=PATH.filter(touched),resume=S.last&&T[S.last]?S.last:(PATH.find(id=>!P(id).les)||PATH[0]),due=PATH.filter(id=>status(id)==='due').length,nfig=Object.values(FB.MINI||{}).reduce((a,l)=>a+l.length,0);
  let n=0;
  view.innerHTML=`<section class="hero2 home"><div class="htext"><p class="eyebrow">Engineering Mechanics · Strength of Materials · Vibrations</p><h1 class="big"><span class="h1k">Free interactive engineering textbook</span> Mechanics you can see, and remember.</h1><p class="lede">A free, visual textbook: predict, drag and slide your way from the forces on a ladder to the sway of a tall tower.</p></div>
   <div class="demo"><div class="dtabs" role="tablist" aria-label="Try a figure">${DEMOS.map((d,i)=>`<button type="button" role="tab" data-i="${i}"><span class="tl">${d[2]}</span><span class="ts">${d[4]}</span></button>`).join('')}</div><p class="dsay"></p><div class="dfig"></div><a class="dgo" href="#"></a></div>
   <div class="hact"><div class="row"><a class="btn pri" href="${L(resume)}">${started.length?'Continue: '+T[resume].t+(P(resume).at&&P(resume).at!=='s0'&&P(resume).atH?' · '+esc(P(resume).atH):''):'Start with '+CODE(PATH[0])+': '+T[PATH[0]].t} →</a><a class="btn" href="${started.length?L('review'):'#chapters'}">${started.length?(due?`Review (${due} due)`:'Mixed practice'):'See all chapters'}</a></div>
   ${started.length?`<p class="small mine">You have started ${started.length} chapter${started.length>1?'s':''}${due?`, and ${due} ${due>1?'are':'is'} due for review`:''}. Progress is saved in this browser.</p>`:''}</div></section>
  <ul class="facts"><li><b>${PATH.length}</b> chapters</li><li><b>${nfig}</b> interactive figures</li><li>Works on your phone</li><li>Free, no sign-up</li><li class="gc" hidden><span class="odo" aria-hidden="true"></span><span class="gcl">visits so far</span></li></ul>
  <section class="subjs"><h2 class="sh">Three subjects, one story</h2><div class="others three">${SUBJ.map(o=>`<a class="other" href="${L(SLUG[o.k])}"><div class="ath">${thumb(...SUBINFO[o.k].hero)}</div><small>${o.n}</small><b>${SUBINFO[o.k].q}</b><span>${SUBINFO[o.k].a}</span></a>`).join('')}</div></section>
  <section class="around"><h2 class="sh">Mechanics around you</h2><p class="small">Every chapter starts from something you have seen. Pick a question.</p><div class="acards">${AROUND.map(([c,id,q])=>T[c]?`<a class="acard" href="${L(c)}"><div class="ath">${thumb(c,id)}</div><b>${q}</b><span>${T[c].t} →</span></a>`:'').join('')}</div></section>
  <section class="how"><h2 class="sh">How every chapter works</h2><ol class="steps">${STEPS.map(([t,a])=>`<li><b>${t}</b><span>${a}</span></li>`).join('')}</ol><p class="small">These steps come from learning-science research summarised in <i>Make It Stick</i> (Brown, Roediger and McDaniel, 2014). Your progress is stored only in this browser.</p></section>
  <section id="chapters"><h2 class="sh">All chapters</h2><div class="map">${SUBJ.map(s=>`<section><h3><a href="${L(SLUG[s.k])}">${s.n} <span>→</span></a></h3><ol>${s.t.map(([id,t])=>id&&T[id]?`<li><a href="${L(id)}"><em>${CODEH(id)}</em><span><b>${t}</b><small>${T[id].short}</small></span>${status(id)==='new'?'':`<i class="pill ${status(id)}">${LBL[status(id)]}</i>`}</a></li>`:`<li class="soon"><span>${t}</span><i class="pill">soon</i></li>`).join('')}</ol></section>`).join('')}</div></section>
  <section class="about"><h2 class="sh">About FreeBody</h2><p>${ABOUT} It is free, and it is a work in progress. If something is unclear or wrong, or you are using it in a class, I would love to hear from you.</p>${FBK('General')?`<a class="btn" href="${esc(FBK('General'))}" target="_blank" rel="noopener">Send feedback ↗</a>`:''}</section>`;
  const tabs=[...view.querySelectorAll('.demo [role=tab]')];tabs.forEach((b,i)=>{b.addEventListener('click',()=>showDemo(i));b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const j=(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;showDemo(j);tabs[j].focus();e.preventDefault()}})});
  view.querySelectorAll('a[href="#chapters"]').forEach(x=>x.addEventListener('click',e=>{e.preventDefault();view.querySelector('#chapters').scrollIntoView({behavior:'smooth'})}));
  for(let i=DEMOS.length-1;i>=0;i--)showDemo(i);gcCounter();if(FB.HERO)try{FB.HERO(view);FB.LAB_CARD&&FB.LAB_CARD(view)}catch(e){console.warn(e)}obs.observe(view.querySelector('.hero2'))}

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
    while(qs.length<6){if(!order.length)order=shuffle(pool);const id=order.pop(),g=FB.pick(T[id].quiz.concat((FB.DEEP&&FB.DEEP[id]&&FB.DEEP[id].exam)||[]));qs.push(prepQ(g(),id))}
    runQuiz(box,qs,{mixed:1,onDone:res=>{res.forEach(r=>{const p=P(r.q.topic);if(!r.ok){p.box=1;p.due=inDays(1)}else if(!p.due||p.due<=today()){p.box=Math.min(Math.max(p.box,0)+1,5);p.due=inDays(IV[p.box])}});save();renderRail();
      const n=res.filter(r=>r.ok).length;box.innerHTML=`<div class="score"><b>${n} / ${res.length}</b><span>mixed practice</span></div><ul class="dl">${res.map(r=>`<li><a href="${L(r.q.topic)}">${T[r.q.topic].t}</a><span class="${r.ok?'okc':'badc'}">${r.ok?'✓ correct':'✗ back tomorrow'}</span></li>`).join('')}</ul><div class="row"><button class="btn pri again" type="button">Another mixed session</button></div>`;
      box.querySelector('.again').addEventListener('click',()=>showReview())}})})}

/* ---------- routing, layout, loop ---------- */
const obs=new ResizeObserver(()=>{if(cur)refresh();else if(route==='home')drawLoop()});
function setTop(){const h=$('.top').getBoundingClientRect().height;document.documentElement.style.setProperty('--top',h+'px')}
/* Chapter navigation: current section (opens the section list) and back to top. Hidden near the top of the page. */
const CHN=(()=>{const w=document.createElement('div');w.className='chnav';w.innerHTML=`<button class="chsec" type="button" aria-expanded="false" aria-controls="chpop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg><span class="chlab"></span></button><button class="chtop" type="button" aria-label="Back to top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button><div class="chpop" id="chpop" role="dialog" aria-label="Sections in this chapter" hidden></div>`;
  document.body.appendChild(w);const bs=w.querySelector('.chsec'),pop=w.querySelector('.chpop');let curId=null;
  const close=()=>{pop.hidden=true;bs.setAttribute('aria-expanded','false')};
  const open=()=>{const ol=view.querySelector('.rd .toc ol');if(!ol)return;pop.innerHTML='<b>On this page</b><ol>'+[...ol.children].map(li=>{const a=li.querySelector('a'),h=a.getAttribute('href'),id=h.slice(h.lastIndexOf('#')+1),n=(view.querySelector('#'+id+' > h2 .n')||{}).textContent||'';return `<li${li.classList.contains('novice')?' class="novice"':''}><a href="${h}"${id===curId?' class="on" aria-current="true"':''}><span>${n}</span>${a.innerHTML}</a></li>`}).join('')+'</ol>';pop.hidden=false;bs.setAttribute('aria-expanded','true');const on=pop.querySelector('a.on');if(on)on.scrollIntoView({block:'center'});(on||pop.querySelector('a')).focus({preventScroll:true})};
  bs.addEventListener('click',()=>pop.hidden?open():close());
  pop.addEventListener('click',e=>{if(e.target.closest('a'))close()});
  w.querySelector('.chtop').addEventListener('click',()=>{close();window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});const h=view.querySelector('.rd h1');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}});
  document.addEventListener('click',e=>{if(!pop.hidden&&!w.contains(e.target))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden){close();bs.focus()}});
  return {upd(on){const show=!!cur&&window.scrollY>innerHeight*0.9;w.classList.toggle('on',show);if(!show)close();if(!cur)return;curId=on;const sec=on&&view.querySelector('#'+on);const n=sec&&sec.querySelector(':scope>h2 .n'),h2=sec&&sec.querySelector(':scope>h2');
    bs.querySelector('.chlab').innerHTML=h2?`<em>${n?n.textContent:''}</em> ${esc((h2.textContent||'').replace(n?n.textContent:'','').trim())}`:'Sections';bs.setAttribute('aria-label','Sections in this chapter'+(h2?', now reading: '+(h2.textContent||'').replace(n?n.textContent:'','').trim():''))},close}})();
function onScroll(){if(!cur){prog.style.width='0';CHN.upd(null);return}const col=view.querySelector('.rd');if(!col)return;const r=col.getBoundingClientRect(),tot=r.height-innerHeight*0.6,f=Math.max(0,Math.min(1,-r.top/Math.max(tot,1)));prog.style.width=(f*100).toFixed(1)+'%';let on=null;col.querySelectorAll(':scope > section.s').forEach(x=>{if(x.offsetParent&&x.getBoundingClientRect().top<innerHeight*0.35)on=x.id});const sd=col.querySelector('.sidetoc');if(sd&&sd.offsetParent){sd.querySelectorAll('a').forEach(a=>a.classList.toggle('on',!!on&&a.getAttribute('href').endsWith('#'+on)))}CHN.upd(on)}
function go(){const hh=(location.hash||'').slice(1),anc=/^(s|ex)\d+$/.test(hh);if(anc&&cur)return;obs.disconnect();if(io){io.disconnect();io=null}const id=(anc?'':hh)||window.FB_START||'home';route=T[id]?id:id==='review'?'review':SUBP[id]?id:'home';
  if(T[id])showTopic(T[id]);else if(id==='review')showReview();else if(SUBP[id])showSubject(id);else showHome();
  if(!PM)document.title=T[id]?T[id].t+' · FreeBody':id==='review'?'Review · FreeBody':SUBP[id]?SUBJ.find(x=>x.k===SUBP[id]).n+' · FreeBody':'FreeBody: mechanics you can see';
  renderRail();window.scrollTo(0,0);setTop();onScroll()}
window.addEventListener('hashchange',go);
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',setTop);
renderRail();go();
const loop=t=>{
  if(tw&&cur){const k=Math.min(1,(t-tw.t0)/tw.ms),e=k<0.5?4*k*k*k:1-((-2*k+2)**3)/2,v=vals(cur);cur.c.forEach(c=>{if(!c.opts&&tw.tgt[c.id]!==undefined)v[c.id]=k>=1?tw.tgt[c.id]:tw.from[c.id]+(tw.tgt[c.id]-tw.from[c.id])*e});draw();if(k>=1){tw=null;save();syncAll()}}
  const vt=FB.clock.step(t);if(cur&&cur.tick&&!reduce){try{cur.tick(vt)}catch(e){}}
  if(FB.frame3)FB.frame3(reduce?0:t/1000);
  if(!cur&&route==='home'&&LOOP.el&&LOOP.el.isConnected&&!reduce){const a=(90-(t/1000%12)/12*360)*Math.PI/180;LOOP.el.setAttribute('cx',(LOOP.cx+LOOP.R*Math.cos(a)).toFixed(1));LOOP.el.setAttribute('cy',(LOOP.cy-LOOP.R*Math.sin(a)).toFixed(1))}
  requestAnimationFrame(loop)};
requestAnimationFrame(loop);
}
