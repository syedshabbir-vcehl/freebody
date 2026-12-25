/* Phone vibration lab (FFT chapter) and "Hear it" sounds. Mounted in the browser only. Readings never leave the device. */
{
const FB=window.FB,PI=Math.PI,TAU=2*PI,mx=Math.max,mn=Math.min;
/* ---------- analysis: uneven phone timestamps in, spectrum and main frequency out ---------- */
/* s = [[time in ms, ax, ay, az], ...] in m/s². The transform uses the real reading times, so uneven phone timing neither blurs nor shrinks a peak. */
function analyse(s){s=s.filter((r,i)=>!i||r[0]>s[i-1][0]);const N=s.length;if(N<24)return null;const T=(s[N-1][0]-s[0][0])/1000;if(T<1)return null;const fs=(N-1)/T,t=s.map(r=>(r[0]-s[0][0])/1000);let gap=0;for(let i=1;i<N;i++)gap=mx(gap,t[i]-t[i-1]);
  const W=t.map(u=>0.5*(1-Math.cos(TAU*u/T))),ws=W.reduce((a,b)=>a+b,0);let ms=0;const G=[1,2,3].map(k=>{let m=0,tm=0,b=0,d=0;for(let i=0;i<N;i++){m+=s[i][k]/N;tm+=t[i]/N}for(let i=0;i<N;i++){b+=(t[i]-tm)*(s[i][k]-m);d+=(t[i]-tm)**2}b/=d;return t.map((u,i)=>{const q=s[i][k]-m-b*(u-tm);ms+=q*q/N;return q*W[i]})});
  const df=mx(1/(4*T),fs/2/2500),M=Math.floor(fs/2/df),R=[0,1,2].map(()=>[new Float64Array(M),new Float64Array(M)]);
  for(let i=0;i<N;i++){const c=Math.cos(TAU*df*t[i]),e=Math.sin(TAU*df*t[i]);let x=1,y=0;for(let k=0;k<3;k++){const g=G[k][i],[a,b]=R[k];x=1;y=0;for(let q=0;q<M;q++){a[q]+=g*x;b[q]-=g*y;const u=x*c-y*e;y=x*e+y*c;x=u}}}
  const f=[],a=[];for(let q=0;q<M;q++){f.push(q*df);let p=0;for(const [u,v] of R)p+=u[q]*u[q]+v[q]*v[q];a.push(2*Math.sqrt(p)/ws)}const lo=mx(0.6,2.2/T),i0=mn(M-3,Math.ceil(lo/df));let p=i0;for(let q=i0;q<M-1;q++)if(a[q]>a[p])p=q;
  const r=a.slice(i0).sort((x,y)=>x-y),med=r[r.length>>1]||0,L=q=>Math.log(mx(a[q],1e-12)),dl=L(p-1)-2*L(p)+L(p+1),sh=dl?mx(-0.5,mn(0.5,0.5*(L(p-1)-L(p+1))/dl)):0;
  return{fs,T,N,f,a,gap,rms:Math.sqrt(ms),peak:{f:(p+sh)*df,a:a[p]},clear:a[p]>5*med&&a[p]>0.012,res:1/T}}
FB.VIBE=analyse;
const f1=(x,d=1)=>(+(+x).toFixed(d)).toLocaleString('en-US');
const count=n=>{try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:n,title:n,event:true})}catch(e){}};

