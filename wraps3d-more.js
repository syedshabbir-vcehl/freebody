/* 3D views for Mohr's circle, thin cylinders, shear in beams, two-DOF systems, the vibration absorber, friction and deflection.
   Same pattern as wraps3d.js: a drag-to-rotate three.js view above the 2D figures, rebuilt when sliders move, animated by tick. */
{
const T=FB.T,PI=Math.PI,D2R=PI/180;
const wrap=(id,h,upd,tk)=>{const t=T[id];if(!t)return;const f0=t.fig,d0=t.draw;t.fig=()=>FB.fig3('x3-'+id,h)+f0();t.draw=v=>{const r=d0(v);try{upd(v);tk&&tk(0.3)}catch(e){console.warn(e)}return r};if(tk){const t0=t.tick;t.tick=x=>{t0&&t0(x);try{tk(x)}catch(e){}}}};
function paint(g,c){const p=g.attributes.position,n=p.count,col=new Float32Array(n*3);for(let i=0;i<n;i++){const k=c(p.getX(i),p.getY(i),p.getZ(i));col[i*3]=k.r;col[i*3+1]=k.g;col[i*3+2]=k.b}g.setAttribute('color',new THREE.BufferAttribute(col,3));return g}
function deform(g,f){const p=g.attributes.position;for(let i=0;i<p.count;i++){const q=f(p.getX(i),p.getY(i),p.getZ(i));p.setXYZ(i,q[0],q[1],q[2])}p.needsUpdate=true;g.computeVertexNormals();return g}
const heat=(i,q)=>{const a=i.col('teal'),b=i.col('amber'),c=i.col('red'),pale=new i.T3.Color(0xe6efed);q=Math.max(0,Math.min(1.2,q));return q<0.5?pale.clone().lerp(a,q*2):q<0.8?a.clone().lerp(b,(q-0.5)/0.3):b.clone().lerp(c,Math.min(1,(q-0.8)/0.3))};
const sign=(i,q)=>{const pale=new i.T3.Color(0xeef2f1);q=Math.max(-1,Math.min(1,q));return q>=0?pale.clone().lerp(i.col('red'),q):pale.clone().lerp(i.col('blue'),-q)};
/* a coil spring of unit length along +y */
const helix=(i,r,turns,col)=>{const pts=[];for(let k=0;k<=turns*24;k++){const a=k/24*2*PI;pts.push(new i.T3.Vector3(r*Math.cos(a),k/(turns*24),r*Math.sin(a)))}return new i.T3.Line(new i.T3.BufferGeometry().setFromPoints(pts),new i.T3.LineBasicMaterial({color:col}))};
/* an arrow that pushes on a face (inward) or pulls away from it (outward) */
const push=(i,at,dir,len,col,out)=>{const d=dir.clone().normalize();return out?i.arrow(at.clone().addScaledVector(d,0.06),d,len,col):i.arrow(at.clone().addScaledVector(d,0.06+len),d.clone().negate(),len,col)};
const box=(i,w,h,d,c,o)=>new i.T3.Mesh(new i.T3.BoxGeometry(w,h,d),i.mat(c,o));

/* ---------- Mohr's circle: the stress element, rotated by θ, with the stresses on its faces ---------- */
wrap('mohr',270,v=>{const i=FB.v3('x3-mohr');if(!i)return;const T3=i.T3;i.clear();
  const sx=v.sx,sy=v.sy,t=v.tx,C=(sx+sy)/2,A=(sx-sy)/2,R=Math.hypot(A,t),q=v.th*D2R,
   sxp=C+A*Math.cos(2*q)+t*Math.sin(2*q),syp=C-A*Math.cos(2*q)-t*Math.sin(2*q),txp=-A*Math.sin(2*q)+t*Math.cos(2*q),sm=Math.max(Math.abs(C)+R,1),hs=0.62;
  const ghost=new T3.LineSegments(new T3.EdgesGeometry(new T3.BoxGeometry(hs*2,hs*2,0.34)),new T3.LineBasicMaterial({color:i.col('mut'),transparent:true,opacity:0.6}));i.dyn.add(ghost);
  const g=new T3.Group();g.rotation.z=q;i.dyn.add(g);
  g.add(new T3.Mesh(new T3.BoxGeometry(hs*2,hs*2,0.34),i.mat(i.col('blue'),{transparent:true,opacity:0.3})));
  g.add(new T3.LineSegments(new T3.EdgesGeometry(new T3.BoxGeometry(hs*2,hs*2,0.34)),new T3.LineBasicMaterial({color:i.col('ink')})));
  const L=s=>0.2+0.85*Math.abs(s)/sm,add=a=>{i.dyn.remove(a);g.add(a)},V=(x,y)=>new T3.Vector3(x,y,0);
  const nrm=(s,n)=>{if(Math.abs(s)<0.5)return;add(push(i,n.clone().multiplyScalar(hs),n,L(s),s>0?i.col('blue'):i.col('red'),s>0))};
  nrm(sxp,V(1,0));nrm(sxp,V(-1,0));nrm(syp,V(0,1));nrm(syp,V(0,-1));
  if(Math.abs(txp)>0.5){const k=Math.sign(txp),l=L(txp)*0.9,c=i.col('amber'),o=hs+0.13;
   add(i.arrow(V(o,-k*l/2),V(0,k),l,c));add(i.arrow(V(-o,k*l/2),V(0,-k),l,c));add(i.arrow(V(-k*l/2,o),V(k,0),l,c));add(i.arrow(V(k*l/2,-o),V(-k,0),l,c))}
  i.fit(6.4)});

/* ---------- Thin cylinders: a cut-away shell, inflated (exaggerated), with an element showing hoop and longitudinal stress ---------- */
wrap('thin',280,v=>{const i=FB.v3('x3-thin');if(!i)return;const T3=i.T3;i.clear();
  const sph=v.shape==='sph',E=v.E*1000,sh=sph?v.p*v.d/(4*v.t):v.p*v.d/(2*v.t),sl=v.p*v.d/(4*v.t),eh=(sh-v.nu*sl)/E,el=(sl-v.nu*sh)/E;
  const R=0.85,tv=Math.max(0.035,Math.min(0.16,R*v.t/v.d*8)),Lv=sph?0:2.6,ah=Math.min(0.18,Math.max(0,eh*350)),al=Math.min(0.18,Math.max(0,el*350)),p0=0.28*PI,pl=1.44*PI;
  const prof=[],cap=[];
  if(sph){const n=40;for(let k=0;k<=n;k++){const a=-PI/2+PI*k/n;prof.push(new T3.Vector2(R*Math.cos(a),R*Math.sin(a)))}for(let k=n;k>=0;k--){const a=-PI/2+PI*k/n;prof.push(new T3.Vector2((R-tv)*Math.cos(a),(R-tv)*Math.sin(a)))}}
  else prof.push(new T3.Vector2(R-tv,-Lv/2),new T3.Vector2(R,-Lv/2),new T3.Vector2(R,Lv/2),new T3.Vector2(R-tv,Lv/2),new T3.Vector2(R-tv,-Lv/2));
  const shell=new T3.Group(),m=i.mat(i.col('blue'),{transparent:true,opacity:0.55}),mc=i.mat(i.col('ink'));
  shell.add(new T3.Mesh(new T3.LatheGeometry(prof,64,p0,pl),m));
  const sh2=new T3.Shape(prof.map(q=>new T3.Vector2(q.x,q.y)));[p0,p0+pl].forEach(ph=>{const c=new T3.Mesh(new T3.ShapeGeometry(sh2),mc);c.rotation.y=ph-PI/2;shell.add(c)});
  const grp=new T3.Group();grp.add(shell);if(!sph)grp.rotation.z=PI/2;i.dyn.add(grp);
  shell.scale.set(1+ah,sph?1+ah:1+al,1+ah);
  /* original size, for comparison */
  const ring=r=>{const pts=[];for(let k=0;k<=64;k++){const a=2*PI*k/64;pts.push(new T3.Vector3(r*Math.sin(a),0,r*Math.cos(a)))}return new T3.Line(new T3.BufferGeometry().setFromPoints(pts),new T3.LineDashedMaterial({color:i.col('mut'),dashSize:0.06,gapSize:0.05}))};
  (sph?[0]:[-Lv/2,Lv/2]).forEach(y=>{const r=ring(R);r.position.y=y;r.computeLineDistances();grp.add(r)});
  /* pressure on the inside */
  if(v.p>0.05){const pl2=0.18+0.32*Math.min(1,v.p/10);for(const y of (sph?[0]:[-Lv*0.3,0,Lv*0.3]))for(let k=0;k<7;k++){const a=p0+pl*(k+0.5)/7,d=new T3.Vector3(Math.sin(a),0,Math.cos(a)),h=sph?0:y;const ar=i.arrow(d.clone().multiplyScalar(R*(1+ah)-tv-pl2-0.03).setY(h),d,pl2,i.col('amber'));i.dyn.remove(ar);shell.parent.add(ar)}}
  /* surface element on top, with the stresses on it */
  const top=R*(1+ah)+0.02,pt=new T3.Mesh(new T3.BoxGeometry(0.5,0.03,0.5),i.mat(i.col('amber')));pt.position.y=top;i.dyn.add(pt);
  const sc=0.75/Math.max(sh,sl,1),Y=new T3.Vector3(0,top,0),X=new T3.Vector3(1,0,0),Z=new T3.Vector3(0,0,1);
  if(sh>0.05)[1,-1].forEach(s=>{push(i,Y.clone().addScaledVector(Z,s*0.25),Z.clone().multiplyScalar(s),Math.max(0.08,sh*sc),i.col('blue'),true);push(i,Y.clone().addScaledVector(X,s*0.25),X.clone().multiplyScalar(s),Math.max(0.08,sl*sc),i.col(sph?'blue':'teal'),true)});
  i.root.position.y=-0.15;i.fit(sph?6.2:7.2)});

/* ---------- Shear in beams: a beam segment coloured by τ = VQ/(Ib), with the cut and the force pair ---------- */
wrap('shear',270,v=>{const i=FB.v3('x3-shear');if(!i)return;const T3=i.T3;i.clear();
  const {parts,width}=FB.SHR,P=parts(v.sh,v.b,v.h),c=v.h/2,I=P.reduce((s,p)=>s+p.w*p.h**3/12+p.w*p.h*p.yc**2,0),N=240,dy=v.h/N,Q=new Array(N+1).fill(0);
  for(let k=N-1;k>=0;k--){const y=-c+dy*(k+0.5);Q[k]=Q[k+1]+y*width(P,y)*dy}
  const Qat=y=>{const u=(y+c)/dy,k=Math.max(0,Math.min(N-1,Math.floor(u))),f=u-k;return Q[k]*(1-f)+Q[k+1]*f};
  let tmax=1e-12;P.forEach(p=>{for(let y=p.yc-p.h/2;y<=p.yc+p.h/2+1e-9;y+=p.h/40)tmax=Math.max(tmax,Qat(y)/(I*p.w))});
  const k=Math.min(1.5/v.h,1.5/v.b),Lb=2.6;
  P.forEach(p=>{const g=new T3.BoxGeometry(Lb,p.h*k,p.w*k,1,24,1);paint(g,(x,y,z)=>heat(i,(Qat(p.yc+y/k)/(I*p.w))/tmax*1.1));const mm=new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true}));mm.position.y=p.yc*k;i.dyn.add(mm)});
  const yp=v.yp/100*c,bw=width(P,Math.min(c-1e-6,Math.max(-c+1e-6,yp))),tp=bw>0?Qat(yp)/(I*bw):0;
  const cut=new T3.Mesh(new T3.BoxGeometry(Lb+0.3,0.008,v.b*k+0.3),i.mat(i.col('ink'),{transparent:true,opacity:0.22}));cut.position.y=yp*k;i.dyn.add(cut);
  if(tp/tmax>0.02){const l=0.25+0.8*tp/tmax,z=v.b*k/2+0.22;i.arrow(new T3.Vector3(-l/2,yp*k+0.09,z),new T3.Vector3(1,0,0),l,i.col('red'));i.arrow(new T3.Vector3(l/2,yp*k-0.09,z),new T3.Vector3(-1,0,0),l,i.col('red'))}
  if(v.V>0.5){const l=0.5+0.5*v.V/200;i.arrow(new T3.Vector3(-Lb/2-0.12,-l/2,0),new T3.Vector3(0,1,0),l,i.col('ink'));i.arrow(new T3.Vector3(Lb/2+0.12,l/2,0),new T3.Vector3(0,-1,0),l,i.col('ink'))}
  i.fit(6.3)});

