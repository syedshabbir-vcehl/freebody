/* Purpose-built figures: a registry and small SVG toolkit.
   FB.MINI[chapter] = [{after: section index, id, title, cap, h:[wideH, narrowH], c:[controls], task, draw(g)}]
   Controls: {k,l,min,max,st,v,u} for sliders, or {k,l,opts:[[value,label],...],v} for pills.
   draw(g) gets g = {v, W, H, nar} and returns {svg, ro:[[label,value],...], msg}. */
{
FB.MINI=FB.MINI||{};
const fx=(x,d)=>{if(!isFinite(x))return '∞';const a=Math.abs(x);d=d??(a>=1000?0:a>=100?1:a>=10?1:2);return (+x.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d})};
const r1=x=>+(+x).toFixed(1);
const S={
 f:fx,
 L:(x1,y1,x2,y2,c='var(--ink)',w=1.6,ex='')=>`<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" style="stroke:${c};stroke-width:${w};fill:none" ${ex}/>`,
 A:(x1,y1,x2,y2,c='var(--ink)',w=2.2,h=10)=>{const a=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1);if(l<1.5)return '';const hh=Math.min(h,l*0.6),bx=x2-Math.cos(a)*hh*0.8,by=y2-Math.sin(a)*hh*0.8;return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(bx)}" y2="${r1(by)}" style="stroke:${c};stroke-width:${w}"/><path d="M${r1(x2)},${r1(y2)} L${r1(x2-hh*Math.cos(a-0.42))},${r1(y2-hh*Math.sin(a-0.42))} L${r1(x2-hh*Math.cos(a+0.42))},${r1(y2-hh*Math.sin(a+0.42))}Z" style="fill:${c}"/>`},
 T:(x,y,s,o={})=>`<text x="${r1(x)}" y="${r1(y)}" class="${o.k?'k':''}" text-anchor="${o.a||'start'}" style="${o.c?`fill:${o.c};`:''}${o.s?`font-size:${o.s}px;`:''}${o.i?'font-style:italic;':''}">${s}</text>`,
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
  if(o.xl)s+=S.T(b.x+b.w,y0-8,o.xl,{a:'end'});if(o.yl)s+=S.T(b.x+6,b.y+4,o.yl);
  ser.forEach(q=>{const lo=yr[0]-(yr[1]-yr[0])*0.04,hi=yr[1]+(yr[1]-yr[0])*0.04,raw=q.pts.filter(p=>isFinite(p[1]));if(!raw.length)return;
   if(q.fill){const pts=raw.map(p=>[X(p[0]),Y(Math.max(lo,Math.min(hi,p[1])))]);s+=S.P([[pts[0][0],y0],...pts,[pts[pts.length-1][0],y0]],q.c,q.op??0.15,'none',0)}
   const runs=[];let cur=[];const inr=y=>y>=lo&&y<=hi,cut=(a,b)=>{const t0=b[1]>hi||a[1]>hi?hi:lo,t=(t0-a[1])/(b[1]-a[1]);return [a[0]+t*(b[0]-a[0]),t0]};
   raw.forEach((p,i)=>{const pr=raw[i-1];if(inr(p[1])){if(pr&&!inr(pr[1]))cur.push(cut(pr,p));cur.push(p)}else{if(pr&&inr(pr[1])){cur.push(cut(pr,p));runs.push(cur);cur=[]}}});if(cur.length)runs.push(cur);
   runs.forEach(r=>{if(r.length>1)s+=S.PL(r.map(p=>[X(p[0]),Y(p[1])]),q.c,q.w||2,q.dash?S.D:'')})});
  return {s,X,Y}},
 dot:(x,y,c='var(--red)',r=5)=>`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" style="fill:${c};stroke:var(--bg);stroke-width:2"/>`
};
FB.SV=S;
}
