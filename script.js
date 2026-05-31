const database = {
    'matahari': {
        judul: 'MATAHARI (THE SUN)',
        file: 'sun.glb',
        img: 'sun.png',
        penjelasan: 'Matahari adalah bintang raksasa di pusat Tata Surya yang memancarkan energi cahaya dan panas luar biasa. Terbuat dari gas hidrogen dan helium yang berpijar, Matahari memiliki gravitasi yang sangat kuat sehingga mampu menahan seluruh planet dan benda langit lainnya agar tetap berputar mengelilinginya pada orbit masing-masing.',
        ciri: [
            'Menjadi pusat gravitasi dan sumber energi utama di Tata Surya.',
            'Bukan sebuah planet, melainkan sebuah bintang yang berpijar.',
            'Suhu pada intinya bisa mencapai 15 juta derajat Celcius!'
        ],
        data: [
            'Jenis : Bintang Induk (Pusat)',
            'Diameter : 1.392.700 KM',
            'Massa : 333.000 kali Bumi',
            'Suhu Permukaan : 5.500 °C'
        ],
        fact: [
            'Cahaya Matahari butuh waktu sekitar 8 menit untuk sampai ke Bumi.',
            'Matahari menampung 99,8% dari total seluruh massa Tata Surya.'
        ],
        jarak: 'PUSAT ORBIT GALAKSI'
    },

    'merkurius': {
        judul: 'MERKURIUS',
        file: 'merkurius.glb',
        img: 'merkurius.png',
        penjelasan: 'Merkurius adalah planet terdekat dengan Matahari dan juga menjadi planet terkecil di Tata Surya. Permukaannya dipenuhi kawah akibat tabrakan asteroid dan komet sejak miliaran tahun lalu. Karena tidak memiliki atmosfer yang tebal, suhu di Merkurius berubah sangat ekstrem antara siang dan malam.',
        ciri: [
            'Planet terkecil dan terdekat dengan Matahari.',
            'Tidak punya atmosfer pelindung sehingga suhu sangat ekstrem.',
            'Permukaannya dipenuhi kawah seperti Bulan.'
        ],
        data: [
            'Jenis : Planet Terestrial',
            'Rotasi : 59 hari Bumi',
            'Revolusi : 88 hari Bumi',
            'Satelit : 0'
        ],
        fact: [
            'Satu tahun cuma 88 hari Bumi.',
            'Meskipun dekat Matahari, Venus tetap lebih panas.'
        ],
        jarak: '57,9 JUTA KM'
    },

    'venus': {
        judul: 'VENUS',
        file: 'venus.glb',
        img: 'venus.png',
        penjelasan: 'Venus merupakan planet kedua dari Matahari dan sering disebut sebagai saudara kembar Bumi karena ukurannya hampir sama. Namun, kondisi Venus sangat berbeda karena dipenuhi awan tebal beracun dan suhu yang sangat panas menjadikannya planet terpanas di Tata Surya.',
        ciri: [
            'Planet terpanas akibat efek rumah kaca ekstrem.',
            'Atmosfernya sangat tebal dan beracun.',
            'Berputar berlawanan arah dari planet lain.'
        ],
        data: [
            'Jenis : Planet Terestrial',
            'Rotasi : 243 hari Bumi',
            'Revolusi : 225 hari Bumi',
            'Satelit : 0'
        ],
        fact: [
            'Dijuluki Bintang Fajar atau Kejora.',
            'Satu hari lebih lama dibanding satu tahunnya.'
        ],
        jarak: '108 JUTA KM'
    },

    'bumi': {
        judul: 'BUMI',
        file: 'earth.glb',
        img: 'earth.png',
        penjelasan: 'Bumi adalah planet ketiga dari Matahari dan satu-satunya planet yang diketahui memiliki kehidupan dengan air melimpah. Planet ini memiliki air cair, udara yang kaya oksigen, dan suhu yang mendukung kehidupan makhluk hidup.',
        ciri: [
            'Satu-satunya planet yang memiliki kehidupan.',
            'Memiliki air cair yang melimpah di permukaan.',
            'Atmosfer kaya oksigen untuk bernapas.'
        ],
        data: [
            'Jenis : Planet Terestrial',
            'Rotasi : 24 jam',
            'Revolusi : 365 hari',
            'Satelit : 1'
        ],
        fact: [
            'Satu-satunya planet yang tak dinamai dewa.',
            '70% permukaannya adalah air.'
        ],
        jarak: '149,6 JUTA KM'
    },

    'bulan': {
        judul: 'BULAN',
        file: 'moon.glb',
        img: 'bulan.png',
        penjelasan: 'Bulan adalah satelit alami Bumi yang setia. Permukaannya dipenuhi kawah akibat benturan meteor jutaan tahun lalu. Bulan tidak memiliki udara sehingga suasananya sangat sunyi.',
        ciri: [
            'Satelit alami satu-satunya milik Bumi.',
            'Menyebabkan pasang surut air laut.',
            'Tidak memiliki atmosfer.'
        ],
        data: [
            'Jenis : Satelit Alami',
            'Rotasi : 27 hari',
            'Revolusi : 27 hari',
            'Suhu : Sangat Ekstrem'
        ],
        fact: [
            'Jejak astronot di sini awet jutaan tahun.',
            'Hanya satu sisi yang terlihat dari Bumi.'
        ],
        jarak: '384.400 KM'
    },

    'mars': {
        judul: 'MARS',
        file: 'mars_nasa.glb',
        img: 'mars.png',
        penjelasan: 'Mars dikenal sebagai Planet Merah karena besi oksida (karat) di permukaannya. Punya gunung tertinggi Olympus Mons.',
        ciri: [
            'Berwarna merah karena besi oksida (karat).',
            'Memiliki gunung Olympus Mons yang sangat tinggi.',
            'Atmosfernya tipis dan sangat dingin.'
        ],
        data: [
            'Jenis : Planet Terestrial',
            'Rotasi : 24,6 jam',
            'Revolusi : 687 hari',
            'Satelit : 2'
        ],
        fact: [
            'Matahari terbenam di Mars berwarna biru.',
            'Mars punya kutub es mirip Bumi.'
        ],
        jarak: '227,9 JUTA KM'
    },

    'jupiter': {
        judul: 'JUPITER',
        file: 'jupiter.glb',
        img: 'jupiter.png',
        penjelasan: 'Jupiter adalah raksasa gas terbesar di Tata Surya, tersusun dari hidrogen dan helium dengan badai bintik merah.',
        ciri: [
            'Planet terbesar di Tata Surya.',
            'Memiliki badai Bintik Merah Besar.',
            'Tersusun dari gas hidrogen dan helium.'
        ],
        data: [
            'Jenis : Raksasa Gas',
            'Rotasi : 10 jam',
            'Revolusi : 12 tahun',
            'Satelit : 95+'
        ],
        fact: [
            '1.300 Bumi dapat masuk ke dalam Jupiter.',
            'Putaran rotasinya paling cepat.'
        ],
        jarak: '778,5 JUTA KM'
    },

    'saturnus': {
        judul: 'SATURNUS',
        file: 'saturn.glb',
        img: 'saturn.png',
        penjelasan: 'Saturnus terkenal karena cincin megahnya yang terbuat dari es dan debu. Planet ini sangat ringan.',
        ciri: [
            'Memiliki sistem cincin paling megah.',
            'Termasuk planet raksasa gas.',
            'Massa jenisnya lebih rendah dari air.'
        ],
        data: [
            'Jenis : Raksasa Gas',
            'Rotasi : 10,7 jam',
            'Revolusi : 29 tahun',
            'Satelit : 140+'
        ],
        fact: [
            'Dapat mengapung di atas air raksasa.',
            'Bulan Titan punya atmosfer sendiri.'
        ],
        jarak: '1,4 MILYAR KM'
    },

    'uranus': {
        judul: 'URANUS',
        file: 'Uranus.glb',
        img: 'uranus.png',
        penjelasan: 'Uranus unik karena miring secara ekstrem, sehingga ia mengorbit Matahari seperti bola yang menggelinding.',
        ciri: [
            'Berwarna biru kehijauan dari gas metana.',
            'Memiliki rotasi yang sangat miring.',
            'Menjadi salah satu planet terdingin.'
        ],
        data: [
            'Jenis : Raksasa Es',
            'Rotasi : 17 jam',
            'Revolusi : 84 tahun',
            'Satelit : 27'
        ],
        fact: [
            'Musim di Uranus berlangsung sangat lama.',
            'Punya cincin tipis yang gelap.'
        ],
        jarak: '2,8 MILYAR KM'
    },

    'neptunus': {
        judul: 'NEPTUNUS',
        file: 'neptunus.glb',
        img: 'neptunus.png',
        penjelasan: 'Neptunus adalah planet terjauh yang memiliki angin badai yang lebih cepat dari suara.',
        ciri: [
            'Planet terjauh di Tata Surya.',
            'Memiliki angin tercepat di Tata Surya.',
            'Berwarna biru gelap yang sangat cantik.'
        ],
        data: [
            'Jenis : Raksasa Es',
            'Rotasi : 16 jam',
            'Revolusi : 165 tahun',
            'Satelit : 14'
        ],
        fact: [
            'Cahaya matahari butuh 4 jam ke sini.',
            'Baru 1 revolusi sejak ditemukan 1846.'
        ],
        jarak: '4,5 MILYAR KM'
    }
};

