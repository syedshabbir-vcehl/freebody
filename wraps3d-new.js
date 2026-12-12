/* 3D views for the newer chapters: combined loading, indeterminate beams, fatigue, transient response, MDOF buildings, modal testing.
   Same pattern as wraps3d.js: a drag-to-rotate three.js view above the 2D figures, rebuilt when sliders move, animated by tick. */
{
const T=FB.T,PI=Math.PI;
const wrap=(id,h,upd,tk)=>{const t=T[id];if(!t)return;const f0=t.fig,d0=t.draw;t.fig=()=>FB.fig3('x3-'+id,h)+f0();t.draw=v=>{const r=d0(v);try{upd(v);tk&&tk(0.3)}catch(e){console.warn(e)}return r};if(tk){const t0=t.tick;t.tick=x=>{t0&&t0(x);try{tk(x)}catch(e){}}}};
function deform(g,f,c){const p=g.attributes.position,n=p.count,col=new Float32Array(n*3);for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=f(x,y,z);p.setXYZ(i,q[0],q[1],q[2]);if(c){const k=c(x,y,z);col[i*3]=k.r;col[i*3+1]=k.g;col[i*3+2]=k.b}}if(c)g.setAttribute('color',new THREE.BufferAttribute(col,3));p.needsUpdate=true;g.computeVertexNormals();return g}
/* stress colour: 0 → pale teal, 0.5 → amber, 1 and above → red */
const heat=(i,q)=>{const a=i.col('teal'),b=i.col('amber'),c=i.col('red'),pale=new i.T3.Color(0xe6efed);q=Math.max(0,Math.min(1.2,q));return q<0.5?pale.clone().lerp(a,q*2):q<0.8?a.clone().lerp(b,(q-0.5)/0.3):b.clone().lerp(c,Math.min(1,(q-0.8)/0.3))};
const sign=(i,q)=>{const pale=new i.T3.Color(0xeef2f1);q=Math.max(-1,Math.min(1,q));return q>=0?pale.clone().lerp(i.col('red'),q):pale.clone().lerp(i.col('blue'),-q)};
const helix=(i,r,turns,col)=>{const pts=[];for(let k=0;k<=turns*24;k++){const a=k/24*2*PI;pts.push(new i.T3.Vector3(r*Math.cos(a),k/(turns*24),r*Math.sin(a)))}return new i.T3.Line(new i.T3.BufferGeometry().setFromPoints(pts),new i.T3.LineBasicMaterial({color:col}))};
const curl=(i,r,ax,pos,col)=>{const T3=i.T3,g=new T3.Group(),tor=new T3.Mesh(new T3.TorusGeometry(r,0.03,8,40,PI*1.4),i.mat(col)),cone=new T3.Mesh(new T3.ConeGeometry(0.08,0.22,14),i.mat(col)),a=PI*1.4;
  cone.position.set(r*Math.cos(a),r*Math.sin(a),0);cone.rotation.z=a;g.add(tor,cone);if(ax==='x')g.rotation.y=PI/2;else if(ax==='z')g.rotation.z=0;g.position.copy(pos);return g};

