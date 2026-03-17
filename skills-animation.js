// skills-animation.js – Pure JS slow right-to-left scroll (NO CSS changed)
const marquee = document.getElementById('skills-marquee');
const inner = document.getElementById('skills-inner');

let pos = 0;
const speed = 0.35; // pixels per frame – adjust for slower/faster

function animateSkills() {
    pos -= speed;
    inner.style.transform = `translateX(${pos}px)`;

    // Seamless loop
    if (pos <= -inner.offsetWidth / 2) {
        pos = 0;
    }
    requestAnimationFrame(animateSkills);
}

animateSkills();