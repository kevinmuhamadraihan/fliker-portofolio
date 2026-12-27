{
const $=i=>document.getElementById(i), stage=$('stage'), hint=$('hint');
let sound=true, ac, hit3d=()=>{};
/* bunyi tombol mekanik */
const thock=(low)=>{if(!sound)return;try{ac=ac||new (window.AudioContext||webkitAudioContext)();ac.resume();const t=ac.currentTime,n=ac.sampleRate*.05|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*((1-i/n)**5);
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),o=ac.createOscillator(),h=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=low?900:1700;f.Q.value=.8;g.gain.value=.5;s.connect(f).connect(g).connect(ac.destination);s.start(t);
 o.frequency.setValueAtTime(low?120:190,t);o.frequency.exponentialRampToValueAtTime(60,t+.07);h.gain.setValueAtTime(.28,t);h.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(h).connect(ac.destination);o.start(t);o.stop(t+.1)}catch{}};
window.bunyi=thock;
$('snd').onclick=()=>{sound=!sound;$('snd').textContent=sound?'Suara nyala':'Suara mati';$('snd').setAttribute('aria-pressed',sound);thock()};
const press=k=>{thock(k==='enter');hit3d(k);if(k==='enter'){hint.textContent='> buka proyek';setTimeout(()=>ke('projects'),240);return}
 const t=TIM.find(x=>x.key===k);hint.innerHTML=`&gt; ${t.nama}, ${t.role}. <a href="#${t.nama.toLowerCase()}">Lihat profil</a>`};
