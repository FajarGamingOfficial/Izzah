const daftarPesan = [
    "Liat kamu mau balik ke pondok gini rasanya campur aduk banget. Ada rasa bangga karena kamu semangat cari ilmu, tapi jujur aku bakal kangen berat karena biasanya kita nggak pernah absen ngobrol tiap hari. ❤️",
    "Pasti bakal aneh banget rasanya pas biasanya tiap jam kita asyik spam chat atau sharing hal random di Instagram sampai ketawa bareng, tapi nanti tiba-tiba DM jadi sepi karena kamu harus fokus di sana. 📱",
    "Inget ya, di sana kamu harus jaga diri baik-baik. Jangan sampai telat makan apalagi sampai sakit karena kecapekan belajar. Fokus aja dulu kejar impianmu di pondok, aku bakal selalu dukung kamu dari sini. 🤲",
    "Makasih ya buat semua waktu yang udah kamu kasih, sampai main game bareng sampai lupa waktu. Semua memori itu bakal aku simpan rapi buat jadi obat kangen selama kamu di pondok nanti. ✨",
    "Satu klik terakhir ini buat janji kalau jarak nggak bakal ngerubah rasa sayang aku ke kamu. Semangat ya!, buktikan kalau kamu bisa hebat di sana. I love you more than words can say! ❤️"
];

let indexPesan = 0;
const canvas = document.getElementById('loveCanvas');
const ctx = canvas.getContext('2d');
const uiBox = document.getElementById('ui-box');
let particles = [];
let animationActive = false;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function tambahBaper() {
    const pesan = document.getElementById('pesan');
    if (indexPesan < daftarPesan.length) {
        pesan.innerHTML = `<b>${daftarPesan[indexPesan]}</b>`;
        indexPesan++;
    } else {
        mulaiAnimasiFinal();
    }
}

function kirimEmail() {
    const isiPesan = document.getElementById('pesanDia').value;
    const emailTujuan = "fnurwahid92@gmail.com";
    const subjek = "Balasan dari Dia ❤️";
    window.location.href = `mailto:${emailTujuan}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(isiPesan)}`;
}

// --- Animasi Latar Belakang (Hati Melayang) ---
function createFloatingHearts() {
    const heart = document.createElement('div');
    heart.classList.add('body-hearts');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 4 + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
}
setInterval(createFloatingHearts, 500);

// --- Animasi Hati Partikel Akhir ---
function getHeartPoint(t) {
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
    const scale = window.innerWidth < 600 ? 10 : 15;
    return [x * scale + canvas.width/2, y * scale + canvas.height/2];
}

class Particle {
    constructor(tx, ty) {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.tx = tx; this.ty = ty;
        this.color = `hsl(${Math.random()*20+340}, 100%, 70%)`;
        this.size = Math.random() * 2 + 1;
        this.speed = Math.random() * 0.03 + 0.02;
    }
    draw() {
        ctx.fillStyle = this.color; ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
    }
    update() {
        this.x += (this.tx - this.x) * this.speed;
        this.y += (this.ty - this.y) * this.speed;
    }
}

function mulaiAnimasiFinal() {
    uiBox.style.opacity = '0';
    setTimeout(() => {
        uiBox.style.display = 'none';
        animationActive = true;
        for(let i=0; i<1500; i++) {
            const t = Math.random() * Math.PI * 2;
            const [tx, ty] = getHeartPoint(t);
            particles.push(new Particle(tx, ty));
        }
        animate();
        setTimeout(() => {
            const reply = document.getElementById('reply-box');
            reply.style.display = 'block';
            setTimeout(() => reply.style.opacity = '1', 100);
        }, 3000);
    }, 1000);
}

function animate() {
    if (!animationActive) return;
    ctx.clearRect(0,0,canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}