/* ---------- Two-DOF: two masses on springs between walls, moving in the chosen mode ---------- */
let D3={};
const spring=(i,a,b,r,turns)=>{const s=helix(i,r,turns,i.col('ink'));s.rotation.z=-PI/2;s.position.set(a,0,0);s.scale.y=b-a;i.dyn.add(s);return s};
wrap('twodof',230,v=>{const i=FB.v3('x3-twodof');if(!i)return;const T3=i.T3;i.clear();
  const e=FB.EIG2(v.m1,v.m2,v.k1,v.k2,v.k3),ph=e.phi.map(p=>{const s=Math.max(Math.abs(p[0]),Math.abs(p[1]));return[p[0]/s,p[1]/s]}),right=v.k3>0,xl=-2.3,xr=2.3;
  const s1=0.32+0.12*Math.cbrt(v.m1),s2=0.32+0.12*Math.cbrt(v.m2),x1=right?-0.8:-0.55,x2=right?0.8:1.15;
  const floor=box(i,xr-xl+0.4,0.06,1.1,i.col('mut'),{transparent:true,opacity:0.5});floor.position.y=-Math.max(s1,s2)/2-0.05;i.dyn.add(floor);
  const wall=x=>{const w=box(i,0.12,1.1,1.1,i.col('mut'));w.position.x=x;i.dyn.add(w)};wall(xl-0.06);if(right)wall(xr+0.06);
  const b1=box(i,s1,s1,s1,i.col('blue')),b2=box(i,s2,s2,s2,i.col('teal'));i.dyn.add(b1,b2);
  const k1=spring(i,xl,x1-s1/2,0.11,7),k2=spring(i,x1+s1/2,x2-s2/2,0.11,7),k3=right?spring(i,x2+s2/2,xr,0.11,7):null;
  [x1,x2].forEach(x=>{const m=box(i,0.015,0.02,1.0,i.col('ink'));m.position.set(x,floor.position.y+0.04,0);i.dyn.add(m)});
  const T1=1.6,T2=T1*e.w[0]/Math.max(e.w[1],1e-9);
  D3={b1,b2,k1,k2,k3,x1,x2,s1,s2,xl,xr,ph,mode:v.mode,T1,T2};i.fit(6.6)},
 t=>{const S=D3;if(!S.b1)return;let a=[0,0];if(S.mode!=='2'){const s=Math.sin(2*PI*t/S.T1);a=[S.ph[0][0]*s,S.ph[0][1]*s]}if(S.mode!=='1'){const s=Math.sin(2*PI*t/S.T2);a=[a[0]+S.ph[1][0]*s,a[1]+S.ph[1][1]*s]}const k=(S.mode==='mix'?0.5:1)*0.32;
  const p1=S.x1+k*a[0],p2=S.x2+k*a[1];S.b1.position.x=p1;S.b2.position.x=p2;
  S.k1.scale.y=p1-S.s1/2-S.xl;S.k2.position.x=p1+S.s1/2;S.k2.scale.y=p2-S.s2/2-(p1+S.s1/2);if(S.k3){S.k3.position.x=p2+S.s2/2;S.k3.scale.y=S.xr-(p2+S.s2/2)}});

