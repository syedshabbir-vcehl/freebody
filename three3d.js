/* FreeBody 3D studio, built on three.js: image-based lighting, soft shadows, grid floor, solid arrows,
   bevelled boxes, auto-framing camera with momentum, pinch zoom, floating labels and slow motion. */
{
const live=new Set();
let KIT=null;
const cssColor=(el,name)=>{const s=document.createElement('span');s.style.cssText=`color:var(--${name});display:none`;el.appendChild(s);const c=getComputedStyle(s).color;s.remove();return c};
/* three.js r128 shades in linear light but reads colours as given, so every colour is converted once, here */
function kit(){
  if(KIT)return KIT;const B=THREE,lin=c=>c.convertSRGBToLinear();
  class Color extends B.Color{constructor(a,b,c){super(a,b,c);if(b===undefined&&a!==undefined&&!(a&&a.isColor))lin(this)}clone(){return new B.Color().copy(this)}}
  /* a box with softly bevelled edges, so the edges catch the light; boxes with explicit segments (those that get bent) stay plain */
  function Box(w,h,d,a,b,c){if(a||b||c)return new B.BoxGeometry(w,h,d,a,b,c);
    const r=Math.min(0.035,Math.min(w,h,d)*0.22);if(r<0.004)return new B.BoxGeometry(w,h,d);
    const s=2,g=new B.BoxGeometry(1,1,1,s*2+1,s*2+1,s*2+1).toNonIndexed(),p=g.attributes.position,n=g.attributes.normal,q=new B.Vector3(),m=new B.Vector3(),hf=new B.Vector3(w/2-r,h/2-r,d/2-r),e=0.5/(s*2+1);
    for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);m.copy(q);const sx=Math.sign(q.x),sy=Math.sign(q.y),sz=Math.sign(q.z);
      /* parameter inside the rounded corner: 0 at the flat, 1 at the edge */
      const f=v=>Math.max(0,(Math.abs(v)-e)/(0.5-e));m.set(f(q.x)*sx,f(q.y)*sy,f(q.z)*sz);const ax=Math.abs(q.x)>0.4999?0:Math.abs(q.y)>0.4999?1:2;
      const nn=[n.getX(i),n.getY(i),n.getZ(i)],k=nn.findIndex(v=>Math.abs(v)>0.5);const v3=[m.x,m.y,m.z];v3[k]=nn[k];
      const v=new B.Vector3(...v3.map((u,j)=>j===k?u:Math.tan(u*Math.PI/4))).normalize();
      p.setXYZ(i,(q.x>1e-6?1:q.x<-1e-6?-1:0)*hf.x+v.x*r,(q.y>1e-6?1:q.y<-1e-6?-1:0)*hf.y+v.y*r,(q.z>1e-6?1:q.z<-1e-6?-1:0)*hf.z+v.z*r);n.setXYZ(i,v.x,v.y,v.z)}
    return g}
  class Arrow extends B.Object3D{
    constructor(dir,o,len=1,color=0xffff00,hl,hw){super();const c=color&&color.isColor?color:new Color(color),m=new B.MeshStandardMaterial({color:c,roughness:0.32,metalness:0.05,emissive:c,emissiveIntensity:0.32});
      this.line=new B.Mesh(new B.CylinderGeometry(1,1,1,16).translate(0,0.5,0),m);this.cone=new B.Mesh(new B.ConeGeometry(1,1,24).translate(0,-0.5,0),m);this.isArrow3=true;this.add(this.line,this.cone);
      if(o)this.position.copy(o);this.setDirection(dir);this.setLength(len,hl,hw)}
    setDirection(d){if(d.y>0.99999)this.quaternion.set(0,0,0,1);else if(d.y<-0.99999)this.quaternion.set(1,0,0,0);else{const a=new B.Vector3(d.z,0,-d.x).normalize();this.quaternion.setFromAxisAngle(a,Math.acos(Math.max(-1,Math.min(1,d.y))))}}
    setLength(len,hl=len*0.2,hw=hl*0.2){const h=Math.min(Math.max(hl,0.05),len*0.6),w=Math.max(Math.min(hw,h*0.8),0.02)*0.62,s=w*0.36;this.line.scale.set(s,Math.max(1e-4,len-h*0.95),s);this.cone.scale.set(w,h,w);this.cone.position.y=len}
    setColor(c){this.line.material.color.copy(c);this.line.material.emissive.copy(c)}}
  return KIT=Object.assign({},B,{Color,BoxGeometry:Box,ArrowHelper:Arrow})}
