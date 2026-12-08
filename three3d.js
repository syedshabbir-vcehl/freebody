/* Minimal 3D view built on three.js: drag to rotate, gentle idle sway, theme-aware colours */
{
const live=new Set();
function cssColor(el,name){const s=document.createElement('span');s.style.cssText=`color:var(--${name});display:none`;el.appendChild(s);const c=getComputedStyle(s).color;s.remove();return c}
function v3(id,build){
  const el=document.getElementById(id);if(!el)return null;
  if(el._tried)return el._v||null;el._tried=1;el._v=null;
  if(!window.THREE){el.innerHTML='<p class="no3d">The 3D view could not load here. The 2D figures below show the same thing.</p>';return null}
  try{
    const T3=THREE,r=new T3.WebGLRenderer({antialias:true,alpha:true});
    r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));el.appendChild(r.domElement);
    const scene=new T3.Scene(),cam=new T3.PerspectiveCamera(32,1,0.1,200),root=new T3.Group(),dyn=new T3.Group();root.add(dyn);scene.add(root);
    scene.add(new T3.HemisphereLight(0xffffff,0x9fb3b0,0.9));const dl=new T3.DirectionalLight(0xffffff,0.7);dl.position.set(3,6,7);scene.add(dl);
    const inst={T3,el,r,scene,cam,root,dyn,yaw:-0.6,pitch:0.32,cy:-0.6,user:false,dist:6,w:0,h:0,
      col:n=>new T3.Color(cssColor(el,n)),
      fit(d){this.dist=d},
      clear(){dyn.children.slice().forEach(o=>{dyn.remove(o);o.traverse(c=>{c.geometry&&c.geometry.dispose();if(c.material)(Array.isArray(c.material)?c.material:[c.material]).forEach(m=>m.dispose())})})},
      mat(c,o={}){return new T3.MeshStandardMaterial(Object.assign({color:c,roughness:0.55,metalness:0.05,side:T3.DoubleSide},o))},
      arrow(from,dir,len,c){const d=dir.clone().normalize(),a=new T3.ArrowHelper(d,from,len,c,Math.min(0.28,len*0.35),Math.min(0.16,len*0.22));dyn.add(a);return a},
      size(){const w=el.clientWidth,h=el.clientHeight;if(w&&h&&(w!==this.w||h!==this.h)){this.w=w;this.h=h;r.setSize(w,h,false);r.domElement.style.width='100%';r.domElement.style.height='100%';cam.aspect=w/h;cam.updateProjectionMatrix()}},
      frame(t){this.size();const narrow=this.w<420;this.cy=this.user?this.yaw:this.yaw+0.32*Math.sin(t*0.4);root.rotation.set(this.pitch,this.cy,0);cam.position.set(0,0,this.dist*(narrow?1.25:1));cam.lookAt(0,0,0);r.render(scene,cam)},
      dispose(){try{this.clear();r.dispose();r.forceContextLoss&&r.forceContextLoss()}catch(e){}}};
    let drag=null;const cv=r.domElement;cv.style.touchAction='pan-y';cv.style.cursor='grab';
    cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw:inst.cy,pitch:inst.pitch,m:e.pointerType==='mouse'};inst.user=true;inst.yaw=inst.cy;cv.style.cursor='grabbing';try{cv.setPointerCapture(e.pointerId)}catch(_){}});
    cv.addEventListener('pointermove',e=>{if(!drag)return;inst.yaw=drag.yaw+(e.clientX-drag.x)*0.01;if(drag.m)inst.pitch=Math.max(-1.3,Math.min(1.3,drag.pitch+(e.clientY-drag.y)*0.01))});
    const up=()=>{drag=null;cv.style.cursor='grab'};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    build&&build(inst);live.add(inst);el._v=inst;return inst
  }catch(e){console.warn(e);el.innerHTML='<p class="no3d">The 3D view needs WebGL, which is turned off in this browser. The 2D figures below show the same thing.</p>';return null}
}
FB.v3=v3;
FB.fig3=(id,h)=>`<div class="fig f3d" style="--h:${h}px;height:var(--h)"><div class="c3" id="${id}"></div><span class="hint3">3D · drag to rotate</span></div>`;
FB.frame3=t=>{live.forEach(v=>{if(!v.el.isConnected){v.dispose();live.delete(v);return}try{v.frame(t)}catch(e){}})};
/* stress colour ramp: neutral -> blue (tension, s>0) or coral (compression, s<0); s in [-1,1] */
FB.ramp=(i,s)=>{const n=new i.T3.Color(0xe9efee),c=s<0?i._red||(i._red=i.col('red')):i._blue||(i._blue=i.col('blue'));return n.clone().lerp(c,Math.min(1,Math.abs(s)))};
}