/* ---------- Vibration absorber: a machine with a spinning unbalance, and a small tuned mass on top ---------- */
let A3={};
wrap('absorber',290,v=>{const i=FB.v3('x3-absorber');if(!i)return;const T3=i.T3;i.clear();
  const r=FB.ABS(v.r,v.mu,v.f,v.za),sc=0.38/Math.max(r.a1,r.a2,1),sa=0.22+0.45*Math.cbrt(v.mu);
  const ground=box(i,2.2,0.08,1.3,i.col('mut'));ground.position.y=-1.35;i.dyn.add(ground);
  const M=box(i,1.4,0.6,1.0,i.col('blue'));i.dyn.add(M);
  const ks=[-0.45,0.45].map(x=>{const s=helix(i,0.12,6,i.col('ink'));s.position.set(x,-1.31,0);i.dyn.add(s);return s});
  const disc=new T3.Group(),d=new T3.Mesh(new T3.CylinderGeometry(0.22,0.22,0.05,32),i.mat(i.col('panel')));d.rotation.x=PI/2;const dot=new T3.Mesh(new T3.SphereGeometry(0.06,14,10),i.mat(i.col('red')));dot.position.y=0.16;disc.add(d,dot);i.dyn.add(disc);
  const ab=box(i,sa,sa*0.7,sa,i.col('amber'));i.dyn.add(ab);const ka=helix(i,0.08,5,i.col('ink'));i.dyn.add(ka);
  A3={M,ks,disc,ab,ka,sa,a1:r.a1*sc,a2:r.a2*sc,p1:r.p1,p2:r.p2,show:v.r>0.01};i.root.position.y=0.05;i.fit(6.4)},
 t=>{const S=A3;if(!S.M)return;const a=2*PI*t/1.6,x1=S.show?S.a1*Math.sin(a+S.p1):0,x2=S.show?S.a2*Math.sin(a+S.p2):0,y1=-0.4+x1,y2=0.55+x2;
  S.M.position.y=y1;S.ks.forEach(s=>s.scale.y=Math.max(0.05,y1-0.3+1.31));S.disc.position.set(0,y1,0.53);S.disc.rotation.z=S.show?a:0;
  S.ab.position.y=y2;S.ka.position.y=y1+0.3;S.ka.scale.y=Math.max(0.05,y2-S.sa*0.35-(y1+0.3))});

