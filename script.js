// ==========================================
// KHUSH PERSONAL WEBSITE - COMPLETE JAVASCRIPT
// ==========================================


// 1. FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 2. MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });

    document.querySelectorAll("#navMenu a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");
        });
    });
}


// 3. ABOUT - SHOW MORE
const aboutMoreBtn = document.getElementById("aboutMoreBtn");
const aboutExtra = document.getElementById("aboutExtra");

if (aboutMoreBtn && aboutExtra) {

    aboutMoreBtn.addEventListener("click", () => {

        aboutExtra.classList.toggle("show");

        if (aboutExtra.classList.contains("show")) {
            aboutMoreBtn.textContent = "Show less";
        } else {
            aboutMoreBtn.textContent = "Show more";
        }

    });
}


// 4. SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".section, .project-card, .idea-card, .showcase-item, .hero"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});


// ==========================================
// 5. INTERACTIVE CONSTELLATION BACKGROUND
// ==========================================

const canvas = document.getElementById("particles");
const ctx = canvas ? canvas.getContext("2d") : null;

if (canvas && ctx) {

    let particles = [];
    let mouse = {
        x: -1000,
        y: -1000,
        active: false
    };

    let width = window.innerWidth;
    let height = window.innerHeight;

    // PARTICLE SETTINGS
    const particleCount = Math.min(
        120,
        Math.max(45, Math.floor((width * height) / 12000))
    );

    const connectionDistance = 145;
    const mouseRadius = 190;

    // RESIZE CANVAS
    function resizeCanvas() {

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width;
        canvas.height = height;

        createParticles();

    }

    // CREATE PARTICLES
    function createParticles() {

        particles = [];

        for (let i = 0; i < particleCount; i++) {

            const x = Math.random() * width;
            const y = Math.random() * height;

            particles.push({

                x: x,
                y: y,

                homeX: x,
                homeY: y,

                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,

                radius: Math.random() * 1.5 + 0.6,

                opacity: Math.random() * 0.5 + 0.25

            });

        }

    }

    // MOUSE MOVEMENT
    window.addEventListener("mousemove", (event) => {

        mouse.x = event.clientX;
        mouse.y = event.clientY;
        mouse.active = true;

    });

    // MOUSE LEAVE
    window.addEventListener("mouseleave", () => {

        mouse.active = false;

    });

    // TOUCH SUPPORT
    window.addEventListener("touchmove", (event) => {

        if (event.touches.length > 0) {

            mouse.x = event.touches[0].clientX;
            mouse.y = event.touches[0].clientY;
            mouse.active = true;

        }

    }, { passive: true });

    window.addEventListener("touchend", () => {

        mouse.active = false;

    });

    // DRAW BACKGROUND
    function drawBackground() {

        ctx.clearRect(0, 0, width, height);

        // MOUSE GLOW
        if (mouse.active) {

            const glow = ctx.createRadialGradient(
                mouse.x,
                mouse.y,
                0,
                mouse.x,
                mouse.y,
                260
            );

            glow.addColorStop(0, "rgba(120, 140, 255, 0.10)");
            glow.addColorStop(0.35, "rgba(90, 110, 255, 0.045)");
            glow.addColorStop(1, "rgba(90, 110, 255, 0)");

            ctx.fillStyle = glow;

            ctx.fillRect(0, 0, width, height);

        }

        // UPDATE PARTICLES
        particles.forEach(particle => {

            // Natural floating
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Keep particles near original positions
            particle.x += (particle.homeX - particle.x) * 0.002;
            particle.y += (particle.homeY - particle.y) * 0.002;

            // Mouse interaction
            if (mouse.active) {

                const dx = mouse.x - particle.x;
                const dy = mouse.y - particle.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouseRadius && distance > 0) {

                    const force = (1 - distance / mouseRadius) * 0.025;

                    particle.vx += dx * force * 0.01;
                    particle.vy += dy * force * 0.01;

                }

            }

            // Limit particle speed
            particle.vx *= 0.995;
            particle.vy *= 0.995;

            // Keep movement gentle
            particle.vx = Math.max(-0.6, Math.min(0.6, particle.vx));
            particle.vy = Math.max(-0.6, Math.min(0.6, particle.vy));

            // Wrap around screen
            if (particle.x < 0) particle.x = width;
            if (particle.x > width) particle.x = 0;

            if (particle.y < 0) particle.y = height;
            if (particle.y > height) particle.y = 0;

        });


        // DRAW CONNECTION LINES
        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const p1 = particles[i];
                const p2 = particles[j];

                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {

                    const opacity = (1 - distance / connectionDistance) * 0.18;

                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);

                    ctx.strokeStyle = `rgba(150, 160, 255, ${opacity})`;
                    ctx.lineWidth = 0.6;

                    ctx.stroke();

                }

            }

        }


        // DRAW PARTICLES
        particles.forEach(particle => {

            let brightness = particle.opacity;
            let radius = particle.radius;

            // Highlight particles near cursor
            if (mouse.active) {

                const dx = mouse.x - particle.x;
                const dy = mouse.y - particle.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouseRadius) {

                    const influence = 1 - distance / mouseRadius;

                    brightness += influence * 0.6;
                    radius += influence * 1.5;

                }

            }

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(200, 210, 255, ${Math.min(brightness, 1)})`;

            ctx.fill();

        });


        // ANIMATE
        requestAnimationFrame(drawBackground);

    }

    // START
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    drawBackground();

}


// ==========================================
// 6. END
// ==========================================