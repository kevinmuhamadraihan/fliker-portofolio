{
/* mata mengikuti kursor, kedip lewat CSS */
const mata=[...document.querySelectorAll('.eye')];let mx=innerWidth/2,my=innerHeight/2,antre=0;
const lirik=()=>{antre=0;for(const m of mata){const r=m.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const x=mx-r.left-r.width/2,y=my-r.top-r.height/2,d=Math.hypot(x,y)||1,k=Math.min(5,d/40);m.setAttribute('transform',`translate(${x/d*k} ${y/d*k})`)}};
if(!calm){addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(!antre)antre=requestAnimationFrame(lirik)},{passive:true});
 if(matchMedia('(hover:none)').matches)setInterval(()=>{mx=Math.random()*innerWidth;my=Math.random()*innerHeight;lirik()},1800)}
/* ketuk orang di foto bersama */
const UJAR={f:'flutter run',l:'figma.present()',k:'npm run dev',r:'cekrek.jpg'},bub=el('bub');let bt;
const ujar=g=>{const f=el('group').getBoundingClientRect(),r=g.getBoundingClientRect();bub.textContent=UJAR[g.dataset.o];bub.hidden=false;const w=bub.offsetWidth/2+10;bub.style.left=jepit(r.left+r.width/2-f.left,w,f.width-w)+'px';bub.style.top=Math.max(8,r.top-f.top-34)+'px';if(!calm){g.firstElementChild.animate([{transform:'none'},{transform:'translateY(-46px) rotate(-3deg)',easing:'ease-in'},{transform:'none'},{transform:'translateY(-10px)'},{transform:'none'}],{duration:620,easing:'ease-out'});bub.animate([{transform:'translateX(-50%) scale(.4)'},{transform:'translateX(-50%) scale(1)'}],{duration:260,easing:'cubic-bezier(.3,1.7,.5,1)'})}clearTimeout(bt);bt=setTimeout(()=>bub.hidden=true,2600)};
document.querySelectorAll('#group [data-o]').forEach(g=>{g.addEventListener('click',()=>ujar(g));g.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&ujar(g));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();ujar(g)}})});

/* empat cabang bergabung jadi satu */
const M=el('merge');let jalur=[],pj=[];
const lukis=()=>{const w=M.clientWidth,h=w<560?260:320,mid=h/2,lx=w<560?50:84,rw=w<560?92:190,fs=w<560?22:46,x1=w-rw-14;M.setAttribute('viewBox',`0 0 ${w} ${h}`);M.style.height=h+'px';const ch=w<560?40:54;
 const g=TIM.map((t,i)=>{const y=ch/2+6+i*(h-ch-16)/3,m=lx+(x1-lx)*(.42+[.3,0,.15,.44][i]),b=(x1-lx)*.26;return{t,y,m,d:`M${lx-8} ${y}H${m-b}C${m-b/3} ${y} ${m-b*.55} ${mid} ${m} ${mid}H${x1+8}`}});
 M.innerHTML=[...g].reverse().map(a=>`<path d="${a.d}" fill="none" stroke="${a.t.c}" stroke-width="${w<560?9:14}" pathLength="1" stroke-dasharray="1" class="br"/>`).join('')+`<path d="M${lx+(x1-lx)*.42} ${mid}H${x1+8}" fill="none" stroke="var(--red)" stroke-width="${w<560?9:14}" stroke-linecap="round"/>`+g.map(a=>`<circle cx="${a.m}" cy="${mid}" r="${w<560?8:12}" fill="var(--paper)" stroke="var(--txt)" stroke-width="4"/>`+[.1,.24].map(k=>`<circle cx="${lx+(x1-lx)*k*.9}" cy="${a.y}" r="${w<560?5:8}" fill="var(--paper)" stroke="var(--txt)" stroke-width="3"/>`).join('')).join('')+g.map((a,i)=>`<g><rect x="2" y="${a.y-ch/2}" width="${lx-8}" height="${ch}" rx="10" fill="${a.t.c}"/><rect x="2" y="${a.y+ch/2-9}" width="${lx-8}" height="9" rx="4" fill="#0c0c0c33"/><text x="${2+(lx-8)/2}" y="${a.y+(w<560?4:6)}" text-anchor="middle" font-weight="800" font-size="${w<560?18:26}" fill="#0c0c0c">${a.t.ini}</text></g>`).join('')+`<g><rect x="${x1}" y="${mid-ch*.7}" width="${rw}" height="${ch*1.4}" rx="14" fill="var(--red)"/><rect x="${x1}" y="${mid+ch*.7-11}" width="${rw}" height="11" rx="5" fill="#0c0c0c33"/><text x="${x1+rw/2}" y="${mid+fs*.28}" text-anchor="middle" font-weight="800" font-size="${fs}" fill="#0c0c0c">FLIKER</text></g><g class="pl">${g.map(a=>`<rect x="-8" y="-8" width="16" height="16" rx="4" fill="#0c0c0c" stroke="#fff" stroke-width="2.5"/>`).join('')}</g>`;
 const ps=[...M.querySelectorAll('.br')].reverse();jalur=ps;pj=ps.map(p=>p.getTotalLength());if(calm)M.querySelector('.pl').remove()};