const quizQuestions = {
    pilgan: [
        { q: "Planet mana yang dijuluki Bintang Fajar?", o: ["Mars", "Venus", "Bumi"], a: "Venus" },
        { q: "Planet terkecil di Tata Surya?", o: ["Merkurius", "Mars", "Pluto"], a: "Merkurius" },
        { q: "Planet terbesar?", o: ["Saturnus", "Jupiter", "Uranus"], a: "Jupiter" },
        { q: "Planet Merah adalah?", o: ["Venus", "Mars", "Bumi"], a: "Mars" },
        { q: "Planet terjauh?", o: ["Neptunus", "Uranus", "Saturnus"], a: "Neptunus" }
    ],
    float: [
        { q: "Tangkap Planet Merah!", a: "mars" },
        { q: "Tangkap Planet Bercincin!", a: "saturnus" },
        { q: "Tangkap Planet Kehidupan!", a: "bumi" },
        { q: "Mana sang Bintang Fajar?", a: "venus" },
        { q: "Tangkap Raksasa Biru!", a: "neptunus" }
    ],
    drag: ['merkurius','venus','bumi','mars','jupiter','saturnus','uranus','neptunus']
};

const dataBendaLangit = {
    'satelit': { 
        judul: '🛰️ SATELIT', 
        img: 'satelit.png', 
        teks: 'Benda langit yang mengorbit planet atau benda induk lainnya. Satelit terbagi menjadi dua, yaitu satelit alami (seperti Bulan yang mengitari Bumi) dan satelit buatan yang sengaja diluncurkan oleh manusia untuk keperluan komunikasi, cuaca, dan penelitian sains.' 
    },
    'asteroid': { 
        judul: '🪨 ASTEROID', 
        img: 'asteroid.png', 
        teks: 'Batuan luar angkasa berukuran besar dan kecil yang mengorbit Matahari. Sebagian besar asteroid berkumpul di area raksasa yang disebut Sabuk Asteroid, yang terletak di antara orbit Planet Mars and Planet Jupiter.' 
    },
    'komet': { 
        judul: '☄️ KOMET', 
        img: 'komet.png', 
        teks: 'Bola salju kosmik yang terbuat dari es, gas, dan debu yang membeku. Ketika komet bergerak mendekati Matahari, esnya menguap dan membentuk lapisan gas panjang yang menyala menyerupai ekor, sehingga sering dijuluki "Bintang Berekor".' 
    },
    'meteor': { 
        judul: '🌠 METEOROID, METEOR, & METEORIT', 
        img: 'meteorid.png', 
        teks: 'Meteoroid adalah serpihan batu atau logam kecil yang melayang di antariksa. Ketika ia jatuh memasuki atmosfer Bumi, ia akan bergesekan dengan udara dan terbakar menyala, fenomena ini disebut Meteor (Bintang Jatuh). Jika sisa batuannya berhasil selamat dan menghantam tanah Bumi, batu itulah yang disebut Meteorit.' 
    }
};

