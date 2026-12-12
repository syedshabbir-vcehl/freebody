/* Adds 3D views to existing chapters: section (extruded beam), bending (stress-coloured beam), torsion (twisting shaft) */
{
const T=FB.T,D2R=Math.PI/180;
const wrap=(id,h,upd,tk)=>{const t=T[id];if(!t)return;const f0=t.fig,d0=t.draw;t.fig=()=>FB.fig3('x3-'+id,h)+f0();t.draw=v=>{const r=d0(v);try{upd(v);tk&&tk(0.3)}catch(e){console.warn(e)}return r};if(tk){const t0=t.tick;t.tick=x=>{t0&&t0(x);try{tk(x)}catch(e){}}}};

/* deform a geometry's vertices in place with f(x,y,z) -> [x,y,z], and colour them with c(x,y,z) -> Color */
function deform(g,f,c){const p=g.attributes.position,n=p.count,col=new Float32Array(n*3);for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=f(x,y,z);p.setXYZ(i,q[0],q[1],q[2]);if(c){const k=c(x,y,z);col[i*3]=k.r;col[i*3+1]=k.g;col[i*3+2]=k.b}}if(c)g.setAttribute('color',new THREE.BufferAttribute(col,3));p.needsUpdate=true;g.computeVertexNormals();return g}

wrap('section',300,v=>{const i=FB.v3('x3-section');if(!i)return;const T3=i.T3;i.clear();
  const B=v.B,H=v.H,tw=Math.min(v.tw,B);let tf=v.tf,P;
  if(v.sh==='I'){tf=Math.min(tf,H/2-1);P=[[0,H-tf,B,tf,1],[(B-tw)/2,tf,tw,H-2*tf,0],[0,0,B,tf,1]]}
  else if(v.sh==='T'){tf=Math.min(tf,H-1);P=[[0,H-tf,B,tf,1],[(B-tw)/2,0,tw,H-tf,0]]}
  else if(v.sh==='C'){tf=Math.min(tf,H/2-1);P=[[0,H-tf,B,tf,1],[0,tf,tw,H-2*tf,0],[0,0,B,tf,1]]}
  else{tf=Math.min(tf,H-1);P=[[0,0,tw,H,0],[tw,0,B-tw,tf,1]]}
  P=P.filter(p=>p[2]>0&&p[3]>0);const A=P.reduce((s,p)=>s+p[2]*p[3],0),xb=P.reduce((s,p)=>s+p[2]*p[3]*(p[0]+p[2]/2),0)/A,yb=P.reduce((s,p)=>s+p[2]*p[3]*(p[1]+p[3]/2),0)/A;
  const s=1.7/Math.max(B,H),len=2.8,cF=i.col('blue'),cW=i.col('teal');
  P.forEach(p=>{const m=new T3.Mesh(new T3.BoxGeometry(p[2]*s,p[3]*s,len),i.mat(p[4]?cF:cW));m.position.set((p[0]+p[2]/2-xb)*s,(p[1]+p[3]/2-yb)*s,0);i.dyn.add(m)});
  const ax=new T3.Mesh(new T3.CylinderGeometry(0.025,0.025,len*1.3,12),i.mat(i.col('amber')));ax.rotation.x=Math.PI/2;i.dyn.add(ax);
  const pl=new T3.Mesh(new T3.PlaneGeometry(B*s*1.35,len*1.15),i.mat(i.col('amber'),{transparent:true,opacity:0.18,depthWrite:false}));pl.rotation.x=-Math.PI/2;i.dyn.add(pl);
  i.fit(6.3)});

