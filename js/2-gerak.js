/* ===== mesin gerak ===== */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, el=i=>document.getElementById(i);
const jepit=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), halus=x=>1-(1-jepit(x))**3, ruas=(t,a,b)=>halus((t-a)/(b-a)), campur=(a,b,p)=>a+(b-a)*p, tidur=ms=>new Promise(r=>setTimeout(r,ms));
/* jalankan fn(waktu, selisih) hanya selama elemen terlihat */
const hidup=(e,fn)=>{if(calm)return;let on=0,l=0;const f=n=>{if(!on)return;fn(n/1000,Math.min(.05,(n-l)/1000));l=n;requestAnimationFrame(f)};const io=new IntersectionObserver(x=>{const v=x[x.length-1].isIntersecting;if(v&&!on){on=1;l=performance.now();requestAnimationFrame(f)}else if(!v)on=0});io.observe(e)};
const sekali=(e,fn)=>{const io=new IntersectionObserver(x=>{if(x[x.length-1].isIntersecting){io.disconnect();fn()}},{threshold:.35});io.observe(e)};

/* ===== terowongan kode di belakang intro ===== */
const terowongan=c=>{const x=c.getContext('2d'),d=Math.min(1.5,devicePixelRatio||1),W=innerWidth,H=innerHeight,K='{}<>/=;01'.split(''),w=TIM.map(t=>t.c),n=W<600?150:300;c.width=W*d;c.height=H*d;const S=Array.from({length:n},(_,i)=>({a:Math.random()*6.283,r:.12+Math.random()*1.1,z:Math.random(),k:K[i%K.length],c:i%3?'#8a8a90':w[i%4]}));let hid=1,l=performance.now(),T={laju:.16,tuju:.16,led:-9,stop(){hid=0},ledak(){T.led=performance.now()}};
 const f=t=>{if(!hid)return;const dt=Math.min(.04,(t-l)/1000);l=t;T.laju+=(T.tuju-T.laju)*Math.min(1,dt*5);x.setTransform(d,0,0,d,W/2*d,H/2*d);x.clearRect(-W/2,-H/2,W,H);x.textAlign='center';x.textBaseline='middle';const F=Math.max(W,H)*.32,b=(t-T.led)/1000;
  for(const s of S){s.z-=T.laju*dt;if(s.z<.03){s.z=1;s.a=Math.random()*6.283}const q=F*s.r/s.z,X=Math.cos(s.a+T.laju*.1)*q,Y=Math.sin(s.a+T.laju*.1)*q;if(Math.abs(X)>W*.6||Math.abs(Y)>H*.6){s.z=.7+Math.random()*.3;continue}x.globalAlpha=jepit((1-s.z)*1.5)*.85;if(T.laju>.7){const p=F*s.r/(s.z+T.laju*.035);x.strokeStyle=s.c;x.lineWidth=jepit(1.6/s.z,1,5);x.beginPath();x.moveTo(X,Y);x.lineTo(Math.cos(s.a+T.laju*.1)*p,Math.sin(s.a+T.laju*.1)*p);x.stroke()}else{x.fillStyle=s.c;x.font=`700 ${jepit(7/s.z,8,46)}px "Spline Sans Mono",monospace`;x.fillText(s.k,X,Y)}}
  if(b>=0&&b<1.1){x.globalAlpha=1;w.forEach((c,i)=>{const p=halus((b-i*.06)/.85);if(p>0&&p<1){x.globalAlpha=1-p;x.strokeStyle=c;x.lineWidth=16*(1-p)+1;x.beginPath();x.arc(0,0,p*Math.max(W,H)*.75,0,6.3);x.stroke()}});for(let i=0;i<70;i++){const a=i*2.399,p=halus(b/.9)*(120+(i*53)%Math.max(W,H)*.6);x.globalAlpha=jepit(1-b/.9);x.fillStyle=w[i%4];x.fillRect(Math.cos(a)*p-4,Math.sin(a)*p-4,8,8)}if(b<.16){x.globalAlpha=1-b/.16;x.fillStyle='#fff';x.fillRect(-W/2,-H/2,W,H)}}
  x.globalAlpha=1;requestAnimationFrame(f)};requestAnimationFrame(f);return T};