/* a small photo studio: a soft room with three light panels, turned into reflections for every material */
function studio(r){const B=THREE,s=new B.Scene(),add=(w,h,x,y,z,k)=>{const m=new B.Mesh(new B.PlaneGeometry(w,h),new B.MeshBasicMaterial({color:new B.Color(k,k,k),side:B.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  s.add(new B.Mesh(new B.SphereGeometry(20,32,16),new B.ShaderMaterial({side:B.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=p.y*.5+.5;vec3 c=mix(vec3(.16,.18,.19),vec3(.42,.47,.50),smoothstep(.25,.95,h));gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}'})));
  add(9,5,-7,9,6,3.2);add(5,9,11,4,3,1.8);add(12,2.5,0,6,-12,2.6);add(14,14,0,16,0,.9);
  const pm=new B.PMREMGenerator(r),t=pm.fromScene(s,0.035).texture;pm.dispose();return t}
function floorMat(){const B=THREE;return new B.ShaderMaterial({transparent:true,depthWrite:false,extensions:{derivatives:true},uniforms:{c:{value:new B.Color()},R:{value:4},st:{value:0.5},a:{value:0.5}},
  vertexShader:'varying vec2 q;void main(){q=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 q;uniform vec3 c;uniform float R,st,a;float g(vec2 p,float w){vec2 d=fwidth(p),l=abs(fract(p-.5)-.5)/d;return 1.-min(min(l.x,l.y)/w,1.);}void main(){float f=1.-smoothstep(.25,1.,length(q)/R);float v=max(g(q/st,1.1)*.45,g(q/(st*5.),1.5));gl_FragColor=vec4(c,v*f*a);}'})}
function v3(id,build){
  const el=document.getElementById(id);if(!el)return null;
  if(el._tried)return el._v||null;el._tried=1;el._v=null;
  if(!window.THREE){el.innerHTML='<p class="no3d">The 3D view could not load here. The 2D figures below show the same thing.</p>';return null}
  try{
    const T3=kit(),small=Math.min(screen.width||999,innerWidth)<700,still=matchMedia('(prefers-reduced-motion: reduce)').matches,r=new T3.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
    r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));r.outputEncoding=T3.sRGBEncoding;r.shadowMap.enabled=true;r.shadowMap.type=T3.PCFShadowMap;el.appendChild(r.domElement);
    const lay=document.createElement('div');lay.className='l3';lay.setAttribute('aria-hidden','true');el.appendChild(lay);
    const scene=new T3.Scene(),cam=new T3.PerspectiveCamera(30,1,0.1,200),root=new T3.Group(),dyn=new T3.Group();root.add(dyn);scene.add(root);
    scene.environment=studio(r);
    const rigL=new T3.Group();scene.add(rigL);const key=new T3.DirectionalLight(0xfff6ea,1.55);key.position.set(-3.2,7,4.2);key.castShadow=true;key.shadow.mapSize.set(small?1024:2048,small?1024:2048);key.shadow.radius=3.2;key.shadow.normalBias=0.025;key.shadow.bias=-0.0004;rigL.add(key,key.target);
    const rim=new T3.DirectionalLight(0xbfe4ff,0.5);rim.position.set(4,3,-5);rigL.add(rim);
    const dark=()=>{const c=new THREE.Color(cssColor(el,'bg'));return c.r+c.g+c.b<1.2};
    const sh=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.ShadowMaterial({opacity:0.2,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.receiveShadow=true;const gr=new T3.Mesh(sh.geometry,floorMat());gr.rotation.x=-Math.PI/2;gr.renderOrder=-2;sh.renderOrder=-1;scene.add(gr,sh);
    const box=new T3.Box3(),tmp=new T3.Box3(),ctr=new T3.Vector3(),half=new T3.Vector3(1,1,1),V=new T3.Vector3(),Rt=new T3.Vector3(),Up=new T3.Vector3(),Fw=new T3.Vector3();
    let dirty=true,n=0,D=0,born=0,vy=0,seen=true,has=false,lastT=0,lastT0=performance.now()/1000,slow=0.016,level=0;
    const inst={T3,el,r,scene,cam,root,dyn,yaw:-0.6,pitch:0.32,cy:-0.6,cp:0.32,user:false,dist:6,w:0,h:0,zoom:1,cz:1,def:null,floor:true,labels:[],grips:new Map(),trails:[],pad:1,box,
      col:c=>new T3.Color(cssColor(el,c)),
      fit(d){this.dist=d},
      clear(){dirty=true;root.position.set(0,0,0);dyn.children.slice().forEach(o=>{dyn.remove(o);o.traverse(c=>{c.geometry&&c.geometry.dispose();if(c.material)(Array.isArray(c.material)?c.material:[c.material]).forEach(m=>m.dispose())})});this.labels.forEach(l=>l.e.remove());this.labels=[];this.trails=[];this.tr=null;this.grips.forEach(g=>{g.keep=false})},
      mat(c,o={}){return new T3.MeshStandardMaterial(Object.assign({color:c&&c.isColor?c:new T3.Color(c),roughness:0.38,metalness:0.12,side:T3.DoubleSide,envMapIntensity:0.95},o))},
      steel(o={}){return this.mat(0xaeb9bf,Object.assign({roughness:0.26,metalness:0.88},o))},
      glass(c,o={}){return this.mat(c,Object.assign({transparent:true,opacity:0.28,depthWrite:false,roughness:0.08,metalness:0},o))},
      arrow(from,dir,len,c){const d=dir.clone().normalize(),a=new T3.ArrowHelper(d,from,len,c,Math.min(0.3,len*0.4),Math.min(0.2,len*0.28));dyn.add(a);return a},
      /* a text tag that follows a point (Vector3) or an object in the scene */
      label(at,html,c){const e=document.createElement('span');e.innerHTML=html;if(c)e.style.setProperty('--lc',`var(--${c})`);lay.appendChild(e);const l={at,e,set(h){if(h!==this.h){if(!this.h||h.length!==this.h.length)this.w=0;this.h=h;e.innerHTML=h}}};this.labels.push(l);return l},
      /* a handle you can take hold of: ax = [[control id, direction of increase, control units per scene unit], ...] */
      grip(key,at,ax,on){let g=this.grips.get(key);if(!g){const e=document.createElement('i');e.className='g3';lay.appendChild(e);g={e,acc:{}};this.grips.set(key,g);
          const px=(a,d)=>{const A=V.copy(a).project(cam).clone(),B=V.copy(a).add(d).project(cam);return[(B.x-A.x)/2*inst.w,-(B.y-A.y)/2*inst.h]};let p=null;
          e.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();p={x:ev.clientX,y:ev.clientY};g.acc={};e.classList.add('on');try{e.setPointerCapture(ev.pointerId)}catch(_){}inst.used=true;el.parentElement.classList.add('used3');g.on&&g.on('start')});
          e.addEventListener('pointermove',ev=>{if(!p)return;const dx=ev.clientX-p.x,dy=ev.clientY-p.y;p={x:ev.clientX,y:ev.clientY};const v=g.ax.map(a=>px(g.at,a[1]));let q;
            if(v.length>1){const D=v[0][0]*v[1][1]-v[0][1]*v[1][0];q=Math.abs(D)<0.12*Math.hypot(...v[0])*Math.hypot(...v[1])?null:[(dx*v[1][1]-dy*v[1][0])/D,(v[0][0]*dy-v[0][1]*dx)/D]}
            if(!q)q=v.map(a=>{const m=a[0]*a[0]+a[1]*a[1];return m>1?(dx*a[0]+dy*a[1])/Math.max(m,400):0});
            const C=FB.curC?FB.curC():[],vals=FB.vals?FB.vals():{};g.ax.forEach((a,j)=>{if(typeof a[0]==='function'){if(isFinite(q[j]))a[0](q[j]*a[2]);return}const c=C.find(z=>z.id===a[0]);if(!c||!isFinite(q[j]))return;const w=Math.max(c.min,Math.min(c.max,(g.acc[a[0]]===undefined?+vals[a[0]]:g.acc[a[0]])+q[j]*a[2]));g.acc[a[0]]=w;const nv=Math.max(c.min,Math.min(c.max,+(Math.round((w-c.min)/c.st)*c.st+c.min).toFixed(6)));if(nv!==+vals[a[0]])FB.setVal(a[0],nv)})});
          const end=()=>{if(!p)return;p=null;e.classList.remove('on');g.on&&g.on('end')};e.addEventListener('pointerup',end);e.addEventListener('pointercancel',end)}
        g.at=at;g.ax=ax;g.on=on;g.keep=true;return g},
      size(){const w=el.clientWidth,h=el.clientHeight;if(w&&h&&(w!==this.w||h!==this.h)){this.w=w;this.h=h;r.setSize(w,h,false);r.domElement.style.width='100%';r.domElement.style.height='100%';cam.aspect=w/h;cam.updateProjectionMatrix()}},
      measure(){tmp.makeEmpty();dyn.updateWorldMatrix(true,true);dyn.traverse(o=>{if(o.isMesh&&o.visible&&!o.userData.nofit&&o.geometry){const g=o.geometry;g.computeBoundingBox();if(!g.boundingBox.isEmpty()){const b=g.boundingBox.clone().applyMatrix4(o.matrixWorld);if(isFinite(b.min.x+b.max.x+b.min.y+b.max.y+b.min.z+b.max.z))tmp.union(b)}}});
        if(tmp.isEmpty())return;this.grips.forEach(g=>{if(g.keep)tmp.expandByPoint(V.copy(g.at).add(root.position))});if(!has){box.copy(tmp);has=true}else{const k=0.12;for(const a of 'xyz'){box.min[a]=tmp.min[a]<box.min[a]?tmp.min[a]:box.min[a]+(tmp.min[a]-box.min[a])*k;box.max[a]=tmp.max[a]>box.max[a]?tmp.max[a]:box.max[a]+(tmp.max[a]-box.max[a])*k}}},
      frame(t){this.size();if(!this.w||!seen)return;const now=performance.now()/1000,dt=Math.min(0.05,Math.max(0.001,now-lastT));lastT=now;
        /* keep slow devices smooth: drop resolution first, then shadows */
        if(n>40){slow=slow*0.96+(now-lastT0)*0.04;if(slow>0.045&&level<2){level++;slow=0.02;if(level===1){r.setPixelRatio(1);this.w=0;this.size()}else{key.castShadow=false}}}lastT0=now;
        if(!this.def)this.def={yaw:this.yaw,pitch:this.pitch};
        if(dirty){dirty=false;const dk=dark();dyn.traverse(o=>{if(o.isMesh){const m=o.material,s=!(m.transparent&&m.opacity<0.6)&&!(o.parent&&o.parent.isArrow3)&&!o.userData.noshadow;o.castShadow=s;o.receiveShadow=s}});gr.material.uniforms.c.value.set(cssColor(el,'mut'));gr.material.uniforms.a.value=dk?0.42:0.3;sh.material.opacity=dk?0.55:0.2;scene.environment&&(key.intensity=dk?1.25:1.55);n=0}
        if(n<3||n%15===0)this.measure();n++;
        if(!born)born=now;const it=still?1:Math.min(1,(now-born)/1.5),ie=1-Math.pow(1-it,4);
        if(!drag&&Math.abs(vy)>0.001){this.yaw+=vy*dt;vy*=Math.exp(-dt*3.2)}
        const ty=(this.user||still?this.yaw:this.yaw+0.3*Math.sin(t*0.35))+(1-ie)*0.9,k=still||n<3?1:1-Math.exp(-dt*12);this.cy+=(ty-this.cy)*k;this.cp+=(this.pitch-this.cp)*k;this.cz+=(this.zoom-this.cz)*k;
        /* orbit the camera; scenes stay still, so light and shadow stay believable */
        const y=-this.cy,p=this.cp;Fw.set(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p));Rt.set(Math.cos(y),0,-Math.sin(y));Up.crossVectors(Fw,Rt);
        box.getCenter(ctr);box.getSize(half).multiplyScalar(0.5);const tv=Math.tan(cam.fov*Math.PI/360),th=tv*cam.aspect,kv=this.h<240?0.8:0.86,kh=0.92;let d=0;
        const reach=(R,F,U)=>{for(let c=0;c<8;c++){V.set(c&1?half.x:-half.x,c&2?half.y:-half.y,c&4?half.z:-half.z);const z=V.dot(F);d=Math.max(d,z+Math.abs(V.dot(R))/(th*kh),z+Math.abs(V.dot(U))/(tv*kv))}};reach(Rt,Fw,Up);
        d=Math.max(1.2,d)*this.pad;D=D?D+(d-D)*(still||n<3?1:1-Math.exp(-dt*5)):d;const dd=D*this.cz*(1+0.5*(1-ie));
        const off=dd*tv*0.07;cam.up.copy(Up);cam.position.copy(ctr).addScaledVector(Fw,dd).addScaledVector(Up,-off);V.copy(ctr).addScaledVector(Up,-off);cam.lookAt(V);
        const R=Math.max(half.length(),0.6),gy=box.min.y-0.012*R;rigL.position.copy(ctr);rigL.rotation.y=y;key.position.set(-0.55,1.5,0.85).multiplyScalar(R*2.2);const sc=key.shadow.camera,e=R*1.7;if(Math.abs(sc.right-e)>e*0.03){sc.left=sc.bottom=-e;sc.right=sc.top=e;sc.near=0.05;sc.far=R*8;sc.updateProjectionMatrix()}
        const fl=this.floor&&this.cp>-0.02;gr.visible=sh.visible=fl;if(fl){const S=R*7;gr.scale.set(S,S,1);sh.scale.set(S,S,1);gr.position.set(ctr.x,gy,ctr.z);sh.position.set(ctr.x,gy+0.002,ctr.z);const u=gr.material.uniforms;u.R.value=R*2.6;u.st.value=R>2.2?0.5:0.25}
        for(const q of this.trails){const T=FB.clock.t/1000,h=q.h;if(!h.length||T-h[0][0]>0.012){h.unshift([T,q.o.position.y]);while(h.length>q.n)h.pop()}else if(T<h[0][0])h.length=0;const x0=q.x;q.r.set(u=>{const k=h[Math.min(h.length-1,Math.floor(u*q.n))]||[T,q.o.position.y];return[x0+(T-k[0])*q.sp,k[1],q.z||0]})}
        r.render(scene,cam);
        this.grips.forEach((g,k)=>{if(!g.keep){g.e.remove();this.grips.delete(k);return}V.copy(g.at).add(root.position).project(cam);g.e.style.display=V.z<1&&Math.abs(V.x)<1&&Math.abs(V.y)<1?'':'none';g.e.style.transform=`translate(-50%,-50%) translate(${((V.x+1)/2*this.w).toFixed(1)}px,${((1-V.y)/2*this.h).toFixed(1)}px)`});
        for(const l of this.labels){const o=l.at;if(o.isObject3D){o.getWorldPosition(V)}else{V.copy(o);root.localToWorld(V)}V.project(cam);const on=V.z<1&&Math.abs(V.x)<1.12&&Math.abs(V.y)<1.05;l.e.style.opacity=on?1:0;if(!l.w)l.w=l.e.offsetWidth;const hw=l.w/2+4;l.e.style.transform=`translate(-50%,-50%) translate(${Math.max(hw,Math.min(this.w-hw,(V.x+1)/2*this.w)).toFixed(1)}px,${((1-V.y)/2*this.h).toFixed(1)}px)`}},
      turn(dy,dp){if(!this.user){this.user=true;this.yaw=this.cy}this.yaw+=dy;this.pitch=Math.max(-1.5,Math.min(1.5,this.pitch+dp))},
      zoomBy(f){this.zoom=Math.max(0.3,Math.min(2.2,this.zoom*f))},
      view(k){const d=this.def||{yaw:-0.6,pitch:0.32};vy=0;if(k==='reset'){this.user=false;this.yaw=d.yaw;this.pitch=d.pitch;this.zoom=1;return}this.user=true;if(k==='side'){this.yaw=0;this.pitch=0.02}else if(k==='end'){this.yaw=-Math.PI/2;this.pitch=0.02}else if(k==='top'){this.yaw=0;this.pitch=1.5}},
      shake(){},dispose(){try{io&&io.disconnect();this.clear();r.dispose();r.forceContextLoss&&r.forceContextLoss()}catch(e){}}};
    const io=window.IntersectionObserver?new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting},{rootMargin:'80px'}):null;io&&io.observe(el);
    let drag=null,pin=0;const pts=new Map(),cv=r.domElement;cv.style.touchAction='pan-y';cv.style.cursor='grab';
    const gap=()=>{const [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
    cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2){pin=gap();drag=null;return}drag={x:e.clientX,y:e.clientY,yaw:inst.cy,pitch:inst.pitch,m:e.pointerType==='mouse',lx:e.clientX,lt:performance.now()};vy=0;inst.user=true;inst.yaw=inst.cy;cv.style.cursor='grabbing';try{cv.setPointerCapture(e.pointerId)}catch(_){}});
    cv.addEventListener('pointermove',e=>{if(pts.has(e.pointerId))pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2&&pin){const g=gap();inst.zoomBy(pin/g);pin=g;return}if(!drag)return;const nt=performance.now();if(nt-drag.lt>8){vy=0.6*vy+0.4*(e.clientX-drag.lx)*0.01/((nt-drag.lt)/1000);drag.lx=e.clientX;drag.lt=nt}inst.yaw=drag.yaw+(e.clientX-drag.x)*0.01;if(drag.m)inst.pitch=Math.max(-0.15,Math.min(1.5,drag.pitch+(e.clientY-drag.y)*0.008))});
    const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pin=0;if(drag&&performance.now()-drag.lt>90)vy=0;if(still)vy=0;vy=Math.max(-7,Math.min(7,vy));drag=null;cv.style.cursor='grab'};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    cv.addEventListener('dblclick',()=>inst.view('reset'));
    cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!document.fullscreenElement)return;e.preventDefault();inst.zoomBy(Math.exp(e.deltaY*0.004))},{passive:false});
    el.tabIndex=0;el.setAttribute('role','group');el.setAttribute('aria-label','3D view. Arrow keys rotate, plus and minus zoom, 0 resets the view.');
    el.addEventListener('keydown',e=>{const k=e.key;let h=1;if(k==='ArrowLeft')inst.turn(-0.12,0);else if(k==='ArrowRight')inst.turn(0.12,0);else if(k==='ArrowUp')inst.turn(0,-0.1);else if(k==='ArrowDown')inst.turn(0,0.1);else if(k==='+'||k==='=')inst.zoomBy(0.88);else if(k==='-'||k==='_')inst.zoomBy(1/0.88);else if(k==='0'||k==='Home')inst.view('reset');else h=0;if(h)e.preventDefault()});
    build&&build(inst);live.add(inst);el._v=inst;return inst
  }catch(e){console.warn(e);el.innerHTML='<p class="no3d">The 3D view needs WebGL, which is turned off in this browser. The 2D figures below show the same thing.</p>';return null}
}
FB.v3=v3;
const EXAG=new Set('beam bending torsion buckling modes unbalance indet deflection energym unsym thin combined mdof frf twodof absorber whirl waves transient fatigue truss thermal sdof forced rayleigh'.split(' '));
/* chapters whose 3D view moves on its own get pause and slow-motion buttons */
const MOVES=new Set('kinetics impact unbalance modes twodof absorber whirl waves transient fatigue mdof frf kinematics energy sdof forced rayleigh fft virtual'.split(' '));
FB.fig3=(id,h)=>{const k=id.replace('x3-','');h=Math.max(340,Math.round(h*1.3));return `<div class="fig f3d" style="--h:${h}px;height:var(--h)"><div class="c3" id="${id}"></div>${EXAG.has(k)?'<span class="n3note">Deformation and motion exaggerated</span>':''}<div class="v3bar" role="toolbar" aria-label="3D view controls">${MOVES.has(k)?'<button type="button" data-v="pause" aria-pressed="false" aria-label="Pause the motion">❚❚</button><button type="button" data-v="slow" aria-pressed="false" aria-label="Slow motion">¼× slow</button>':''}<button type="button" data-v="reset">Reset view</button><button type="button" data-v="side">Side</button><button type="button" data-v="end">End</button><button type="button" data-v="top">Top</button><button type="button" data-v="in" aria-label="Zoom in">+</button><button type="button" data-v="out" aria-label="Zoom out">−</button>${typeof document!=='undefined'&&document.fullscreenEnabled?'<button type="button" data-v="full" aria-label="Full screen 3D view">⛶</button>':''}</div><span class="hint3">drag to spin</span><div class="hud3" aria-hidden="true"></div></div>`};
/* one clock for everything that moves, so any motion can be slowed or stopped */
FB.clock={rate:1,slow:false,t:0,last:0,step(ms){const d=this.last?Math.min(100,ms-this.last):0;this.last=ms;this.t+=d*this.rate;return this.t/1000}};
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{const b=e.target.closest('.v3bar button');if(!b)return;const c=b.closest('.f3d').querySelector('.c3'),i=c&&c._v,k=b.dataset.v,C=FB.clock;
  if(k==='pause'){const p=C.rate>0;C.rate=p?0:C.slow?0.25:1;b.setAttribute('aria-pressed',String(p));b.setAttribute('aria-label',p?'Play the motion':'Pause the motion');b.textContent=p?'▶':'❚❚';return}
  if(k==='full'){const f=b.closest('.f3d');document.fullscreenElement?document.exitFullscreen():f.requestFullscreen&&f.requestFullscreen().catch(()=>{});return}
  if(k==='slow'){C.slow=!C.slow;if(C.rate>0)C.rate=C.slow?0.25:1;b.setAttribute('aria-pressed',String(C.slow));return}
  if(!i)return;if(k==='in')i.zoomBy(0.82);else if(k==='out')i.zoomBy(1/0.82);else i.view(k)});
FB.frame3=t=>{live.forEach(v=>{if(!v.el.isConnected){v.dispose();live.delete(v);return}try{v.frame(t)}catch(e){console.warn(e)}})};
/* a real coil: unit height, scaled along y, in place of a one-pixel line */
FB.coil=(i,r,n)=>{const T3=i.T3,pts=[];for(let k=0;k<=n*16;k++){const a=k/16*2*Math.PI;pts.push(new T3.Vector3(r*Math.cos(a),k/(n*16),r*Math.sin(a)))}return new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts),n*18,0.026,8,false),i.steel())};
/* stress colour ramp: neutral -> blue (tension, s>0) or coral (compression, s<0); s in [-1,1] */
FB.ramp=(i,s)=>{const n=new i.T3.Color(0xe9efee),c=s<0?i._red||(i._red=i.col('red')):i._blue||(i._blue=i.col('blue')),a=Math.min(1,Math.abs(s));return n.clone().lerp(c,Math.pow(a,0.8))};
}