let currentIdx = 0; let score = 0; let currentMode = ''; let isMuted = false; let masterVolume = 0.5;
const bg = document.getElementById('bg-music'); const qz = document.getElementById('quiz-music');
const vo = document.getElementById('vo-narasi'); const kuisLobbySound = document.getElementById('kuis-sound');

function playVO(name) {
    vo.pause(); 
    vo.src = ""; // Bersihkan src lama dulu sebelum diisi baru
    vo.currentTime = 0; 
    
    // Turunkan volume musik latar agar suara penjelasan terdengar jelas
    bg.volume = 0.08; 
    qz.volume = 0.08; 
    
    vo.src = `${name}.mp3`;
    vo.play().catch(e => console.log("VO error:", e));
    
    // Pas suara narasi selesai, kembalikan volume normal tanpa merusak src
    vo.onended = () => { 
        bg.volume = masterVolume; 
        qz.volume = masterVolume; 
    };
}
function stopAllVO() { vo.pause(); vo.src = ""; bg.volume = masterVolume; qz.volume = masterVolume; }
function setVolume(v) { masterVolume = parseFloat(v); bg.volume = masterVolume; qz.volume = masterVolume; kuisLobbySound.volume = masterVolume; document.getElementById('click-sound').volume = masterVolume; document.getElementById('win-sound-high').volume = masterVolume; document.getElementById('win-sound-low').volume = masterVolume; }
function playClick() { if(!isMuted) { let s = document.getElementById('click-sound'); s.currentTime = 0; s.play(); } }