/* ===== transisi piksel dari titik yang diketuk ===== */
let asalX=innerWidth/2,asalY=innerHeight/2;addEventListener('pointerdown',e=>{asalX=e.clientX;asalY=e.clientY},{passive:true});
const piksel=async lompat=>{const c=el('pix'),x=c.getContext('2d'),W=innerWidth,H=innerHeight,d=Math.min(1.5,devicePixelRatio||1),g=Math.max(38,Math.round(Math.max(W,H)/18)),kol=Math.ceil(W/g),bar=Math.ceil(H/g),J=Math.hypot(Math.max(asalX,W-asalX),Math.max(asalY,H-asalY)),w=['f','l','l','k','k','r'].map(k=>TIM.find(t=>t.key===k).c),fs=Math.min(W*.2,190);c.width=W*d;c.height=H*d;c.style.visibility='visible';x.setTransform(d,0,0,d,0,0);x.font=`800 ${fs}px "National Park",sans-serif`;const U=[...'FLIKER'].map(h=>x.measureText(h).width),L=U.reduce((a,b)=>a+b,0);
 const fase=(lama,isi)=>new Promise(ok=>{const t0=performance.now(),f=n=>{const t=(n-t0)/1000;x.clearRect(0,0,W,H);isi(t);t<lama?requestAnimationFrame(f):ok()};requestAnimationFrame(f)});
 const ubin=(t,m)=>{for(let i=0;i<kol;i++)for(let j=0;j<bar;j++){const D=Math.hypot((i+.5)*g-asalX,(j+.5)*g-asalY)/J,q=jepit((t-D*.34-((i*7+j*13)%5)*.012)/.2),s=m?1-q:q;if(s<=0)continue;const z=g*halus(s)+.8;x.fillStyle=s<1?w[(i/kol*6)|0]:'#0e0e10';x.fillRect((i+.5)*g-z/2,(j+.5)*g-z/2,z,z)}};
 const logo=(a,t)=>{let X=(W-L)/2;x.textBaseline='middle';[...'FLIKER'].forEach((h,i)=>{const p=halus((t-i*.04)/.26);x.globalAlpha=a*p;x.fillStyle=w[i];x.fillText(h,X,H/2+(1-p)*fs*.6);X+=U[i]});x.globalAlpha=1};
 try{await fase(.62,t=>{ubin(t,0);if(t>.3)logo(1,t-.3)});lompat();await fase(.26,t=>{ubin(9,0);logo(1,.32+t)});await fase(.62,t=>{ubin(t,1);logo(jepit(1-t/.22),9)})}finally{x.clearRect(0,0,W,H);c.style.visibility='hidden'}};

/* ===== babak perkenalan: tiap anggota mendapat satu adegan singkat di intro ===== */
const babak=async(wadah,t,i,main,jeda)=>{const d=document.createElement('div'),asal=document.querySelector('#'+t.nama.toLowerCase()+' .ava'),kiri=i%2;d.className='babak'+(kiri?' kiri':'');d.style.setProperty('--c',t.c);
 d.innerHTML='<i></i><i></i><i></i><i></i><em></em><div class="org"></div><p><strong></strong><span class="mono"></span></p>';d.querySelector('em').textContent=t.ini;d.querySelector('strong').textContent=t.nama;d.querySelector('span').textContent=t.role;if(asal&&asal.firstElementChild)d.querySelector('.org').append(asal.firstElementChild.cloneNode(true));wadah.append(d);
 const a=kiri?-1:1,h='cubic-bezier(.15,.9,.25,1)';main(d,[{clipPath:kiri?'polygon(0 0,0 0,-30% 100%,-30% 100%)':'polygon(100% 0,130% 0,100% 100%,100% 100%)'},{clipPath:kiri?'polygon(0 0,130% 0,100% 100%,-30% 100%)':'polygon(-30% 0,130% 0,100% 100%,0 100%)'}],{duration:260,easing:'cubic-bezier(.5,0,.1,1)'});
 [...d.querySelectorAll('i')].forEach((x,n)=>main(x,[{transform:`translateX(${(n%2?1:-1)*140}vw) skewX(-18deg)`},{transform:`translateX(${(n%2?1:-1)*3}vw) skewX(-18deg)`,offset:.35},{transform:`translateX(${(n%2?-1:1)*5}vw) skewX(-18deg)`}],{duration:1000,delay:n*35,easing:'cubic-bezier(.1,.8,.3,1)'}));
 main(d.querySelector('em'),[{transform:'scale(3.2) rotate(9deg)',opacity:0},{transform:'scale(1.04)',opacity:1,offset:.32},{transform:'scale(.93) rotate(-2deg)',opacity:1}],{duration:1000,easing:h});
 main(d.querySelector('.org'),[{transform:`translate(${a*70}%,12%) rotate(${a*16}deg) scale(.7)`},{transform:`translate(${-a*3}%,0) rotate(${-a*3}deg) scale(1.05)`,offset:.36},{transform:`translate(${-a*5}%,0) scale(1.1)`}],{duration:1000,delay:50,easing:h});
 main(d.querySelector('strong'),[{transform:'translateY(115%) skewY(8deg)'},{transform:'none'}],{duration:320,delay:110,easing:h});main(d.querySelector('span'),[{opacity:0,transform:`translateX(${-a*40}px)`},{opacity:1,transform:'none'}],{duration:260,delay:230});
 await jeda(i===3?760:690);return d};
