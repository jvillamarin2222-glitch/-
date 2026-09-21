// Genera los pétalos del girasol de forma circular
function createPetals() {
    const petalsGroup = document.getElementById('petals-group');
    if (!petalsGroup) return;
    
    petalsGroup.innerHTML = '';
    const totalPetals = 24;
    
    for (let i = 0; i < totalPetals; i++) {
        const angle = (360 / totalPetals) * i;
        const delay = (i * 0.05).toFixed(2);
        
        const petalPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        petalPath.setAttribute("d", "M 150 150 C 135 90, 140 40, 150 20 C 160 40, 165 90, 150 150 Z");
        petalPath.setAttribute("fill", "url(#petalGrad)");
        petalPath.setAttribute("stroke", "#F59E0B");
        petalPath.setAttribute("stroke-width", "0.5");
        petalPath.classList.add("petal");
        petalPath.style.setProperty('--angle', `${angle}deg`);
        petalPath.style.animationDelay = `${0.3 + parseFloat(delay)}s`;
        
        petalsGroup.appendChild(petalPath);
    }
}

// Evento al dar clic en el botón principal
function openSurprise() {
    const stepInitial = document.getElementById('step-initial');
    const stepFlower = document.getElementById('step-flower');
    const messageCard = document.getElementById('message-card');

    stepInitial.classList.add('opacity-0', 'scale-95');
    
    setTimeout(() => {
        stepInitial.classList.add('hidden');
        stepFlower.classList.remove('hidden');
        
        createPetals();
        launchConfetti();

        setTimeout(() => {
            messageCard.classList.remove('message-hidden');
            messageCard.classList.add('message-visible');
        }, 2200);

    }, 400);
}

// Botón para reiniciar y volver a ver la animación
function resetSurprise() {
    const stepInitial = document.getElementById('step-initial');
    const stepFlower = document.getElementById('step-flower');
    const messageCard = document.getElementById('message-card');

    messageCard.classList.remove('message-visible');
    messageCard.classList.add('message-hidden');
    stepFlower.classList.add('hidden');
    
    stepInitial.classList.remove('hidden', 'opacity-0', 'scale-95');
}

// Animación de partículas doradas en el fondo
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.size = Math.random() * 8 + 4;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.opacity = Math.random() * 0.6 + 0.2;
        this.color = ['#FBBF24', '#FCD34D', '#FEF08A', '#F59E0B'][Math.floor(Math.random() * 4)];
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 2;
    }

    update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        if (this.y < -20) this.reset();
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

for (let i = 0; i < 35; i++) {
    const p = new Particle();
    p.y = Math.random() * canvas.height;
    particles.push(p);
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

window.onload = function() {
    animateParticles();
    createPetals();
};

// Efecto de lluvia de confetti
function launchConfetti() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 60,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FBBF24', '#FCD34D', '#FEF08A', '#F59E0B', '#10B981']
        });

        setTimeout(() => {
            confetti({
                particleCount: 40,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#FBBF24', '#FEF08A']
            });
            confetti({
                particleCount: 40,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#FBBF24', '#FEF08A']
            });
        }, 400);
    }
}