const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// --- إعدادات مطر الكلمات (القديمة) ---
const word = "وحشتيني";
const fontSize = 40; 
const columns = canvas.width / (fontSize * 3); 
const drops = [];
for (let x = 0; x < columns; x++) {
    drops[x] = Math.random() * -100; 
}

// --- إعدادات الألعاب النارية (الجديدة) ---
let fireworks = [];
let particles = [];
const fireworkColor = `hsl(${Math.random() * 360}, 100%, 50%)`; // لون عشوائي زاهي

// كلاس لصاروخ الألعاب النارية (اللي بيطلع لفوق)
class Firework {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = Math.random() * (canvas.height / 2); // نقطة الانفجار
        this.speed = Math.random() * 3 + 7;
        this.angle = Math.atan2(this.targetY - this.y, 0); // زاوية مستقيمة تقريبا
        this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
        this.dead = false;
    }

    update() {
        this.y -= this.speed;
        if (this.y <= this.targetY) {
            this.dead = true;
            this.explode();
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }

    explode() {
        for (let i = 0; i < 70; i++) { // عدد شرارات الانفجار
            particles.push(new Particle(this.x, this.y, this.color));
        }
    }
}

// كلاس لشرارة الانفجار (اللي بتنتشر بعد الفرقعة)
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 4 + 1;
        this.friction = 0.97; // مقاومة الهواء (عشان تبطأ)
        this.gravity = 0.15; // الجاذبية (عشان تنزل لتحت)
        this.opacity = 1;
        this.dead = false;
    }

    update() {
        this.speed *= this.friction;
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed + this.gravity;
        this.opacity -= 0.015; // تلاشي الشرارة

        if (this.opacity <= 0) {
            this.dead = true;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color.replace(')', `, ${this.opacity})`).replace('hsl', 'hsla');
        ctx.fill();
    }
}


function draw() {
    // خلفية سودة مع شفافية قليلة عشان تعمل تأثير الظل (Trail)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // --- 1. رسم مطر الكلمات (من فوق لتحت) ---
    ctx.fillStyle = '#ff3385'; // اللون الوردي
    ctx.font = 'bold ' + fontSize + 'px Arial'; 

    for (let i = 0; i < drops.length; i++) {
        ctx.fillText(word, i * (fontSize * 2), drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i] += 1.5;
    }

    // --- 2. إدارة الألعاب النارية ---
    // احتمالية إطلاق صاروخ جديد
    if (Math.random() < 0.3) { 
        fireworks.push(new Firework());
    }

    // رسم وتحديث الصواريخ
    for (let i = 0; i < fireworks.length; i++) {
        fireworks[i].update();
        fireworks[i].draw();
        if (fireworks[i].dead) {
            fireworks.splice(i, 1);
            i--;
        }
    }

    // رسم وتحديث الشرارات بعد الانفجار
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].dead) {
            particles.splice(i, 1);
            i--;
        }
    }
}

// تشغيل الكود بسرعة متزنة (70 مللي ثانية)
setInterval(draw, 120);

// تحديث أبعاد الشاشة لو المستخدم غير حجم المتصفح
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});