/* ---------- Combined loading: a shaft coloured by its combined (von Mises) stress ---------- */
wrap('combined',280,v=>{const i=FB.v3('x3-combined');if(!i)return;const T3=i.T3;i.clear();
  const r=FB.CMB(v),Lu=3.2,ro=0.26+0.3*Math.min(1,v.d/120),gx=0.55,gw=0.22,notch=v.Kt>1.04,gd=notch?Math.min(0.45,(v.Kt-1)*0.25):0,prof=[];
  for(let k=0;k<=4;k++)prof.push(new T3.Vector2(ro*k/4,0));
  for(let k=1;k<=90;k++){const y=Lu*k/90,u=(y-gx)/gw,dip=notch&&Math.abs(u)<1?gd*ro*Math.cos(u*PI/2)**2:0;prof.push(new T3.Vector2(ro-dip,y))}
  for(let k=3;k>=0;k--)prof.push(new T3.Vector2(ro*k/4,Lu));
  const g=new T3.LatheGeometry(prof,64),Z=PI*v.d**3/32,sa=v.P*1000/(PI*v.d*v.d/4),sb=v.M*1e6/Z,t0=v.T*1e6/(2*Z),bend=Math.min(0.35,0.06*v.M);
  deform(g,(x,y,z)=>[x+bend*(y/Lu)**2,y,z],(x,y,z)=>{const rr=Math.hypot(x,z);if(rr<ro*0.6)return new T3.Color(0xe6efed);const th=Math.atan2(z,x),u=(y-gx)/gw,k=notch&&Math.abs(u)<1.3?1+(v.Kt-1)*Math.max(0,1-Math.abs(u)/1.3):1,s=k*(sa+sb*Math.cos(th)),tt=k*t0;return heat(i,Math.sqrt(s*s+3*tt*tt)/v.sy)});
  const m=new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true})),grp=new T3.Group();grp.add(m);
  const wall=new T3.Mesh(new T3.BoxGeometry(ro*3.4,0.12,ro*3.4),i.mat(i.col('mut')));wall.position.y=-0.06;grp.add(wall);
  grp.rotation.z=-PI/2;grp.position.x=-Lu/2;i.dyn.add(grp);
  const end=new T3.Vector3(Lu/2+bend*0+0.05,bend,0);
  if(Math.abs(v.P)>0.5){const dir=new T3.Vector3(v.P>0?1:-1,0,0),from=v.P>0?end.clone().add(new T3.Vector3(0.1,0,0)):end.clone().add(new T3.Vector3(0.75,0,0));i.arrow(from,dir,0.6,i.col('blue'))}
  if(v.M>0.01)i.dyn.add(curl(i,ro*1.9,'z',new T3.Vector3(Lu/2-0.15,bend,0),i.col('red')));
  if(v.T>0.01)i.dyn.add(curl(i,ro*1.5,'x',new T3.Vector3(Lu/2+0.2,bend,0),i.col('teal')));
  i.fit(6.2)});

/* ---------- Indeterminate beams: the deflected beam coloured by bending moment ---------- */
wrap('indet',250,v=>{const i=FB.v3('x3-indet');if(!i)return;const T3=i.T3;i.clear();
  const r=FB.IND(v),Lu=4.4,n=r.xs.length-1,ym=Math.max(1e-9,...r.Y.map(Math.abs)),Mm=Math.max(1e-9,...r.Ms.map(Math.abs)),amp=0.45,
   at=(arr,x)=>{const q=(x/Lu+0.5)*n,k=Math.max(0,Math.min(n-1,Math.floor(q))),f=q-k;return arr[k]*(1-f)+arr[k+1]*f};
  const g=new T3.BoxGeometry(Lu,0.22,0.55,120,2,2);deform(g,(x,y,z)=>[x,y+amp*at(r.Y,x)/ym,z],(x,y,z)=>sign(i,at(r.Ms,x)/Mm));i.dyn.add(new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true})));
  const ghost=new T3.Mesh(new T3.BoxGeometry(Lu,0.02,0.56),i.mat(i.col('mut'),{transparent:true,opacity:0.35}));ghost.position.y=-0.11;i.dyn.add(ghost);
  const wall=x=>{const w=new T3.Mesh(new T3.BoxGeometry(0.16,1.3,0.9),i.mat(i.col('mut')));w.position.x=x;i.dyn.add(w)},
   pin=x=>{const c=new T3.Mesh(new T3.ConeGeometry(0.16,0.3,4),i.mat(i.col('mut')));c.position.set(x,-0.27,0);i.dyn.add(c)},
   roll=x=>{const c=new T3.Mesh(new T3.CylinderGeometry(0.1,0.1,0.6,20),i.mat(i.col('mut')));c.rotation.x=PI/2;c.position.set(x,-0.22,0);i.dyn.add(c)};
  if(v.sp==='ss')pin(-Lu/2);else wall(-Lu/2-0.08);if(v.sp==='ff')wall(Lu/2+0.08);else roll(Lu/2);
  if(v.w>0)for(let k=0;k<=10;k++){const x=-Lu/2+Lu*k/10;i.arrow(new T3.Vector3(x,0.75+amp*at(r.Y,x)/ym,0),new T3.Vector3(0,-1,0),0.55,i.col('red'))}
  if(v.P>0){const x=-Lu/2+Lu*v.ap/100;i.arrow(new T3.Vector3(x,1.15+amp*at(r.Y,x)/ym,0),new T3.Vector3(0,-1,0),0.95,i.col('red'))}
  i.fit(5.6)});

