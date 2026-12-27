{
/* ===== kartu video: cuplikan berputar saat terlihat, versi penuh dibuka di bioskop ===== */
const bio=el('bioskop'),bv=el('bvideo');
document.querySelectorAll('.klip').forEach(v=>{if(calm)return;const io=new IntersectionObserver(e=>{if(e[e.length-1].isIntersecting){const p=v.play();if(p)p.catch(()=>{})}else v.pause()},{threshold:.35});io.observe(v)});
const tutup=()=>{bv.pause();bv.removeAttribute('src');bv.load();if(bio.open)bio.close()};
el('grid').addEventListener('click',e=>{const b=e.target.closest('[data-video]');if(!b)return;const p=PROYEK[+b.dataset.video];el('bjudul').textContent=p.nama;bv.poster=p.video.poster;bv.src=p.video.penuh;bio.showModal();const j=bv.play();if(j)j.catch(()=>{});
 if(!calm)bio.animate([{transform:'perspective(1200px) rotateX(34deg) scale(.5)',opacity:0},{transform:'none',opacity:1}],{duration:460,easing:'cubic-bezier(.2,1.1,.3,1)'})});
el('btutup').onclick=tutup;bio.addEventListener('close',tutup);bio.addEventListener('cancel',tutup);bio.addEventListener('click',e=>{if(e.target===bio)tutup()});
bv.addEventListener('error',()=>{if(bv.getAttribute('src'))el('bjudul').textContent+=', videonya gagal dimuat. Tutup lalu coba lagi.'});
}