/* ---------- the lab ---------- */
FB.LAB_MOUNT=(view,id)=>{if(id!=='fft'||view.querySelector('#vlab'))return;const pr=view.querySelector('#practice'),tr=view.querySelector('.slot[data-s="try"]'),at=pr||tr&&tr.closest('section');if(!at)return;
  const b=document.createElement('div');b.className='box vlab';b.id='vlab';b.innerHTML=`<h3>Phone vibration lab</h3><p>Your phone holds a real accelerometer. Rest it on something that shakes, press Start, and watch the vibration and its spectrum live.</p>
  <div class="row"><button class="btn pri go" type="button">Start measuring</button><button class="btn ex" type="button">Play a made-up example</button><button class="btn sv" type="button" hidden>Save readings (CSV)</button></div>
  <p class="small st" aria-live="polite">Nothing is uploaded. The readings stay on this device.</p>
  <div class="vout" hidden><div class="vbig"><b>–</b><span></span></div>${FB.fig('vlT',170)}${FB.fig('vlF',230)}<div class="ro vro"></div></div>
  <details class="vtry"><summary>Things to measure</summary><ul><li><b>Your walk.</b> Phone in your pocket, walk for ten seconds. Your step rate shows up as a peak, usually near 2 Hz.</li><li><b>A washing machine on spin.</b> Lay the phone flat where it can’t slide off. Multiply the peak in Hz by 60 to get the drum speed in rpm.</li><li><b>A table fan.</b> Rest the phone on its base. An unbalanced fan shakes once per turn, so the peak gives its speed.</li></ul><p class="small">Most phones report about 60 readings a second, so they can show vibration up to about 30 Hz. Anything faster folds back and appears at a false, lower frequency: the aliasing from this chapter, happening for real.</p></details>`;
  pr?at.parentNode.insertBefore(b,at):at.after(b);
  const $=q=>b.querySelector(q),st=$('.st'),out=$('.vout'),go=$('.go'),ex=$('.ex'),sv=$('.sv');let S=[],on=false,sim=0,src='',lastS=0,raf=0,wl=null,t0=0,got=0;
  const say=h=>{st.innerHTML=h};
  const add=(t,x,y,z)=>{if(!on)return;got++;S.push([t,x,y,z]);if(S.length>12000)S.shift()};
  const motion=e=>{let a=e.acceleration;if(!a||a.x==null)a=e.accelerationIncludingGravity;if(!a||a.x==null)return;add(e.timeStamp||performance.now(),a.x||0,a.y||0,a.z||0)};
  const paint=(fin)=>{const now=S.length?S[S.length-1][0]:0,w=S.filter(r=>r[0]>now-(fin?1e9:4000));if(w.length>8){const m=[1,2,3].map(k=>w.reduce((s,r)=>s+r[k],0)/w.length),x=w.map(r=>(r[0]-w[0][0])/1000),Y=[1,2,3].map(k=>w.map(r=>r[k]-m[k-1])),h=mx(0.05,...Y.map(y=>y.reduce((s,v)=>mx(s,Math.abs(v)),0)))*1.1;FB.chart(b.querySelector('#vlT'),{x,xmin:0,xmax:fin?x[x.length-1]:4,ymin:-h,ymax:h,series:[{y:Y[0],c:'var(--red)',w:1.6},{y:Y[1],c:'var(--teal)',w:1.6},{y:Y[2],c:'var(--blue)',w:1.6}],xl:'time (s)',yl:'acceleration (m/s²): x red, y green, z blue'})}
    if(!fin&&performance.now()-lastS<300)return;lastS=performance.now();const r=analyse(fin?S:S.filter(q=>q[0]>now-7000));if(!r)return;const top=r.fs/2,p=r.peak;
    FB.chart(b.querySelector('#vlF'),{x:r.f,xmin:0,xmax:top,series:[{y:r.a.map((v,i)=>r.f[i]<0.4?0:v),c:'var(--blue)',w:2.2,fill:1}],mk:r.clear?[{x:p.f,y:p.a,c:'var(--amber)',t:f1(p.f,p.f<10?2:1)+' Hz'}]:[],xl:'frequency (Hz)',yl:'size of the shaking (m/s²)'});
    $('.vbig b').textContent=r.clear?f1(p.f,p.f<10?2:1)+' Hz':'No clear beat';$('.vbig span').textContent=r.clear?`${Math.round(p.f*60).toLocaleString('en-US')} times a minute`:'only noise so far';
    const mm=p.a/(TAU*p.f)**2*1000;$('.vro').innerHTML=[['Shaking at that frequency',r.clear?f1(p.a,3)+' m/s²':'–'],['Which means moving by about',r.clear?'±'+(mm>=0.1?f1(mm,2):mm.toPrecision(2))+' mm':'–'],['Readings a second',f1(r.fs,0)],['So it can see up to',f1(top,0)+' Hz']].map(([l,v])=>`<div><span>${l}</span><b>${v}</b></div>`).join('');return r};
  const loop=()=>{if(!on)return;paint(false);if(S.length&&S[S.length-1][0]-S[0][0]>30000)return stop();raf=setTimeout(loop,90)};
  const begin=k=>{S=[];got=0;on=true;src=k;lastS=0;t0=performance.now();out.hidden=false;sv.hidden=true;go.textContent='Stop';ex.disabled=true;loop()};
  function stop(){if(!on)return;on=false;clearTimeout(raf);clearInterval(sim);window.removeEventListener('devicemotion',motion);try{wl&&wl.release();wl=null}catch(e){}go.textContent='Measure again';ex.disabled=false;const r=paint(true);
    if(!r){out.hidden=true;say('That was too short to analyse. Hold still for a few seconds, then stop.');return}sv.hidden=src!=='real';count('lab-'+src);
    say((src==='real'?'':'<b>Made-up example, not a real measurement.</b> ')+(r.clear?`Measured for ${f1(r.T,1)} s, so two frequencies closer than about ${f1(2/r.T,2)} Hz would blur into one peak.`:`No single frequency stands out. Try something that shakes steadily, or measure for longer.`)+(r.gap>6/r.fs?' Some readings were missed, so treat the result as rough.':''))}
  go.addEventListener('click',async()=>{if(on)return stop();if(typeof DeviceMotionEvent==='undefined')return none();
    /* iPhones ask first. If a browser says no but still sends readings, use them; complain only when nothing arrives. */
    let no=false;try{if(typeof DeviceMotionEvent.requestPermission==='function')no=(await DeviceMotionEvent.requestPermission())!=='granted'}catch(e){no=true}
    begin('real');window.addEventListener('devicemotion',motion);say('Measuring. Keep the phone still on the thing that shakes, then press Stop. It stops by itself after 30 seconds.');try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>{wl=w;if(!on)w.release()}).catch(()=>{})}catch(e){}
    setTimeout(()=>{if(on&&src==='real'&&!got){on=false;clearTimeout(raf);window.removeEventListener('devicemotion',motion);go.textContent='Start measuring';ex.disabled=false;out.hidden=true;no?say('No readings arrived, so motion access may be blocked. Reload the page, press Start and choose Allow. On a laptop, open <b>free-body.app/fft/?lab</b> on your phone or play the made-up example.'):none()}},1500)});
  const none=()=>say('This device isn’t sending motion readings; most laptops have no sensor. Open <b>free-body.app/fft/?lab</b> on your phone, or play the made-up example here.');
  ex.addEventListener('click',()=>{begin('example');say('<b>Made-up example</b>: a washing machine spinning at 1,200 rpm, with some slower rocking and sensor noise.');let t=0;sim=setInterval(()=>{const to=performance.now()-t0;while(t<to){t+=1000/60+(Math.random()-0.5)*3;const s=t/1000,n=()=>(Math.random()-0.5)*0.22;add(t,0.35*Math.sin(TAU*20*s+1)+n(),0.22*Math.sin(TAU*3.1*s)+n(),0.9*Math.sin(TAU*20*s)+0.25*Math.sin(TAU*7.3*s)+n())}if(t>8000)stop()},50)});
  sv.addEventListener('click',()=>{if(!S.length)return;const c='time_s,ax_m_s2,ay_m_s2,az_m_s2\n'+S.map(r=>[((r[0]-S[0][0])/1000).toFixed(4),...r.slice(1).map(v=>v.toFixed(5))].join(',')).join('\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([c],{type:'text/csv'}));a.download='freebody-vibration.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)});
  if(/[?&]lab\b/.test(location.search))setTimeout(()=>b.scrollIntoView({block:'start',behavior:'auto'}),700)};