/* ---------- Friction: a block on a slope, with its free-body forces; it slides when friction runs out ---------- */
let F3={};
wrap('friction',270,v=>{const i=FB.v3('x3-friction');if(!i)return;const T3=i.T3;i.clear();
  const g0=9.81,Wt=v.m*g0,th=v.t*D2R,N=Wt*Math.cos(th),Dn=Wt*Math.sin(th)-v.P,fs=v.ms*N,fk=v.mk*N;let f,a=0,dir=0;
  if(Math.abs(Dn)<=fs+1e-9)f=Dn;else{dir=Math.sign(Dn);f=dir*fk;a=Math.max(0,(Math.abs(Dn)-fk)/v.m)}
  const base=Math.min(3.4,th>0.01?2.3/Math.tan(th):3.4),hgt=base*Math.tan(th),sh=new T3.Shape([new T3.Vector2(-base/2,0),new T3.Vector2(base/2,0),new T3.Vector2(base/2,hgt)]);
  const wedge=new T3.Mesh(new T3.ExtrudeGeometry(sh,{depth:1.1,bevelEnabled:false}),i.mat(i.col('mut'),{transparent:true,opacity:0.55}));wedge.position.z=-0.55;i.dyn.add(wedge);
  const slope=new T3.Vector3(Math.cos(th),Math.sin(th),0),nrm=new T3.Vector3(-Math.sin(th),Math.cos(th),0),Ls=Math.hypot(base,hgt),bs=0.5;
  const blk=new T3.Group(),bm=box(i,bs,bs*0.75,bs,i.col('blue'));blk.add(bm);blk.rotation.z=th;i.dyn.add(blk);
  const fm=Math.max(Wt,N,Math.abs(f),Math.abs(v.P),1),L=x=>0.2+0.95*Math.abs(x)/fm,arrs=new T3.Group();blk.add(arrs);
  const loc=(o,d,l,c)=>{const ar=new T3.ArrowHelper(d.clone().normalize(),o,l,c,Math.min(0.24,l*0.35),Math.min(0.14,l*0.22));arrs.add(ar)},lv=(x,y)=>new T3.Vector3(x,y,0);
  /* in the block's own frame: x along the slope (up), y normal to it */
  const wl=new T3.Vector3(-Math.sin(th),-Math.cos(th),0);loc(lv(0,0),wl,L(Wt),i.col('ink'));
  loc(lv(0,-bs*0.375-L(N)),lv(0,1),L(N),i.col('teal'));
  if(Math.abs(f)>0.05){const s=f>0?1:-1;loc(lv(-s*(bs/2+L(f))*0,-bs*0.375),lv(s,0),L(f),i.col('amber'))}
  if(Math.abs(v.P)>0.5){const s=Math.sign(v.P);loc(s>0?lv(-bs/2-0.05-L(v.P),0):lv(bs/2+0.05+L(v.P),0),lv(s,0),L(v.P),i.col('red'))}
  const origin=new T3.Vector3(-base/2,0,0),s0=Ls*0.55;
  F3={blk,origin,slope,nrm,s0,dir,a,Ls,bs,place(s){this.blk.position.copy(this.origin).addScaledVector(this.slope,s).addScaledVector(this.nrm,this.bs*0.375)}};F3.place(s0);
  i.root.position.y=-hgt/2+0.1;i.fit(5.2+0.4*Math.max(base,hgt))},
 t=>{const S=F3;if(!S.blk)return;if(!S.dir){S.place(S.s0);return}const tt=t%2.4,d=Math.min(0.9,0.5*S.a*tt*tt*0.12);S.place(Math.max(S.bs,Math.min(S.Ls-S.bs,S.s0-S.dir*d)))});