$('flat').onclick=e=>{const b=e.target.closest('button');if(b)press(b.dataset.key)};
let heroSeen=true;
addEventListener('keydown',e=>{if(!heroSeen||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea')||!el('boot').hidden)return;const k=e.key.toLowerCase();if(k==='enter'&&e.target.closest('a,button'))return;if('krlf'.includes(k)&&k.length===1||k==='enter')press(k)});

const start=()=>{
 const T=THREE, R=new T.WebGLRenderer({antialias:true,alpha:true});
 const kasar=matchMedia('(pointer:coarse)').matches;R.setPixelRatio(Math.min(devicePixelRatio,kasar?1.6:2));R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const cv=R.domElement;cv.setAttribute('aria-hidden','true');stage.prepend(cv);
 const S=new T.Scene(),cam=new T.PerspectiveCamera(27,1,.1,60),G=new T.Group();S.add(G);
 const col=h=>new T.Color(h).convertSRGBToLinear();
 const hemi=new T.HemisphereLight(0xffffff,col('#8a8a8a'),.5);S.add(hemi);
 const sun=new T.DirectionalLight(0xffffff,.78);sun.position.set(-4,8,2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;Object.assign(sun.shadow.camera,{left:-5,right:6,top:5,bottom:-5,near:1,far:20});S.add(sun);
 const rim=new T.DirectionalLight(col('#9fdcff'),.95);rim.position.set(6,3.2,-6);S.add(rim);const rim2=new T.DirectionalLight(col('#c9b4ff'),.6);rim2.position.set(-7,2.5,-2);S.add(rim2);

 /* bentuk tombol: cincin poligon membulat, makin ke atas makin masuk */
 const inset=(P,d)=>P.map((p,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],n=(u,v)=>{const x=v[0]-u[0],z=v[1]-u[1],l=Math.hypot(x,z);return[-z/l,x/l]},A=n(a,p),B=n(p,b);return[p[0]+d*(A[0]+B[0]),p[1]+d*(A[1]+B[1])]});
 const round=(P,r)=>{const o=[];P.forEach((p,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],to=(q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[p[0]+(q[0]-p[0])*r/l,p[1]+(q[1]-p[1])*r/l]},A=to(a),B=to(b);
  for(let k=0;k<=8;k++){const t=k/8,u=1-t;o.push([u*u*A[0]+2*u*t*p[0]+t*t*B[0],u*u*A[1]+2*u*t*p[1]+t*t*B[1]])}
  const l=Math.hypot(b[0]-p[0],b[1]-p[1]),C=[b[0]+(p[0]-b[0])*r/l,b[1]+(p[1]-b[1])*r/l];for(let k=1;k<6;k++){const t=k/6;o.push([B[0]+(C[0]-B[0])*t,B[1]+(C[1]-B[1])*t])}});return o};
 const mesh=(rings,uvS)=>{const N=rings[0].length,v=[],uv=[],ix=[];rings.forEach(r=>r.forEach(p=>{v.push(...p);uv.push(p[0]/uvS+.5,.5-p[2]/uvS)}));
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N,c=a+N,d=b+N;ix.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();if(uvS!==1||rings.length>9){const n=g.attributes.normal;for(let i=n.count-N;i<n.count;i++)n.setXYZ(i,0,1,0)}
  return g};
 const body=(P,H,r,prof)=>prof.map(([d,y])=>round(inset(P,d),Math.max(.03,r-d*.12)).map(p=>[p[0],y*H,p[1]]));
 const dish=(P,H,r,d,dep,up=0)=>{const e=round(inset(P,d),r);const Q=Math.max(...e.map(p=>p[0]*p[0]+p[1]*p[1]));return[1,.92,.8,.64,.46,.28,.12,.001].map(s=>e.map(p=>[p[0]*s,H-dep*(1-(p[0]*p[0]+p[1]*p[1])/Q*s*s)*Math.min(1,(1-s)*9)+up,p[1]*s]))};
 const prof=[[0,0],[.004,.04],[.03,.3],[.075,.72],[.09,.86],[.1,.93],[.118,.975],[.14,1]];
 const legend=(big,small,ink,ent)=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=x.strokeStyle=ink;x.textAlign='center';const F='"National Park","Trebuchet MS",sans-serif';
  if(ent){x.translate(-13,59);x.lineWidth=20;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(372,150);x.lineTo(372,236);x.lineTo(236,236);x.moveTo(280,192);x.lineTo(236,236);x.lineTo(280,280);x.stroke();x.font='700 56px '+F;x.fillText('Enter',300,372)}
  else{x.font=`800 ${[0,270,225,170][big.length]}px `+F;x.fillText(big,256,big.length>2?300:big.length>1?304:318);x.font='700 58px '+F;x.fillText(small,256,410)}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
 const keys={},hits=[];
 const gc=document.createElement('canvas');gc.width=gc.height=256;const gx=gc.getContext('2d'),gg=gx.createRadialGradient(128,128,20,128,128,128);gg.addColorStop(0,'rgba(255,255,255,1)');gg.addColorStop(.5,'rgba(255,255,255,.36)');gg.addColorStop(1,'rgba(255,255,255,0)');gx.fillStyle=gg;gx.fillRect(0,0,256,256);const gt=new T.CanvasTexture(gc),CAP=col('#303036');
 const cahaya=(w,h,x,y,z,c,o,p)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:gt,transparent:true,depthWrite:false,opacity:o,color:col(c)}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);p.add(m);return m};
 const make=(id,P,cx,cz,c,tex,uvS,dep)=>{const H=.62,L=P.map(p=>[p[0]-cx,p[1]-cz]),g=new T.Group(),m=new T.MeshStandardMaterial({color:CAP,roughness:.36,metalness:.12});
  const b=new T.Mesh(mesh([...body(L,H,.11,prof),...dish(L,H,.095,.14,dep).slice(1)],1),m);b.castShadow=b.receiveShadow=true;b.userData.k=id;
  const t=new T.Mesh(mesh(dish(L,H,.095,.14,dep,.004),uvS),new T.MeshBasicMaterial({map:tex,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));
  g.add(b,t);hits.push(b);return{g,m,t}};
 const add=(id,...a)=>{const{g,m,t}=make(id,...a),E=id==='enter',n=cahaya(E?2.3:1.75,E?2.9:1.75,a[1]-1.75,.1,a[2]-1,a[3],.75,G);g.position.set(a[1]-1.75,.2,a[2]-1);G.add(g);keys[id]={g,m,t,n,c:a[3],y:.2,v:0,to:.2,down:0}};
 const sq=(x,z)=>[[x+.03,z+.03],[x+.97,z+.03],[x+.97,z+.97],[x+.03,z+.97]];
 [[0,0],[1,0],[.25,1],[1.25,1]].forEach(([x,z],i)=>{const t=TIM[i];add(t.key,sq(x,z),x+.5,z+.5,t.c,legend(t.ini,t.nama,t.c),.86,.055)});
 add('enter',[[2.03,.03],[3.47,.03],[3.47,1.97],[2.28,1.97],[2.28,.97],[2.03,.97]],2.9,.78,'#e0e0e0',legend('','','#ffffff',1),1.9,.03);
 /* rumah keyboard */
 const caseP=[[-2.02,-1.27],[2.02,-1.27],[2.02,1.27],[-2.02,1.27]];
 const kasus=new T.Mesh(mesh([...body(caseP,.5,.3,[[.1,0],[.04,.08],[0,.25],[0,.85],[.015,.94],[.05,1]]),...dish(caseP,.5,.28,.05,0).slice(1)].map(r=>r.map(p=>[p[0],p[1]-.42,p[2]])),1),new T.MeshStandardMaterial({color:col('#1b1b1f'),roughness:.3,metalness:.3}));kasus.castShadow=kasus.receiveShadow=true;const dasar=new T.Group();G.add(dasar);dasar.add(kasus);
 /* kabel spiral */
 class Kabel extends T.Curve{getPoint(t){const e=Math.min(1,t*14)*Math.min(1,(1-t)*14+.0),a=t*Math.PI*2*30;return new T.Vector3(1.2+t*9,-.18+Math.sin(a)*.15*e-Math.min(1,t*3)*.02,-1.25-Math.sin(Math.min(1,t*4)*Math.PI/2)*.55+Math.cos(a)*.15*e)}}
 const kab=new T.Mesh(new T.TubeGeometry(new Kabel(),1100,.05,8),new T.MeshStandardMaterial({color:col('#4a4a52'),roughness:.35}));kab.castShadow=kab.receiveShadow=true;dasar.add(kab);
 const fl=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({color:col('#0c0c0c'),opacity:.3}));fl.rotation.x=-Math.PI/2;fl.position.y=-.43;fl.receiveShadow=true;fl.material.depthWrite=false;S.add(fl);
 /* lampu bawah keyboard, berputar warnanya pada mode rgb */
 const lp=[[-1.05,-.6],[1.2,-.7],[1.15,.75],[-1.05,.7]].map(([x,z])=>cahaya(3.9,3.5,x,-.425,z,'#ffffff',.62,dasar));
 const lg=mesh([[-.022,0],[-.022,1]].map(([d,y])=>round(inset(caseP,d),.3).map(p=>[p[0],-.29+y*.085,p[1]])),1),ln=lg.attributes.position.count,lc=new T.Float32BufferAttribute(new Float32Array(ln*3),3);lg.setAttribute('color',lc);dasar.add(new T.Mesh(lg,new T.MeshBasicMaterial({vertexColors:true})));
 const PEL=['#b9a2ff','#ff6fae','#ffb02e','#46c8ff'].map(col),wc=new T.Color();let rgb=true,solid=col('#ffffff');
 const pelangi=u=>{u=((u%1)+1)%1*4;const i=u|0;return wc.copy(PEL[i]).lerp(PEL[(i+1)%4],u-i)};
 const sinar=t=>{if(hueX!==null)t=hueX*6.25;lp.forEach((m,i)=>{m.material.color.copy(rgb?pelangi(i/4+t*.09):solid);m.material.opacity=Math.min(1,.62*ledK)});for(let i=0;i<ln;i++){const p=lg.attributes.position,a=Math.atan2(p.getZ(i)/1.27,p.getX(i)/2.02)/6.2832;const c=rgb?pelangi(a+t*.16):solid;lc.setXYZ(i,c.r*ledK,c.g*ledK,c.b*ledK)}lc.needsUpdate=true;for(const id in keys){const k=keys[id];const ny=k.nyala??1;k.n.material.opacity=jepit(.62+(.2-k.y)*2.6,.35,1)*ny;k.t.material.opacity=.1+.9*Math.min(1,ny);if(id==='enter'&&rgb){const c=pelangi(t*.16+.1);k.n.material.color.copy(c)}}};
 /* tombol simbol yang melayang */
 const apung=[['{ }',-1.9,1.25,-1.75,'#ffffff'],['</>',1.05,.75,-1.95,'#ffc857'],[';',-2.0,.3,1.45,'#62d2ff'],['#',2.0,.35,1.75,'#b9a2ff'],['&&',-1.0,.3,2.0,'#ff8fbd']].map(([t,x,y,z,c],i)=>{const o=make('x'+i,sq(0,0),.5,.5,c,legend(t.replace(' ',''),'',c),.86,.055);const g=new T.Group();o.g.position.y=-.31;o.g.traverse(m=>m.castShadow=false);g.add(o.g);g.scale.setScalar(.5);g.position.set(x,y,z);S.add(g);return{g,x,y,z,i,w:0,a:0}});
 /* percikan kubus */
 const kb=new T.BoxGeometry(.11,.11,.11),cip=Array.from({length:40},()=>{const m=new T.Mesh(kb,new T.MeshStandardMaterial({roughness:.5}));m.visible=false;m.castShadow=true;S.add(m);return{m,v:new T.Vector3(),u:0}});let ic=0;
 const percik=k=>{const p=new T.Vector3();keys[k].g.getWorldPosition(p);for(let i=0;i<10;i++){const c=cip[ic++%40],a=Math.random()*6.3;c.m.position.copy(p).add(new T.Vector3(Math.cos(a)*.35,.55,Math.sin(a)*.35));c.v.set(Math.cos(a)*(.6+Math.random()),2.6+Math.random()*2,Math.sin(a)*(.6+Math.random()));c.m.material.color.copy(col(i%3?keys[k].c:'#ffffff'));c.m.visible=true;c.u=1.5}};
 /* bagian dalam: papan sirkuit dan sakelar, terlihat saat keyboard terbongkar */
 let bk0=0,cd=12,cz=.2;const hero=el('hero'),pin=el('pin'),s1=document.querySelector('.say'),s2=el('say2');
 el('bagian').innerHTML=TIM.map(t=>`<li><a href="#${t.nama.toLowerCase()}" data-k="${t.key}" style="--c:${t.c}"><b>${t.ini}</b>${t.nama}, ${t.role}</a></li>`).join('');
 const pcb=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=640;const x=c.getContext('2d');x.fillStyle='#101513';x.fillRect(0,0,1024,640);x.strokeStyle='#22302a';x.lineWidth=2;for(let i=0;i<1024;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,640);x.stroke()}for(let i=0;i<640;i+=32){x.beginPath();x.moveTo(0,i);x.lineTo(1024,i);x.stroke()}
  const S=(X,Z)=>[(X+2.02)/4.04*1024,(Z+1.27)/2.54*640];x.lineCap=x.lineJoin='round';const ch=[760,560];TIM.forEach((t,i)=>{const p=keys[t.key].g.position,[a,b]=S(p.x,p.z);x.strokeStyle=t.c;x.lineWidth=7;for(let n=0;n<3;n++){const o=(n-1)*15,y=520+i*22+n*5;x.beginPath();x.moveTo(a+o,b);x.lineTo(a+o,y-24);x.lineTo(a+o+24,y);x.lineTo(ch[0]-90,y);x.stroke()}x.fillStyle=t.c;for(let n=0;n<4;n++){x.beginPath();x.arc(a-54+n*36,b-62,8,0,7);x.fill()}});
  x.fillStyle='#050506';x.fillRect(ch[0]-100,ch[1]-62,220,124);x.strokeStyle='#ededed';x.lineWidth=4;x.strokeRect(ch[0]-100,ch[1]-62,220,124);x.fillStyle='#ededed';x.font='800 46px "National Park",sans-serif';x.textAlign='center';x.fillText('FLIKER',ch[0]+10,ch[1]+16);
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const g=new T.Group(),b=new T.Mesh(new T.BoxGeometry(3.84,.07,2.34),new T.MeshStandardMaterial({color:col('#1c2622'),roughness:.5})),a=new T.Mesh(new T.PlaneGeometry(3.84,2.34),new T.MeshBasicMaterial({map:t}));a.rotation.x=-Math.PI/2;a.position.y=.037;b.castShadow=b.receiveShadow=true;g.add(b,a);g.visible=false;G.add(g);return g})();
 const saklar=Object.keys(keys).map(id=>{const k=keys[id],g=new T.Group(),m=new T.MeshStandardMaterial({color:col('#3a3a42'),roughness:.4}),q=new T.MeshStandardMaterial({color:col(id==='enter'?'#ededed':k.c),roughness:.4,emissive:col(id==='enter'?'#777777':k.c),emissiveIntensity:.45});const d=new T.Mesh(new T.BoxGeometry(.52,.2,.52),m),u=new T.Mesh(new T.BoxGeometry(.42,.14,.42),m),a=new T.Mesh(new T.BoxGeometry(.2,.18,.07),q),b=new T.Mesh(new T.BoxGeometry(.07,.18,.2),q);u.position.y=.17;a.position.y=b.position.y=.32;[d,u,a,b].forEach(x=>x.castShadow=x.receiveShadow=true);g.add(d,u,a,b);g.position.set(k.g.position.x,0,k.g.position.z);g.visible=false;G.add(g);return g});
 const majuCip=dt=>{for(const c of cip)if(c.u>0){c.u-=dt;c.v.y-=9.5*dt;c.m.position.addScaledVector(c.v,dt);if(c.m.position.y<-.38){c.m.position.y=-.38;c.v.y*=-.4;c.v.x*=.7;c.v.z*=.7}c.m.rotation.x+=dt*7;c.m.rotation.z+=dt*5;c.m.scale.setScalar(Math.min(1,c.u*2));if(c.u<=0)c.m.visible=false}};
 const lapis=()=>{const v=bk0>.02;pcb.visible=v;pcb.position.y=.02+bk0*.5;saklar.forEach((g,i)=>{g.visible=v;g.position.y=.12+bk0*(1.0+i*.03)})};
 const luas=u=>{u=jepit(u);return u*u*(3-2*u)};let pinLama=-1;
 const hitungBongkar=dt=>{if(calm)return;const pn=getComputedStyle(s2).display!=='none',v=innerHeight;let e;if(pn){const p=jepit((64-pin.getBoundingClientRect().top)/Math.max(1,pin.offsetHeight-hero.offsetHeight));e=luas((p-.06)/.44)*(1-luas((p-.86)/.14));const a=1-luas((p-.1)/.2),b=luas((p-.3)/.2);if(p!==pinLama){pinLama=p;s1.style.opacity=a;s1.style.transform=`translateY(${(a-1)*46}px)`;s1.style.visibility=a>.02?'':'hidden';s2.style.opacity=b;s2.style.transform=`translateY(${(1-b)*46}px)`;s2.style.visibility=b>.02?'visible':'hidden'}}
  else{const r=stage.getBoundingClientRect();e=luas(Math.min((v-30-r.bottom)/(v*.5),scrollY/260));if(pinLama!==-1){pinLama=-1;s1.style.cssText=''}}bk0+=(e-bk0)*Math.min(1,dt*9)};
 el('bagian').addEventListener('pointerover',e=>{const a=e.target.closest('a');if(a)hit3d(a.dataset.k,160)});
 /* gelang cahaya saat tombol ditekan */
 const gl=Array.from({length:6},()=>{const m=new T.Mesh(new T.RingGeometry(.9,1,72),new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.visible=false;G.add(m);return{m,u:9}});let ig=0;
 const gelang=k=>{for(let n=0;n<2;n++){const g=gl[ig++%6],p=keys[k].g.position;g.u=-n*.14;g.m.position.set(p.x,.13+bk0*.5,p.z);g.m.material.color.copy(col(keys[k].c))}},majuGelang=dt=>{for(const g of gl){if(g.u>1)continue;g.u+=dt*1.5;const p=halus(g.u);g.m.visible=g.u>0&&g.u<1;g.m.scale.setScalar(.35+p*3.1);g.m.material.opacity=(1-p)*.9}};
 let tx=0,ty=0,cx=0,cy=0,run=0,vis=true,last=0,t0=calm?-1e9:Infinity,put=0,vp=0,tarik=null,geser=0;const Y0=-.42;
 let redup=1,ledK=1,hueX=null,apK=1;
 let tingkat=0,jd=0,jf=0,tp=0;const ringankan=()=>{tingkat++;if(tingkat===1){R.setPixelRatio(1);sun.castShadow=false}else{R.setPixelRatio(.8);apung.forEach(o=>o.g.scale.setScalar(0));document.documentElement.classList.add('ringan')}size()};
 const pantul=q=>{const n=7.5625,d=2.75;return q<1/d?n*q*q:q<2/d?n*(q-=1.5/d)*q+.75:q<2.5/d?n*(q-=2.25/d)*q+.9375:n*(q-=2.625/d)*q+.984375};
 const frame=now=>{G.rotation.set(cy*.06,Y0+cx*.18+put+bk0*.95,0);G.position.y=-bk0*.35;const j=now-t0,ks=jepit(j/650),bk=ks<=0?0:1+2.7*(ks-1)**3+1.7*(ks-1)**2;dasar.scale.setScalar(Math.max(.001,bk));
  Object.values(keys).forEach((k,i)=>{const q=jepit((j-300-i*130)/900);k.g.visible=q>0;k.g.position.y=k.y+(1-pantul(q))*4.2+bk0*(1.75+i*.07);k.bx??=k.g.position.x;k.bz??=k.g.position.z;k.g.position.x=k.bx*(1+bk0*.24);k.g.position.z=k.bz*(1+bk0*.24);k.n.position.y=.1+bk0*.44;k.g.rotation.set((1-q)*1.6*(i%2?1:-1),0,(1-q)*1.1)});
  if(tingkat<2)for(const o of apung){const q=halus((j-900-o.i*110)/700),t=now/1000;o.g.visible=q>0;o.g.visible=q*apK>.01;o.g.scale.setScalar(.5*Math.max(.001,q*apK));o.g.position.set(o.x*(1+bk0*.3)+cx*.12*(o.i%2?1:-1),o.y+(calm?0:Math.sin(t*1.1+o.i*1.7)*.12),o.z*(1+bk0*.3));o.g.rotation.set(.25+Math.sin(t*.7+o.i)*.22,-.3+Math.sin(t*.5+o.i*2)*.3+o.a,Math.cos(t*.6+o.i)*.18)}
  lapis();sinar(calm?0:now/1000);const ce=.92-bk0*.36,cr=cd*(1+bk0*.3);cam.position.set(0,Math.sin(ce)*cr,Math.cos(ce)*cr);cam.lookAt(0,-.05+bk0*.72,cz);sun.intensity=.78*redup;hemi.intensity=.5*redup;rim.intensity=.95*Math.max(.32,redup);rim2.intensity=.6*Math.max(.4,redup);if(sinema.kamera)sinema.kamera();R.render(S,cam)};
 /* ===== film pembuka: kamera sinema di atas keyboard yang sama =====
    waktu T dalam detik. A = ketukan tiap anggota, E0 = mengisi daya, E1 = Enter, Z = kembali ke beranda, X = selesai */
 const FW={A:[1.25,2.1,2.95,3.8],E0:4.6,E1:5.4,Z:7.55,X:8.75},K4=TIM.map(t=>t.key),kilat=new T.PointLight(0xffffff,0,7,1.6);G.add(kilat);
 const sinema=(()=>{const V=(x,y,z)=>new T.Vector3(x,y,z),mulus=u=>{u=jepit(u);return u*u*u*(u*(u*6-15)+10)},lepasan=u=>u<=0?0:1-Math.pow(2,-9*jepit(u))*(1-jepit(u)),P1=new T.PerspectiveCamera(30,1,.1,60),P2=new T.PerspectiveCamera(27,1,.1,60),tm=V(0,0,0),pos=V(0,0,0),lih=V(0,0,0);let iw=1,ih=1,sudah={},hue=0,lamaT=0;
  const kunci=id=>{const p=keys[id].g.position;return G.localToWorld(tm.set(p.x,.55,p.z)).clone()};
  const camp=(a,b,u)=>({p:a.p.clone().lerp(b.p,u),l:a.l.clone().lerp(b.l,u),f:campur(a.f,b.f,u),r:campur(a.r,b.r,u)});
  const lebar=f=>{const a=iw/ih;return a<1?f+(1-a)*30:f};
  const awal=T=>{const u=mulus(T/1.5);return{p:V(-4.6+u*1.5,.42+u*.5,3.3-u*.5),l:V(-1.1+u*.2,.15,.1),f:lebar(25),r:.05-u*.03}};
  const dekat=(i,s)=>{const k=kunci(K4[i]),a=[-.85,.62,-.42,.95][i]+s*.16*(i%2?-1:1),d=3.5-s*.32;return{p:V(k.x+Math.sin(a)*d,k.y+1.15+s*.1,k.z+Math.cos(a)*d),l:V(k.x,k.y+.5,k.z),f:lebar(30)-3.2*Math.exp(-Math.max(0,s-.24)*9)*(s>.24),r:[.07,-.06,.05,-.07][i]*(1-s*.5)}};
  const atas=s=>{const k=kunci('enter'),u=mulus(s/.95);return{p:V(campur(.2,k.x+.05,u),campur(6.6,3.1,u),campur(1.8,k.z+1.25,u)),l:V(campur(0,k.x,u),.1,campur(.1,k.z,u)),f:lebar(34),r:campur(-.55,.12,u)}};
  const jauh=s=>{const u=lepasan(s/1.1);return{p:V(campur(1,0,u),campur(3.1,3.3,u)+s*.12,campur(2.2,iw/ih<1?13:9.4,u)-s*.25),l:V(0,campur(.1,.85,u),0),f:lebar(32),r:campur(.12,-.04,u)}};
  const beranda=()=>{const ce=.92;return{p:V(0,Math.sin(ce)*cd,Math.cos(ce)*cd),l:V(0,-.05,cz),f:27,r:0}};
  const bidikan=T=>{const{A,E0,E1,Z,X}=FW;if(T<A[0])return awal(T);if(T<E0){let i=3;while(T<A[i])i--;const s=T-A[i],q=mulus(s/.3);return q<1?camp(i?dekat(i-1,T-A[i-1]):awal(T),dekat(i,s),q):dekat(i,s)}
   if(T<E1){const s=T-E0,q=mulus(s/.34);return q<1?camp(dekat(3,T-A[3]),atas(s),q):atas(s)}if(T<Z)return jauh(T-E1);return camp(jauh(T-E1),beranda(),mulus((T-Z)/(X-Z)))};
  const ketuk=(id,T,t,kuat)=>{if(sudah[id]||T<t)return;sudah[id]=1;if(T-t>.5)return;keys[id].down=performance.now()+(kuat?260:170);percik(id);gelang(id);if(kuat)gelang(id);if(navigator.userActivation&&navigator.userActivation.hasBeenActive)thock(true)};
  return{FW,aktif:false,
   mulai(wadah){iw=innerWidth;ih=innerHeight;sudah={};lamaT=0;hue=0;this.aktif=true;t0=-1e9;bk0=0;put=0;vp=0;tarik=null;cx=cy=tx=ty=0;for(const id in keys)Object.assign(keys[id],{y:.2,v:0,to:.2,down:0});R.setPixelRatio(Math.min(devicePixelRatio,kasar?1.25:1.5));wadah.append(cv);cv.style.cssText='opacity:1;transition:none';R.setSize(iw,ih,false)},
   /* satu bingkai film; mengembalikan posisi layar tiap tombol */
   gambar(T,dt){const{A,E0,E1,Z,X}=FW,e=mulus((T-Z)/(X-Z)),led=T<E0?0:T<E1?.25+1.5*mulus((T-E0)/(E1-E0)):1;for(const id in keys){const k=keys[id],to=k.down&&performance.now()<k.down?-.02:.2;if(k.down&&performance.now()>k.down)k.down=0;for(let i=0;i<4;i++){const h=dt/4;k.v+=((to-k.y)*900-k.v*(to<.1?52:24))*h;k.y+=k.v*h}}
    K4.forEach((id,i)=>{ketuk(id,T,A[i]+.24);const s=T-A[i]-.24;keys[id].nyala=s<0?.05:Math.min(1,.75+.6*Math.exp(-s*3))});ketuk('enter',T,E1,1);keys.enter.nyala=T<E0?.05:T<E1?.1+.9*mulus((T-E0)/(E1-E0))*(Math.sin(T*70)>-.3?1:.4):1;
    let kr=0;K4.forEach((id,i)=>{const s=T-A[i]-.24;if(s>=0&&s<.8){const p=keys[id].g.position;kilat.position.set(p.x,1.05,p.z+.25);kilat.color.copy(col(keys[id].c));kr=3.4*Math.exp(-s*3.4)}});if(T>=E1&&T<E1+.7){kilat.position.set(.4,1.5,0);kilat.color.set(0xffffff);kr=7*Math.exp(-(T-E1)*5)}kilat.intensity=kr;
    const n=K4.filter((_,i)=>T>A[i]+.24).length,um=T<E1?.05+.05*n+.05*mulus(T):T<Z?.5:.5+.5*e;redup=um;ledK=led;hue+=dt*(T<E0?0:T<E1?.4+4*(T-E0)/(E1-E0):.09);hueX=hue;
    bk0=T<E1?0:lepasan((T-E1)/.8)*(1-e)*(1.05+.05*Math.sin(T*2));put=T<E1?0:6.2832*(1-(1-jepit((T-E1)/(X-E1)))**2.4);apK=halus((T-X+.55)/.5);
    majuGelang(dt);majuCip(dt*(T>E1&&T<E1+.8?.4:1));const b=bidikan(T);G.updateMatrixWorld();
    const im=Math.max(...A.map(a=>T>a+.24?Math.exp(-(T-a-.24)*8)*.07:0),T>E1?Math.exp(-(T-E1)*4.5)*.24:0,T>E0&&T<E1?.035*((T-E0)/(E1-E0))**2:0)*(1-e);
    this.kamera=()=>{pos.copy(b.p);lih.copy(b.l);pos.x+=Math.sin(T*61)*im;pos.y+=Math.cos(T*53)*im;lih.x+=Math.sin(T*47)*im*.5;cam.up.set(Math.sin(b.r),Math.cos(b.r),0);cam.position.copy(pos);cam.lookAt(lih);P1.fov=b.f;P1.aspect=iw/ih;P1.updateProjectionMatrix();const E=cam.projectionMatrix.elements;for(let i=0;i<16;i++)E[i]=P1.projectionMatrix.elements[i];
     if(e>0){const r=stage.getBoundingClientRect();P2.aspect=r.width/r.height;P2.setViewOffset(r.width,r.height,-r.left,-r.top,iw,ih);P2.updateProjectionMatrix();const Q=P2.projectionMatrix.elements;for(let i=0;i<16;i++)E[i]+=(Q[i]-E[i])*e}cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()};
    frame(performance.now());lamaT=T},
   titik(id){const p=keys[id].g.position;G.localToWorld(tm.set(p.x,p.y+.62,p.z)).project(cam);const a=[(tm.x*.5+.5)*iw,(.5-tm.y*.5)*ih];G.localToWorld(tm.set(p.x+.5,p.y+.62,p.z)).project(cam);return[...a,Math.hypot((tm.x*.5+.5)*iw-a[0],(.5-tm.y*.5)*ih-a[1])]},
   ringan(){R.setPixelRatio(.7);sun.castShadow=false;R.setSize(iw,ih,false)},
   selesai(){if(!this.aktif)return;this.aktif=false;this.kamera=null;kilat.intensity=0;redup=ledK=apK=1;hueX=null;bk0=0;put=0;for(const id in keys)Object.assign(keys[id],{nyala:1,y:.2,v:0,down:0});cam.up.set(0,1,0);cv.style.cssText='';stage.prepend(cv);R.setPixelRatio(tingkat?1:Math.min(devicePixelRatio,kasar?1.6:2));sun.castShadow=!tingkat;size();go()}}})();
 film3d=sinema;
 const tick=now=>{if(sinema.aktif){run=0;return}const dt=Math.min(.032,(now-last)/1000||.016);last=now;cx+=(tx-cx)*Math.min(1,dt*6);cy+=(ty-cy)*Math.min(1,dt*6);if(!tarik){put+=vp*dt;vp*=Math.exp(-dt*3);put+=(Math.round(put/6.2832)*6.2832-put)*Math.min(1,dt*1.6)}
  if(vis&&!document.hidden&&el('boot').hidden&&!pindah&&now-t0>2500&&tingkat<2){if(tp&&now-tp<700){jd+=now-tp;jf++}tp=now;if(jd>2600&&jf>4){const r=jd/jf;jd=jf=0;if(r>27)ringankan()}}else tp=0;
  let busy=!calm||Math.abs(put)>.002;for(const id in keys){const k=keys[id];if(k.down&&now>k.down)k.down=0;const to=k.down?0:k.to;for(let i=0;i<4;i++){const h=dt/4;k.v+=((to-k.y)*900-k.v*(k.down?52:26))*h;k.y+=k.v*h}if(Math.abs(k.v)>.002||Math.abs(to-k.y)>.0005||k.down)busy=true}
  for(const o of apung){o.a+=o.w*dt;o.w*=Math.exp(-dt*1.6)}
  hitungBongkar(dt);majuGelang(dt);majuCip(dt);
  frame(now);if(busy&&vis)requestAnimationFrame(tick);else run=0};
 const go=()=>{if(!run&&vis){run=1;last=performance.now();requestAnimationFrame(tick)}};
 hit3d=(k,ms=130)=>{keys[k].down=performance.now()+ms;if(!calm){percik(k);gelang(k)}go()};
 warna3d=(h,w=true)=>{rgb=w;solid=col(h);keys.enter.t.material.color.copy(col(h));keys.enter.n.material.color.copy(col(h));keys.enter.c=h;go();if(calm)frame(performance.now())};warna3d(getComputedStyle(document.documentElement).getPropertyValue('--red').trim(),document.querySelector('[data-tema=rgb]').getAttribute('aria-pressed')==='true');
 const size=()=>{if(sinema.aktif)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;const f=Math.tan(cam.fov*Math.PI/360),d=Math.max(2.72/(f*cam.aspect),2.55/f);cd=d;cz=w<760?.42:.2;cam.updateProjectionMatrix();frame(performance.now())};
 const ro=new ResizeObserver(size);ro.observe(stage);
 const io=new IntersectionObserver(e=>{vis=heroSeen=e[0].isIntersecting;if(vis)go()});io.observe(stage);
 const rc=new T.Raycaster(),mv=new T.Vector2();
 const pick=e=>{const b=cv.getBoundingClientRect();mv.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);rc.setFromCamera(mv,cam);const h=rc.intersectObjects(hits)[0];return h&&h.object.userData.k};
 const lift=k=>{for(const i in keys)keys[i].to=i===k?.3:.2;go()};
 $('hero').addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const b=$('hero').getBoundingClientRect();if(!calm){tx=(e.clientX-b.left)/b.width*2-1;ty=(e.clientY-b.top)/b.height*2-1}const k=e.target===cv&&pick(e);cv.style.cursor=tarik?'grabbing':k?'pointer':'';lift(k)});
 cv.addEventListener('pointerdown',e=>{tarik={x:e.clientX,p:put,w:performance.now()};geser=0;vp=0;cv.setPointerCapture(e.pointerId);go()});
 cv.addEventListener('pointermove',e=>{if(!tarik)return;const n=performance.now(),d=(e.clientX-tarik.x)*.009;geser=Math.max(geser,Math.abs(d));if(geser>.05){vp=(tarik.p+d-put)/Math.max(.008,(n-tarik.w)/1000)*.5;put=tarik.p+d;tarik.w=n;go()}});
 const lepas=()=>{tarik=null;vp=jepit(vp,-9,9);go()};cv.addEventListener('pointerup',lepas);cv.addEventListener('pointercancel',lepas);
 cv.addEventListener('click',e=>{if(geser>.05)return;const k=pick(e);if(!k)return;if(k[0]==='x'){apung[+k[1]].w=16;thock();go()}else press(k)});
 $('flat').addEventListener('focusin',e=>lift(e.target.dataset.key));$('flat').addEventListener('focusout',()=>lift());
 size();document.body.classList.add('live');
 siap.then(()=>{if(!calm&&t0===Infinity)t0=performance.now();go()});
};
const fonts=document.fonts?Promise.all([document.fonts.load('800 40px "National Park"','FLIKER'),document.fonts.load('700 40px "National Park"','Kevin')]):Promise.resolve();
Promise.race([fonts.catch(()=>{}),new Promise(r=>setTimeout(r,2500))]).then(()=>{if(window.THREE)try{start()}catch(e){console.warn(e);film3d=false;document.body.classList.remove('live')}else film3d=false});
}