/* a pointer to the lab on the home page */
FB.LAB_CARD=view=>{const s=view.querySelector('.bridge3')||view.querySelector('.facts');if(!s||view.querySelector('.labcard'))return;const a=document.createElement('a');a.className='labcard';a.href=document.body.dataset.paths==='1'?'fft/?lab':'?lab#fft';a.innerHTML='<b>Turn your phone into a vibration meter</b><span>Rest it on a washing machine, a fan or your pocket, and see the real frequency live. Open the lab →</span>';s.after(a)};

/* ---------- Hear it: the computed motion, played as sound ---------- */
let AC=null,cur=null;
const roHz=out=>{const r=(out&&out.ro||[]).find(q=>/^k?Hz$/.test(q[2]||''));return r?parseFloat(String(r[1]).replace(/,/g,''))*(r[2]==='kHz'?1000:1):0};
const H={
 sdof:v=>{const w=Math.sqrt(v.k/v.m),z=v.z,x0=v.x0/1000,v0=v.v0/1000;let g;if(z<0.999){const wd=w*Math.sqrt(1-z*z),B=(v0+z*w*x0)/wd;g=t=>Math.exp(-z*w*t)*(x0*Math.cos(wd*t)+B*Math.sin(wd*t))}else g=t=>(x0+(v0+w*x0)*t)*Math.exp(-w*t);return{f:w/TAU,g,say:z===0?'With no damping it would ring for ever.':z<0.002?'So little damping: it rings like a bell.':z<0.02?'Lightly damped: a short ping.':z<1?'Well damped: more of a thud than a note.':'No oscillation at all, so there is no note: just a thump.'}},
 twodof:v=>{const w=FB.EIG2(v.m1,v.m2,v.k1,v.k2,v.k3).w;return{f:w[0]/TAU,g:t=>(v.mode!=='2'?Math.sin(w[0]*t):0)+(v.mode!=='1'?Math.sin(w[1]*t):0),d:1,say:v.mode==='mix'?`Two notes at once, one ${(w[1]/w[0]).toFixed(2)} times higher than the other. If they are close, you hear beats.`:'One mode, one pure note.'}},
 modes:(v,o)=>{const f=roHz(o);return{f,g:t=>Math.sin(TAU*f*t),d:1,say:v.sys==='string'?'On a string, mode 2 is an octave above mode 1. Step through the modes to climb the harmonics.':'A beam’s modes are not whole-number multiples, so it clangs where a string sings.'}},
 waves:(v,o)=>{const f=roHz(o);return{f,g:t=>Math.sin(TAU*f*t),d:1,say:'Change the material or length and listen to the note move.'}},
 fft:v=>({f:mn(...[[v.A1,v.f1],[v.A2,v.f2]].filter(q=>q[0]>0).map(q=>q[1]),150),g:t=>v.A1*Math.sin(TAU*v.f1*t)+v.A2*Math.sin(TAU*v.f2*t+0.7),n:v.noise,d:1,say:'Your ear does what the FFT does: it separates the two notes.'})};
