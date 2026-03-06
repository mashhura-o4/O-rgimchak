const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let width, height;
let mouse = { x: 0, y: 0 };
let points = [];

// Ekranni o'lchamini sozlash
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

resize();

// Lerp funksiyasi (ikki nuqta orasidagi silliq o'tish)
function lerp(a, b, n) {
    return (1 - n) * a + n * b;
}

// Videodagi drawLine funksiyasining analogi
function drawSpiderLeg(x0, y0, x1, y1, offset) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    
    let segments = 20; // Oyoq bo'g'inlari soni
    for (let i = 1; i <= segments; i++) {
        let t = i / segments;
        
        // Asosiy chiziq nuqtasi
        let x = lerp(x0, x1, t);
        let y = lerp(y0, y1, t);
        
        // Tabiiy tebranish (noise effekti)
        let k = Math.sin(Date.now() * 0.005 + offset) * 5 * t;
        
        ctx.lineTo(x + k, y + k);
    }
    
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 1;
    ctx.stroke();
}

function animate() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'; // Dum effektini berish uchun
    ctx.fillRect(0, 0, width, height);

    // Bir nechta "oyoqlar" chizish
    for (let i = 0; i < 8; i++) {
        let angle = (i / 8) * Math.PI * 2;
        let length = 100 + Math.sin(Date.now() * 0.01 + i) * 30;
        
        let targetX = mouse.x + Math.cos(angle) * length;
        let targetY = mouse.y + Math.sin(angle) * length;

        drawSpiderLeg(mouse.x, mouse.y, targetX, targetY, i);
    }

    requestAnimationFrame(animate);
}

animate();