/* ===== DATA TIM: ganti isi di bagian ini saja =====
   foto: isi dengan nama file atau data URI. Kosong = ilustrasi. */
const KONTAK = { email:'', instagram:'', linkedin:'', github:'' }; // email biasa, sisanya URL lengkap
const FOTO_BERSAMA = '';
const TIM = [
 {key:'f',ini:'F',gaya:'Fatih',nama:'Fatih', role:'Web & Mobile Developer',  c:'#b9a2ff',baju:'#2c2c31',kulit:'#bd8156',foto:'',github:null,linkedin:null,instagram:'https://www.instagram.com/alfatihfaiqrahman_',email:'alfatihfaiqrahman29@gmail.com',desk:'Membangun aplikasi web dengan Laravel dan React, serta aplikasi HP dengan Flutter.',ahli:['HTML','CSS','JavaScript','Java','PHP','Flutter','Laravel','React']},
 {key:'l',ini:'LI',gaya:'LuthfI',nama:'Luthfi',role:'UI/UX Designer',    c:'#ff8fbd',baju:'#2c2c31',kulit:'#d59b70',foto:'',github:'',linkedin:'',desk:'Merancang alur dari sudut pandang orang yang akan memakainya.',ahli:['Wireframe dan prototipe','Riset pengguna','Sistem desain']},
 {key:'k',ini:'KE',gaya:'KEvin',nama:'Kevin',lengkap:'Kevin Muhamad Raihan', role:'Frontend & Motion Designer',c:'#ffc857',baju:'#2c2c31',kulit:'#c98a5e',foto:'',github:'https://github.com/kevinmuhamadraihan',linkedin:null,instagram:'https://www.instagram.com/vin______w_w',email:'kevinmuhamadr@gmail.com',desk:'Menyusun tampilan web dengan HTML dan CSS, lalu menghidupkannya dengan motion graphics.',ahli:['Desain logo','HTML','CSS','Git dan GitHub','Video editing','Motion graphics','After Effects','Alight Motion']},
 {key:'r',ini:'R',gaya:'Rega',nama:'Rega',lengkap:'Eidgarre',  role:'Photo & Video Creator', c:'#62d2ff',baju:'#2c2c31',kulit:'#b57749',foto:'',github:'https://github.com/regaaidil14',linkedin:null,instagram:'https://www.instagram.com/eidgarre._',email:'regaakbaraidil@gmail.com',desk:'Menangkap momen lewat foto dan video, lalu merapikannya dengan Photoshop dan CapCut.',ahli:['HTML','CSS','Photoshop','Fotografi','Videografi','CapCut']}
];
const ARTI = [ // huruf, kata, arti, warna
 ['F','Focus','Fokus pada tujuan','#b9a2ff'],
 ['L','Leadership','Jiwa kepemimpinan','#ff8fbd'],
 ['I','Integrity','Kejujuran dan integritas','#ff8fbd'],
 ['K','Kreativitas','Daya cipta dan ide baru','#ffc857'],
 ['E','Energy','Semangat dan energi','#ffc857'],
 ['R','Respect','Saling menghargai','#62d2ff']
];
const NILAI = [
 [['Ctrl','S'],'Rapi sejak awal','Setiap perubahan dicatat, jadi siapa pun bisa melanjutkan.'],
 [['Ctrl','Z'],'Berani mencoba','Salah itu wajar, asal cepat diakui dan diperbaiki.'],
 [['Ctrl','F'],'Cari akar masalahnya','Kami bertanya dulu sebelum menulis solusi.'],
 [['Ctrl','Enter'],'Kirim sampai tuntas','Yang sudah dimulai, diselesaikan.']
];
const SKILL = [
 ['Frontend Development','Tampilan yang cepat dan nyaman di semua ukuran layar.','#ffc857',['HTML','CSS','JavaScript','React']],
 ['Backend Development','Data tersimpan aman dan sampai ke tempat yang benar.','#b9a2ff',['PHP','Laravel','Java']],
 ['Mobile Development','Aplikasi HP dari satu basis kode.','#3ddc84',['Flutter']],
 ['UI/UX Design','Alur yang bisa dipahami tanpa buku panduan.','#ff8fbd',['Figma','Wireframe','Prototipe','User flow','Design system']],
 ['Graphic Design','Logo dan visual yang mudah dikenali.','#ff9a5c',['Desain logo','Photoshop','Motion graphics']],
 ['Foto & Video','Dari memotret dan merekam sampai suntingan siap tayang.','#62d2ff',['Fotografi','Videografi','CapCut','Video editing','After Effects','Alight Motion']],
 ['Dipakai bersama','Tempat kami menulis, berbagi, dan memeriksa pekerjaan.','#ffffff',['VS Code','Git','GitHub']]
];
// potongan kode yang tampil saat tombol keahlian ditekan
const CUPLIKAN = {'Fotografi':'f/1.8  1/250s  ISO 200','Videografi':'24 fps, shutter 1/50','CapCut':'potong > transisi > teks > ekspor','PHP':'<?php echo "Halo dunia";','Laravel':'php artisan serve','Java':'System.out.println("Halo dunia");','Flutter':'flutter run','Desain logo':'sketsa > vektor > logo.svg','Video editing':'potong, susun, warnai, render','Motion graphics':'posisi: 0 > 100, easy ease','After Effects':'wiggle(2, 30)','Alight Motion':'keyframe 0:00 > 0:24','HTML':'<h1>Halo, kami FLIKER</h1>','CSS':'.ide { transform: scale(2); }','JavaScript':'ide.map(bangun).filter(berguna)','React':'<Tim anggota={4} semangat />','Tailwind CSS':'class="grid gap-4 md:grid-cols-2"','Node.js':'server.listen(3000)','Python':'print("Halo dunia")','MySQL':'SELECT * FROM ide WHERE selesai = 1;','Firebase':'onSnapshot(pesan, tampilkan)','REST API':'GET /proyek  200 OK','Figma':'Frame 1440 x 1024, 12 kolom','Wireframe':'[ logo ] [ menu ] [ tombol ]','Prototipe':'saat diketuk, buka Halaman 2','User flow':'buka > cari > pilih > selesai','Design system':'warna.utama = gelap','Photoshop':'layer 24: jangan dihapus','Illustrator':'M196 402C176 300 190 186 272 128','Canva':'poster-final-fix-banget.png','Tipografi':'Aa Bb Cc 123','Ikon':'24 x 24 px, garis 2 px','VS Code':'Ctrl + Shift + P','Git':'git commit -m "akhirnya jalan"','GitHub':'Pull request disetujui'};
const PROYEK = [
 {jenis:'Kolaborasi',nama:'Putroh Ramadhan',status:'Sedang dikerjakan',c:'#3a3a3a',img:[['img/putroh-beranda.jpg','Beranda Putroh Ramadhan, empat foto koleksi tergantung seperti kain di atas nama brand']],rasio:'1901/1079',art:'putroh',desk:'Merombak tampilan situs brand Putroh Ramadhan atas izin pemiliknya. Isinya tetap sama dengan situs asli, penyajiannya yang dibuat lebih baik.',tech:['HTML','CSS','JavaScript','Three.js'],link:'https://putrohramadhan.com',teks:'Lihat situs saat ini'},
 {jenis:'Individu',oleh:'Kevin',nama:'Jarvis AI Assistant',video:{klip:'video/jarvis-klip.mp4',penuh:'video/jarvis.mp4',poster:'img/jarvis.jpg',lama:'1.50',teks:'Tonton video perkenalan'},status:'Segera hadir',c:'#1c1c1c',img:'',art:'jarvis',desk:'Asisten harian untuk Windows yang dikendalikan lewat suara atau teks. Mengurus jadwal, musik, dan mode fokus, bahkan bisa berubah jadi dynamic island. Akan tersedia di Microsoft Store.',tech:['Python','HTML','CSS','JavaScript'],link:''},
 {jenis:'Individu',oleh:'Kevin',nama:'KRAFT',video:{klip:'video/kraft-klip.mp4',penuh:'video/kraft.mp4',poster:'img/kraft.jpg',lama:'1.04',teks:'Tonton video perkenalan'},status:'Segera rilis',c:'#454545',img:'',art:'kraft',desk:'Studio coba pakaian virtual. Pilih baju dari katalog atau unggah fotonya sendiri, lalu lihat hasilnya dengan bantuan AI.',tech:['HTML','CSS','JavaScript','Node.js'],link:''},
 {jenis:'Individu',oleh:'Kevin',nama:'Robot ekspresif',video:{klip:'video/robot-klip.mp4',penuh:'video/robot-jarvis.mp4',poster:'img/robot.jpg',lama:'1.04'},status:'Sedang dirancang',c:'#636363',img:'',art:'robot',desk:'Robot meja seukuran tangan dengan wajah yang bisa ngambek, cuek, dan serius. Punya garpu angkat di depan, capit di belakang, dan direncanakan jadi badan untuk Jarvis.',tech:['Servo SG90','Cetak 3D','Sensor sentuh'],link:''},
 {jenis:'Individu',oleh:'Kevin',nama:'Drone FPV',video:{klip:'video/drone-klip.mp4',penuh:'video/drone-fpv.mp4',poster:'img/drone.jpg',lama:'2.20'},status:'Sedang dirancang',c:'#565656',img:'',art:'drone',desk:'Drone rakitan sendiri dengan rangka 120 mm. ESP32 jadi otaknya, dan kamera kecil di depan membuat pilot melihat langsung dari sudut pandang drone.',tech:['ESP32','Sensor GY-91','Motor 8520','Kamera FPV'],link:''},
 {jenis:'Individu',oleh:'Kevin',nama:'Warung Madura Web Client',status:'Segera rilis',c:'#3a3a3a',img:'',art:'warung',desk:'Website toko kelontong yang juga menjual masakan dan melayani pesan antar.',tech:['HTML','CSS'],link:''},
 {jenis:'Individu',oleh:'Fatih',nama:'Rujak Kampus',status:'',c:'#3a3a3a',img:'',art:'rujak',desk:'Detail dan demo menyusul.',tech:[],link:''},
 {jenis:'Individu',oleh:'Fatih',nama:'Sispen',status:'',c:'#3a3a3a',img:'',art:'sispen',desk:'Detail dan demo menyusul.',tech:[],link:''},
 {jenis:'Individu',oleh:'Fatih',nama:'ESKUL',status:'',c:'#3a3a3a',img:'',art:'eskul',desk:'Detail dan demo menyusul.',tech:[],link:''},
 {jenis:'Individu',oleh:'Rega',nama:'Warung Tekwan',status:'Sedang dalam pengembangan',c:'#3a3a3a',img:'',art:'tekwan',desk:'Detail proyeknya menyusul.',tech:[],link:''}
];