wrap('bending',300,v=>{const i=FB.v3('x3-bending');if(!i)return;const T3=i.T3;i.clear();
  const sc=0.9/v.h,bw=Math.min(v.b*sc,1.5),Ls=3.6,Phi=0.9*v.M/100,R=Math.abs(Phi)<1e-4?null:Ls/Phi,hh=0.45,ms=Math.min(1,Math.abs(v.M)/40);
  const parts=v.sh==='rect'?[[bw,0.9,0]]:[[bw,0.108,0.45-0.054],[Math.max(bw*0.1,0.04),0.9-0.216,0],[bw,0.108,-0.45+0.054]];
  const map=(x,y,z)=>R===null?[x,y,z]:[(R-y)*Math.sin(x/R),R-(R-y)*Math.cos(x/R),z];
  parts.forEach(([w,h,yc])=>{const g=new T3.BoxGeometry(Ls,h,w,60,8,3);g.translate(0,yc,0);deform(g,map,(x,y)=>FB.ramp(i,-Math.sign(v.M)*(y/hh)*ms));i.dyn.add(new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true})))});
  const pts=[];for(let k=0;k<=40;k++){const x=-Ls/2+Ls*k/40,q=map(x,0,bw/2+0.01);pts.push(new T3.Vector3(q[0],q[1],q[2]))}
  i.dyn.add(new T3.Line(new T3.BufferGeometry().setFromPoints(pts),new T3.LineBasicMaterial({color:i.col('amber')})));
  i.fit(6.2)});

wrap('torsion',300,v=>{const i=FB.v3('x3-torsion');if(!i)return;const T3=i.T3;i.clear();
  const d=v.d,di=v.ri*d,J=Math.PI*(d**4-di**4)/32,th=v.T*1e6*v.L*1000/(v.G*1000*J),phv=Math.max(-2.4,Math.min(2.4,th*18));
  const ro=0.32+0.38*(d/200),ri=ro*v.ri,Lu=1.4+0.55*v.L,prof=[];
  for(let k=0;k<=5;k++)prof.push(new T3.Vector2(ri+(ro-ri)*k/5,0));
  for(let k=1;k<=50;k++)prof.push(new T3.Vector2(ro,Lu*k/50));
  for(let k=1;k<=5;k++)prof.push(new T3.Vector2(ro-(ro-ri)*k/5,Lu));
  if(ri>0.001)for(let k=1;k<50;k++)prof.push(new T3.Vector2(ri,Lu*(1-k/50)));
  const g=new T3.LatheGeometry(prof,72),teal=i.col('teal'),pale=new T3.Color(0xe9efee),blue=i.col('blue');
  deform(g,(x,y,z)=>{const a=phv*y/Lu,c=Math.cos(a),s=Math.sin(a);return[x*c+z*s,y,-x*s+z*c]},(x,y,z)=>{const r=Math.hypot(x,z);if(y<1e-6||y>Lu-1e-6)return pale.clone().lerp(blue,ro>0?r/ro:0);const a=Math.atan2(z,x);return Math.floor((a+Math.PI)/(2*Math.PI)*16)%2?teal:pale});
  const m=new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true}));const grp=new T3.Group();grp.add(m);
  const wall=new T3.Mesh(new T3.BoxGeometry(ro*3.2,0.12,ro*3.2),i.mat(i.col('mut')));wall.position.y=-0.06;grp.add(wall);
  grp.rotation.z=-Math.PI/2;grp.position.x=-Lu/2;i.dyn.add(grp);
  if(v.T>0.05){const tor=new T3.Mesh(new T3.TorusGeometry(ro*1.45,0.035,8,40,Math.PI*1.4),i.mat(i.col('red')));tor.rotation.y=Math.PI/2;tor.position.x=Lu/2+0.25;i.dyn.add(tor);
    const tipA=Math.PI*1.4,cone=new T3.Mesh(new T3.ConeGeometry(0.09,0.24,14),i.mat(i.col('red')));cone.position.set(Lu/2+0.25,ro*1.45*Math.sin(tipA),-ro*1.45*Math.cos(tipA));cone.rotation.x=tipA;i.dyn.add(cone)}
  i.fit((4.6+Lu*0.9)*0.85)});

const V=(i,x,y,z)=>new i.T3.Vector3(x,y,z);
function helix(i,r,turns,col){const pts=[];for(let k=0;k<=turns*24;k++){const a=k/24*2*Math.PI;pts.push(V(i,r*Math.cos(a),k/(turns*24),r*Math.sin(a)))}return new i.T3.Line(new i.T3.BufferGeometry().setFromPoints(pts),new i.T3.LineBasicMaterial({color:col}))}

