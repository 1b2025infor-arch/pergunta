const yesBtn = document.getElementById('yes');
const noBtn = document.getElementById('no');
const response = document.getElementById('response');
const fireworksCanvas = document.getElementById('fireworks');
const ctx = fireworksCanvas.getContext('2d');
const music = document.getElementById('music');
fireworksCanvas.width = window.innerWidth;
fireworksCanvas.height = window.innerHeight;

// ✨ Mensagem digitando sozinha
const typingMessage = document.getElementById('typingMessage');
const fullText = "Desde o dia em que te conheci, minha vida ficou mais doce 🍰,\nmais brilhante ✨ e muito mais feliz 😍\nEntão... chegou o momento mais especial de todos 💍";
let index = 0;
function typeText() {
    if(index < fullText.length) {
        typingMessage.textContent += fullText.charAt(index);
        index++;
        setTimeout(typeText, 60);
    }
}
typeText();

// ❤️ Corações seguindo o cursor
document.addEventListener('mousemove', (e) => {
    const heart = document.createElement('div');
    heart.classList.add('cursor-heart');
    heart.textContent = '💖';
    heart.style.left = e.pageX + 'px';
    heart.style.top = e.pageY + 'px';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 500);
});

// 💗 Corações subindo
function createHearts(count) {
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.textContent = ['💖','💘','💕','💗'][Math.floor(Math.random()*4)];
        document.body.appendChild(heart);
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (3 + Math.random() * 3) + 's';
        setTimeout(() => heart.remove(), 5000);
    }
}
setInterval(() => createHearts(2), 800);

// Quando clicar em "Sim"
yesBtn.addEventListener('click', () => {
    response.classList.remove('hidden');
    document.querySelector('.question').style.display = 'none';
    document.querySelector('.buttons').style.display = 'none';
    createHearts(40);
    launchFireworks();
    
    // aumenta volume da música 🎵
    let vol = 0.3;
    const fadeIn = setInterval(() => {
        if (vol >= 1) clearInterval(fadeIn);
        music.volume = vol;
        vol += 0.05;
    }, 100);
});

// Faz o "Não" fugir 😂
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * window.innerWidth * 0.8;
    const y = Math.random() * window.innerHeight * 0.8;
    noBtn.style.position = 'absolute';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// 🎆 Fogos arco-íris que desaparecem rápido + canvas fade-out
function launchFireworks() {
    let fireworks = [];
    let intervalId;
    fireworksCanvas.style.opacity = 1; // garante que o canvas esteja visível

    function createFirework() {
        let x = Math.random() * fireworksCanvas.width;
        let y = Math.random() * fireworksCanvas.height / 2;
        let colors = ['#ff1493','#ff69b4','#ff85c1','#ffb6c1','#ffe4e1','#fff700','#00ffff','#ff0000'];
        for (let i = 0; i < 40; i++) {
            fireworks.push({
                x, y,
                vx: (Math.random()-0.5)*8,
                vy: (Math.random()-0.5)*8,
                color: colors[Math.floor(Math.random()*colors.length)],
                alpha: 1
            });
        }
    }

    function draw() {
        ctx.fillStyle = "rgba(0,0,0,0.1)";
        ctx.fillRect(0,0,fireworksCanvas.width,fireworksCanvas.height);
        for (let i=0;i<fireworks.length;i++){
            let f = fireworks[i];
            ctx.fillStyle = f.color;
            ctx.globalAlpha = f.alpha;
            ctx.beginPath();
            ctx.arc(f.x,f.y,3,0,Math.PI*2);
            ctx.fill();
            f.x += f.vx;
            f.y += f.vy;
            f.alpha -= 0.03; // desaparece rápido
            if(f.alpha <=0) fireworks.splice(i,1);
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
    }

    intervalId = setInterval(createFirework, 500);
    draw();

    // após 10 segundos, parar novos fogos e fazer desaparecer tudo rapidamente
    setTimeout(() => {
        clearInterval(intervalId);
        fireworks.forEach(f => f.alpha = 0); // desaparece todos os fogos

        // fade-out suave do canvas
        let opacity = 1;
        const fadeOut = setInterval(() => {
            opacity -= 0.05;
            fireworksCanvas.style.opacity = opacity;
            if(opacity <= 0){
                clearInterval(fadeOut);
                fireworksCanvas.style.display = 'none'; // canvas desaparece completamente
            }
        }, 50);
    }, 10000);
}