/* how much faster to play it: a power of two that brings the lowest note to where small speakers work */
FB.HEARK=f=>{let k=1;if(!(f>0))return 0;while(f*k<170&&k<65536)k*=2;while(f*k>2400&&k>1/64)k/=2;return k};
FB.HEARS=H;
FB.HEAR_MOUNT=(view,id)=>{const make=H[id];if(!make)return;const ref=view.querySelector('.btn.reset'),row=ref&&ref.closest('.row');if(!row||row.querySelector('.hear'))return;const b=document.createElement('button');b.type='button';b.className='btn hear';const ic='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';b.innerHTML=ic+'Hear it';row.appendChild(b);const p=document.createElement('p');p.className='small hearp';p.setAttribute('aria-live','polite');p.hidden=true;row.after(p);
  const off=()=>{if(cur){try{cur.n.stop()}catch(e){}cur=null}b.innerHTML=ic+'Hear it'};
  b.addEventListener('click',()=>{if(cur)return off();const A=window.AudioContext||window.webkitAudioContext;if(!A){p.hidden=false;p.textContent='This browser can’t play sound.';return}AC=AC||new A();AC.resume&&AC.resume();const o=make(FB.vals(),FB.LASTOUT),k=FB.HEARK(o.f);if(!k)return;const sr=AC.sampleRate,D=2.2,N=Math.floor(D*sr),bf=AC.createBuffer(1,N,sr),d=bf.getChannelData(0);let m=1e-12;for(let i=0;i<N;i++){const t=i/sr;d[i]=o.g(t*k)*(o.d?Math.exp(-1.1*t):1)+(o.n?(Math.random()-0.5)*o.n:0);if(Math.abs(d[i])>m)m=Math.abs(d[i])}for(let i=0;i<N;i++)d[i]*=0.5/m*mn(1,i/(0.006*sr))*mn(1,(N-i)/(0.09*sr));
    const n=AC.createBufferSource();n.buffer=bf;n.connect(AC.destination);n.onended=()=>{if(cur&&cur.n===n)off()};n.start();cur={n};b.innerHTML=ic+'Stop';p.hidden=false;p.innerHTML=(k===1?`This is its real pitch, <b>${FB.fmt(o.f)} Hz</b>. `:k>1?`At ${FB.fmt(o.f)} Hz it is too low for small speakers, so it plays <b>${k.toLocaleString('en-US')}× faster</b>. `:`At ${FB.fmt(o.f)} Hz it is very high, so it plays <b>${FB.fmt(1/k)}× slower</b>. `)+o.say;count('hear-'+id)});FB.HEAR_OFF=off};
}
