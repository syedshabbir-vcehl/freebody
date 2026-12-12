/* Purpose-built figures: a registry and small SVG toolkit.
   FB.MINI[chapter] = [{after: section index, id, title, cap, h:[wideH, narrowH], c:[controls], task, draw(g)}]
   Controls: {k,l,min,max,st,v,u} for sliders, or {k,l,opts:[[value,label],...],v} for pills.
   draw(g) gets g = {v, W, H, nar} and returns {svg, ro:[[label,value],...], msg}. */
{
FB.MINI=FB.MINI||{};
const TXC=c=>/^var\(--(red|amber|teal|blue)\)$/.test(c)?c.replace(')','-t)'):c;
const fx=(x,d)=>{if(!isFinite(x))return '∞';const a=Math.abs(x);d=d??(a>=1000?0:a>=100?1:a>=10?1:2);return (+x.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d})};
const r1=x=>+(+x).toFixed(1);
const S={
 f:fx,
 L:(x1,y1,x2,y2,c='var(--ink)',w=1.6,ex='')=>`<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" style="stroke:${c};stroke-width:${w};fill:none" ${ex}/>`,
 A:(x1,y1,x2,y2,c='var(--ink)',w=2.2,h=10)=>{const a=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1);if(l<1.5)return '';const hh=Math.min(h,l*0.6),bx=x2-Math.cos(a)*hh*0.8,by=y2-Math.sin(a)*hh*0.8;return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(bx)}" y2="${r1(by)}" style="stroke:${c};stroke-width:${w}"/><path d="M${r1(x2)},${r1(y2)} L${r1(x2-hh*Math.cos(a-0.42))},${r1(y2-hh*Math.sin(a-0.42))} L${r1(x2-hh*Math.cos(a+0.42))},${r1(y2-hh*Math.sin(a+0.42))}Z" style="fill:${c}"/>`},
 T:(x,y,s,o={})=>`<text x="${r1(x)}" y="${r1(y)}" class="${o.k?'k':''}" text-anchor="${o.a||'start'}" style="${o.c?`fill:${TXC(o.c)};`:''}${o.s?`font-size:${o.s}px;`:''}${o.i?'font-style:italic;':''}">${s}</text>`,
 P:(pts,c='var(--teal)',op=0.15,sc,sw=1.5)=>`<polygon points="${pts.map(p=>r1(p[0])+','+r1(p[1])).join(' ')}" style="fill:${c};fill-opacity:${op};stroke:${sc||c};stroke-width:${sw}"/>`,
 PL:(pts,c='var(--ink)',w=2,ex='')=>`<polyline points="${pts.map(p=>r1(p[0])+','+r1(p[1])).join(' ')}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linejoin:round" ${ex}/>`,
 C:(x,y,r,c='var(--ink)',fill='none',w=1.6)=>`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" style="stroke:${c};stroke-width:${w};fill:${fill}"/>`,
 R:(x,y,w,h,c='var(--amber)',op=0.3,sc,sw=1.4)=>`<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0,w))}" height="${r1(Math.max(0,h))}" style="fill:${c};fill-opacity:${op};stroke:${sc||c};stroke-width:${sw}"/>`,
 D:'stroke-dasharray="6 5"',
 sup:(x,y,kind='pin',s=1)=>kind==='roller'?`<path d="M${x},${y} l${-11*s},${18*s} h${22*s}z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>${S.C(x-6*s,y+22*s,3.5*s,'var(--mut)')}${S.C(x+6*s,y+22*s,3.5*s,'var(--mut)')}`:`<path d="M${x},${y} l${-11*s},${18*s} h${22*s}z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>${S.L(x-15*s,y+18*s,x+15*s,y+18*s,'var(--mut)')}`,
 wall:(x,y1,y2,side=-1)=>{let s=S.L(x,y1,x,y2,'var(--ink)',2);for(let y=y1;y<y2;y+=10)s+=S.L(x,y,x+side*9,y+9,'var(--mut)',1.2);return s},
 /* simple chart: box {x,y,w,h}, ranges, series [{pts,c,w,dash,fill,op}] */
 plot:(b,xr,yr,ser,o={})=>{const X=x=>b.x+(x-xr[0])/(xr[1]-xr[0])*b.w,Y=y=>b.y+b.h-(y-yr[0])/(yr[1]-yr[0])*b.h;let s='';
  const y0=yr[0]<=0&&yr[1]>=0?Y(0):b.y+b.h;s+=S.L(b.x,y0,b.x+b.w,y0,'var(--mut)',1.2)+S.L(b.x,b.y,b.x,b.y+b.h,'var(--mut)',1.2);
  (o.xt||[]).forEach(t=>{s+=S.L(X(t),y0,X(t),y0+4,'var(--mut)',1)+S.T(X(t),y0+17,o.xf?o.xf(t):fx(t),{a:'middle'})});
  (o.yt||[]).forEach(t=>{s+=S.L(b.x-4,Y(t),b.x,Y(t),'var(--mut)',1)+S.T(b.x-7,Y(t)+4,o.yf?o.yf(t):fx(t),{a:'end'})});
  if(o.yl)s+=S.T(b.x+6,b.y+4,o.yl);
  ser.forEach(q=>{const lo=yr[0]-(yr[1]-yr[0])*0.04,hi=yr[1]+(yr[1]-yr[0])*0.04,raw=q.pts.filter(p=>isFinite(p[1]));if(!raw.length)return;
   if(q.fill){const pts=raw.map(p=>[X(p[0]),Y(Math.max(lo,Math.min(hi,p[1])))]);s+=S.P([[pts[0][0],y0],...pts,[pts[pts.length-1][0],y0]],q.c,q.op??0.15,'none',0)}
   const runs=[];let cur=[];const inr=y=>y>=lo&&y<=hi,cut=(a,b)=>{const t0=b[1]>hi||a[1]>hi?hi:lo,t=(t0-a[1])/(b[1]-a[1]);return [a[0]+t*(b[0]-a[0]),t0]};
   raw.forEach((p,i)=>{const pr=raw[i-1];if(inr(p[1])){if(pr&&!inr(pr[1]))cur.push(cut(pr,p));cur.push(p)}else{if(pr&&inr(pr[1])){cur.push(cut(pr,p));runs.push(cur);cur=[]}}});if(cur.length)runs.push(cur);
   runs.forEach(r=>{if(r.length>1)s+=S.PL(r.map(p=>[X(p[0]),Y(p[1])]),q.c,q.w||2,q.dash?S.D:'')})});
  if(o.xl)s+=S.T(b.x+b.w,y0-8,o.xl,{a:'end'}).replace('style="','style="paint-order:stroke;stroke:var(--panel);stroke-width:5px;stroke-linejoin:round;');
  return {s,X,Y}},
 dot:(x,y,c='var(--red)',r=5)=>`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" style="fill:${c};stroke:var(--bg);stroke-width:2"/>`
};
FB.SV=S;
/* Sketch-first task factory. o = {after,id,title,cap,xs:[x stations],xr,yr,xl,yl,unit,st,v0,lab(x),sceneH,scene(cs,W,nar),
   cases:[{n,f(x),ok,hint}],atol,rtol,fmt}. The learner drags one handle per station, checks, then sees the true curve. */