/* Moments: forces in the plane, moments as vectors along z (right-hand rule) */
wrap('moments',260,v=>{const i=FB.v3('x3-moments');if(!i)return;const T3=i.T3;i.clear();
  const th=v.th2*D2R,M1=-(v.x1-v.p)*v.F1,M2=-(v.x2-v.p)*v.F2*Math.sin(th),SM=M1+M2,tilt=Math.max(-1,Math.min(1,SM/Math.max(20,(v.F1+v.F2)*0.6)))*12*D2R,X=x=>x-2,px=X(v.p);
  const g=new T3.Group();g.position.set(px,0,0);i.dyn.add(g);const bar=new T3.Group();bar.rotation.z=tilt;g.add(bar);
  const b=new T3.Mesh(new T3.BoxGeometry(4,0.12,0.16),i.mat(i.col('ink')));b.position.x=-px;bar.add(b);
  const cone=new T3.Mesh(new T3.ConeGeometry(0.2,0.36,4),i.mat(i.col('mut')));cone.position.set(px,-0.25,0);i.dyn.add(cone);
  const kF=1.3/Math.max(v.F1,v.F2,1),rc=c=>i.col(c),place=(x)=>{const q=V(i,x-v.p,0.06,0).applyAxisAngle(V(i,0,0,1),tilt);return q.add(V(i,px,0,0))};
  if(v.F1>0.5){const at=place(v.x1),L=v.F1*kF;i.arrow(at.clone().add(V(i,0,L,0)),V(i,0,-1,0),L,rc('red'))}
  if(v.F2>0.5){const at=place(v.x2),d=V(i,Math.cos(th),-Math.sin(th),0),L=v.F2*kF;i.arrow(at.clone().sub(d.clone().multiplyScalar(L)),d,L,rc('blue'))}
  const Mm=Math.max(Math.abs(M1),Math.abs(M2),Math.abs(SM),1),kM=2.0/Mm,mv=(M,dx,c)=>{if(Math.abs(M)>0.05)i.arrow(V(i,px+dx,0,0),V(i,0,0,Math.sign(M)),Math.abs(M)*kM+0.15,rc(c))};
  mv(M1,-0.14,'red');mv(M2,0.14,'blue');mv(SM,0,'amber');
  if(Math.abs(SM)>0.05){const tor=new T3.Mesh(new T3.TorusGeometry(0.4,0.035,8,32,Math.PI*1.5),i.mat(rc('amber')));tor.position.set(px,0,Math.sign(SM)*0.55);if(SM<0)tor.rotation.x=Math.PI;i.dyn.add(tor)}
  i.fit(7.2)});