/* ===== layar tabung: mati jadi satu garis, lalu menyala lagi ===== */
const tv=async lompat=>{const t=el('tv'),[a,b,g]=t.children,m=(e,k,o)=>e.animate(k,{fill:'both',...o}).finished;t.style.visibility='visible';
 try{m(g,[{opacity:0,transform:'scale(1,60)'},{opacity:1,transform:'scale(1,1)'}],{duration:280,easing:'ease-in'});await Promise.all([a,b].map(x=>m(x,[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:280,easing:'cubic-bezier(.7,0,1,.6)'})));
  await m(g,[{transform:'scale(1,1)'},{transform:'scale(.004,1.4)'}],{duration:240,easing:'cubic-bezier(.6,0,.2,1)'});await m(g,[{opacity:1},{opacity:0}],{duration:140});lompat();await tidur(170);
  await m(g,[{opacity:1,transform:'scale(.004,1.4)'},{opacity:1,transform:'scale(1,1)'}],{duration:190,easing:'cubic-bezier(.2,.8,.2,1)'});m(g,[{opacity:1},{opacity:0}],{duration:240});await Promise.all([a,b].map(x=>m(x,[{transform:'scaleY(1)'},{transform:'scaleY(0)'}],{duration:340,easing:'cubic-bezier(.2,.9,.2,1)'})))}finally{t.style.visibility='hidden';t.getAnimations({subtree:true}).forEach(x=>x.cancel())}};

/* ===== intro logo: nama lengkap menyusut jadi FLIKER, lalu terbang ke navigasi ===== */
let bootSelesai;const siap=new Promise(r=>bootSelesai=r);
const intro=async()=>{const B=el('boot'),W=el('bword'),C=el('bcmd'),logo=document.querySelector('.nav b a');if(calm){B.hidden=true;return bootSelesai()}
 B.hidden=false;B.style.animation='none';const wp=terowongan(el('warp'));let lewat=false,bangun=[];const jeda=ms=>lewat?0:new Promise(r=>{bangun.push(r);setTimeout(r,ms)});
 const skip=()=>{lewat=true;bangun.forEach(r=>r());B.getAnimations({subtree:true}).forEach(a=>{if(a.effect.getTiming().iterations!==Infinity)try{a.finish()}catch{}})};B.onclick=skip;addEventListener('keydown',skip,{once:true});
 B.getAnimations({subtree:true}).forEach(a=>a.id==='i'&&a.cancel());const main=(e,k,o)=>{const a=e.animate(k,{fill:'both',easing:'cubic-bezier(.2,.8,.2,1)',...o,duration:lewat?1:o.duration,delay:lewat?0:o.delay||0});a.id='i';return a};
 try{logo.style.opacity=0;C.textContent='';for(const c of 'git merge fatih luthfi kevin rega'){C.textContent+=c;await jeda(11)}
  await jeda(140);const bb=el('babak');bb.replaceChildren();if(!lewat){main(C,[{opacity:1},{opacity:0}],{duration:120});wp.tuju=1.4;let i=0;for(const t of TIM){if(lewat)break;const d=await babak(bb,t,i++,main,jeda);while(bb.children.length>1)bb.firstChild.remove()}main(bb,[{transform:'none',opacity:1},{transform:'scale(1.5)',opacity:0}],{duration:200,easing:'ease-in'});wp.tuju=.5;await jeda(140)}bb.replaceChildren();[...W.children].forEach((s,i)=>main(s,[{opacity:0,transform:'translateY(70%) rotate(6deg)'},{opacity:1,transform:'none'}],{duration:420,delay:i*75}));await jeda(600);wp.tuju=2.4;await jeda(120);
  main(C,[{opacity:0},{opacity:0}],{duration:1});
  [...W.querySelectorAll('i')].forEach((x,i)=>{const w=x.getBoundingClientRect().width;main(x,[{width:w+'px',opacity:1},{width:'0px',opacity:0}],{duration:480,delay:i*50,easing:'cubic-bezier(.7,0,.2,1)'})});
  main(W,[{columnGap:'.32em'},{columnGap:'0em'}],{duration:620,easing:'cubic-bezier(.7,0,.2,1)'});await jeda(640);wp.tuju=.12;wp.laju=.3;if(!lewat)wp.ledak();
  main(W,[{transform:'scale(1)'},{transform:'scale(1.32)'},{transform:'scale(.96)'},{transform:'scale(1)'}],{duration:520});if(!lewat)W.querySelectorAll('b').forEach((x,i)=>x.animate([1,.15,1,.4,1,.1,.9,.3,1].map(o=>({opacity:o,textShadow:`0 0 ${o*46}px currentColor`})),{duration:620,delay:120+[3,0,4,1,2][i%5]*70,easing:'steps(1)'}));main(el('btag'),[{opacity:0,letterSpacing:'.5em'},{opacity:1,letterSpacing:'.02em'}],{duration:620,delay:260});await jeda(1350);main(el('btag'),[{opacity:1},{opacity:0}],{duration:240});main(el('warp'),[{opacity:1},{opacity:0}],{duration:420});
  const a=W.getBoundingClientRect(),b=logo.getBoundingClientRect(),s=b.width/a.width;
  main(W,[{transform:'none'},{transform:`translate(${b.left-a.left}px,${b.top+b.height/2-a.top-a.height*s/2}px) scale(${s})`}],{duration:640,easing:'cubic-bezier(.75,0,.15,1)'});
  W.querySelectorAll('b').forEach(x=>main(x,[{color:getComputedStyle(x).color},{color:getComputedStyle(logo).color}],{duration:640}));
  B.classList.add('buka');main(B,[{backgroundColor:'#0c0c0c00'},{backgroundColor:'#0c0c0c00'}],{duration:1});[...el('tirai').children].forEach((x,i)=>main(x,[{transform:'scaleY(1.02)'},{transform:'scaleY(0)'}],{duration:440,delay:90+Math.abs(i-4.5)*42,easing:'cubic-bezier(.7,0,.2,1)'}));main(B.querySelector('small'),[{opacity:1},{opacity:0}],{duration:200});
  await jeda(330);bootSelesai();main(document.querySelector('.hero h1'),[0,1,.2,.9,.1,1,.5,1].map(o=>({opacity:o})),{duration:620,easing:'steps(1)',fill:'none'});await jeda(420)}catch(e){console.warn(e)}
 wp.stop();el('babak').replaceChildren();B.classList.remove('buka');logo.style.opacity='';B.hidden=true;removeEventListener('keydown',skip);bootSelesai();try{sessionStorage.setItem('fliker-intro','1')}catch{}};

