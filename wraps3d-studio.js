/* 3D scenes for the chapters that had none, plus shared props (springs, dampers, struts, trace ribbons, people).
   Every scene is computed from the same controls and formulas as the chapter's 2D figure. */
{
const T=FB.T,D2R=Math.PI/180,TAU=2*Math.PI,fmt=FB.fmt,mx=(...a)=>Math.max(...a),mn=(...a)=>Math.min(...a);
const wrap=(id,h,upd,tk)=>{const t=T[id];if(!t)return;const f0=t.fig,d0=t.draw;t.fig=()=>FB.fig3('x3-'+id,h)+f0();t.draw=v=>{const r=d0(v);const i=FB.v3('x3-'+id);if(i)try{i.clear();upd(i,v);tk&&tk(FB.clock.t/1000+0.3,i)}catch(e){console.warn(e)}return r};
  if(tk){const t0=t.tick;t.tick=x=>{t0&&t0(x);const el=document.getElementById('x3-'+id),i=el&&el._v;if(i)try{tk(x,i)}catch(e){}}}};
/* ---------- props ---------- */
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const put=(i,g,m,x=0,y=0,z=0,p)=>{const o=new i.T3.Mesh(g,m);o.position.set(x,y,z);(p||i.dyn).add(o);return o};
const box=(i,w,h,d,m,x,y,z,p)=>put(i,new i.T3.BoxGeometry(w,h,d),m,x,y,z,p);
const ball=(i,r,m,x,y,z,p)=>put(i,new i.T3.SphereGeometry(r,32,20),m,x,y,z,p);
const cyl=(i,r,l,m,x,y,z,p,r2=r)=>put(i,new i.T3.CylinderGeometry(r2,r,l,40),m,x,y,z,p);
/* a rod between two points; .to(a,b) moves it */
const rod=(i,a,b,r,m,p)=>{const o=cyl(i,r,1,m,0,0,0,p);o.to=(a,b)=>{const d=b.clone().sub(a),L=d.length()||1e-4;o.position.copy(a).addScaledVector(d,0.5);o.scale.set(1,L,1);o.quaternion.setFromUnitVectors(V(0,1,0),d.multiplyScalar(1/L));return o};return o.to(a,b)};
const pin=(i,x,y,z=0,r=0.09,l=0.3)=>{const o=cyl(i,r,l,i.steel(),x,y,z);o.rotation.x=Math.PI/2;return o};
/* a coil spring along +x or +y: .set(length) */
const spring=(i,r,n,w,m,axis='y',p)=>{const pts=[];for(let k=0;k<=n*20;k++){const a=k/20*TAU,e=mn(1,k/12,(n*20-k)/12);pts.push(V(r*Math.cos(a)*e,k/(n*20),r*Math.sin(a)*e))}
  const g=new i.T3.TubeGeometry(new i.T3.CatmullRomCurve3(pts),n*22,w,8,false),o=new i.T3.Mesh(g,m),q=new i.T3.Group();q.add(o);if(axis==='x')q.rotation.z=-Math.PI/2;(p||i.dyn).add(q);
  const P=g.attributes.position,N=P.count,y0=new Float32Array(N),c0=new Float32Array(N);for(let k=0;k<N;k++){const ring=Math.floor(k/9)/(n*22);c0[k]=g.parameters.path.getPointAt(mn(1,ring)).y;y0[k]=P.getY(k)-c0[k]}
  q.set=L=>{for(let k=0;k<N;k++)P.setY(k,c0[k]*L+y0[k]);P.needsUpdate=true;return q};return q.set(1)};
/* a viscous damper along +x or +y between 0 and L */
const damper=(i,r,L0,axis='y',p)=>{const q=new i.T3.Group(),a=cyl(i,r,L0*0.55,i.glass(i.col('mut'),{opacity:0.45}),0,L0*0.275,0,q),b=cyl(i,r*0.9,0.05,i.steel(),0,0,0,q),c=cyl(i,r*0.28,1,i.steel(),0,0,0,q);if(axis==='x')q.rotation.z=-Math.PI/2;(p||i.dyn).add(q);
  q.set=L=>{const y=mx(0.06,mn(L0*0.5,L-L0*0.55));b.position.y=y;c.scale.y=mx(0.05,L-y);c.position.y=(L+y)/2;return q};return q.set(L0)};
/* a ribbon that remembers: like the paper trace of a chart recorder */
const ribbon=(i,n,w,c,p,o={})=>{const g=new i.T3.BufferGeometry(),P=new Float32Array(n*6),C=new Float32Array(n*8),ix=[];for(let k=0;k<n-1;k++){const a=k*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new i.T3.BufferAttribute(P,3));g.setIndex(ix);
  const m=new i.T3.MeshBasicMaterial(Object.assign({color:c,side:i.T3.DoubleSide,transparent:true,opacity:0.95,depthWrite:false},o)),q=new i.T3.Mesh(g,m);q.frustumCulled=false;q.userData.noshadow=true;(p||i.dyn).add(q);
  q.set=f=>{const A=[];for(let k=0;k<n;k++)A.push(f(k/(n-1)));for(let k=0;k<n;k++){const a=A[k],b=A[mx(0,k-1)],c=A[mn(n-1,k+1)],t=a[3]===undefined?w/2:a[3];let nx=b[1]-c[1],ny=c[0]-b[0];const l=Math.hypot(nx,ny)||1;nx*=t/l;ny*=t/l;P[k*6]=a[0]-nx;P[k*6+1]=a[1]-ny;P[k*6+2]=a[2];P[k*6+3]=a[0]+nx;P[k*6+4]=a[1]+ny;P[k*6+5]=a[2]}g.attributes.position.needsUpdate=true;return q};return q};
const tube=(i,pts,r,m,p)=>{const o=new i.T3.Mesh(new i.T3.TubeGeometry(new i.T3.CatmullRomCurve3(pts),mx(8,pts.length*3),r,10,false),m);(p||i.dyn).add(o);return o};
const wall=(i,x,y,h,d=1.4,side=-1)=>box(i,0.16,h,d,i.mat(i.col('mut'),{roughness:0.8}),x+side*0.08,y,0);
const plate=(i,w,d,y,x=0)=>box(i,w,0.1,d,i.mat(i.col('mut'),{roughness:0.8}),x,y-0.05,0);
const dress=m=>m;
/* a little person: height s */
const person=(i,s,c,p)=>{const g=new i.T3.Group(),m=i.mat(i.col(c),{roughness:0.6}),k=i.mat(i.col('ink'),{roughness:0.7});ball(i,0.12*s,i.mat(0xe0ac84,{roughness:0.7}),0,0.88*s,0,g);cyl(i,0.1*s,0.36*s,m,0,0.58*s,0,g,0.13*s);for(const q of [-1,1]){cyl(i,0.045*s,0.42*s,k,0,0.21*s,q*0.06*s,g);const a=cyl(i,0.035*s,0.36*s,m,0.1*s,0.62*s,q*0.14*s,g);a.rotation.z=1.0}(p||i.dyn).add(g);return g};
FB.S3={V,put,box,ball,cyl,rod,pin,spring,damper,ribbon,tube,wall,plate,person,wrap};
const num=(x,u='')=>`<b>${fmt(x)}</b>${u?' '+u:''}`;

/* ---------- Forces: the force table. Cables run over pulleys to hanging weights and pull a ring ---------- */
wrap('forces',300,(i,v)=>{i.pitch=i.def?i.pitch:0.72;i.yaw=i.def?i.yaw:-0.12;const R=1.75,top=0,cs=['blue','red','ink'],F=[1,2,3].map(k=>({f:v['F'+k],a:v['a'+k]*D2R}));
  let X=0,Y=0,S=0;F.forEach(p=>{X+=p.f*Math.cos(p.a);Y+=p.f*Math.sin(p.a);S+=p.f});const Rm=Math.hypot(X,Y),bal=Rm<0.002*S+0.05,off=bal?0:0.26*mn(1,Rm/mx(60,S*0.5)),C=V(off*X/mx(Rm,1e-9),0,-off*Y/mx(Rm,1e-9));
  cyl(i,R,0.1,i.mat(0xf3f6f6,{roughness:0.5}),0,top-0.05,0);const rim=put(i,new i.T3.TorusGeometry(R,0.05,12,90),i.steel(),0,top-0.05,0);rim.rotation.x=Math.PI/2;cyl(i,0.16,1.2,i.steel(),0,-0.7,0);cyl(i,0.8,0.08,i.mat(i.col('mut')),0,-1.32,0);
  const tick=i.mat(i.col('mut'));for(let k=0;k<72;k++){const a=k*5*D2R,l=k%6?0.08:0.18,o=box(i,l,0.006,0.012,tick,(R-0.1-l/2)*Math.cos(a),top+0.004,-(R-0.1-l/2)*Math.sin(a));o.rotation.y=a}
  const ring=put(i,new i.T3.TorusGeometry(0.13,0.035,14,40),i.mat(i.col(bal?'teal':'amber'),{metalness:0.6,roughness:0.25}),C.x,top+0.16,C.z);ring.rotation.x=Math.PI/2;cyl(i,0.02,0.3,i.steel(),0,top+0.13,0);
  const k=1.25/mx(...F.map(p=>p.f),Rm,1),y=top+0.16;F.forEach((p,j)=>{if(p.f<0.01)return;const d=V(Math.cos(p.a),0,-Math.sin(p.a)),e=d.clone().multiplyScalar(R+0.02).setY(y),w=0.1+0.0075*p.f,m=i.mat(i.col(cs[j]),{metalness:0.45,roughness:0.3});rod(i,C.clone().setY(y),e,0.011,i.mat(i.col('ink')));
    const pu=put(i,new i.T3.TorusGeometry(0.09,0.035,10,30),i.steel(),e.x+d.x*0.02,y-0.09,e.z+d.z*0.02);pu.rotation.y=p.a;const h=V(e.x+d.x*0.11,0,e.z+d.z*0.11);rod(i,V(h.x,y-0.09,h.z),V(h.x,-0.55,h.z),0.011,i.mat(i.col('ink')));cyl(i,0.17,w,m,h.x,-0.55-w/2,h.z);cyl(i,0.03,0.1,i.steel(),h.x,-0.52,h.z);
    i.arrow(C.clone().setY(y+0.05),d,p.f*k,i.col(cs[j]));i.label(C.clone().setY(y+0.2).addScaledVector(d,p.f*k),`<b>F${j+1}</b> ${fmt(p.f)} N`,cs[j])});
  if(!bal){const d=V(X/Rm,0,-Y/Rm);i.arrow(C.clone().setY(y+0.13),d,Rm*k,i.col('amber'));i.label(C.clone().setY(y+0.42).addScaledVector(d,Rm*k*0.8),`<b>R</b> ${fmt(Rm)} N`,'amber')}else i.label(V(0,0.62,0),'<b>Balanced</b>: R = 0','teal')});

/* ---------- Free-body diagrams: the ladder with its climber. If the floor cannot supply the friction, it slides ---------- */
const LD={};wrap('fbd',320,(i,v)=>{i.yaw=i.def?i.yaw:-0.3;i.pitch=i.def?i.pitch:0.2;const t=v.th*D2R,s=v.s/100,NA=v.W+v.Wp,NB=(v.W/2+v.Wp*s)/Math.tan(t),safe=NB<=v.mu*NA+1e-9,L=2.6;Object.assign(LD,{t,s,safe,L});
  box(i,0.14,L*1.12,1.9,i.mat(0xdfe7e6,{roughness:0.9}),-0.07,L*0.56,0);box(i,3,0.08,1.9,i.mat(i.col('mut'),{roughness:0.95}),1.36,-0.04,0);
  const g=LD.g=new i.T3.Group();i.dyn.add(g);const w=i.mat(0xd9a441,{roughness:0.5});for(const z of [-0.24,0.24])box(i,L,0.07,0.06,w,L/2,0,z,g);for(let k=1;k<13;k++){const r=cyl(i,0.02,0.48,i.steel(),L*k/13,0,0,g);r.rotation.x=Math.PI/2}
  LD.p=v.Wp>0?person(i,0.62,'blue'):null;const km=0.95/mx(NA,NB,v.Wp,1),A=(d,f,c,n)=>{const a=i.arrow(V(),d,mx(0.12,f*km),i.col(c)),l=i.label(V(),`<b>${n}</b> ${fmt(f)} N`,c);return{a,l,d,len:mx(0.12,f*km)}};
  LD.f={NA:A(V(0,1,0),NA,'teal','N<sub>A</sub>'),FA:A(V(-1,0,0),NB,safe?'amber':'red','F needed'),NB:A(V(1,0,0),NB,'teal','N<sub>B</sub>'),W:A(V(0,-1,0),v.W,'ink','W'),Wp:v.Wp>0?A(V(0,-1,0),v.Wp,'blue','W<sub>P</sub>'):null};
  LD.m=i.label(V(1.75,L*1.0,0),safe?'<b>Holds</b>':'<b>Slips</b>: the floor can’t grip enough',safe?'teal':'red')},
 (x,i)=>{if(!LD.g)return;const u=x%3.4;let t=LD.t;if(!LD.safe){const q=mx(0,mn(1,(u-0.9)/1.3));t=LD.t*(1-q*q)+0.05*q*q}const L=LD.L,A=V(L*Math.cos(t)+0.02,0.04,0),B=V(0.04,L*Math.sin(t)+0.04,0);LD.g.position.copy(A);LD.g.rotation.z=Math.PI-t;const at=q=>A.clone().lerp(B,q),z=0.42;
  if(LD.p){const q=at(LD.s);LD.p.position.set(q.x+0.05*Math.sin(t),q.y+0.03,0);LD.p.rotation.y=Math.PI}
  const S=(o,p,tail)=>{if(!o)return;p=p.clone().setZ(z);const b=tail?p:p.clone().addScaledVector(o.d,-o.len);o.a.position.copy(b);o.l.at.copy(tail?p.clone().addScaledVector(o.d,o.len+0.13):b.clone().addScaledVector(o.d,-0.13))};S(LD.f.NA,A.clone().add(V(0,0,0)),0);LD.f.NA.a.position.set(A.x,A.y,z);LD.f.NA.l.at.set(A.x+0.42,A.y+LD.f.NA.len*0.8,z);S(LD.f.FA,A,1);LD.f.FA.l.at.y-=0.16;S(LD.f.NB,B,1);LD.f.NB.l.at.x+=0.22;S(LD.f.W,at(0.5),1);S(LD.f.Wp,at(LD.s).add(V(0.12,0,0)),1);LD.f.W.l.at.x-=0.24;if(LD.f.Wp)LD.f.Wp.l.at.x+=0.36;if(LD.f.Wp)LD.f.Wp.l.at.y+=0.2;LD.f.FA.l.at.x-=0.25});

/* ---------- Truss: a twin-girder footbridge. Blue members are pulled, red are pushed; thicker means more force ---------- */
wrap('truss',300,(i,v)=>{const a=v.L/3,h=v.h,nd=[[0,0],[a,0],[2*a,0],[3*a,0],[a/2,h],[1.5*a,h],[2.5*a,h]],mb=[[0,1],[1,2],[2,3],[4,5],[5,6],[0,4],[4,1],[1,5],[5,2],[2,6],[6,3]],A=Array.from({length:14},()=>Array(14).fill(0)),b=Array(14).fill(0);
  mb.forEach(([p,q],k)=>{const dx=nd[q][0]-nd[p][0],dy=nd[q][1]-nd[p][1],l=Math.hypot(dx,dy);A[2*p][k]+=dx/l;A[2*p+1][k]+=dy/l;A[2*q][k]-=dx/l;A[2*q+1][k]-=dy/l});A[0][11]=1;A[1][12]=1;A[7][13]=1;const ld=v.nd==='top'?[4,5,6]:[+v.nd];ld.forEach(n=>{b[2*n+1]+=v.P});
  const x=FB.solve(A,b)||Array(14).fill(0),F=x.slice(0,11),fm=mx(...F.map(Math.abs),1e-9),sc=mn(4.6/v.L,2.1/h),X=n=>nd[n][0]*sc-v.L*sc/2,Y=n=>nd[n][1]*sc,W=0.5;
  for(const z of [-W,W]){mb.forEach(([p,q],k)=>{const f=F[k],z0=Math.abs(f)<fm*1e-6;const m=i.mat(z0?i.col('mut'):FB.ramp(i,(f>0?1:-1)*(0.3+0.7*Math.abs(f)/fm)),{metalness:0.35,roughness:0.32});rod(i,V(X(p),Y(p),z),V(X(q),Y(q),z),0.032+0.05*Math.abs(f)/fm,m)});nd.forEach((_,n)=>{const g=cyl(i,0.11,0.1,i.steel(),X(n),Y(n),z);g.rotation.x=Math.PI/2})}
  for(const n of [0,1,2,3,4,5,6])rod(i,V(X(n),Y(n),-W),V(X(n),Y(n),W),0.026,i.steel());for(let k=0;k<22;k++)box(i,4.6/22*0.86*(v.L*sc/4.6),0.05,W*1.8,i.mat(0xc2a27a,{roughness:0.85}),X(0)+(k+0.5)*v.L*sc/22,0.05,0);
  for(const n of [0,3]){box(i,0.5,0.9,1.6,i.mat(i.col('mut'),{roughness:0.95}),X(n),-0.62,0);if(n)for(const q of [-0.09,0.09]){const c=cyl(i,0.055,1.2,i.steel(),X(n)+q,-0.115,0);c.rotation.x=Math.PI/2}else{const c=put(i,new i.T3.ConeGeometry(0.13,0.16,4),i.steel(),X(n),-0.09,0)}}
  if(v.P>0)ld.forEach(n=>{const l=0.35+0.55*v.P/100;for(const z of [-W,W])i.arrow(V(X(n),Y(n)+l+0.1,z),V(0,-1,0),l,i.col('ink'));i.label(V(X(n),Y(n)+l+0.28,0),`<b>P</b> ${fmt(v.P)} kN`)});
  if(v.P>0){const s=F.map((f,k)=>[Math.abs(f),k]).sort((p,q)=>q[0]-p[0]),t=s.find(q=>F[q[1]]>0),c=s.find(q=>F[q[1]]<0),mid=k=>V((X(mb[k][0])+X(mb[k][1]))/2,(Y(mb[k][0])+Y(mb[k][1]))/2,W+0.12);if(t)i.label(mid(t[1]),`pulled <b>${fmt(t[0])}</b> kN`,'blue');if(c)i.label(mid(c[1]),`pushed <b>${fmt(c[0])}</b> kN`,'red')}});

/* ---------- Frames: a wall bracket with a strut, carrying a hanging crate ---------- */
const FM={};wrap('frames',310,(i,v)=>{const s=2.9/mx(v.L,v.hD),L=v.L*s,h=v.hD*s,a=v.a/100*L,c=v.c/100*L,F=v.P*(v.a/100*v.L)*Math.hypot(v.c/100*v.L,v.hD)/(mx(1e-6,v.c/100*v.L)*v.hD),el=Math.hypot(c,h),r=mn(1,F/mx(1,v.P)/4);
  box(i,0.18,h+1.5,1.6,i.mat(0xdfe7e6,{roughness:0.95}),-0.09,-h/2-0.05,0);for(let k=0;k<6;k++)box(i,0.02,0.02,1.6,i.mat(i.col('mut')),0.004,-h-0.5+k*(h+1.2)/5,0);
  box(i,L+0.12,0.16,0.2,i.mat(i.col('blue'),{metalness:0.3}),L/2,0,0);rod(i,V(0,-h,0),V(c,-0.02,0),0.06+0.03*r,i.mat(FB.ramp(i,-0.25-0.75*r),{metalness:0.3}));box(i,0.07,0.34,0.4,i.steel(),0.035,0,0);box(i,0.07,0.34,0.4,i.steel(),0.035,-h,0);pin(i,0.07,0);pin(i,0.05,-h);pin(i,c,-0.03);
  const g=FM.g=new i.T3.Group();g.position.set(a,-0.08,0);i.dyn.add(g);rod(i,V(0,0,0),V(0,-0.62,0),0.016,i.mat(i.col('ink')),g);const b=0.28+0.3*Math.cbrt(v.P/50);if(v.P>0)box(i,b,b,b,i.mat(i.col('amber'),{roughness:0.75}),0,-0.62-b/2,0,g);
  if(v.P>0){const u=V(c/el,h/el,0),kk=0.9/mx(F,v.P,1);i.arrow(V(c,0,0.32).addScaledVector(u,-0.95*F*kk-0.05),u,mx(0.15,0.95*F*kk),i.col('red'));i.label(V(c*0.5,-h*0.5,0.35),`strut pushes <b>${fmt(F)}</b> kN`,'red');i.label(V(a,-0.62-b-0.24,0.3),`<b>P</b> ${fmt(v.P)} kN`,'amber');
   const Ax=-F*c/el,Ay=v.P-F*h/el,A=Math.hypot(Ax,Ay);if(A>1e-6){const d=V(Ax/A,Ay/A,0);i.arrow(V(0.05,0.0,0.34),d,mx(0.15,0.95*A*kk),i.col('teal'));i.label(V(0.05,0.36,0.34),`pin <b>${fmt(A)}</b> kN`,'teal')}}},
 x=>{if(FM.g)FM.g.rotation.z=0.045*Math.sin(x*2.2)});

/* ---------- Virtual work: the toggle linkage makes a tiny pretend move, and the works cancel ---------- */
const VW={};wrap('virtual',300,(i,v)=>{Object.assign(VW,{t:v.th*D2R,d:v.dth*D2R});const Q=v.P/2/Math.tan(VW.t);box(i,4.2,0.1,1.2,i.mat(i.col('mut'),{roughness:0.9}),1.7,-0.2,0);for(const z of [-0.34,0.34])box(i,4.0,0.05,0.05,i.steel(),1.75,-0.12,z);
  const m=i.mat(i.col('blue'),{metalness:0.35}),gh=i.glass(i.col('blue'),{opacity:0.22});VW.b=[rod(i,V(),V(1,0,0),0.07,m),rod(i,V(),V(1,0,0),0.07,m)];VW.g=[rod(i,V(),V(1,0,0),0.06,gh),rod(i,V(),V(1,0,0),0.06,gh)];pin(i,0,0,0,0.12,0.4);box(i,0.26,0.24,0.5,i.steel(),0,-0.08,0);VW.B=pin(i,0,0,0,0.11,0.36);VW.C=new i.T3.Group();i.dyn.add(VW.C);box(i,0.34,0.2,0.58,i.mat(i.col('teal'),{metalness:0.3}),0,-0.02,0,VW.C);
  const k=0.9/mx(v.P,Q,1);VW.P=v.P>0?i.arrow(V(),V(0,-1,0),mx(0.12,v.P*k),i.col('red')):null;VW.Q=v.P>0?i.arrow(V(),V(-1,0,0),mx(0.12,Q*k),i.col('amber')):null;VW.lp=mx(0.12,v.P*k);VW.lq=mx(0.12,Q*k);if(v.P>0){VW.l1=i.label(V(),`<b>P</b> ${fmt(v.P)} N`,'red');VW.l2=i.label(V(),`<b>Q</b> ${fmt(Q)} N`,'amber')}VW.l3=i.label(V(),'δy','red');VW.l4=i.label(V(),'δx','amber')},
 x=>{if(!VW.b)return;const L=1.75,g=a=>[V(L*Math.cos(a),L*Math.sin(a),0),V(2*L*Math.cos(a),0,0)],a=VW.t+VW.d*0.5*(1-Math.cos(x*TAU/2.6)),[B,C]=g(a),[B0,C0]=g(VW.t);VW.b[0].to(V(),B);VW.b[1].to(B,C);VW.g[0].to(V(),B0);VW.g[1].to(B0,C0);VW.B.position.copy(B);VW.C.position.copy(C);
  if(VW.P){VW.P.position.set(B.x,B.y+VW.lp+0.13,0);VW.l1.at.set(B.x,B.y+VW.lp+0.28,0);VW.Q.position.set(C.x+VW.lq+0.2,0,0);VW.l2.at.set(C.x+VW.lq*0.6+0.25,0.22,0)}VW.l3.at.set(B0.x-0.3,(B0.y+B.y)/2+0.12,0.1);VW.l4.at.set((C0.x+C.x)/2,-0.02,0.75)});

/* ---------- Projectile: launch, flight with velocity components, landing ---------- */
const PJ={};wrap('kinematics',320,(i,v)=>{const g0=9.81,a=v.ang*D2R,vx=v.v0*Math.cos(a),vy=v.v0*Math.sin(a),tf=(vy+Math.sqrt(vy*vy+2*g0*v.h0))/g0,R=vx*tf,H=v.h0+vy*vy/(2*g0),s=4.6/mx(R,H*1.7,4);i.yaw=i.def?i.yaw:-0.35;
  const X=x=>x*s-mx(R*s,1)/2,P=t=>V(X(vx*t),(v.h0+vy*t-g0*t*t/2)*s+0.09,0);Object.assign(PJ,{P,tf,vx,vy,s,v});const len=mx(R*s,1);box(i,len+1.4,0.08,1.6,i.mat(i.col('mut'),{roughness:0.95}),0,-0.04,0);
  if(v.h0*s>0.02)box(i,0.7,v.h0*s,1.0,i.mat(0xb9a58c,{roughness:0.95}),X(0)-0.12,v.h0*s/2,0);const c=new i.T3.Group();c.position.set(X(0),v.h0*s+0.09,0);c.rotation.z=a;i.dyn.add(c);const b=cyl(i,0.11,0.5,i.steel({color:new i.T3.Color(0x4a5560)}),0.02,0,0,c,0.09);b.rotation.z=-Math.PI/2;for(const z of [-0.13,0.13]){const w=put(i,new i.T3.TorusGeometry(0.11,0.03,10,26),i.mat(i.col('ink')),X(0)-0.06,v.h0*s+0.12,z)}
  const N=70;ribbon(i,N,0.03,i.col('blue'),null,{opacity:0.5}).set(q=>{const p=P(q*tf);return[p.x,p.y,0]});for(let k=1;k<10;k++){const p=P(tf*k/10);ball(i,0.045,i.glass(i.col('blue'),{opacity:0.45}),p.x,p.y,0)}
  if(R*s>0.3){[0.26,0.17,0.08].forEach((r,k)=>{const o=cyl(i,r,0.012+0.006*k,i.mat(k%2?0xffffff:i.col('red'),{roughness:0.6}),X(R),0.006+0.003*k,0)})}
  PJ.ball=ball(i,0.09,i.mat(i.col('amber'),{roughness:0.25,metalness:0.4}),0,0,0);PJ.a=[i.arrow(V(),V(1,0,0),1,i.col('teal')),i.arrow(V(),V(0,1,0),1,i.col('red')),i.arrow(V(),V(1,0,0),1,i.col('ink'))];PJ.l=i.label(V(),'','ink');i.label(V(X(R/2),-0.02,0.95),`range <b>${fmt(R)}</b> m`);if(vy>0)i.label(P(vy/g0).add(V(0,0.42,0)),`top <b>${fmt(H)}</b> m`)},
 x=>{if(!PJ.ball)return;const T0=mn(3.2,mx(1.4,PJ.tf*0.8)),u=mn(1,(x%(T0+0.9))/T0),t=u*PJ.tf,p=PJ.P(t),vy=PJ.vy-9.81*t,k=0.85/mx(PJ.v.v0,Math.hypot(PJ.vx,Math.sqrt(PJ.vy**2+2*9.81*PJ.v.h0)));PJ.ball.position.copy(p);const [h,w,r]=PJ.a;const S=(o,d,l)=>{o.visible=l>0.04;o.position.copy(p);if(o.visible){o.setDirection(d);o.setLength(l,mn(0.16,l*0.4),0.13)}};S(h,V(1,0,0),PJ.vx*k);S(w,V(0,Math.sign(vy)||1,0),Math.abs(vy)*k);const sp=Math.hypot(PJ.vx,vy);S(r,V(PJ.vx/sp,vy/sp,0),sp*k);PJ.l.at.copy(p).add(V(PJ.vx*k*0.5+0.1,mx(0,vy*k)+0.26,0));PJ.l.set(`<b>${fmt(sp)}</b> m/s`)});

/* ---------- Work and energy: a spring launches a block up a ramp; the columns show where the energy is ---------- */
const EN={};wrap('energy',320,(i,v)=>{const g0=9.81,t=v.th*D2R,Rr=v.m*g0*(Math.sin(t)+v.mu*Math.cos(t)),E0=0.5*v.k*v.x*v.x;let sm=E0/mx(Rr,1e-9);if(sm<v.x)sm=mx(0,2*v.x-2*Rr/v.k);const run=mn(sm,mx(6*v.x,3)),Lr=3.2,sc=(Lr-0.55)/mx(run+v.x*0.2,1e-6);
  const S=[];let s=0,q=0,T0=0;{const f=s=>((s<v.x?v.k*(v.x-s):0)-Rr)/v.m,dt=2e-4*mx(1,Math.sqrt(run)*2);if(f(0)>0)for(let k=0;k<60000;k++){q+=f(s)*dt;s+=q*dt;T0+=dt;if(k%4===0)S.push([T0,s,mx(0,q)]);if(q<=0||s>=run)break}if(!S.length)S.push([0.01,0,0])}
  Object.assign(EN,{S,T0,v,t,Rr,E0,sc,run,g0});const g=EN.g=new i.T3.Group();g.rotation.z=t;g.position.set(-1.9,0.05,0);i.dyn.add(g);box(i,Lr,0.1,1,i.mat(0xe4ebea,{roughness:0.7}),Lr/2,-0.05,0,g);box(i,0.1,0.5,1,i.mat(i.col('mut')),-0.02,0.2,0,g);
  if(t>0.03)for(const f of [0.35,0.95])for(const z of [-0.4,0.4]){const x=Lr*f;rod(i,V(-1.9+x*Math.cos(t),0,z),V(-1.9+x*Math.cos(t),0.0+x*Math.sin(t),z),0.035,i.steel())}
  box(i,5,0.06,1.6,i.mat(i.col('mut'),{roughness:0.95}),0.35,-0.03,0);const bs=EN.bs=0.3+0.12*Math.cbrt(v.m/10);EN.b=box(i,bs,bs,bs,i.mat(i.col('blue'),{metalness:0.2}),0,bs/2,0,g);EN.free=0.16+v.x*sc+0.12;EN.sp=spring(i,0.12,9,0.02,i.steel(),'x',g);EN.sp.position.set(0.03,bs/2,0);EN.x=mn(v.x*sc,1.1);
  const cs=['amber','teal','blue','red'],nm=['spring','height','motion','heat'];EN.c=cs.map((c,k)=>{const x=1.75+k*0.36,o=box(i,0.26,1,0.26,i.mat(i.col(c),{roughness:0.35}),x,0.5,-0.3);i.label(V(x,-0.02,0.12),nm[k],c);return o});rod(i,V(1.6,1.72,-0.44),V(2.98,1.72,-0.44),0.012,i.mat(i.col('mut')));i.label(V(2.29,1.9,-0.3),`total <b>${fmt(E0)}</b> J`);EN.l=i.label(V(),'','blue')},
 x=>{if(!EN.b)return;const D=2.6,u=x%(D+1.4),w=mx(0,mn(1,(u-0.5)/D)),tt=w*EN.T0,S=EN.S;let k=mn(S.length-1,Math.floor(w*S.length));const s=w===0?0:S[k][1],q=w===0?0:S[k][2],v=EN.v,off=0.2,e=[s<v.x?0.5*v.k*(v.x-s)**2:0,v.m*EN.g0*s*Math.sin(EN.t),0.5*v.m*q*q,v.m*EN.g0*v.mu*Math.cos(EN.t)*s],E=mx(EN.E0,1e-9),X=off+s*EN.sc;EN.b.position.x=X+EN.bs/2;EN.sp.set(mx(0.08,mn(X,off+v.x*EN.sc)-0.03));
  EN.c.forEach((o,j)=>{const h=mx(0.004,mn(1.05,e[j]/E)*1.7);o.scale.y=h;o.position.y=h/2});const p=EN.g.localToWorld(V(X+EN.bs/2,EN.bs+0.22,0));EN.l.at.copy(p);EN.l.set(`<b>${fmt(q)}</b> m/s`)});

/* ---------- Thermal: a bar between two walls glows, grows, closes the gap, and then pushes ---------- */
const TH={};wrap('thermal',280,(i,v)=>{const M={steel:[12e-6,200],al:[23e-6,70],cu:[17e-6,110],conc:[10e-6,30]}[v.mat]||[12e-6,200],Lm=v.L*1000,f=M[0]*v.dT*Lm,held=v.gap<=1e-9,sig=v.dT>=0?(f>v.gap?-M[1]*1000*(f-v.gap)/Lm:0):held?-M[1]*1000*f/Lm:0,L=3.4,k=mn(0.06,0.55/mx(Math.abs(f),v.gap,3)),gp=v.gap*k,ex=sig<0?gp:sig>0?0:f*k,r=0.16+0.16*Math.sqrt(v.A/5000);
  const base=v.mat==='cu'?0xc77b4a:v.mat==='al'?0xd5dbe0:v.mat==='conc'?0xb5b4ad:0x9aa6ad,h=mx(-1,mn(1,v.dT/150)),c=new i.T3.Color(base).lerp(i.col(h>0?'red':'blue'),Math.abs(h)*0.75);TH.h=h;
  wall(i,-L/2,0,1.7);wall(i,L/2+gp,0,1.7,1.4,1);TH.m=i.mat(c,{metalness:v.mat==='conc'?0:0.6,roughness:v.mat==='conc'?0.9:0.35,emissive:i.col('red'),emissiveIntensity:mx(0,h)*0.7});const b=box(i,L+ex,r*2,r*2,TH.m,-L/2+(L+ex)/2,0,0);
  const gh=put(i,new i.T3.BoxGeometry(L,r*2.04,r*2.04),i.glass(i.col('ink'),{opacity:0.1}),0,0,0);if(Math.abs(sig)>1e-6){const s=mn(1,Math.abs(sig)/200),l=0.35+0.5*s,d=sig<0?1:-1;for(const q of [-1,1])i.arrow(V(q*(L/2-0.1)-(sig<0?0:q*l)+(q>0?ex:0),r+0.2,0),V(-q*d,0,0),l,i.col(sig<0?'red':'blue'));i.label(V(0,r+0.45,0),`${sig<0?'squeezed':'pulled'} <b>${fmt(Math.abs(sig))}</b> MPa`,sig<0?'red':'blue')}
  else i.label(V(0,r+0.45,0),'free to move: <b>no stress</b>','teal');if(v.gap>0&&sig===0)i.label(V(L/2+gp/2+0.02,-r-0.35,0.3),`gap left <b>${fmt(v.gap-f)}</b> mm`,'amber');
  const n=26;TH.p=[];if(h>0.08)for(let q=0;q<n;q++){const o=ball(i,0.022,new i.T3.MeshBasicMaterial({color:i.col('amber'),transparent:true,opacity:0.8,depthWrite:false}),0,0,0);o.userData.noshadow=o.userData.nofit=true;TH.p.push([o,-L/2+0.1+Math.random()*(L-0.2),Math.random(),(Math.random()-0.5)*r*2])}TH.r=r},
 x=>{if(!TH.m)return;TH.m.emissiveIntensity=mx(0,TH.h)*(0.62+0.12*Math.sin(x*3));TH.p.forEach(([o,X,ph,z])=>{const u=(x*0.45+ph)%1;o.position.set(X+0.05*Math.sin(x*3+ph*20),TH.r+u*0.75,z);o.material.opacity=0.75*(1-u)*TH.h})});

/* ---------- Free vibration: mass, spring and damper drawing their own trace ---------- */
const fx=(wn,z,x0,v0)=>{if(z<0.999){const wd=wn*Math.sqrt(1-z*z),B=(v0+z*wn*x0)/wd;return t=>Math.exp(-z*wn*t)*(x0*Math.cos(wd*t)+B*Math.sin(wd*t))}if(z<1.001)return t=>(x0+(v0+wn*x0)*t)*Math.exp(-wn*t);const q=Math.sqrt(z*z-1),a=-wn*(z-q),b=-wn*(z+q),A=(v0-b*x0)/(a-b);return t=>A*Math.exp(a*t)+(x0-A)*Math.exp(b*t)};
const SF={};wrap('sdof',320,(i,v)=>{i.yaw=i.def?i.yaw:-0.5;const wn=Math.sqrt(v.k/v.m),f=fx(wn,v.z,v.x0/1000,v.v0/1000),tE=6*TAU/wn;let m=0.05;for(let k=0;k<300;k++)m=mx(m,Math.abs(f(tE*k/300)));SF.v=v;const s=0.42+0.32*Math.cbrt(v.m/20);Object.assign(SF,{f,tE,m,s});box(i,1.7,0.14,1.2,i.mat(i.col('mut'),{roughness:0.8}),0,1.75,0);
  SF.sp=spring(i,0.17,8,0.022+0.022*Math.sqrt(v.k/5000),i.steel(),'y');SF.sp.position.set(-0.24,1.68,0);SF.sp.scale.y=-1;SF.d=v.z>0?damper(i,0.1+0.05*mn(1,v.z),1.4,'y'):null;if(SF.d){SF.d.position.set(0.28,1.68,0);SF.d.scale.y=-1}SF.b=box(i,1.0,s,0.7,i.mat(i.col('blue'),{metalness:0.25}),0,0,0);
  box(i,2.9,0.012,0.5,i.glass(i.col('teal'),{opacity:0.0001}),2.0,0,0);SF.r=ribbon(i,220,0.035,i.col('red'));const z=ribbon(i,2,0.008,i.col('mut'));z.set(u=>[0.5+u*3,0,0]);SF.e=v.z>0&&v.z<1?[1,-1].map(q=>ribbon(i,120,0.014,i.col('mut'),null,{opacity:0.45})):null;SF.z=v.z;SF.wn=wn;SF.dot=ball(i,0.055,i.mat(i.col('amber')),0.5,0,0);SF.l=i.label(V(0,0.0,0.45),'')},
 x=>{if(!SF.b)return;const T0=6,u=SF.hold?0:(mx(0,x-(SF.t0||0))%T0)/T0,t=u*SF.tE,A=0.62,y=SF.f(t)/SF.m*A;SF.b.position.y=y;const L=1.68-y-SF.s/2;SF.sp.set(L);SF.d&&SF.d.set(L);SF.dot.position.set(0.56,y,0);SF.r.set(q=>{const tt=t-q*SF.tE*0.55;return tt<0?[0.56+q*3,SF.f(0)/SF.m*A,0,0]:[0.56+q*3,SF.f(tt)/SF.m*A,0]});
  if(SF.e){SF.e.forEach((o,j)=>o.set(q=>{const tt=mx(0,t-q*SF.tE*0.55);return[0.56+q*3,(j?-1:1)*A*Math.exp(-SF.z*SF.wn*tt),0]}))}SF.l.at.set(0,y,0.42);SF.l.set(`<b>${fmt(SF.f(t)*1000,2)}</b> mm`)});

/* ---------- Forced vibration: input (amber) against response (red) on a moving chart ---------- */
const FV={};wrap('forced',320,(i,v)=>{const b=v.md==='b',r=v.r,z=v.z,den=Math.sqrt((1-r*r)**2+(2*z*r)**2)||1e-6,H=b?Math.sqrt(1+(2*z*r)**2)/den:1/den,ph=b?Math.atan2(2*z*r**3,1-r*r+(2*z*r)**2):Math.atan2(2*z*r,1-r*r),k=0.6/mx(H,1.6),X=mn(0.62,H*k),U=mx(0.05,1*k);Object.assign(FV,{b,H,ph,X,U:b?U:0.28});
  i.yaw=i.def?i.yaw:-0.5;FV.base=box(i,2.0,0.12,1.3,i.mat(b?i.col('amber'):i.col('mut'),{roughness:0.7}),0,-1.25,0);FV.s=[-0.55,0.55].map(q=>{const s=spring(i,0.13,7,0.026,i.steel(),'y');s.position.set(q,0,0);return s});FV.d=damper(i,0.11,0.95,'y');const hot=mx(0,1-Math.abs(r-1)/0.25)*mn(1,H/5);FV.m=box(i,1.7,0.62,0.95,i.mat(i.col('blue').lerp(i.col('red'),hot*0.8),{metalness:0.25,emissive:i.col('red'),emissiveIntensity:hot*0.35}),0,0,0);
  FV.a=b?null:i.arrow(V(),V(0,1,0),0.5,i.col('amber'));FV.t=[ribbon(i,160,0.03,i.col('red')),ribbon(i,160,0.022,i.col('amber'))];ribbon(i,2,0.007,i.col('mut')).set(u=>[0.95+u*3,0,0]);i.label(V(2.6,0.95,0),b?`moves <b>×${fmt(H)}</b> the floor`:`<b>×${fmt(H)}</b> the static stretch`,'red');i.label(V(2.6,-0.95,0),`lags by <b>${fmt(ph/D2R)}</b>°`,'amber')},
 x=>{if(!FV.m)return;const a=x*TAU/1.6,y=FV.X*Math.sin(a-FV.ph),u=FV.b?FV.U*Math.sin(a):0,B=-1.19+u;FV.m.position.y=y;FV.base.position.y=-1.25+u;const L=mx(0.1,y-0.31-B);FV.s.forEach(s=>{s.position.y=B;s.set(L)});FV.d.position.y=B;FV.d.set(L);if(FV.a){const f=0.75*Math.sin(a);FV.a.visible=Math.abs(f)>0.06;FV.a.position.set(0,y+0.36+(f<0?-f:0),0);FV.a.setDirection(V(0,Math.sign(f)||1,0));FV.a.setLength(mx(0.05,Math.abs(f)),mn(0.2,Math.abs(f)*0.5),0.16)}
  FV.t[0].set(q=>[0.95+q*3,FV.X*Math.sin(a-FV.ph-q*3.2*TAU),0]);FV.t[1].set(q=>[0.95+q*3,FV.U*Math.sin(a-q*3.2*TAU),-0.03])});

/* ---------- Rayleigh: a cantilever with a tip mass trades strain energy for kinetic energy ---------- */
const RY={};wrap('rayleigh',300,(i,v)=>{const L=3.2,w=0.6;wall(i,-1.9,0,1.7);const g=new i.T3.BoxGeometry(L,0.07+0.05*Math.cbrt(v.EI/1000),w,60,1,4),P=g.attributes.position;RY.y0=Float32Array.from({length:P.count},(_,k)=>P.getY(k));RY.x0=Float32Array.from({length:P.count},(_,k)=>P.getX(k)+L/2);RY.col=new Float32Array(P.count*3);g.setAttribute('color',new i.T3.BufferAttribute(RY.col,3));RY.g=g;RY.L=L;put(i,g,i.mat(0xffffff,{vertexColors:true,metalness:0.2}),-1.9+L/2,0,0);
  const s=0.26+0.34*Math.cbrt(v.M/10);RY.s=s;RY.m=box(i,s,s,s*1.3,i.mat(i.col('teal'),{metalness:0.35}),0,0,0);RY.n=FB.ramp(i,0);RY.b=i.col('blue');RY.c=[['teal','kinetic'],['blue','strain']].map(([c,n],k)=>{const x=2.15+k*0.42,o=box(i,0.28,1,0.28,i.mat(i.col(c)),x,0,0);i.label(V(x,-0.98,0.2),n,c);return o});rod(i,V(1.95,0.82,-0.15),V(2.78,0.82,-0.15),0.012,i.mat(i.col('mut')));const f=Math.sqrt(3*v.EI/v.L**3/(v.M+33/140*v.mb))/TAU;i.label(V(-0.3,0.98,0),`<b>${fmt(f)}</b> Hz`)},
 x=>{if(!RY.g)return;const a=x*TAU/1.6,q=Math.sin(a),A=0.62*q,P=RY.g.attributes.position,L=RY.L,w=s=>A*(1.5*s*s-0.5*s**3),n=RY.n,b=RY.b;for(let k=0;k<P.count;k++){const s=RY.x0[k]/L;P.setY(k,RY.y0[k]+w(s));const u=q*q*(1-s)*0.95;RY.col[k*3]=n.r+(b.r-n.r)*u;RY.col[k*3+1]=n.g+(b.g-n.g)*u;RY.col[k*3+2]=n.b+(b.b-n.b)*u}P.needsUpdate=true;RY.g.attributes.color.needsUpdate=true;RY.g.computeVertexNormals();RY.m.position.set(1.3+RY.s/2-0.06,A,0);RY.m.rotation.z=Math.atan(A*1.5/L);[1-q*q,q*q].forEach((e,k)=>{const h=mx(0.004,e*1.6);RY.c[k].scale.y=h;RY.c[k].position.y=-0.79+h/2})});

/* ---------- FFT: the measured signal in front, its hidden sines behind it, and their spectrum on the end wall ---------- */
const FT={};wrap('fft',340,(i,v)=>{i.yaw=i.def?i.yaw:-0.72;i.pitch=i.def?i.pitch:0.3;const fN=v.fs/2,al=f=>{const q=((f%v.fs)+v.fs)%v.fs;return q>fN?v.fs-q:q},Z=f=>-0.55-2.3*f/mx(fN,1),L=4.2,A=0.62/mx(v.A1+v.A2+v.noise,0.3),lo=mx(1,mn(v.f1,v.f2)),win=mn(3.2/lo,40/mx(v.f1,v.f2));const cs=[['blue',v.f1,v.A1,0],['teal',v.f2,v.A2,0.7]];Object.assign(FT,{L,A,win,v,cs,Z:cs.map(c=>Z(al(c[1])))});
  box(i,L+0.1,0.015,3.1,i.glass(i.col('mut'),{opacity:0.16}),0,-0.82,-1.3);box(i,0.02,1.75,2.7,i.glass(i.col('mut'),{opacity:0.22}),L/2+0.02,0,-1.7);
  FT.s=ribbon(i,360,0.045,i.col('red'));FT.w=cs.map((c,k)=>c[2]>0?ribbon(i,360,0.034,i.col(c[0])):null);cs.forEach((c,k)=>{if(c[2]<=0)return;const f=al(c[1]),bad=c[1]>fN,h=mx(0.02,c[2]/mx(v.A1,v.A2,0.1)*1.35);box(i,0.09,h,0.09,i.mat(i.col(bad?'amber':c[0]),{emissive:i.col(bad?'amber':c[0]),emissiveIntensity:0.25}),L/2+0.08,-0.82+h/2,Z(f));i.label(V(L/2+0.1,-0.82+h+0.16,Z(f)),`<b>${fmt(f)}</b> Hz${bad?' (alias!)':''}`,bad?'amber':c[0]);i.label(V(-L/2-0.1,0.2,Z(f)),`sine ${k+1}`,c[0])});
  i.label(V(-L/2-0.1,0.62,0.25),'what you measure','red');i.label(V(L/2+0.1,-1.0,Z(fN)),`fₛ/2 = ${fmt(fN)} Hz`);i.label(V(L/2+0.1,1.02,-1.6),'spectrum')},
 x=>{if(!FT.s)return;const {L,A,win,v,cs}=FT,p=x*0.12*win;const y=(c,q)=>c[2]*Math.sin(TAU*c[1]*(q*win+p)+c[3]);FT.s.set(q=>[-L/2+q*L,A*(y(cs[0],q)+y(cs[1],q)+v.noise*0.9*Math.sin(q*911+Math.floor(x*14))*Math.sin(q*397)),0.25]);FT.w.forEach((o,k)=>o&&o.set(q=>[-L/2+q*L,A*y(cs[k],q),FT.Z[k]]))});

/* ---------- grab handles: each one drives the chapter's own controls ---------- */
let X1,Y1,Z1;const neg=v=>v.clone().negate(),R2D=180/Math.PI;
/* the tail of the tallest arrow nearest to x: that is what a hand would push on */
const tail=(i,x,y)=>{let b=null,s=1e9;i.dyn.children.forEach(o=>{if(!o.isArrow3)return;const q=Math.abs(o.position.x-x)*4-o.position.y;if(q<s){s=q;b=o}});return b?b.position.clone().add(V(0,0.13,0)):V(x,y,0)};
/* a translucent wall whose height is a diagram value */
const fence=(i,xs,ys,z,c,k,y0)=>{const n=xs.length,g=new i.T3.BufferGeometry(),P=new Float32Array(n*6),ix=[];for(let q=0;q<n;q++){P.set([xs[q],y0,z,xs[q],y0+ys[q]*k,z],q*6);if(q<n-1){const a=q*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}g.setAttribute('position',new i.T3.BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();
  const m=new i.T3.Mesh(g,new i.T3.MeshBasicMaterial({color:i.col(c),transparent:true,opacity:0.32,side:i.T3.DoubleSide,depthWrite:false}));m.userData.noshadow=true;i.dyn.add(m);ribbon(i,n,0.032,i.col(c)).set(u=>{const q=mn(n-1,Math.round(u*(n-1)));return[xs[q],y0+ys[q]*k,z]});rod(i,V(xs[0],y0,z),V(xs[n-1],y0,z),0.008,i.mat(i.col('mut')))};
/* extra 3D layers drawn after the chapter's own scene */
const PLUS={
 /* shear force and bending moment stand behind the beam that causes them */
 beam:(i,v)=>{const N=160,L=v.L,P=v.P,a=v.ap/100*L,w=v.w,ss=v.sp==='ss',RA=ss?P*(L-a)/L+w*L/2:P+w*L,M0=ss?0:-(P*a+w*L*L/2),xs=[],Q=[],M=[];for(let k=0;k<=N;k++){const s=L*k/N,on=s>a?1:0;xs.push(-2.3+4.6*k/N);Q.push(RA-w*s-on*P);M.push(M0+RA*s-w*s*s/2-on*P*(s-a))}if(!ss){Q[N]=w>0?P*(a<L?0:1):(a<L?0:P)}
  const qm=mx(...Q.map(Math.abs)),mm=mx(...M.map(Math.abs));if(qm<1e-9)return;fence(i,xs,Q,-1.15,'teal',0.42/qm,-0.25);fence(i,xs,M,-2.1,'amber',0.62/mx(mm,1e-9),-0.25);
  let kM=0;M.forEach((m,k)=>{if(Math.abs(m)>Math.abs(M[kM]))kM=k});i.label(V(xs[0]-0.1,0.36,-1.15),`shear <b>${fmt(qm)}</b> kN`,'teal');i.label(V(xs[kM],-0.25+0.62*Math.sign(M[kM])+0.16,-2.1),`moment <b>${fmt(mm)}</b> kN·m`,'amber')},
 indet:(i,v)=>{const r=FB.IND(v),n=r.xs.length,xs=r.xs.map((_,k)=>-2.2+4.4*k/(n-1)),mm=mx(...r.Ms.map(Math.abs),1e-9);let kM=0;r.Ms.forEach((m,k)=>{if(Math.abs(m)>Math.abs(r.Ms[kM]))kM=k});fence(i,xs,r.Ms,-1.4,'amber',0.6/mm,-0.05);i.label(V(xs[kM],-0.05+0.6*Math.sign(r.Ms[kM])+0.16,-1.4),`moment <b>${fmt(mm)}</b> kN·m`,'amber')},
 /* Mohr's circle: turn the element by θ and the point goes round by 2θ */
 mohr:(i,v)=>{const C=(v.sx+v.sy)/2,A=(v.sx-v.sy)/2,R=Math.hypot(A,v.tx);if(R<0.5)return;const q=2*v.th*D2R,sx=C+A*Math.cos(q)+v.tx*Math.sin(q),tx=-A*Math.sin(q)+v.tx*Math.cos(q),k=0.95/mx(R,1),X=2.5,Z=0,m=i.mat(i.col('mut'));
  const o=put(i,new i.T3.TorusGeometry(R*k,0.022,12,110),i.mat(i.col('ink')),X,0,Z);rod(i,V(X-1.15,0,Z),V(X+1.15,0,Z),0.008,m);const zx=X-C*k;if(Math.abs(zx-X)<1.15)rod(i,V(zx,-1.1,Z),V(zx,1.1,Z),0.008,m);
  const p=V(X+(sx-C)*k,-tx*k,Z),n=V(X-(sx-C)*k,tx*k,Z);rod(i,p,n,0.02,i.mat(i.col('teal'),{metalness:0.4}));ball(i,0.07,i.mat(i.col('blue')),p.x,p.y,Z);ball(i,0.07,i.mat(i.col('red')),n.x,n.y,Z);ball(i,0.035,i.mat(i.col('ink')),X,0,Z);i.label(p.clone().add(V((sx-C)*k*0.32,-tx*k*0.32+0.0,0)),`<b>x′ face</b> ${fmt(sx)}, ${fmt(tx)}`,'blue');i.label(V(X,-R*k-0.2,Z),'turns by 2θ')},
 /* the whirling disc centre's orbit */
};
const G={
 beam:(g,v,i)=>{if(v.P>0)g('P',tail(i,-2.3+4.6*v.ap/100,1),[['ap',X1,100/4.6],['P',neg(Y1),60]])},
 deflection:(g,v,i)=>{if(v.P>0)g('P',tail(i,-2.3+4.6*v.ap/100,1),[['ap',X1,100/4.6],['P',neg(Y1),60]])},
 indet:(g,v,i)=>{if(v.P>0)g('P',tail(i,-2.2+4.4*v.ap/100,1),[['ap',X1,100/4.4],['P',neg(Y1),60]])},
 moments:(g,v)=>{const k=1.3/mx(v.F1,v.F2,1);if(v.F1>0.5)g('1',V(v.x1-2,v.F1*k+0.2,0),[['x1',X1,1],['F1',neg(Y1),50]]);if(v.F2>0.5&&v.th2>60&&v.th2<120)g('2',V(v.x2-2-Math.cos(v.th2*D2R)*v.F2*k,v.F2*k+0.2,0),[['x2',X1,1],['F2',neg(Y1),50]]);g('p',V(v.p-2,-0.62,0),[['p',X1,1]])},
 energym:(g,v,i)=>{const k=4/mx(v.L,v.st==='frame'?v.H:0),x=v.st==='cant'?2:v.st==='ss'?0:v.L*k/2;if(v.P>0)g('P',tail(i,x,1),[['P',neg(Y1),30]])},
 torsion:(g,v)=>{const Lu=1.4+0.55*v.L,ro=0.32+0.38*(v.d/200);g('T',V(Lu/2+0.25,ro*1.45,0),[['T',Z1,9]]);g('L',V(Lu/2,-ro-0.04,0),[['L',X1,3.6]])},
 tensile:(g,v,i)=>g('e',V(mx(...i.dyn.children.filter(o=>o.isArrow3).map(o=>o.position.x))+0.74,0,0),[['e',X1,45]]),
 buckling:(g,v)=>{g('L',V(0,2.62,0),[['L',Y1,2.2]]);g('d',V(0.62,-0.7,0),[['d',X1,110]])},
 springs:(g,v,i)=>{const r=FB.SPR(v),full=mx(r.Fmax/r.k,r.dl)*1.15,L0=v.n*(v.d+full/v.n)+2*v.d,ks=mn(1.3/v.D,2.6/L0);if(v.F>0)g('F',tail(i,0,1),[['F',neg(Y1),mn(2500,r.k/ks)]])},
 friction:(g,v)=>{const t=v.t*D2R,b=mn(3.4,t>0.01?2.3/Math.tan(t):3.4),h=b*Math.tan(t);g('t',V(b/2,h,0),[['t',Y1,R2D*Math.cos(t)**2/3.4+4]])},
 mohr:(g,v)=>{const a=(v.th+45)*D2R,r=0.877;g('th',V(r*Math.cos(a),r*Math.sin(a),0),[['th',V(-Math.sin(a),Math.cos(a),0),R2D/r]])},
 curved:(g,v)=>g('P',V(0,1.78,0),[['P',Y1,70]]),
 section:(g,v)=>{const s=1.7/mx(v.B,v.H);g('BH',V(v.B*s/2,mn(1.2,v.H*s/2),1.42),[['B',X1,2/s],['H',Y1,2/s]])},
 forces:(g,v)=>[1,2,3].forEach(k=>{if(v['F'+k]<0.01)return;const a=v['a'+k]*D2R,r=1.88;g('w'+k,V(r*Math.cos(a),-0.6-0.004*v['F'+k],-r*Math.sin(a)),[['a'+k,V(-Math.sin(a),0,-Math.cos(a)),R2D/r],['F'+k,neg(Y1),70]])}),
 fbd:(g,v)=>{const t=v.th*D2R,L=2.6,s=v.s/100;if(v.Wp>0)g('s',V(L*Math.cos(t)*(1-s)+0.12,L*Math.sin(t)*s+0.34,0.1),[['s',V(-Math.cos(t),Math.sin(t),0),100/L]]);g('th',V(L*Math.cos(t)+0.02,0.04,0.42),[['th',neg(X1),R2D/(L*mx(0.3,Math.sin(t)))]])},
 truss:(g,v)=>{const sc=mn(4.6/v.L,2.1/v.h);g('h',V(0,v.h*sc,0.5),[['h',Y1,1.6]]);g('L',V(v.L*sc/2,0,0.5),[['L',X1,3]])},
 frames:(g,v)=>{const s=2.9/mx(v.L,v.hD),L=v.L*s;g('a',V(v.a/100*L,-0.42,0),[['a',X1,100/L]]);g('c',V(v.c/100*L,0.0,0.14),[['c',X1,100/L]]);g('D',V(0.08,-v.hD*s,0.2),[['hD',neg(Y1),1/s]])},
 virtual:(g,v)=>{const t=v.th*D2R;g('th',V(1.75*Math.cos(t),1.75*Math.sin(t),0.2),[['th',Y1,R2D/(1.75*mx(0.25,Math.cos(t)))]])},
 kinematics:(g,v)=>{const a=v.ang*D2R,vy=v.v0*Math.sin(a),g0=9.81,R=v.v0*Math.cos(a)*(vy+Math.sqrt(vy*vy+2*g0*v.h0))/g0,H=v.h0+vy*vy/2/g0,s=4.6/mx(R,H*1.7,4),r=0.62;g('aim',V(-mx(R*s,1)/2+r*Math.cos(a),v.h0*s+0.09+r*Math.sin(a),0),[['ang',V(-Math.sin(a),Math.cos(a),0),R2D/r],['v0',V(Math.cos(a),Math.sin(a),0),24]])},
 energy:(g,v)=>{const t=v.th*D2R,L=3.2;g('th',V(-1.9+L*Math.cos(t),0.05+L*Math.sin(t),0),[['th',V(-Math.sin(t),Math.cos(t),0),R2D/L]])},
 thermal:(g,v,i)=>g('q',V(0.9,-0.02,0.3),[['dT',Y1,110]]),
 sdof:(g,v)=>g('x0',V(-0.5,(v.x0/1000)/SF.m*0.62,0.36),[['x0',Y1,81]],e=>{if(e==='start')SF.hold=true;else{SF.hold=false;SF.t0=FB.clock.t/1000}}),
 fft:(g,v)=>{const fN=v.fs/2;[1,2].forEach(k=>{const A=v['A'+k],f=v['f'+k];if(A<=0)return;const q=((f%v.fs)+v.fs)%v.fs,fold=q>fN,z=-0.55-2.3*(fold?v.fs-q:q)/fN;g('f'+k,V(2.18,-0.82+mx(0.02,A/mx(v.A1,v.A2,0.1)*1.35),z),[['f'+k,V(0,0,fold?1:-1),fN/2.3]])})}
};
FB.GRIPS=G;
/* runs after every redraw: handles, trails and the live readout */
FB.after3=(id,v,out)=>{const el=document.getElementById('x3-'+id),i=el&&el._v;if(!i)return;if(!X1){X1=V(1,0,0);Y1=V(0,1,0);Z1=V(0,0,1)}if(i.tr&&!i.trails.length)i.tr.forEach(([o,c,x])=>{const r=ribbon(i,150,0.032,i.col(c));i.trails.push({o,r,x:x+0.05,sp:0.55,n:150,h:[],z:0})});
  if(PLUS[id])try{PLUS[id](i,v)}catch(e){console.warn(e)}
  if(G[id])try{G[id]((k,at,ax,on)=>i.grip(k,at,ax,on),v,i)}catch(e){console.warn(e)}
  const f=el.parentElement,h=f.querySelector('.hud3');if(h){const ro=out&&out.ro||[],p=[...ro.filter(r=>r[3]),...ro.filter(r=>!r[3])].slice(0,3);h.innerHTML=p.map(([l,x,u])=>`<span>${String(l).replace(/([A-Za-zσδθτ])_([A-Za-z0-9]+)/g,'$1<sub>$2</sub>')}<b>${x}${u?'&nbsp;'+u:''}</b></span>`).join('')}
  const t=f.querySelector('.hint3');if(t&&i.grips.size&&!t._g){t._g=1;t.textContent='grab a ring to change it · drag to spin'}};
}