FB.SKETCH=o=>{const K=o.xs.map((x,i)=>'s'+i),n=o.cases.length,v0=o.v0??0,sh=o.sceneH||0,
 lay=(nar,W,H)=>{const top=(nar?58:52)+sh;return {top,b:{x:nar?62:110,y:top,w:W-(nar?84:160),h:H-top-58}}},
 cs=v=>o.cases[(v.k||0)%n],tol=t=>Math.max(o.atol??(o.yr[1]-o.yr[0])*0.04,(o.rtol??0.12)*Math.abs(t)),fm=o.fmt||(x=>Math.abs(x)>=100?String(Math.round(x)):String(+(+x).toPrecision(3)));
 const act={chk:{l:'Check my sketch',pri:1,f:v=>{v.chk=1}}};if(n>1)act.nx={l:o.next||'Next case',br:1,f:v=>{v.k=(v.k||0)+1;v.chk=0;K.forEach(k=>v[k]=v0)}};
 return {after:o.after,id:o.id,drag:true,title:o.title,cap:o.cap,h:o.h||[400,480],
  c:o.xs.map((x,i)=>({k:K[i],l:o.lab?o.lab(x):String(x),min:o.yr[0],max:o.yr[1],st:o.st||+((o.yr[1]-o.yr[0])/100).toPrecision(2),v:v0,u:o.unit||''})),act,
  drag:(v,p,ph)=>{if(ph==='end')return true;const W=p.nar?460:900,H=(o.h||[400,480])[p.nar?1:0],b=lay(p.nar,W,H).b,X=x=>b.x+(x-o.xr[0])/(o.xr[1]-o.xr[0])*b.w,Y=y=>b.y+b.h-(y-o.yr[0])/(o.yr[1]-o.yr[0])*b.h;
   if(ph==='start'){let best=-1,bd=40;K.forEach((k,i)=>{const d=Math.hypot(p.x-X(o.xs[i]),p.y-Y(v[k]));if(d<bd){bd=d;best=i}});if(best<0)return false;v._h=best}
   if(v._h==null)return false;const st=o.st||(o.yr[1]-o.yr[0])/100;let y=o.yr[0]+(b.y+b.h-p.y)/b.h*(o.yr[1]-o.yr[0]);y=Math.round(y/st)*st;v[K[v._h]]=+Math.max(o.yr[0],Math.min(o.yr[1],y)).toPrecision(6);v.chk=0;return true},
  draw:({v,W,H,nar})=>{const c=cs(v),L=lay(nar,W,H);let g=S.T(W/2,nar?24:26,c.n,{a:'middle',k:1,s:14});if(o.sub)g+=S.T(W/2,nar?42:44,o.sub,{a:'middle',s:12,c:'var(--mut)'});if(o.scene)g+=o.scene(c,W,nar,L.top-sh);
   const tr=[];for(let i=0;i<=200;i++){const x=o.xr[0]+(o.xr[1]-o.xr[0])*i/200,y=c.f(x);if(isFinite(y))tr.push([x,y])}
   const mine=o.xs.map((x,i)=>[x,+v[K[i]]]),ser=[{pts:mine,c:'var(--amber)',w:2.4,dash:1}];if(v.chk)ser.unshift({pts:tr,c:'var(--red)',w:2.4});
   const pl=S.plot(L.b,o.xr,o.yr,ser,{xt:o.xt,yt:o.yt,xl:o.xl,yl:o.yl,xf:o.xf});g+=pl.s;
   const tru=o.xs.map(x=>c.f(x)),ok=o.xs.map((x,i)=>Math.abs(+v[K[i]]-tru[i])<=tol(tru[i]));
   o.xs.forEach((x,i)=>{g+=S.dot(pl.X(x),pl.Y(+v[K[i]]),v.chk?(ok[i]?'var(--teal)':'var(--red)'):'var(--amber)',7)});
   let msg='';if(v.chk){const vals=tru.map(fm).join(' · ')+(o.unit?' '+o.unit:'');msg=ok.every(Boolean)?'<b>Spot on.</b> '+(c.ok||'')+` The real values: ${vals}.`:`<b>Not quite.</b> The real values are ${vals}. `+(c.hint||'')+' The red curve shows the real shape.'}
   return {svg:g,ro:[[o.caseLabel||'Case',((v.k||0)%n+1)+' of '+n],['Your sketch',o.xs.map((x,i)=>fm(+v[K[i]])).join(' · ')+(o.unit?' '+o.unit:'')]],msg}}}};
}