function pindahHalaman(id) {
    stopAllVO(); 
    kuisLobbySound.pause(); 
    kuisLobbySound.currentTime = 0;
    
    document.querySelectorAll('.page').forEach(p => { 
        p.classList.remove('active'); 
        p.style.display = 'none'; 
    });
    
    // === REVISI SAKTI: AUTOMATIC RESET SAAT MASUK HALAMAN KUIS ===
    if (id === 'page-video-edukasi') { 
        bg.pause(); 
        qz.pause(); 
    } 
    else if (id === 'page-kuis') { 
        bg.pause(); 
        resetQuizLobby(); // <-- SUNTIKAN BARU: Supaya progress bar langsung terkunci mati sejak pertama kali masuk!
        if (!isMuted) kuisLobbySound.play().catch(() => {}); 
    } 
    else { 
        qz.pause(); 
        if (id !== 'page-splash' && bg.paused && !isMuted) bg.play().catch(() => {}); 
    }
    
    const target = document.getElementById(id);
    if(target) { 
        target.style.display = 'flex'; 
        setTimeout(() => target.classList.add('active'), 10); 
    }
}

function launchMission() { playClick(); document.getElementById('main-rocket').classList.add('launching'); bg.play().catch(() => {}); setTimeout(() => pindahHalaman('page-menu-utama'), 1800); }
function backToHome() { document.getElementById('main-rocket').classList.remove('launching'); pindahHalaman('page-splash'); }

function bukaMateri(n) {
    playClick(); const d = database[n]; if(!d) return;
    document.getElementById('loading-text').style.display = 'block';
    document.getElementById('judul-planet').innerText = d.judul; document.getElementById('viewer-detail').src = d.file;
    document.getElementById('penjelasan-planet').innerText = d.penjelasan;
    document.getElementById('list-ciri').innerHTML = d.ciri.map(x => `<li>${x}</li>`).join('');
    document.getElementById('list-fact').innerHTML = d.fact.map(x => `<li>${x}</li>`).join('');
    document.getElementById('data-planet').innerHTML = d.data.map(x => `<div class="data-item">${x}</div>`).join('');
    document.getElementById('jarak-planet').innerText = d.jarak;
    pindahHalaman('page-materi-detail'); setTimeout(() => playVO(n), 400);
}
document.getElementById('viewer-detail').addEventListener('load', () => { document.getElementById('loading-text').style.display = 'none'; });