/* ---------- Fatigue: Wöhler's rotating-bending test; a marked point cycles through tension and compression ---------- */
let F3={};
wrap('fatigue',250,v=>{const i=FB.v3('x3-fatigue');if(!i)return;const T3=i.T3;i.clear();
  const Lu=3.4,prof=[];for(let k=0;k<=4;k++)prof.push(new T3.Vector2(0.3*k/4,0));for(let k=1;k<=80;k++){const y=Lu*k/80,u=(y-Lu/2)/(Lu/2);prof.push(new T3.Vector2(0.3-0.12*Math.exp(-u*u*6)*(v.Kf>1.04?1:0.6)-(v.Kf>1.04&&Math.abs(y-Lu/2)<0.05?0.05*(v.Kf-1):0),y))}for(let k=3;k>=0;k--)prof.push(new T3.Vector2(0.3*k/4,Lu));
  const g=new T3.LatheGeometry(prof,64),amp=v.Kf*v.sa,big=Math.max(1,Math.abs(v.sm)+amp);
  deform(g,(x,y,z)=>[x,y,z],(x,y,z)=>{const th=Math.atan2(z,x);return sign(i,(v.sm+amp*(x/(Math.hypot(x,z)||1)))/big)});
  const spec=new T3.Mesh(g,i.mat(0xffffff,{vertexColors:true})),grp=new T3.Group();grp.add(spec);grp.rotation.z=-PI/2;grp.position.x=-Lu/2;i.dyn.add(grp);
  [-1,1].forEach(s=>{const b=new T3.Mesh(new T3.BoxGeometry(0.3,0.5,0.6),i.mat(i.col('mut')));b.position.set(s*(Lu/2+0.2),0,0);i.dyn.add(b);i.arrow(new T3.Vector3(s*(Lu/2-0.4),-0.35,0),new T3.Vector3(0,-1,0),0.5,i.col('red'))});
  const dot=new T3.Mesh(new T3.SphereGeometry(0.06,16,12),i.mat(i.col('amber')));i.dyn.add(dot);
  const disc=new T3.Mesh(new T3.CylinderGeometry(0.42,0.42,0.05,36),i.mat(i.col('panel')));disc.rotation.z=PI/2;disc.position.x=Lu/2+0.42;i.dyn.add(disc);
  const spoke=new T3.Mesh(new T3.BoxGeometry(0.06,0.7,0.06),i.mat(i.col('ink')));spoke.position.x=Lu/2+0.45;i.dyn.add(spoke);
  F3={dot,spoke,r:0.3-(v.Kf>1.04?0.12+0.05*(v.Kf-1):0.072)+0.035};i.fit(5.8)},
 t=>{if(!F3.dot)return;const a=2*PI*t/2.4;F3.dot.position.set(0,F3.r*Math.cos(a),F3.r*Math.sin(a));F3.spoke.rotation.x=a});

/* ---------- Transient response: a mass on a spring, replaying the computed response ---------- */
let R3={};
wrap('transient',250,v=>{const i=FB.v3('x3-transient');if(!i)return;const T3=i.T3;i.clear();
  const tEnd=Math.max(4,v.b+3),sim=FB.TRN.sim(v.sh,v.b,v.z,tEnd,1/100);
  const ground=new T3.Mesh(new T3.BoxGeometry(2,0.08,1.2),i.mat(i.col('mut')));ground.position.y=-1.2;i.dyn.add(ground);
  const blk=new T3.Mesh(new T3.BoxGeometry(0.9,0.5,0.9),i.mat(i.col('blue')));i.dyn.add(blk);
  const sp=helix(i,0.18,8,i.col('ink'));sp.position.y=-1.16;i.dyn.add(sp);
  const stat=new T3.Mesh(new T3.BoxGeometry(1.3,0.01,1.0),i.mat(i.col('amber'),{transparent:true,opacity:0.35}));stat.position.y=0.35-0.32;i.dyn.add(stat);
  const arr=new T3.ArrowHelper(new T3.Vector3(0,-1,0),new T3.Vector3(0,1.4,0),0.8,i.col('red'),0.25,0.15);i.dyn.add(arr);
  R3={blk,sp,arr,sim,tEnd,y0:0.35,s:0.32};i.fit(6)},
 t=>{const S=R3;if(!S.blk)return;const tt=(t/1.3)%S.tEnd,k=Math.min(S.sim.X.length-1,Math.round(tt*100)),x=S.sim.X[k],F=S.sim.F[k],y=S.y0-S.s*x;
  S.blk.position.y=y;S.sp.scale.y=Math.max(0.05,(y-0.25)-(-1.16));S.arr.visible=F>0.02;S.arr.position.set(0,y+0.25+0.85*F+0.05,0);S.arr.setLength(Math.max(0.05,0.8*F),0.25,0.15)});

