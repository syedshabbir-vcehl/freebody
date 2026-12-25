/* FreeBody engine: drawing helpers, charts, random problem helpers, topic registry */
window.FB=(()=>{
const $=s=>document.querySelector(s),D2R=Math.PI/180;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=(v,p=3)=>{if(v==null||!isFinite(v))return '—';if(Math.abs(v)<1e-9)return '0';const a=Math.abs(v);if(a>=1e6||a<1e-3)return v.toExponential(2).replace('e+','e').replace('-','−');return String(+v.toPrecision(p)).replace('-','−')};
const n0=v=>Math.round(v).toLocaleString('en-US');
function nice(lo,hi,n){const span=hi-lo,st0=span/n,mag=10**Math.floor(Math.log10(st0)),f=st0/mag,st=(f<1.5?1:f<3?2:f<7?5:10)*mag;const a=Math.floor(lo/st+1e-9)*st,b=Math.ceil(hi/st-1e-9)*st,t=[];for(let v=a;v<=b+st*1e-6;v+=st)t.push(+v.toFixed(10));return{lo:a,hi:b,t}}
const F1=x=>x.toFixed(1);
function arrow(x1,y1,x2,y2,c,w=2,h=10){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<2)return '';const hh=Math.min(h,L*0.6),ux=dx/L,uy=dy/L,bx=x2-ux*hh,by=y2-uy*hh,px=-uy*hh*0.45,py=ux*hh*0.45;return `<line x1="${F1(x1)}" y1="${F1(y1)}" x2="${F1(bx)}" y2="${F1(by)}" style="stroke:${c};stroke-width:${w};stroke-linecap:round"/><polygon points="${F1(x2)},${F1(y2)} ${F1(bx+px)},${F1(by+py)} ${F1(bx-px)},${F1(by-py)}" style="fill:${c}"/>`}
function tip(x1,y1,x2,y2,s,off=14){const L=Math.hypot(x2-x1,y2-y1)||1,ux=(x2-x1)/L,uy=(y2-y1)/L,an=ux>0.35?'start':ux<-0.35?'end':'middle';return `<text class="k" x="${F1(x2+ux*off)}" y="${F1(y2+uy*off+5)}" text-anchor="${an}">${s}</text>`}
function hatch(x,y,w,h){let g=`<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:var(--panel);stroke:var(--mut)"/>`;for(let i=-h;i<w;i+=8){const xa=x+i,xb=x+i+h,s0=Math.max(x,xa),e0=Math.min(x+w,xb);if(e0<=s0)continue;g+=`<line x1="${s0}" y1="${y+h-(s0-xa)}" x2="${e0}" y2="${y+(xb-e0)}" style="stroke:var(--mut);stroke-width:1"/>`}return g}
function zig(xa,xb,y,n,a){const seg=(xb-xa)/(n*2+2);let x=xa+seg,d=`M${F1(xa)},${y}L${F1(x)},${y}`;for(let i=0;i<n*2;i++){x+=seg;d+=`L${F1(x)},${y+(i%2?a:-a)}`}return d+`L${F1(xb)},${y}`}
/* arc arrow: angles in degrees, counter-clockwise positive, y up */
function arc(cx,cy,r,a0,a1,c,w=2.5){const p=a=>[cx+r*Math.cos(a*D2R),cy-r*Math.sin(a*D2R)],s=p(a0),e=p(a1),large=Math.abs(a1-a0)>180?1:0,sweep=a1>a0?0:1,sg=a1>a0?1:-1,tx=-Math.sin(a1*D2R)*sg,ty=-Math.cos(a1*D2R)*sg;
  if(Math.abs(a1-a0)<4)return '';return `<path d="M${F1(s[0])},${F1(s[1])} A${F1(r)},${F1(r)} 0 ${large} ${sweep} ${F1(e[0])},${F1(e[1])}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/>`+arrow(e[0]-tx*8,e[1]-ty*8,e[0]+tx*3,e[1]+ty*3,c,w,10)}
function solve(A,b){const n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;if(Math.abs(M[p][c])<1e-12)return null;[M[c],M[p]]=[M[p],M[c]];for(let r=0;r<n;r++){if(r===c)continue;const f=M[r][c]/M[c][c];if(f)for(let k=c;k<=n;k++)M[r][k]-=f*M[c][k]}}return M.map((r,i)=>r[n]/r[i])}