/* ---------- Deflection: the elastic curve in 3D, coloured by curvature M/EI ---------- */
wrap('deflection',240,v=>{const i=FB.v3('x3-deflection');if(!i)return;const T3=i.T3;i.clear();
  const ss=v.sp==='ss',a=v.ap/100*v.L,D=FB.DEFL(v.L,v.P,a,v.w,v.EI,ss),Lu=4.6,n=D.x.length-1,ym=Math.max(1e-9,...D.y.map(Math.abs)),Mm=Math.max(1e-9,...D.M.map(Math.abs)),amp=0.5,
   at=(arr,x)=>{const q=(x/Lu+0.5)*n,k=Math.max(0,Math.min(n-1,Math.floor(q))),f=q-k;return arr[k]*(1-f)+arr[k+1]*f},yv=x=>amp*at(D.y,x)/ym;
  const g=new T3.BoxGeometry(Lu,0.2,0.5,150,2,2);paint(g,(x)=>sign(i,at(D.M,x)/Mm));deform(g,(x,y,z)=>[x,y+yv(x),z]);i.dyn.add(new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true})));
  const ghost=new T3.Mesh(new T3.BoxGeometry(Lu,0.02,0.51),i.mat(i.col('mut'),{transparent:true,opacity:0.3}));ghost.position.y=-0.1;i.dyn.add(ghost);
  if(ss){const c=new T3.Mesh(new T3.ConeGeometry(0.15,0.28,4),i.mat(i.col('mut')));c.position.set(-Lu/2,-0.25,0);i.dyn.add(c);const r=new T3.Mesh(new T3.CylinderGeometry(0.1,0.1,0.56,20),i.mat(i.col('mut')));r.rotation.x=PI/2;r.position.set(Lu/2,-0.2,0);i.dyn.add(r)}
  else{const w=box(i,0.16,1.3,0.9,i.col('mut'));w.position.x=-Lu/2-0.08;i.dyn.add(w)}
  if(v.w>0)for(let k=0;k<=10;k++){const x=-Lu/2+Lu*k/10;i.arrow(new T3.Vector3(x,0.7+yv(x),0),new T3.Vector3(0,-1,0),0.5,i.col('blue'))}
  if(v.P>0){const x=-Lu/2+Lu*v.ap/100;i.arrow(new T3.Vector3(x,1.1+yv(x),0),new T3.Vector3(0,-1,0),0.9,i.col('red'))}
  let id=0;D.y.forEach((q,k)=>{if(Math.abs(q)>Math.abs(D.y[id]))id=k});const xm=-Lu/2+Lu*id/n;
  const dot=new T3.Mesh(new T3.SphereGeometry(0.07,16,12),i.mat(i.col('amber')));dot.position.set(xm,yv(xm)-0.16,0.27);i.dyn.add(dot);
  i.fit(5.8)});

/* ---------- Rigid-body kinetics: four shapes racing down the same slope ---------- */
let K3={};
wrap('kinetics',280,v=>{const i=FB.v3('x3-kinetics');if(!i)return;const T3=i.T3;i.clear();
  const th=v.t*D2R,Lv=4.2,rv=0.22,ord=['sph','disc','shell','hoop'],lanes=[0.9,0.3,-0.3,-0.9],ramp=new T3.Group();ramp.rotation.z=-th;i.dyn.add(ramp);
  const deck=box(i,Lv+0.6,0.08,2.3,i.col('mut'),{transparent:true,opacity:0.55});deck.position.y=-0.04;ramp.add(deck);
  const fin=box(i,0.04,0.012,2.2,i.col('ink'));fin.position.set(Lv/2,0.006,0);ramp.add(fin);
  const objs=ord.map((id,j)=>{const c=i.col(FB.SHP[id].c),g=new T3.Group();let body;
   if(id==='disc'){body=new T3.Mesh(new T3.CylinderGeometry(rv,rv,0.16,32),i.mat(c));body.rotation.x=PI/2}
   else if(id==='hoop'){body=new T3.Mesh(new T3.TorusGeometry(rv-0.03,0.03,10,40),i.mat(c))}
   else body=new T3.Mesh(new T3.SphereGeometry(rv,28,20),i.mat(c,id==='shell'?{transparent:true,opacity:0.75}:{}));
   g.add(body);const sp=new T3.Group();g.add(sp);
   if(id==='disc'||id==='hoop'){const b=box(i,rv*1.9,0.03,0.03,i.col('ink'));b.position.z=id==='disc'?0.09:0;sp.add(b)}
   else{const d=new T3.Mesh(new T3.SphereGeometry(0.045,12,8),i.mat(i.col('ink')));d.position.set(rv*0.72,0,rv*0.72);sp.add(d)}
   g.position.set(-Lv/2,rv,lanes[j]);ramp.add(g);const r=FB.ROLL(FB.SHP[id].k,th,v.mu);return {g,sp,a:r.a,ratio:r.a>1e-9?r.ar/r.a:1,t:r.a>1e-9?Math.sqrt(6/r.a):Infinity}});
  const fin_t=Math.max(...objs.map(o=>isFinite(o.t)?o.t:0));K3={objs,Lv,rv,cyc:fin_t>0?fin_t+0.9:3};
  if(!i.user){i.yaw=-1.0;i.pitch=0.5}i.root.position.set(-0.2,0.45,0);i.fit(7.2)},
 t=>{const S=K3;if(!S.objs)return;const tt=(t/1.6)%S.cyc;S.objs.forEach(o=>{const s=Math.min(3,0.5*o.a*tt*tt)/3*S.Lv;o.g.position.x=-S.Lv/2+s;o.sp.rotation.z=-s/S.rv*o.ratio;o.g.children[0].rotation.y=0})});