// --- REVISI SAKTI: AMANKAN PROGRESS BAR AGAR TIDAK MUNCUL DULUAN ---
function resetQuizLobby() { 
    currentIdx = 0; 
    score = 0; 
    
    // Sembunyikan container utama game
    document.getElementById('quiz-lobby-view').style.display = "block"; 
    document.getElementById('quiz-play-view').style.display = "none"; 
    document.getElementById('score-view').style.display = "none"; 
    document.getElementById('quiz-feedback-box').innerText = ""; 
    
    // KUNCI MATI: Paksa teks SOAL 1/5 dan bar biru ikut hilang total di lobby!
    const metaContainer = document.getElementById('quiz-meta-container');
    if (metaContainer) {
        metaContainer.style.display = "none";
    }
}

// --- REVISI FIX AUDIO KUIS: PAKSA SUARA BERJALAN SEKALI SAJA & ANTI NGULANG ---
// --- REVISI SUPER SAKTI: PENGUNCI AUDIO KUIS - ANTI NGULANG & ANTI BALAPAN ---
// --- REVISI STERIL: PAKSA SUARA BERJALAN SEKALI SAJA SEJAK AWAL DI HTML & JS ---
function startQuiz(mode) {
    playClick(); 
    currentMode = mode; 
    
    // Matikan total suara kuis lobby lama dan kembalikan detiknya ke 0
    kuisLobbySound.pause();
    kuisLobbySound.currentTime = 0;
    
    // Hentikan semua VO narasi lain yang sedang berjalan
    stopAllVO();
    
    document.getElementById('quiz-lobby-view').style.display = "none";
    document.getElementById('quiz-play-view').style.display = "block";
    
    // Atur visibilitas teks soal 1/5 berdasarkan mode kuis
    const metaContainer = document.getElementById('quiz-meta-container');
    if (mode === 'drag') {
        metaContainer.style.display = 'none';
    } else {
        metaContainer.style.display = 'block';
        updateProgress();
    }
    
    // Putar suara kuis baru secara bersih, dijamin rill cuma sekali putar karena loop di HTML sudah dibuang!
    playVO('kuis');
    
    if (mode === 'pilgan') showPilgan();
    else if (mode === 'float') showFloat();
    else showDrag();
}

// --- REVISI TAMBAHAN: NYALAKAN KEMBALI LOOP SAAT KELUAR GAME KUIS ---
// Cari fungsi kembaliDariKuis() yang kemarin kita buat, pastikan baris loop-nya dinyalakan lagi saat kembali ke lobby pilihan 3 game!
function kembaliDariKuis() {
    const lobbyView = document.getElementById('quiz-lobby-view');
    const playView = document.getElementById('quiz-play-view');
    const scoreView = document.getElementById('score-view');

    if (playView.style.display === "block" || scoreView.style.display === "flex") {
        stopAllVO();
        document.getElementById('pilgan-view').style.display = "none"; 
        document.getElementById('floating-view').style.display = "none"; 
        document.getElementById('drag-view').style.display = "none";
        
        resetQuizLobby();
        
        // Hidupkan kembali loop lagunya saat kembali ke Lobby 3 Pilihan Game
        kuisLobbySound.loop = true; // <-- SUNTIKAN SAKTI 2
        if (!isMuted) kuisLobbySound.play().catch(() => {});
    } else {
        pindahHalaman('page-menu-utama');
    }
}

function updateProgress() { document.getElementById('progress-text').innerText = `SOAL ${currentIdx + 1} / 5`; document.getElementById('progress-bar').style.width = ((currentIdx + 1) / 5 * 100) + "%"; }
function feedback(txt, col) { const box = document.getElementById('quiz-feedback-box'); box.innerText = txt; box.style.color = col; box.classList.remove('feedback-pop'); void box.offsetWidth; box.classList.add('feedback-pop'); }