/* ---------- MDOF: the building swaying in the chosen mode ---------- */
let B3={};
const building=(i,N,fh,hw)=>{const T3=i.T3,floors=[],cols=[];const base=new T3.Mesh(new T3.BoxGeometry(hw*2+0.5,0.1,1.4),i.mat(i.col('mut')));base.position.y=-0.05;i.dyn.add(base);
  for(let j=0;j<N;j++){const sl=new T3.Mesh(new T3.BoxGeometry(hw*2+0.2,0.09,1.1),i.mat(i.col('blue')));i.dyn.add(sl);floors.push(sl);
   for(const cx of [-hw,hw])for(const cz of [-0.45,0.45]){const c=new T3.Mesh(new T3.BoxGeometry(0.05,1,0.05),i.mat(i.col('ink')));c.userData={cx,cz,j};i.dyn.add(c);cols.push(c)}}
  return {floors,cols,place(xs){floors.forEach((f,j)=>f.position.set(xs[j],(j+1)*fh,0));cols.forEach(c=>{const {cx,cz,j}=c.userData,x0=j?xs[j-1]:0,x1=xs[j],y0=j*fh,y1=(j+1)*fh,dx=x1-x0,L=Math.hypot(dx,fh);c.position.set(cx+(x0+x1)/2,(y0+y1)/2,cz);c.scale.y=L;c.rotation.z=-Math.atan2(dx,fh)})}}};
wrap('mdof',300,v=>{const i=FB.v3('x3-mdof');if(!i)return;i.clear();
  const r=FB.BLD(v),N=r.N,md=Math.min(Math.max(1,Math.round(v.mode)),N)-1,fh=Math.min(0.55,2.6/N),b=building(i,N,fh,0.55);
  B3={b,ph:r.modes[md].map(x=>x/Math.max(...r.modes[md].map(Math.abs))),amp:0.45,per:0.9+0.6/(md+1)};b.place(B3.ph.map(()=>0));i.root.position.y=-N*fh/2;i.fit(4.8+N*0.35)},
 t=>{const S=B3;if(!S.b)return;const c=Math.cos(2*PI*t/S.per);S.b.place(S.ph.map(p=>S.amp*p*c))});

/* ---------- Modal testing: a hammer taps the top of the frame and it rings in its modes ---------- */
let H3={};
wrap('frf',280,v=>{const i=FB.v3('x3-frf');if(!i)return;const T3=i.T3;i.clear();
  const two=v.sys==='2dof',N=two?2:1,r=two?FB.BLD({N:2,m:1,k:1}):{w:[1],modes:[[1]]},fh=two?0.9:1.2,b=building(i,N,fh,0.55);
  const modes=r.modes.map(ph=>{const n=Math.sqrt(ph.reduce((s,x)=>s+x*x,0));return ph.map(x=>x/n)}),wr=r.w.map(w=>w/r.w[0]);
  const acc=new T3.Mesh(new T3.BoxGeometry(0.16,0.12,0.16),i.mat(i.col('amber')));i.dyn.add(acc);
  const ham=new T3.Group(),head=new T3.Mesh(new T3.CylinderGeometry(0.11,0.11,0.32,20),i.mat(i.col('red'))),hand=new T3.Mesh(new T3.CylinderGeometry(0.03,0.03,0.9,10),i.mat(i.col('ink')));head.rotation.z=PI/2;hand.position.y=-0.45;ham.add(head,hand);i.dyn.add(ham);
  H3={b,modes,wr,z:v.z,N,fh,acc,ham};b.place(modes[0].map(()=>0));i.root.position.y=-N*fh/2;i.fit(5.4)},
 t=>{const S=H3;if(!S.b)return;const cyc=4.5,tc=t%cyc,w1=2*PI/0.9;let xs=S.modes[0].map(()=>0);
  if(tc>0.4){const tt=tc-0.4;xs=xs.map((_,j)=>S.modes.reduce((s,ph,k)=>{const w=w1*S.wr[k],wd=w*Math.sqrt(1-S.z*S.z);return s-ph[j]*ph[S.N-1]*Math.exp(-Math.max(S.z,0.03)*w*tt)*Math.sin(wd*tt)/S.wr[k]},0)*0.5)}
  S.b.place(xs);const top=xs[S.N-1],y=S.N*S.fh;S.acc.position.set(top,y+0.11,0);/* the hammer is fixed in space: it swings in, strikes the top floor at rest, and rebounds; the floor is pushed away from it */
  const hx=tc<0.4?0.82+0.6*(1-(tc/0.4)**2):0.82+0.6*(1-Math.exp(-(tc-0.4)*7));S.ham.position.set(hx,y,0)});
}