/* ---------- Impact: two trolleys approach, collide and separate ---------- */
let I3={};
wrap('impact',230,v=>{const i=FB.v3('x3-impact');if(!i)return;const T3=i.T3;i.clear();
  const r=FB.IMP(v),wa=0.35+0.25*Math.cbrt(v.mA),wb=0.35+0.25*Math.cbrt(v.mB),vm=Math.max(0.5,...[v.vA,v.vB,r.a,r.b].map(Math.abs)),sc=1.7/(1.4*vm);
  const track=box(i,6.4,0.05,0.9,i.col('mut'),{transparent:true,opacity:0.5});track.position.y=-0.03;i.dyn.add(track);
  const cart=(w,c)=>{const g=new T3.Group(),b=box(i,w,w*0.6,0.6,c);b.position.y=w*0.3+0.1;g.add(b);[-1,1].forEach(sx=>[-1,1].forEach(sz=>{const wh=new T3.Mesh(new T3.CylinderGeometry(0.07,0.07,0.05,16),i.mat(i.col('ink')));wh.rotation.x=PI/2;wh.position.set(sx*w*0.32,0.07,sz*0.32);g.add(wh)}));i.dyn.add(g);return g};
  const A=cart(wa,i.col('blue')),B=cart(wb,i.col('teal'));
  const mk=c=>{const a=new T3.ArrowHelper(new T3.Vector3(1,0,0),new T3.Vector3(),1,c,0.18,0.12);i.dyn.add(a);return a};
  const flash=new T3.Mesh(new T3.SphereGeometry(0.16,16,12),i.mat(i.col('amber'),{transparent:true,opacity:0.8}));i.dyn.add(flash);
  I3={A,B,aA:mk(i.col('blue')),aB:mk(i.col('teal')),flash,wa,wb,sc,v,r};i.root.position.y=-0.3;i.fit(6.8)},
 t=>{const S=I3;if(!S.A)return;const cyc=3.2,tc=1.5,tt=(t/1.1)%cyc,d=tt-tc,hit=S.r.hit,va=d<0||!hit?S.v.vA:S.r.a,vb=d<0||!hit?S.v.vB:S.r.b;
  const xa=-S.wa/2-0.02+va*d*S.sc,xb=S.wb/2+0.02+vb*d*S.sc,cl=x=>Math.max(-3.2,Math.min(3.2,x));S.A.position.x=cl(xa);S.B.position.x=cl(xb);
  [[S.aA,S.A,va,S.wa],[S.aB,S.B,vb,S.wb]].forEach(([ar,c,vv,w])=>{ar.visible=Math.abs(vv)>0.05;ar.setDirection(new THREE.Vector3(Math.sign(vv)||1,0,0));const l=0.12+0.9*Math.abs(vv)/Math.max(0.5,Math.abs(S.v.vA),Math.abs(S.v.vB),Math.abs(S.r.a),Math.abs(S.r.b));ar.setLength(l,Math.min(0.18,l*0.4),0.12);ar.position.set(c.position.x-(Math.sign(vv)||1)*l/2,w*0.6+0.35,0)});
  S.flash.visible=hit&&Math.abs(d)<0.12;S.flash.position.set(0,0.35,0)});

/* ---------- Energy methods: the bent structure coloured by strain energy density ---------- */
wrap('energym',260,v=>{const i=FB.v3('x3-energym');if(!i)return;const T3=i.T3;i.clear();
  const r=FB.ENM(v),P=v.P,EI=v.EI,Mm=Math.max(r.Mmax,1e-9),dmax=Math.max(Math.abs(r.dv),Math.abs(r.dh),1e-12),sz=Math.max(v.L,v.st==='frame'?v.H:0),k=4/sz,ex=0.5/dmax/k;
  const mem=(len,d,w)=>new T3.BoxGeometry(len,d,w,Math.max(2,Math.round(len*k*30)),2,2);
  if(v.st!=='frame'){const L=v.L,g=mem(L*k,0.2,0.45),ys=x=>{if(v.st==='cant')return -P*x*x*(3*L-x)/(6*EI);const xx=x<=L/2?x:L-x;return -P*xx*(3*L*L-4*xx*xx)/(48*EI)};
   paint(g,x=>{const xm=x/k+L/2,M=v.st==='cant'?P*(L-xm):P*Math.min(xm,L-xm)/2;return heat(i,(M/Mm)**2*1.05)});deform(g,(x,y,z)=>[x,y+ys(x/k+L/2)*ex*k,z]);i.dyn.add(new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true})));
   if(v.st==='cant'){const w=box(i,0.15,1.2,0.9,i.col('mut'));w.position.x=-L*k/2-0.075;i.dyn.add(w)}else{const c=new T3.Mesh(new T3.ConeGeometry(0.15,0.26,4),i.mat(i.col('mut')));c.position.set(-L*k/2,-0.24,0);i.dyn.add(c);const rl=new T3.Mesh(new T3.CylinderGeometry(0.09,0.09,0.5,18),i.mat(i.col('mut')));rl.rotation.x=PI/2;rl.position.set(L*k/2,-0.2,0);i.dyn.add(rl)}
   const xl=v.st==='cant'?L*k/2:0;if(P>0)i.arrow(new T3.Vector3(xl,1.1+ys(v.st==='cant'?L:L/2)*ex*k,0),new T3.Vector3(0,-1,0),0.9,i.col('red'));i.fit(6)}
  else{const a=v.L,Hh=v.H,th=P*a*Hh/EI,uT=P*a*Hh*Hh/(2*EI),bx=-a*k/2,by=-Hh*k/2;
   const pg=mem(Hh*k,0.2,0.45);paint(pg,()=>heat(i,1.05));deform(pg,(x,y,z)=>{const yy=x/k+Hh/2;return [y+P*a*yy*yy/(2*EI)*ex*k+bx,x+0,z]});const post=new T3.Mesh(pg,i.mat(0xffffff,{vertexColors:true}));post.position.y=0;i.dyn.add(post);
   const ag=mem(a*k,0.2,0.45);paint(ag,x=>{const s0=x/k+a/2;return heat(i,((a-s0)/a)**2*1.05)});deform(ag,(x,y,z)=>{const s0=x/k+a/2;return [x+a*k/2+bx+uT*ex*k,y+Hh*k/2-(th*s0+P*s0*s0*(3*a-s0)/(6*EI))*ex*k,z]});i.dyn.add(new T3.Mesh(ag,i.mat(0xffffff,{vertexColors:true})));
   const base=box(i,1.2,0.1,1.0,i.col('mut'));base.position.set(bx,-Hh*k/2-0.05,0);i.dyn.add(base);
   if(P>0){const tipY=Hh*k/2-(th*a+P*a**3/(3*EI))*ex*k;i.arrow(new T3.Vector3(bx+a*k+uT*ex*k,tipY+1.1,0),new T3.Vector3(0,-1,0),0.9,i.col('red'))}i.root.position.y=-0.35;i.fit(9.5)}});