/* Beam: the deflected beam, coloured by bending stress, with supports and loads */
wrap('beam',240,v=>{const i=FB.v3('x3-beam');if(!i)return;const T3=i.T3;i.clear();
  const L=v.L,P=v.P,a=v.ap/100*L,w=v.w,EI=v.EI,ss=v.sp==='ss',N=120,RA=ss?P*(L-a)/L+w*L/2:P+w*L,x=[],M=[];
  for(let k=0;k<=N;k++){const s=L*k/N;x.push(s);M.push(ss?RA*s-w*s*s/2-(s>a?P*(s-a):0):-(w*(L-s)**2/2+(s<a?P*(a-s):0)))}
  const th=[0],y=[0];for(let k=1;k<=N;k++){const dx=x[k]-x[k-1];th.push(th[k-1]+(M[k]+M[k-1])/2*dx/EI);y.push(y[k-1]+(th[k]+th[k-1])/2*dx)}const c1=ss?-y[N]/L:0;const yy=y.map((q,k)=>q+c1*x[k]);
  const ym=Math.max(...yy.map(Math.abs),1e-12),Mm=Math.max(...M.map(Math.abs),1e-9),Lu=4.6,hb=0.3,ky=0.5/ym,at=xu=>{const f=Math.max(0,Math.min(N,(xu+Lu/2)/Lu*N)),k=Math.min(N-1,Math.floor(f)),r=f-k;return[yy[k]*(1-r)+yy[k+1]*r,M[k]*(1-r)+M[k+1]*r]};
  const g=new T3.BoxGeometry(Lu,hb,0.24,90,4,2);deform(g,(X,Y,Z)=>[X,Y+at(X)[0]*ky,Z],(X,Y)=>FB.ramp(i,-at(X)[1]/Mm*(Y/(hb/2))));i.dyn.add(new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true})));
  const sup=(xu)=>{const c=new T3.Mesh(new T3.ConeGeometry(0.16,0.3,4),i.mat(i.col('mut')));c.position.set(xu,-hb/2-0.16,0);i.dyn.add(c)};
  if(ss){sup(-Lu/2);sup(Lu/2)}else{const wl=new T3.Mesh(new T3.BoxGeometry(0.14,1.1,0.8),i.mat(i.col('mut')));wl.position.x=-Lu/2-0.07;i.dyn.add(wl)}
  const X=s=>-Lu/2+s/L*Lu;if(P>0){const xa=X(a),dy=at(xa)[0]*ky;i.arrow(V(i,xa,hb/2+dy+0.9,0),V(i,0,-1,0),0.85,i.col('red'))}
  if(w>0)for(let k=0;k<=8;k++){const xu=-Lu/2+Lu*k/8,dy=at(xu)[0]*ky;i.arrow(V(i,xu,hb/2+dy+0.45,0),V(i,0,-1,0),0.4,i.col('mut'))}
  i.fit(7.4)});

/* Buckling: the column in its buckled mode */
wrap('buckling',260,v=>{const i=FB.v3('x3-buckling');if(!i)return;const T3=i.T3;i.clear();
  const K=+v.K,E=v.E*1000,r=v.d/4,lam=K*v.L*1000/r,lc=Math.PI*Math.sqrt(E/v.fy),q=4.4934,mode=z=>K===1?Math.sin(Math.PI*z):K===2?1-Math.cos(Math.PI*z/2):K===0.5?1-Math.cos(2*Math.PI*z):Math.sin(q*z)-q*Math.cos(q*z)-q*z+q;
  let mm=0;for(let k=0;k<=60;k++)mm=Math.max(mm,Math.abs(mode(k/60)));
  const Hc=3.2,rc=0.05+0.1*(v.d/200),amp=0.5*(lam>lc?1:0.25),g=new T3.CylinderGeometry(rc,rc,Hc,24,80);
  deform(g,(x,y,z)=>[x+amp*mode((y+Hc/2)/Hc)/mm,y,z]);i.dyn.add(new T3.Mesh(g,i.mat(i.col('red'))));
  const ghost=new T3.Mesh(new T3.CylinderGeometry(rc,rc,Hc,16,1),i.mat(i.col('mut'),{transparent:true,opacity:0.18,depthWrite:false}));i.dyn.add(ghost);
  const plate=(y)=>{const p=new T3.Mesh(new T3.BoxGeometry(0.9,0.08,0.9),i.mat(i.col('mut')));p.position.y=y;i.dyn.add(p)},pin=(y)=>{const s=new T3.Mesh(new T3.SphereGeometry(rc*1.7,16,12),i.mat(i.col('ink')));s.position.y=y;i.dyn.add(s)};
  if(K===1){pin(-Hc/2);plate(-Hc/2-0.12)}else plate(-Hc/2-0.04);
  if(K===1||K===0.7)pin(Hc/2);if(K===0.5)plate(Hc/2+0.04);
  i.arrow(V(i,0,Hc/2+1.0,0),V(i,0,-1,0),0.85,i.col('red'));i.fit(7.6)});

