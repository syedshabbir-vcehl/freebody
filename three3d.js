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
    const inst={T3,el,r,scene,cam,root,dyn,yaw:-0.6,pitch:0.32,cy:-0.6,user:false,dist:6,w:0,h:0,zoom:1,def:null,
      col:n=>new T3.Color(cssColor(el,n)),
      fit(d){this.dist=d},
      clear(){dyn.children.slice().forEach(o=>{dyn.remove(o);o.traverse(c=>{c.geometry&&c.geometry.dispose();if(c.material)(Array.isArray(c.material)?c.material:[c.material]).forEach(m=>m.dispose())})})},
      mat(c,o={}){return new T3.MeshStandardMaterial(Object.assign({color:c,roughness:0.55,metalness:0.05,side:T3.DoubleSide},o))},
      arrow(from,dir,len,c){const d=dir.clone().normalize(),a=new T3.ArrowHelper(d,from,len,c,Math.min(0.28,len*0.35),Math.min(0.16,len*0.22));dyn.add(a);return a},
      size(){const w=el.clientWidth,h=el.clientHeight;if(w&&h&&(w!==this.w||h!==this.h)){this.w=w;this.h=h;r.setSize(w,h,false);r.domElement.style.width='100%';r.domElement.style.height='100%';cam.aspect=w/h;cam.updateProjectionMatrix()}},
      frame(t){this.size();if(!this.def)this.def={yaw:this.yaw,pitch:this.pitch};const narrow=this.w<420;this.cy=this.user?this.yaw:this.yaw+0.32*Math.sin(t*0.4);root.rotation.set(this.pitch,this.cy,0);cam.position.set(0,0,this.dist*(narrow?1.25:1)*this.zoom);cam.lookAt(0,0,0);r.render(scene,cam)},
      turn(dy,dp){if(!this.user){this.user=true;this.yaw=this.cy}this.yaw+=dy;this.pitch=Math.max(-1.5,Math.min(1.5,this.pitch+dp))},
      zoomBy(f){this.zoom=Math.max(0.45,Math.min(2.2,this.zoom*f))},
      view(k){const d=this.def||{yaw:-0.6,pitch:0.32};if(k==='reset'){this.user=false;this.yaw=d.yaw;this.pitch=d.pitch;this.zoom=1;return}this.user=true;if(k==='side'){this.yaw=0;this.pitch=0}else if(k==='end'){this.yaw=-Math.PI/2;this.pitch=0}else if(k==='top'){this.yaw=0;this.pitch=1.5}},
      dispose(){try{this.clear();r.dispose();r.forceContextLoss&&r.forceContextLoss()}catch(e){}}};
    let drag=null;const cv=r.domElement;cv.style.touchAction='pan-y';cv.style.cursor='grab';
    cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw:inst.cy,pitch:inst.pitch,m:e.pointerType==='mouse'};inst.user=true;inst.yaw=inst.cy;cv.style.cursor='grabbing';try{cv.setPointerCapture(e.pointerId)}catch(_){}});
    cv.addEventListener('pointermove',e=>{if(!drag)return;inst.yaw=drag.yaw+(e.clientX-drag.x)*0.01;if(drag.m)inst.pitch=Math.max(-1.3,Math.min(1.3,drag.pitch+(e.clientY-drag.y)*0.01))});
    const up=()=>{drag=null;cv.style.cursor='grab'};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    el.tabIndex=0;el.setAttribute('role','group');el.setAttribute('aria-label','3D view. Arrow keys rotate, plus and minus zoom, 0 resets the view.');
    el.addEventListener('keydown',e=>{const k=e.key;let h=1;if(k==='ArrowLeft')inst.turn(-0.12,0);else if(k==='ArrowRight')inst.turn(0.12,0);else if(k==='ArrowUp')inst.turn(0,-0.1);else if(k==='ArrowDown')inst.turn(0,0.1);else if(k==='+'||k==='=')inst.zoomBy(0.88);else if(k==='-'||k==='_')inst.zoomBy(1/0.88);else if(k==='0'||k==='Home')inst.view('reset');else h=0;if(h)e.preventDefault()});
    build&&build(inst);live.add(inst);el._v=inst;return inst
  }catch(e){console.warn(e);el.innerHTML='<p class="no3d">The 3D view needs WebGL, which is turned off in this browser. The 2D figures below show the same thing.</p>';return null}
}
FB.v3=v3;
const EXAG=new Set('beam bending torsion buckling modes unbalance indet deflection energym unsym thin combined mdof frf twodof absorber whirl waves transient fatigue'.split(' '));
FB.fig3=(id,h)=>`<div class="fig f3d" style="--h:${h}px;height:var(--h)"><div class="c3" id="${id}"></div>${EXAG.has(id.replace('x3-',''))?'<span class="n3note">Deformation and motion exaggerated</span>':''}<div class="v3bar" role="toolbar" aria-label="3D view controls"><button type="button" data-v="reset">Reset view</button><button type="button" data-v="side">Side</button><button type="button" data-v="end">End</button><button type="button" data-v="top">Top</button><button type="button" data-v="in" aria-label="Zoom in">+</button><button type="button" data-v="out" aria-label="Zoom out">−</button></div><span class="hint3">drag, or arrow keys</span></div>`;
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{const b=e.target.closest('.v3bar button');if(!b)return;const c=b.closest('.f3d').querySelector('.c3'),i=c&&c._v;if(!i)return;const k=b.dataset.v;if(k==='in')i.zoomBy(0.88);else if(k==='out')i.zoomBy(1/0.88);else i.view(k)});
FB.frame3=t=>{live.forEach(v=>{if(!v.el.isConnected){v.dispose();live.delete(v);return}try{v.frame(t)}catch(e){}})};
/* stress colour ramp: neutral -> blue (tension, s>0) or coral (compression, s<0); s in [-1,1] */
FB.ramp=(i,s)=>{const n=new i.T3.Color(0xe9efee),c=s<0?i._red||(i._red=i.col('red')):i._blue||(i._blue=i.col('blue'));return n.clone().lerp(c,Math.min(1,Math.abs(s)))};
}