function nextStep() {
    setTimeout(() => {
        currentIdx++; if(currentMode === 'drag') return;
        if(currentIdx < 5) { document.getElementById('quiz-feedback-box').innerText = ""; updateProgress(); if(currentMode === 'pilgan') showPilgan(); else if(currentMode === 'float') showFloat(); } 
        else finishQuiz();
    }, 1200);
}

function showPilgan() {
    document.getElementById('pilgan-view').style.display = "block"; document.getElementById('floating-view').style.display = "none"; document.getElementById('drag-view').style.display = "none";
    const data = quizQuestions.pilgan[currentIdx]; document.getElementById('pilgan-quest').innerText = data.q;
    const container = document.getElementById('pilgan-opts'); container.innerHTML = "";
    data.o.forEach(opt => {
        const b = document.createElement('button'); b.className = "btn-opt-style"; b.innerText = opt;
        b.onclick = () => { playClick(); if(opt === data.a) { score += 20; feedback("BENAR! 🌟", "#00ff88"); } else { feedback("SALAH ☄️", "#ff4444"); } nextStep(); };
        container.appendChild(b);
    });
}

function showFloat() {
    document.getElementById('pilgan-view').style.display = "none"; document.getElementById('floating-view').style.display = "block"; document.getElementById('drag-view').style.display = "none";
    const area = document.getElementById('quiz-floating-area'); area.innerHTML = "";
    document.getElementById('float-quest').innerText = quizQuestions.float[currentIdx].q;
    
    ['merkurius','venus','bumi','mars','jupiter','saturnus','uranus','neptunus'].forEach(p => {
        const d = document.createElement('div'); d.className = "floating-item";
        d.style.left = Math.random() * 75 + 5 + "%"; d.style.top = Math.random() * 60 + 5 + "%";
        d.style.animation = `moveRandom ${Math.random()*4 + 8}s infinite ease-in-out`;
        d.innerHTML = `<img src="${database[p].img}" onclick="checkFloat('${p}')">`; area.appendChild(d);
    });
}
function checkFloat(p) { playClick(); if(p === quizQuestions.float[currentIdx].a) { score += 20; feedback("MANTAP! 🚀", "#00ff88"); } else { feedback("WADUH ☄️", "#ff4444"); } nextStep(); }

function showDrag() {
    document.getElementById('pilgan-view').style.display = "none"; document.getElementById('floating-view').style.display = "none"; document.getElementById('drag-view').style.display = "block";
    const slots = document.getElementById('orbit-slots'); const pool = document.getElementById('planet-items');
    slots.innerHTML = ""; pool.innerHTML = ""; let done = 0;
    quizQuestions.drag.forEach((p) => {
        const s = document.createElement('div'); s.className = 'slot'; s.ondragover = e => e.preventDefault();
        s.ondrop = e => {
            const n = e.dataTransfer.getData('name');
            if(n === p) { playClick(); s.innerHTML = `<img src="${database[p].img}" width="80">`; document.getElementById(`drag-${n}`).style.display = 'none'; score += 12.5; done++; feedback("BENAR ✨", "#00ff88"); if(done === 8) finishQuiz(); }
            else feedback("SALAH ORBIT ☄️", "#ff4444");
        };
        slots.appendChild(s);
    });
    [...quizQuestions.drag].sort(() => Math.random() - 0.5).forEach(p => {
        const item = document.createElement('div'); item.className = 'draggable-planet'; item.id = `drag-${p}`; item.draggable = true;
        item.innerHTML = `<img src="${database[p].img}">`; item.ondragstart = e => e.dataTransfer.setData('name', p); pool.appendChild(item);
    });
}