/* Tensile test: the specimen stretching and necking */
wrap('tensile',220,v=>{const i=FB.v3('x3-tensile'),S=FB._ts;if(!i||!S)return;const T3=i.T3;i.clear();
  const Lg=2.0*(1+S.e*0.42/S.ef),r0=0.2,rg=0.36,tr=0.3,neck=S.neck||0,gap=S.fr?0.12:0,grey=i.col('mut'),hue=FB.ramp(i,S.s/S.uts);
  const prof=(y0,y1,sgn)=>{const pts=[];const add=(rad,y)=>pts.push(new T3.Vector2(rad,y));const yEnd=sgn*(Lg/2+tr+0.7);
    const R=y=>{const ay=Math.abs(y);if(ay>Lg/2+tr)return rg;if(ay>Lg/2)return r0+(rg-r0)*(ay-Lg/2)/tr;return r0*(1-0.48*neck*Math.exp(-((y/(0.07*Lg))**2)))};
    add(0,sgn>0?y0:yEnd);const n=70;for(let k=0;k<=n;k++){const y=sgn>0?y0+(yEnd-y0)*k/n:yEnd+(y1-yEnd)*k/n;add(R(y),y)}add(0,sgn>0?yEnd:y1);if(sgn>0)pts.reverse();return pts};
  const half=(sgn)=>{const p=sgn>0?prof(gap/2,0,1):prof(0,-gap/2,-1),gm=new T3.LatheGeometry(p,48),pos=gm.attributes.position,col=new Float32Array(pos.count*3);for(let k=0;k<pos.count;k++){const c=Math.abs(pos.getY(k))>Lg/2+0.02?grey:hue;col[k*3]=c.r;col[k*3+1]=c.g;col[k*3+2]=c.b}gm.setAttribute('color',new T3.BufferAttribute(col,3));gm.computeVertexNormals();const m=new T3.Mesh(gm,i.mat(0xffffff,{vertexColors:true}));m.position.y=sgn*gap;return m};
  const grp=new T3.Group();grp.add(half(1),half(-1));grp.rotation.z=-Math.PI/2;i.dyn.add(grp);
  const ex=Lg/2+tr+0.7+gap;i.arrow(V(i,ex,0,0),V(i,1,0,0),0.6,i.col('ink'));i.arrow(V(i,-ex,0,0),V(i,-1,0,0),0.6,i.col('ink'));i.fit(7.2)});

/* Rotating unbalance: the machine bouncing on its springs, rotor spinning */
let U3={};
wrap('unbalance',250,v=>{const i=FB.v3('x3-unbalance');if(!i)return;const T3=i.T3;i.clear();
  const Hv=v.r*v.r/Math.sqrt((1-v.r*v.r)**2+(2*v.z*v.r)**2),ph=Math.atan2(2*v.z*v.r,1-v.r*v.r);
  const ground=new T3.Mesh(new T3.BoxGeometry(2.6,0.08,1.4),i.mat(i.col('mut')));ground.position.y=-1.1;i.dyn.add(ground);
  const blk=new T3.Group(),box=new T3.Mesh(new T3.BoxGeometry(1.6,0.8,0.9),i.mat(i.col('blue')));blk.add(box);
  const disc=new T3.Mesh(new T3.CylinderGeometry(0.3,0.3,0.06,32),i.mat(i.col('panel')));disc.rotation.x=Math.PI/2;disc.position.z=0.48;blk.add(disc);
  const ball=new T3.Mesh(new T3.SphereGeometry(0.08,16,12),i.mat(i.col('amber')));blk.add(ball);i.dyn.add(blk);
  const sp=[-0.55,0.55].map(x=>{const h=helix(i,0.12,7,i.col('ink'));h.position.set(x,-1.06,0);i.dyn.add(h);return h});
  U3={blk,ball,sp,amp:0.28*Math.min(Hv,2.5)/2.5+0.02,ph,y0:0.15};i.fit(6)},
 t=>{if(!U3.blk)return;const a=2*Math.PI*t/1.4,y=U3.y0+U3.amp*Math.sin(a-U3.ph);U3.blk.position.y=y;U3.ball.position.set(0.2*Math.cos(a),0.2*Math.sin(a),0.53);const h=(y-0.4)-(-1.06);U3.sp.forEach(s=>{s.scale.y=Math.max(0.05,h)})});