/* ===== transisi logo antarbagian ===== */
let pindah=false;
const letak=id=>{const e=el(id),nav=document.querySelector('.nav'),h=getComputedStyle(nav).position==='sticky'?nav.offsetHeight:0,i=TIM.findIndex(t=>t.nama.toLowerCase()===id);
 if(i>=0&&getComputedStyle(e).position==='sticky')return el('four').getBoundingClientRect().top+scrollY-h+i*e.offsetHeight;return id==='home'?0:e.getBoundingClientRect().top+scrollY-h};
const ke=async(id,layar)=>{if(!el(id)||pindah)return;const lompat=()=>{scrollTo({top:letak(id),behavior:'instant'});try{history.replaceState(null,'','#'+id)}catch{}};if(calm)return lompat();if(layar){pindah=true;try{await tv(lompat)}finally{pindah=false}return}if((ke.n=(ke.n||0)+1)%2){pindah=true;try{await piksel(lompat)}finally{pindah=false}return}
 pindah=true;const b=el('bars'),k=[...b.children];b.style.visibility='visible';
 const g=(a,z,e)=>Promise.all(k.map((x,i)=>x.animate([{transform:`translateY(${a})`},{transform:`translateY(${z})`}],{duration:380,delay:i*45,fill:'both',easing:e}).finished));
 try{await g('102%','0%','cubic-bezier(.3,.9,.3,1)');lompat();k.forEach((x,i)=>x.animate([{fontSize:'17vw'},{fontSize:'19.5vw'},{fontSize:'17vw'}],{duration:220,delay:i*25}));await tidur(230);await g('0%','-102%','cubic-bezier(.7,0,.8,.3)')}catch{}
 b.style.visibility='hidden';pindah=false};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();if(a.closest('.nav b')){scrollTo({top:0,behavior:'instant'});intro()}else ke(a.hash.slice(1),'tv'in a.dataset)});

/* ===== set warna keycap ===== */
const TEMA={rgb:'#f5f5f5',biru:'#5a96ff',merah:'#ff6553',hijau:'#3ddc84'};let warna3d=()=>{};
const tema=n=>{if(!TEMA[n])return false;document.documentElement.style.setProperty('--red',TEMA[n]);warna3d(TEMA[n],n==='rgb');document.querySelectorAll('[data-tema]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tema===n));try{localStorage.setItem('falker-lampu',n)}catch{}return true};