/* ---------- Unsymmetric bending: a beam of the chosen section bending off the load line ---------- */
wrap('unsym',270,v=>{const i=FB.v3('x3-unsym');if(!i)return;const T3=i.T3;i.clear();
  const q=FB.UNS(v),Lb=4.4,ks=0.75/200,big=Math.max(q.peak,1e-9),dd=Math.hypot(q.a,q.b)||1,u=[q.a/dd,q.b/dd],amp=v.M>0?0.45:0,fS=x=>Math.cos(PI*x/Lb),mS=x=>1-2*Math.abs(x)/Lb;
  q.P.forEach(([x0,x1,y0,y1])=>{const w=(x1-x0)*ks,h=(y1-y0)*ks,xc=((x0+x1)/2-q.cx),yc=((y0+y1)/2-q.cy),g=new T3.BoxGeometry(Lb,h,w,80,Math.max(1,Math.round(h*40)),Math.max(1,Math.round(w*40)));
   paint(g,(x,y,z)=>{const sx=xc+z/ks,sy=yc+y/ks;return sign(i,-(q.a*sx+q.b*sy)/big*mS(x))});
   deform(g,(x,y,z)=>[x,y+yc*ks+u[1]*amp*fS(x),z+xc*ks+u[0]*amp*fS(x)]);i.dyn.add(new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true})))});
  [-1,1].forEach(sd=>{const c=new T3.Mesh(new T3.ConeGeometry(0.14,0.24,4),i.mat(i.col('mut')));c.position.set(sd*Lb/2,-0.5,0);i.dyn.add(c)});
  const ph=v.phi*D2R,d=new T3.Vector3(0,-Math.cos(ph),Math.sin(ph));if(v.M>0){i.arrow(new T3.Vector3(0,0,0).addScaledVector(d,-1.5),d,0.9,i.col('red'));
   const tip=new T3.Vector3(0,u[1]*amp,u[0]*amp);i.arrow(new T3.Vector3(0,0,0),new T3.Vector3(0,u[1],u[0]),Math.max(0.3,tip.length()+0.35),i.col('amber'))}
  if(!i.user){i.yaw=-0.75;i.pitch=0.25}i.fit(6.4)});

/* ---------- Curved beams: a C-frame pulled open, coloured by stress ---------- */
wrap('curved',290,v=>{const i=FB.v3('x3-curved');if(!i)return;const T3=i.T3;i.clear();
  const r=FB.CRV(v),k=1.25/r.Rc,ri=r.ri*k,ro=r.ro*k,h=r.h*k,prof=[];
  if(v.sec==='rect'){const b=h/2;prof.push(new T3.Vector2(ri,-b/2),new T3.Vector2(ro,-b/2),new T3.Vector2(ro,b/2),new T3.Vector2(ri,b/2),new T3.Vector2(ri,-b/2))}
  else if(v.sec==='circ'){for(let q=0;q<=32;q++){const a=2*PI*q/32;prof.push(new T3.Vector2(r.Rc*k+h/2*Math.cos(a),h/2*Math.sin(a)))}}
  else{const bi=0.75*h,bo=0.25*h;prof.push(new T3.Vector2(ri,-bi/2),new T3.Vector2(ro,-bo/2),new T3.Vector2(ro,bo/2),new T3.Vector2(ri,bi/2),new T3.Vector2(ri,-bi/2))}
  const g=new T3.LatheGeometry(prof,96,0.75*PI,1.5*PI),big=Math.max(Math.abs(r.si),Math.abs(r.so),1e-9);
  paint(g,(x,y,z)=>{const rr=Math.hypot(x,z)/k,th=Math.atan2(-z,x);return sign(i,-(-Math.cos(th))*r.sig(rr)/big)});
  const grp=new T3.Group();grp.add(new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true})));grp.rotation.x=PI/2;i.dyn.add(grp);
  const ey=r.Rc*k*Math.SQRT1_2;[1,-1].forEach(sg=>{const lug=box(i,ey+0.05,Math.max(0.06,h*0.4),Math.max(0.06,h*0.4),i.col('mut'));lug.position.set(ey/2,sg*ey,0);i.dyn.add(lug);if(v.P>0)i.arrow(new T3.Vector3(0,sg*(ey+0.05),0),new T3.Vector3(0,sg,0),0.7,i.col('red'))});
  i.fit(6.2)});