/* Strings & beams: the mode in 3D, beams coloured by bending stress */
let M3={};
wrap('modes',230,v=>{const i=FB.v3('x3-modes');if(!i)return;const T3=i.T3;i.clear();
  const n=Math.round(v.n),N=100,Lu=4.4,BL=[1.8751,4.6941,7.8548,10.9955,14.1372],sh=[];
  for(let k=0;k<=N;k++){const z=k/N;if(v.sys!=='cant')sh.push(Math.sin(n*Math.PI*z));else{const b=BL[n-1],s=(Math.cosh(b)+Math.cos(b))/(Math.sinh(b)+Math.sin(b)),x=b*z;sh.push(Math.cosh(x)-Math.cos(x)-s*(Math.sinh(x)-Math.sin(x)))}}
  const mx=Math.max(...sh.map(Math.abs))||1,curv=sh.map((q,k)=>k>0&&k<N?sh[k-1]-2*q+sh[k+1]:0);curv[0]=curv[1];curv[N]=v.sys==='cant'?0:curv[N-1];const cm=Math.max(...curv.map(Math.abs))||1;
  const m=new T3.Mesh(new T3.BufferGeometry(),i.mat(0xffffff,{vertexColors:true}));i.dyn.add(m);
  if(v.sys==='string'){[-1,1].forEach(s=>{const p=new T3.Mesh(new T3.BoxGeometry(0.1,0.9,0.5),i.mat(i.col('mut')));p.position.x=s*(Lu/2+0.05);i.dyn.add(p)})}
  else if(v.sys==='ss'){[-1,1].forEach(s=>{const c=new T3.Mesh(new T3.ConeGeometry(0.14,0.26,4),i.mat(i.col('mut')));c.position.set(s*Lu/2,-0.22,0);i.dyn.add(c)})}
  else{const wl=new T3.Mesh(new T3.BoxGeometry(0.14,1.0,0.8),i.mat(i.col('mut')));wl.position.x=-Lu/2-0.07;i.dyn.add(wl)}
  for(let k=1;k<N;k++)if(sh[k]*sh[k+1]<0||(Math.abs(sh[k])<1e-6)){const s=new T3.Mesh(new T3.SphereGeometry(0.07,12,8),i.mat(i.col('amber')));s.position.x=-Lu/2+Lu*(k+(sh[k]*sh[k+1]<0?Math.abs(sh[k])/(Math.abs(sh[k])+Math.abs(sh[k+1])):0))/N;i.dyn.add(s)}
  M3={i,m,sh,mx,curv,cm,N,Lu,str:v.sys==='string',teal:i.col('teal')};i.fit(6.4)},
 t=>{const S=M3;if(!S.m)return;const T3=S.i.T3,amp=0.7*Math.sin(2*Math.PI*t/1.2),pts=S.sh.map((q,k)=>new T3.Vector3(-S.Lu/2+S.Lu*k/S.N,amp*q/S.mx,0)),rad=S.str?0.03:0.09,seg=S.N,rs=8;
  let g;
  if(S.str){g=new T3.TubeGeometry(new T3.CatmullRomCurve3(pts),seg,rad,rs,false);const col=new Float32Array(g.attributes.position.count*3);for(let k=0;k<col.length/3;k++){col[k*3]=S.teal.r;col[k*3+1]=S.teal.g;col[k*3+2]=S.teal.b}g.setAttribute('color',new T3.BufferAttribute(col,3))}
  else{const hb=0.2,idx=X=>Math.max(0,Math.min(S.N,Math.round((X+S.Lu/2)/S.Lu*S.N))),am=Math.min(1,Math.abs(amp)/0.5);g=deform(new T3.BoxGeometry(S.Lu,hb,0.3,S.N,4,2),(X,Y,Z)=>[X,Y+amp*S.sh[idx(X)]/S.mx,Z],(X,Y)=>FB.ramp(S.i,-Math.sign(amp)*(S.curv[idx(X)]/S.cm)*(Y/(hb/2))*am))}
  S.m.geometry.dispose();S.m.geometry=g});
}