function finishQuiz() {
    stopAllVO(); kuisLobbySound.pause();
    document.getElementById('pilgan-view').style.display = "none"; document.getElementById('floating-view').style.display = "none"; document.getElementById('drag-view').style.display = "none"; document.getElementById('quiz-play-view').style.display = "none";
    const scoreView = document.getElementById('score-view'); scoreView.style.display = "flex"; setTimeout(() => scoreView.classList.add('active'), 10);
    let finalScore = Math.round(score); document.getElementById('score-text').innerText = finalScore;
    let pesan = "";
    if (finalScore >= 80) { pesan = "🚀 <b>LUAR BIASA, PERWIRA UTAMA GALAKSI!</b> <br> Kamu telah menaklukkan seluruh rintangan dan rill menguasai rahasia Tata Surya. Kamu resmi dinyatakan LULUS sebagai Astronaut Sejati! 🌟"; if (!isMuted) { const high = document.getElementById('win-sound-high'); high.currentTime = 0; high.play().catch(() => {}); } } 
    else { pesan = "☄️ <b>MISI SELESAI, ASTRONAUT MUDA!</b> <br> Nilaimu sudah bagus, tapi petualanganmu belum berakhir. Ayo baca kembali Arsip Tata Surya, perkuat pengetahuanmu, dan rebut lencana kelulusanmu berikutnya! 🛰️"; if (!isMuted) { const low = document.getElementById('win-sound-low'); low.currentTime = 0; low.play().catch(() => {}); } }
    document.getElementById('congrats-text').innerHTML = pesan;
}

function restartKuisSekarang() {
    document.getElementById('score-view').style.display = "none";
    document.getElementById('score-view').classList.remove('active');
    resetQuizLobby();
    startQuiz(currentMode);
}

function gantiVideo(idVideo, judulVideo, elemenTombol) { playClick(); const videoFrame = document.getElementById('main-video-frame'); videoFrame.src = `https://www.youtube.com/embed/${idVideo}?enablejsapi=1&autoplay=1`; document.getElementById('current-video-title').innerHTML = `NOW PLAYING: ${judulVideo}`; const semuaTombol = document.querySelectorAll('.btn-playlist'); semuaTombol.forEach(btn => btn.classList.remove('active')); elemenTombol.classList.add('active'); }
function stopVideoUtama() { const videoFrame = document.getElementById('main-video-frame'); videoFrame.src = "https://www.youtube.com/embed/2EgP_zSOKN4?enablejsapi=1"; document.getElementById('current-video-title').innerHTML = "NOW PLAYING: 🌟 MISI 1: Menjelajahi Asal-Usul Tata Surya"; const semuaTombol = document.querySelectorAll('.btn-playlist'); semuaTombol.forEach(btn => btn.classList.remove('active')); if(semuaTombol.length > 0) semuaTombol[0].classList.add('active'); if(!isMuted) bg.play().catch(() => {}); }
function toggleSettings() { playClick(); let s = document.getElementById('settings-overlay'); s.style.display = s.style.display === 'flex' ? 'none' : 'flex'; }
function toggleMute() { isMuted = !isMuted; document.querySelectorAll('audio').forEach(a => { a.muted = isMuted; }); document.getElementById('btn-mute').innerText = isMuted ? "Unmute All Audio" : "Mute All Audio"; }

function bukaTabLangit(key, elemenTombol) {
    playClick(); const data = dataBendaLangit[key]; if(!data) return;
    const infoBox = document.getElementById('box-info-langit');
    infoBox.innerHTML = `
        <div style="flex: 1; min-width: 250px;">
            <b style="color: var(--glow); font-size: 1.1rem;">${data.judul}:</b>
            <p style="margin: 8px 0 0 0; line-height: 1.6; font-size: 0.95rem;">${data.teks}</p>
        </div>
        <div style="width: 120px; height: 120px; border-radius: 15px; overflow: hidden; border: 2px solid var(--glow); display: flex; justify-content: center; align-items: center; background: #000; margin: auto; animation: floatPlanet 4s infinite ease-in-out;">
            <img src="${data.img}" style="width: 90%; height: 90%; object-fit: contain;">
        </div>
    `;
    const semuaTombolTab = elemenTombol.parentElement.querySelectorAll('button');
    semuaTombolTab.forEach(btn => { btn.style.background = 'rgba(255,255,255,0.1)'; btn.style.color = 'white'; btn.style.boxShadow = 'none'; });
    elemenTombol.style.background = 'var(--glow)'; elemenTombol.style.color = 'black'; elemenTombol.style.boxShadow = '0 0 10px var(--glow)';
}