function chart(s,o){
  const W=s.clientWidth||600,H=s.clientHeight||240,m={l:56,r:18,t:28,b:44},xs=o.x;
  const xlo=o.xmin??xs[0],xhi=o.xmax??xs[xs.length-1];
  const ys=[];o.series.forEach(r=>r.y.forEach(v=>{if(isFinite(v))ys.push(v)}));
  let lo=o.ymin??Math.min(0,...ys),hi=o.ymax??Math.max(0,...ys);
  if(!(hi-lo>1e-9)){hi=lo+1;lo=lo-1}
  const yt=nice(lo,hi,H<200?3:5);if(o.ymin==null)lo=yt.lo;if(o.ymax==null)hi=yt.hi;
  const xt=nice(xlo,xhi,W<520?4:7);
  const sx=v=>m.l+(v-xlo)/((xhi-xlo)||1)*(W-m.l-m.r),sy=v=>H-m.b-(v-lo)/(hi-lo)*(H-m.t-m.b);
  let g='';
  yt.t.forEach(v=>{if(v<lo-1e-9||v>hi+1e-9)return;const y=sy(v);g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${F1(y)}" y2="${F1(y)}" class="gl${Math.abs(v)<1e-12?' z':''}"/><text x="${m.l-8}" y="${F1(y+4)}" text-anchor="end">${fmt(v)}</text>`});
  xt.t.forEach(v=>{if(v<xlo-1e-9||v>xhi+1e-9)return;const x=sx(v);g+=`<line x1="${F1(x)}" x2="${F1(x)}" y1="${H-m.b}" y2="${H-m.b+5}" class="ax"/><text x="${F1(x)}" y="${H-m.b+19}" text-anchor="middle">${fmt(v)}</text>`});
  g+=`<line x1="${m.l}" x2="${m.l}" y1="${m.t}" y2="${H-m.b}" class="ax"/><line x1="${m.l}" x2="${W-m.r}" y1="${H-m.b}" y2="${H-m.b}" class="ax"/>`;
  o.series.forEach(r=>{let d='',pen=false,fx0=null,fx1=null;xs.forEach((x,i)=>{const y=r.y[i];if(!isFinite(y)||y<lo-1e-9||y>hi+1e-9||x<xlo-1e-9||x>xhi+1e-9){pen=false;return}d+=(pen?'L':'M')+F1(sx(x))+','+F1(sy(y));pen=true;if(fx0===null)fx0=x;fx1=x});
    if(!d)return;
    if(r.fill){const z=F1(sy(Math.min(hi,Math.max(lo,0))));g+=`<path d="${d}L${F1(sx(fx1))},${z}L${F1(sx(fx0))},${z}Z" style="fill:${r.c};fill-opacity:${r.fo||0.16};stroke:none"/>`}
    if(!r.nostroke)g+=`<path d="${d}" style="fill:none;stroke:${r.c};stroke-width:${r.w||2};stroke-linejoin:round${r.dash?';stroke-dasharray:'+r.dash:''}"/>`});
  (o.lines||[]).forEach(l=>{g+=`<line x1="${F1(sx(l.x1))}" y1="${F1(sy(l.y1))}" x2="${F1(sx(l.x2))}" y2="${F1(sy(l.y2))}" style="stroke:${l.c};stroke-width:${l.w||1.5}${l.dash?';stroke-dasharray:'+l.dash:''}"/>`});
  (o.vl||[]).forEach(q=>{if(q.x<xlo||q.x>xhi)return;const x=sx(q.x);g+=`<line x1="${F1(x)}" x2="${F1(x)}" y1="${m.t}" y2="${H-m.b}" style="stroke:var(--mut);stroke-dasharray:3 4"/><text x="${F1(x+5)}" y="${H-m.b-8}">${q.t}</text>`});
  (o.mk||[]).forEach(q=>{if(!isFinite(q.y)||q.x<xlo-1e-9||q.x>xhi+1e-9)return;const x=sx(q.x),y=sy(Math.min(hi,Math.max(lo,q.y))),rt=x>W-170;g+=`<circle cx="${F1(x)}" cy="${F1(y)}" r="6" style="fill:${q.c};stroke:var(--bg);stroke-width:2"/>`;if(q.t)g+=`<text class="k" x="${F1(rt?x-11:x+11)}" y="${F1(y<m.t+22?y+21:y-11)}" text-anchor="${rt?'end':'start'}">${q.t}</text>`});
  g+=`<text x="${W-m.r}" y="${H-5}" text-anchor="end">${o.xl||''}</text><text x="${m.l}" y="17">${o.yl||''}</text>`;
  s.innerHTML=g;s._ch={xs,xlo,xhi,lo,hi,sx,sy,W,H,m,series:o.series,xl:o.xl||'',yl:o.yl||''};if(s._px!=null)hover(s,s._px);return{sx,sy,W,H}
}
/* point at any chart to read it: a crosshair, a dot on each main curve, and the values */
function hover(s,px){const c=s._ch;let g=s.querySelector('g.xh');if(px==null||!c){g&&g.remove();s._px=null;return}
  s._px=px;const x=c.xlo+(px-c.m.l)/(c.W-c.m.l-c.m.r)*(c.xhi-c.xlo);if(x<c.xlo-1e-9||x>c.xhi+1e-9){g&&g.remove();return}
  if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','xh');g.setAttribute('pointer-events','none');s.appendChild(g)}
  const xs=c.xs;let lo=0,hi=xs.length-1;while(hi-lo>1){const q=(lo+hi)>>1;xs[q]<=x?lo=q:hi=q}const f=(x-xs[lo])/((xs[hi]-xs[lo])||1),P=[];
  c.series.forEach(r=>{if(r.nostroke||(r.w&&r.w<1.5)||r.dash)return;const a=r.y[lo],b=r.y[hi],y=a+(b-a)*Math.max(0,Math.min(1,f));if(isFinite(y)&&y>=c.lo-1e-9&&y<=c.hi+1e-9)P.push([y,r.c])});
  const X=c.sx(x),T=[`${(c.xl.match(/^[^(]*/)||[''])[0].trim().split(' ').pop()||'x'} = ${fmt(x)}`,...P.slice(0,3).map(p=>fmt(p[0]))],w=Math.max(...T.map(t=>t.length))*7.4+(P.length?26:16),h=T.length*17+9,tx=X+w+14>c.W?X-w-10:X+10,ty=c.m.t+4;
  g.innerHTML=`<line x1="${F1(X)}" x2="${F1(X)}" y1="${c.m.t}" y2="${c.H-c.m.b}" style="stroke:var(--teal);stroke-width:1.2"/>`+P.map(p=>`<circle cx="${F1(X)}" cy="${F1(c.sy(p[0]))}" r="5" style="fill:${p[1]};stroke:var(--bg);stroke-width:2"/>`).join('')+`<rect x="${F1(tx)}" y="${ty}" width="${F1(w)}" height="${h}" rx="8" style="fill:var(--bg);stroke:var(--line);fill-opacity:.94"/>`+T.map((t,k)=>(k?`<circle cx="${F1(tx+11)}" cy="${ty+12+k*17-1}" r="4" style="fill:${P[k-1][1]}"/>`:'')+`<text class="${k?'k':''}" x="${F1(tx+(k?21:8))}" y="${ty+17+k*17-1}" style="stroke:none">${t}</text>`).join('')}
if(typeof document!=='undefined'&&document.addEventListener){const at=e=>{const s=e.target&&e.target.closest&&e.target.closest('svg');if(hover.s&&hover.s!==s){hover(hover.s,null);hover.s=null}if(s&&s._ch&&e.isPrimary!==false){const r=s.getBoundingClientRect();hover.s=s;hover(s,(e.clientX-r.left)*s._ch.W/r.width)}};document.addEventListener('pointermove',at,{passive:true});document.addEventListener('pointerdown',at,{passive:true})}
const fig=(id,h)=>`<div class="fig" style="--h:${h}px;height:var(--h)"><svg id="${id}" role="img" aria-label="interactive figure"></svg></div>`;

/* mass-spring-damper rig used by the vibration topics */
function rig(s,o){
  const W=s.clientWidth||600,H=s.clientHeight||170,cy=H/2+4,wx=34,mw=64,xeq=W*0.5,gap=xeq-mw/2-wx-14,amp=Math.max(10,Math.min(W*0.15,80,gap*0.3)),cl=gap*0.78,rodL=14+gap-cl*0.5;
  s.innerHTML=`<line x1="10" x2="${W-10}" y1="${cy+mw/2+3}" y2="${cy+mw/2+3}" class="ax"/>
  <line x1="${xeq}" x2="${xeq}" y1="${cy-mw/2-14}" y2="${cy+mw/2+10}" style="stroke:var(--mut);stroke-dasharray:3 4"/><text x="${xeq}" y="${cy-mw/2-20}" text-anchor="middle">equilibrium</text>
  <g class="rb"><rect x="${wx-14}" y="${cy-mw/2-8}" width="14" height="${mw+10}" style="fill:${o.base?'var(--amber)':'var(--mut)'};fill-opacity:${o.base?0.9:0.4}"/><rect x="${wx}" y="${cy+12}" width="${F1(cl)}" height="16" rx="2" style="fill:var(--bg);stroke:var(--ink);stroke-width:1.5"/>${o.base?`<text x="${wx-7}" y="${cy+mw/2+24}" text-anchor="middle">base</text>`:''}</g>
  <path class="rs" style="fill:none;stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>
  <line class="rr" style="stroke:var(--ink);stroke-width:2.5"/><line class="rp" style="stroke:var(--ink);stroke-width:4"/>
  <g class="rm"><rect x="${-mw/2}" y="${cy-mw/2}" width="${mw}" height="${mw}" rx="6" style="fill:var(--blue)"/><text x="0" y="${cy+5}" text-anchor="middle" style="fill:#fff;stroke:none;font-weight:700">m</text></g><g class="rf"></g>`;
  const q=c=>s.querySelector('.'+c),rb=q('rb'),rs=q('rs'),rr=q('rr'),rp=q('rp'),rm=q('rm'),rf=q('rf');
  return{amp,set(u,xm,F){rb.setAttribute('transform',`translate(${F1(u)},0)`);const mx=xeq+xm,ml=mx-mw/2,pis=Math.min(wx+u+cl-6,Math.max(wx+u+8,ml-rodL));
    rs.setAttribute('d',zig(wx+u,ml,cy-14,7,8));
    rr.setAttribute('x1',F1(pis));rr.setAttribute('x2',F1(ml));rr.setAttribute('y1',cy+20);rr.setAttribute('y2',cy+20);
    rp.setAttribute('x1',F1(pis));rp.setAttribute('x2',F1(pis));rp.setAttribute('y1',cy+14);rp.setAttribute('y2',cy+26);
    rm.setAttribute('transform',`translate(${F1(mx)},0)`);
    if(F!=null){const x0=mx+mw/2+8;rf.innerHTML=Math.abs(F)>3?(F>0?arrow(x0,cy,x0+F,cy,'var(--red)',3,11):arrow(x0-F,cy,x0,cy,'var(--red)',3,11))+`<text class="k" x="${F1(x0+Math.abs(F)/2)}" y="${cy-12}" text-anchor="middle">F</text>`:''}}}
}

/* random problem helpers */
const ri=(a,b,st=1)=>+(a+st*Math.floor(Math.random()*(Math.round((b-a)/st)+1))).toFixed(6);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r};

const T={};
const add=t=>{T[t.id]=t};
return{$,D2R,reduce,fmt,n0,nice,arrow,tip,hatch,zig,arc,solve,chart,fig,rig,ri,pick,shuffle,T,add,setVal:()=>{}};
})();