const ro2=new ResizeObserver(lukis);ro2.observe(M);lukis();
if(!calm){sekali(M,()=>jalur.forEach((p,i)=>p.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1300,delay:i*160,fill:'backwards',easing:'cubic-bezier(.6,0,.2,1)'})));
 hidup(M,t=>{const k=M.querySelector('.pl').children;jalur.forEach((p,i)=>{const u=(t*.24+i*.25)%1,a=p.getPointAtLength(pj[i]*u);k[i].setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${u*360})`);k[i].setAttribute('opacity',u<.05||u>.95?0:1)})})}

/* layar keahlian */
const layar=el('layar'),tk=[...document.querySelectorAll('#rows .cap')];let tt,sentuh=0;
const tulis=b=>{const s=CUPLIKAN[b.textContent]||b.textContent;clearInterval(tt);tk.forEach(x=>x.classList.toggle('on',x===b));el('lnama').textContent=b.textContent;layar.style.color=getComputedStyle(b).getPropertyValue('--c');if(calm){layar.textContent=s;return}let i=0;tt=setInterval(()=>{layar.textContent=s.slice(0,++i);if(i>=s.length)clearInterval(tt)},22)};
el('rows').addEventListener('click',e=>{const b=e.target.closest('.cap');if(b){sentuh=performance.now();tulis(b);bunyi()}});tulis(tk[0]);
let ab=0;hidup(el('rows'),t=>{if(t-ab>2.8){ab=t;if(performance.now()-sentuh>9000||!sentuh)tulis(tk[Math.random()*tk.length|0])}});

/* huruf FLIKER menyala bergantian seperti lampu neon */
const ah=[...document.querySelectorAll('#arti li')];let an=-1,at=-9,adiam=-9;const nyalakan=n=>{an=n;ah.forEach((x,i)=>x.classList.toggle('on',i===n));if(!calm)ah[n].firstElementChild.animate([.2,1,.3,.9,.15,1].map(o=>({opacity:o})),{duration:380,easing:'steps(1)'})};
hidup(el('arti'),t=>{if(t-at>1.5&&t-adiam>4){at=t;nyalakan((an+1)%ah.length)}});el('arti').addEventListener('pointerover',e=>{const n=ah.indexOf(e.target.closest('li'));if(n>=0&&n!==an){adiam=performance.now()/1000;nyalakan(n)}});el('arti').addEventListener('click',e=>{const n=ah.indexOf(e.target.closest('li'));if(n>=0){adiam=performance.now()/1000;nyalakan(n);bunyi()}});
if(calm)ah.forEach(x=>x.classList.add('on'));

/* judul yang didekripsi saat muncul */
if(!calm)document.querySelectorAll('h2').forEach(h=>{const n=h.querySelector('span')||h,s=n.textContent;h.setAttribute('aria-label',s);sekali(h,()=>{h.style.height=h.offsetHeight+'px';let f=0;const q=setInterval(()=>{f++;n.textContent=[...s].map((c,i)=>c===' '||i<f/1.6?c:'{}<>/=;#&$'[Math.random()*10|0]).join('');if(f/1.6>=s.length){clearInterval(q);h.style.height=''}},38)})});

/* kartu proyek miring mengikuti kursor */
if(!calm)el('grid').addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const s=e.target.closest('.shot');if(!s)return;const r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;s.style.transform=`perspective(900px) rotateY(${x*12}deg) rotateX(${-y*10}deg) scale(1.02)`;s.onpointerleave=()=>s.style.transform=''});

/* logo partikel di footer: buyar saat disentuh, lalu menyusun diri lagi */
const hg=el('huge'),pc=document.createElement('canvas'),px=pc.getContext('2d');hg.replaceChildren(pc);let muncul=calm;const mati=[1,1,1,1,1,1];let P=[],pw=0,ph=0,sz=4,mp=null,hv=0;
const susun=()=>{const w=hg.clientWidth;if(!w||w===pw)return;const d=Math.min(devicePixelRatio||1,2);pw=w;ph=Math.round(w*.27);pc.width=w*d;pc.height=ph*d;pc.style.height=ph+'px';px.setTransform(d,0,0,d,0,0);
 const o=document.createElement('canvas');o.width=w;o.height=ph;const x=o.getContext('2d',{willReadFrequently:true});let fs=100;const F=n=>`800 ${n}px "National Park","Trebuchet MS",sans-serif`;x.font=F(fs);fs=fs*w*.985/x.measureText('FLIKER').width;x.font=F(fs);x.textBaseline='alphabetic';x.fillText('FLIKER',0,ph*.5+fs*.34);
 const D=x.getImageData(0,0,w,ph).data,b=[1,2,3,4,5,6].map(n=>x.measureText('FLIKER'.slice(0,n)).width),W=[0,1,1,2,2,3].map(i=>TIM[i].c);sz=Math.max(3.2,w/210);const old=P;P=[];
 for(let yy=sz/2;yy<ph;yy+=sz)for(let xx=sz/2;xx<w;xx+=sz)if(D[((yy|0)*w+(xx|0))*4+3]>120){const li=Math.max(0,b.findIndex(v=>xx<v)),c=W[li];P.push({li,hx:xx,hy:yy,x:calm||old.length?xx:Math.random()*w,y:calm||old.length?yy:Math.random()*ph*2-ph*.5,u:0,v:0,c})}gambarP(0)};
const gambarP=t=>{px.clearRect(0,0,pw,ph);const kd=[0,1,2,3,4,5].map(i=>{const f=(t*.21+i*.389)%1;return calm||f>.075?1:[.2,1,.35,.9,.15,1][(f*80)|0]??1}).map((v,i)=>v*mati[i]*(muncul?1:0));for(const p of P){px.fillStyle=p.c;px.globalAlpha=kd[p.li];const s=sz*(.74+(calm?0:.16*Math.sin(t*2.2-p.hx*.012+p.hy*.02)));px.fillRect(p.x-s/2,p.y-s/2,s,s)}px.globalAlpha=1};
const ro3=new ResizeObserver(susun);(document.fonts?document.fonts.load('800 60px "National Park"','FLIKER').catch(()=>{}):Promise.resolve()).then(()=>ro3.observe(hg));
hidup(hg,(t,dt)=>{const k=Math.min(2,dt*60),R=Math.max(60,pw*.085);for(const p of P){let ax=(p.hx-p.x)*.045,ay=(p.hy-p.y)*.045;if(mp){const dx=p.x-mp.x,dy=p.y-mp.y,q=dx*dx+dy*dy;if(q<R*R){const l=Math.sqrt(q)||1,f=(1-l/R)*5;ax+=dx/l*f;ay+=dy/l*f}}p.u=(p.u+ax*k)*.86**k;p.v=(p.v+ay*k)*.86**k;p.x+=p.u*k;p.y+=p.v*k}gambarP(t)});
const tp=e=>{const r=pc.getBoundingClientRect();mp={x:e.clientX-r.left,y:e.clientY-r.top}};pc.addEventListener('pointermove',tp);pc.addEventListener('pointerleave',()=>mp=null);pc.addEventListener('pointercancel',()=>mp=null);
pc.addEventListener('pointerdown',e=>{tp(e);if(!calm)for(const p of P){const dx=p.x-mp.x,dy=p.y-mp.y,l=Math.hypot(dx,dy)||1,f=Math.max(0,1-l/(pw*.45))*26;p.u+=dx/l*f*(.5+Math.random());p.v+=dy/l*f*(.5+Math.random())}bunyi(true)});

/* ===== outro: empat cahaya bertabrakan jadi FLIKER, lalu lampunya bisa dimatikan ===== */
const ou=el('outro'),la=el('langit'),lx=la.getContext('2d'),pt=el('penutup'),sk=el('lampu'),WO=TIM.map(t=>t.c);
el('kredit').innerHTML=TIM.map(t=>`<li style="--c:${t.c}"><b>${t.nama}</b><span>${t.role}</span></li>`).join('');pt.setAttribute('aria-label',pt.textContent);pt.innerHTML=pt.textContent.split(' ').map(w=>`<span aria-hidden="true">${[...w].map(c=>`<i>${c}</i>`).join('')}</span>`).join(' ');
let lw=0,lh=0,ld=1,km=null,cincin=[],api=[],apiAt=0,padam=false,main2=false;const ukur=()=>{ld=Math.min(1.5,devicePixelRatio||1);lw=ou.clientWidth;lh=ou.clientHeight;la.width=lw*ld;la.height=lh*ld};const ro4=new ResizeObserver(ukur);ro4.observe(ou);
const BT=Array.from({length:70},(_,i)=>({x:Math.random(),y:Math.random(),s:9+Math.random()*9,k:'{}<>/=;01'[i%9],v:.004+Math.random()*.012,f:Math.random()*6}));
const pusat=()=>{const a=pc.getBoundingClientRect(),b=ou.getBoundingClientRect();return[a.left-b.left+a.width/2,a.top-b.top+a.height/2]};
const kembang=(x,y,c,n,v)=>{for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.2,k=v*(.55+Math.random()*.6),t=.8+Math.random()*.7;api.push({x,y,u:Math.cos(a)*k,v:Math.sin(a)*k,t,h:t,c:c||WO[i%4]})}};
hidup(ou,(t,dt)=>{lx.setTransform(ld,0,0,ld,0,0);lx.clearRect(0,0,lw,lh);lx.textAlign='center';for(const b of BT){b.y=(b.y+b.v*dt*2)%1;lx.globalAlpha=(padam?.05:.16)+.1*Math.sin(t*1.4+b.f);lx.fillStyle='#fff';lx.font=`600 ${b.s}px "Spline Sans Mono",monospace`;lx.fillText(b.k,b.x*lw,b.y*lh)}
 if(km!==null){km+=dt;const[X,Y]=pusat(),A=[[-.05,.05],[1.05,.1],[-.05,1.05],[1.05,.95]];lx.lineCap='round';A.forEach(([ax,ay],i)=>{const pos=q=>{const e=q*q*(3-2*q),r=(1-e)*Math.min(lw,lh)*.28,w=q*7+i*1.57;return[campur(ax*lw,X,e)+Math.cos(w)*r*q,campur(ay*lh,Y,e)+Math.sin(w)*r*q]};for(let n=0;n<22;n++){const q=jepit(km/1.05-n*.011);const[x,y]=pos(q),[x2,y2]=pos(jepit(q-.012));lx.globalAlpha=(1-n/22)*.9;lx.strokeStyle=n<2?'#fff':WO[i];lx.lineWidth=(1-n/22)*13;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x2+.1,y2);lx.stroke()}});
  if(km>1.05){km=null;ledakan(X,Y)}}
 cincin=cincin.filter(r=>(r.u+=dt)<1);for(const r of cincin){if(r.u<0)continue;const p=halus(r.u);lx.globalAlpha=1-p;lx.strokeStyle=r.c;lx.lineWidth=14*(1-p)+1;lx.beginPath();lx.arc(r.x,r.y,p*Math.max(lw,lh)*.62,0,6.3);lx.stroke()}
 if(muncul&&!padam&&!main2&&t-apiAt>2.1){apiAt=t;const c=WO[Math.random()*4|0];kembang(lw*(.08+Math.random()*.84),lh*(.06+Math.random()*.3),c,34,Math.min(lw,700)*.24)}
 api=api.filter(p=>(p.h-=dt)>0);lx.lineCap='round';for(const p of api){p.u*=.975;p.v=p.v*.975+90*dt;p.x+=p.u*dt;p.y+=p.v*dt;lx.globalAlpha=jepit(p.h/p.t*1.4);lx.strokeStyle=p.c;lx.lineWidth=3;lx.beginPath();lx.moveTo(p.x,p.y);lx.lineTo(p.x-p.u*.05,p.y-p.v*.05);lx.stroke()}lx.globalAlpha=1});
const gerakin=(e,k,o)=>e.animate(k,{fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)',...o});
const kelipHuruf=()=>pt.querySelectorAll('i').forEach((x,i)=>gerakin(x,[0,1,.1,.8,.2,1].map(o=>({opacity:o})),{duration:420,delay:640+((i*7)%11)*70,easing:'steps(1)'}));
const ledakan=(X,Y)=>{muncul=true;main2=false;WO.forEach((c,i)=>cincin.push({x:X,y:Y,c,u:-i*.07}));kembang(X,Y,null,90,Math.min(lw,900)*.6);for(const p of P){const a=Math.random()*6.283,k=8+Math.random()*30;p.x=pw/2+(Math.random()-.5)*20;p.y=ph/2+(Math.random()-.5)*20;p.u=Math.cos(a)*k*Math.min(1.4,pw/700);p.v=Math.sin(a)*k*.6}
 ou.classList.add('tampil');gerakin(ou.querySelector('.in'),[{transform:'translate(0,0)'},{transform:'translate(-9px,6px)'},{transform:'translate(8px,-7px)'},{transform:'translate(-5px,4px)'},{transform:'none'}],{duration:320,easing:'linear'});
 [...el('kredit').children].forEach((x,i)=>gerakin(x,[{transform:'translateY(60px) rotateX(-70deg)',opacity:0},{transform:'none',opacity:1}],{duration:620,delay:420+i*130}));kelipHuruf();gerakin(ou.querySelector('.end'),[{opacity:0},{opacity:1}],{duration:600,delay:1500})};
const mulaiOutro=()=>{if(main2)return;main2=true;muncul=false;padam=false;mati.fill(1);ou.classList.remove('tampil','padam');sk.textContent='Matikan lampu';km=0};
if(calm){muncul=true;ou.classList.add('tampil')}else{let ada=0;const io=new IntersectionObserver(e=>{const x=e[e.length-1];if(x.isIntersecting&&x.intersectionRect.height>Math.min(innerHeight,ou.offsetHeight)*.5){if(!ada){ada=1;mulaiOutro()}}else if(!x.isIntersecting)ada=0},{threshold:[0,.25,.5,.6,.75]});io.observe(ou)}
/* saklar: huruf mati satu per satu, tinggal ucapan pamit */
let sakelar=false;sk.onclick=async()=>{if(sakelar)return;sakelar=true;if(!padam){padam=true;ou.classList.add('padam');for(const i of [5,0,3,1,4,2]){bunyi(i%2===0);if(!calm)for(const o of [.2,1,.1,.7,0]){mati[i]=o;await tidur(45)}mati[i]=0;gambarP(0);await tidur(calm?0:130)}sk.textContent='Nyalakan lagi'}
 else{padam=false;ou.classList.remove('padam');bunyi(true);sk.textContent='Matikan lampu';for(const i of [0,1,2,3,4,5]){if(!calm)for(const o of [.6,.1,1,.4,1]){mati[i]=o;await tidur(28)}mati[i]=1;gambarP(0)}if(!calm)kelipHuruf()}sakelar=false};

/* senter: membuka kode sumber halaman ini di latar beranda */
const kd=el('kode'),hr=el('hero');kd.textContent=[terowongan,piksel,intro,ke].map(String).join(' ').replace(/\s+/g,' ').slice(0,9000);
let sx=.3,sy=.3,gx=.3,gy=.3,tahan=-9;hr.addEventListener('pointermove',e=>{const r=hr.getBoundingClientRect();gx=(e.clientX-r.left)/r.width;gy=(e.clientY-r.top)/r.height;tahan=performance.now()/1000},{passive:true});
hidup(hr,t=>{if(t-tahan>3){gx=.5+Math.sin(t*.45)*.42;gy=.45+Math.sin(t*.7)*.36}sx+=(gx-sx)*.09;sy+=(gy-sy)*.09;kd.style.setProperty('--x',sx*100+'%');kd.style.setProperty('--y',sy*100+'%')});

/* menu burger di HP */
const bg=el('burger'),mn=el('menu'),hd=document.querySelector('.nav'),lebar=matchMedia('(min-width:901px)');
const menu=b=>{hd.classList.toggle('buka',b);bg.setAttribute('aria-expanded',b);bg.setAttribute('aria-label',b?'Tutup menu':'Buka menu');document.documentElement.style.overflow=b?'hidden':'';
 if(b&&!calm)[...mn.children].forEach((x,i)=>x.animate([{transform:'translateX(60px) skewX(-10deg)',opacity:0},{transform:'none',opacity:1}],{duration:420,delay:90+i*50,fill:'backwards',easing:'cubic-bezier(.2,.9,.3,1)'}))};
bg.onclick=()=>{menu(!hd.classList.contains('buka'));bunyi()};hd.addEventListener('click',e=>{if(e.target.closest('a')&&hd.classList.contains('buka'))menu(false)},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&hd.classList.contains('buka')){menu(false);bg.focus()}});lebar.addEventListener('change',()=>menu(false));

/* navigasi aktif dan garis kemajuan */
const lk=[...document.querySelectorAll('.nav nav a')],pg=el('maju');let na=0;const nav=()=>{na=0;const y=scrollY+innerHeight*.4;let c=lk[0];for(const a of lk){const s=el(a.hash.slice(1));if(s.getBoundingClientRect().top+scrollY<=y)c=a}lk.forEach(a=>a===c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));pg.style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`};addEventListener('scroll',()=>{if(!na)na=requestAnimationFrame(nav)},{passive:true});nav();

/* terminal */
const out=el('tout'),tin=el('tin'),his=[];let hi=0;
const cetak=(s,c)=>{const p=document.createElement('div');p.textContent=s;if(c)p.style.color=c;out.append(p);out.scrollTop=out.scrollHeight;return p};
const cari=(L,n)=>L.find(x=>[x.nama,x.lengkap||x.nama].some(y=>y.toLowerCase().replace(/\s/g,'').startsWith(n.replace(/[\s.]|txt/g,'')))),BAG={home:'home',about:'about',tim:'team',team:'team',skill:'skills',skills:'skills',proyek:'projects',projects:'projects',kontak:'contact',contact:'contact'};
const CMD={
 help:()=>cetak('whoami          siapa kami\nls              isi folder ini\ncat <nama>      profil anggota\nproyek <nama>   detail proyek\nbuka <bagian>   about, tim, skill, proyek, kontak\ntema <warna>    '+Object.keys(TEMA).join(', ')+'\narti            makna nama FLIKER\nmain            basmi bug 20 detik\ngit log         riwayat proyek\nlogo            putar ulang intro\nclear           bersihkan layar'),
 whoami:()=>{cetak('FLIKER = '+TIM.map(t=>t.gaya).join(' + '),'#9c9c9c');TIM.forEach(t=>cetak(t.nama.padEnd(8)+t.role,t.c))},
 main:()=>{cetak('Membuka permainan');ke('permainan')},
 arti:()=>ARTI.forEach(([h,k,a,c])=>cetak(h+' = '+k.padEnd(12)+a,c)),
 ls:()=>cetak(TIM.map(t=>t.nama.toLowerCase()+'.txt').join('  ')+'\nproyek/  README.md','#7d7d7d'),
 cat:a=>{if(/^readme/i.test(a))return cetak('FLIKER, The Solid Team\nTogether We Rise, Together We Shine.');const t=a&&cari(TIM,a);if(!t)return cetak('cat: '+(a||'nama file')+' tidak ada. Coba cat fatih','#bdbdbd');cetak((t.lengkap||t.nama)+', '+t.role,t.c);cetak(t.desk+'\nKeahlian: '+t.ahli.join(', '))},
 proyek:a=>{const p=a&&cari(PROYEK,a);if(!p)return PROYEK.forEach(p=>cetak(p.nama+': '+(p.status.toLowerCase()||'detail menyusul')));cetak(p.nama+(p.status?' ('+p.status+')':''),'#9c9c9c');cetak(p.desk+'\n'+p.tech.join(', '))},
 buka:a=>{const b=BAG[a]||(TIM.some(t=>t.nama.toLowerCase()===a)&&a);if(!b)return cetak('Bagian yang ada: about, tim, skill, proyek, kontak','#bdbdbd');cetak('Membuka '+a);ke(b)},
 tema:a=>cetak(tema(a)?'Set keycap diganti ke '+a:'Pilihan: '+Object.keys(TEMA).join(', '),'#9c9c9c'),
 git:a=>a==='log'?PROYEK.forEach((p,i)=>cetak((p.jenis==='Kolaborasi'?'*   ':'| * ')+p.nama+': '+(p.status.toLowerCase()||'detail menyusul'),TIM[i%4].c)):cetak('Yang tersedia baru git log','#bdbdbd'),
 logo:()=>{scrollTo({top:0,behavior:'instant'});intro()},clear:()=>out.replaceChildren(),sudo:()=>cetak('Izin ditolak. Untung ada backup.','#cfcfcf'),exit:()=>cetak('Masih betah, kan? Coba proyek jarvis')};
const jalan=s=>{s=s.trim();cetak('fliker$ '+s,'#9c9c9c');if(!s)return;his.push(s);hi=his.length;const[c,...a]=s.toLowerCase().split(/\s+/),f=Object.hasOwn(CMD,c)&&CMD[c];f?f(a.join(' ')):cetak(c+': perintah tidak dikenal. Ketik help','#bdbdbd')};
el('tform').onsubmit=e=>{e.preventDefault();jalan(tin.value);tin.value=''};
tin.onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();hi=jepit(hi+(e.key==='ArrowUp'?-1:1),0,his.length);tin.value=his[hi]||''}else if(e.key==='Tab'&&tin.value.trim()){const w=tin.value.split(' '),l=w.pop().toLowerCase(),L=w.length?[...TIM,...PROYEK].map(x=>x.nama.toLowerCase().replace(/\s/g,'')).concat(Object.keys(TEMA),Object.keys(BAG)):Object.keys(CMD),m=L.find(x=>x.startsWith(l));if(m&&m!==l){e.preventDefault();tin.value=[...w,m].join(' ')}}};
el('chips').innerHTML=['whoami','cat fatih','proyek jarvis','git log','tema biru','buka kontak'].map((c,i)=>`<button class="cap mono" style="--c:${['#fff','#b9a2ff','#ff8fbd','#ffc857','#62d2ff','#fff'][i]}">${c}</button>`).join('');
let ketik=false;el('chips').onclick=async e=>{const b=e.target.closest('button');if(!b||ketik)return;ketik=true;bunyi();tin.value='';if(!calm)for(const c of b.textContent){tin.value+=c;await tidur(32)}jalan(b.textContent);tin.value='';ketik=false};
CMD.whoami();cetak('Ketik help untuk melihat semua perintah.');

/* warna dan intro */
el('tema').innerHTML=Object.entries(TEMA).map(([n,c])=>`<button data-tema="${n}" aria-pressed="false" aria-label="Warna ${n}" title="${n}" style="--c:${c}"></button>`).join('');el('tema').onclick=e=>{const b=e.target.closest('button');if(b){tema(b.dataset.tema);bunyi()}};
let st='rgb',sudah=0;try{st=localStorage.getItem('falker-lampu')||st;sudah=sessionStorage.getItem('fliker-intro')}catch{}tema(st)||tema('rgb');
if(sudah||calm){el('boot').hidden=true;bootSelesai()}else(document.fonts?Promise.race([document.fonts.load('800 60px "National Park"','FLIKER'),tidur(1500)]):Promise.resolve()).catch(()=>{}).then(intro);
}