/* ---------- Helical springs: the loaded spring, wire coloured by surface shear stress ---------- */
wrap('springs',300,v=>{const i=FB.v3('x3-springs');if(!i)return;const T3=i.T3;i.clear();
  const r=FB.SPR(v),full=Math.max(r.Fmax/r.k,r.dl)*1.15,p0=v.d+full/v.n,L0=v.n*p0+2*v.d,L1=L0-r.dl,ks=Math.min(1.3/v.D,2.6/L0),R=v.D/2*ks,a=Math.max(0.012,v.d/2*ks),turns=v.n+1,h1=(L1-v.d)*ks;
  class Hx extends T3.Curve{getPoint(t){const ang=2*PI*turns*t;return new T3.Vector3(R*Math.cos(ang),-h1/2+h1*t,R*Math.sin(ang))}}
  const g=new T3.TubeGeometry(new Hx(),Math.round(turns*60),a,12,false);
  paint(g,(x,y,z)=>{const rr=Math.hypot(x,z),c=Math.max(-1,Math.min(1,(R-rr)/a));return heat(i,r.t0*(1+(r.Kw-1)*c)/r.ta)});
  i.dyn.add(new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true})));
  const plate=y=>{const p=new T3.Mesh(new T3.CylinderGeometry(R*1.35,R*1.35,0.06,40),i.mat(i.col('mut'),{transparent:true,opacity:0.7}));p.position.y=y;i.dyn.add(p)};plate(-h1/2-a-0.03);plate(h1/2+a+0.03);
  if(v.F>0)i.arrow(new T3.Vector3(0,h1/2+a+0.9,0),new T3.Vector3(0,-1,0),0.8,i.col('red'));
  const ghost=new T3.Mesh(new T3.CylinderGeometry(R*1.38,R*1.38,0.01,40),i.mat(i.col('ink'),{transparent:true,opacity:0.25}));ghost.position.y=-h1/2+(L0-v.d)*ks;i.dyn.add(ghost);
  i.root.position.y=-0.15;i.fit(5.6)});

/* ---------- Bars: rings sliding (axial) or spokes twisting (torsion) in the chosen mode ---------- */
let W3={};
wrap('waves',220,v=>{const i=FB.v3('x3-waves');if(!i)return;const T3=i.T3;i.clear();
  const r=FB.WAV(v),Lb=4.6,rad=0.22,bar=new T3.Mesh(new T3.CylinderGeometry(rad,rad,Lb,32,1,true),i.mat(i.col('blue'),{transparent:true,opacity:0.25}));bar.rotation.z=PI/2;i.dyn.add(bar);
  const N=24,marks=[];for(let q=0;q<=N;q++){const x=q/N;let m;if(v.kind==='tor'){m=new T3.Group();const sp=box(i,0.03,rad*2.2,0.03,i.col('teal'));m.add(sp)}else m=new T3.Mesh(new T3.TorusGeometry(rad,0.018,8,28),i.mat(i.col('blue')));m.rotation.y=v.kind==='tor'?0:PI/2;m.position.x=-Lb/2+x*Lb;m.userData.x=x;i.dyn.add(m);marks.push(m)}
  const wall=x=>{const w=box(i,0.1,0.9,0.9,i.col('mut'));w.position.x=x;i.dyn.add(w)};if(v.bc!=='free')wall(-Lb/2-0.05);if(v.bc==='ff')wall(Lb/2+0.05);
  let em=null;if(v.bc==='fm'){em=box(i,0.35,0.7,0.7,i.col('amber'));em.position.x=Lb/2+0.175;i.dyn.add(em)}
  W3={marks,r,Lb,em,tor:v.kind==='tor',per:1.4/Math.sqrt(r.fn/r.f[0]),amp:Lb/N*0.45};i.fit(6.2)},
 t=>{const S=W3;if(!S.marks)return;const sn=Math.sin(2*PI*t/S.per);S.marks.forEach(m=>{const u=S.r.shape(m.userData.x)*sn;if(S.tor)m.rotation.x=u*0.9;else m.position.x=-S.Lb/2+m.userData.x*S.Lb+S.amp*u});
  if(S.em){const u=S.r.shape(1)*sn;if(S.tor)S.em.rotation.x=u*0.9;else S.em.position.x=S.Lb/2+0.175+S.amp*u}});

/* ---------- Rotor whirl: a bowed shaft whirling, the disc spinning with its heavy spot ---------- */
let R3={};
wrap('whirl',260,v=>{const i=FB.v3('x3-whirl');if(!i)return;const T3=i.T3;i.clear();
  const r=FB.WHL(v),Ls=4.2,amp=Math.min(0.55,0.12*Math.min(r.ra,6)),bear=x=>{const b=box(i,0.18,0.5,0.5,i.col('mut'));b.position.x=x;i.dyn.add(b)};bear(-Ls/2);bear(Ls/2);
  const seg=()=>{const c=new T3.Mesh(new T3.CylinderGeometry(0.045,0.045,1,14),i.mat(i.col('ink')));i.dyn.add(c);return c},s1=seg(),s2=seg();
  const disc=new T3.Group(),dm=new T3.Mesh(new T3.CylinderGeometry(0.6,0.6,0.14,40),i.mat(i.col('blue'),{transparent:true,opacity:0.85}));dm.rotation.z=PI/2;disc.add(dm);
  const hs=new T3.Mesh(new T3.SphereGeometry(0.08,14,10),i.mat(i.col('red')));hs.position.set(0.09,0.45,0);disc.add(hs);i.dyn.add(disc);
  const orb=new T3.Mesh(new T3.TorusGeometry(Math.max(0.01,amp),0.008,6,48),i.mat(i.col('blue'),{transparent:true,opacity:0.5}));orb.rotation.y=PI/2;i.dyn.add(orb);
  R3={s1,s2,disc,amp,ph:r.ph,Ls,per:Math.max(0.5,1.6/Math.max(0.35,r.q))};if(!i.user){i.yaw=-0.85;i.pitch=0.3}i.fit(6.6)},
 t=>{const S=R3;if(!S.disc)return;const a=2*PI*t/S.per,c=new THREE.Vector3(0,S.amp*Math.cos(a-S.ph),S.amp*Math.sin(a-S.ph));S.disc.position.copy(c);S.disc.rotation.x=a;
  const place=(m,p0,p1)=>{const d=p1.clone().sub(p0),L=d.length();m.position.copy(p0).addScaledVector(d,0.5);m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize())};
  place(S.s1,new THREE.Vector3(-S.Ls/2,0,0),c);place(S.s2,c,new THREE.Vector3(S.Ls/2,0,0))});
}
