/* ============================================
   kipliyaudah.v2 — intro site interactions
   ============================================ */

// ---------- custom cursor ----------
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursorDot) {
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    }
});

// smooth ring follow
function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    if (cursorRing) {
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';
    }
    requestAnimationFrame(animateRing);
}
animateRing();

// hover state on interactive elements
const hoverables = document.querySelectorAll('a, button, .vibe-card, .stat');
hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorDot?.classList.add('hover');
        cursorRing?.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        cursorDot?.classList.remove('hover');
        cursorRing?.classList.remove('hover');
    });
});

// ---------- nav scroll effect ----------
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav?.classList.add('scrolled');
    } else {
        nav?.classList.remove('scrolled');
    }
});

// ---------- mobile menu ----------
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
});

// close menu when link clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks?.classList.remove('open');
    });
});

// ---------- scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // small stagger for siblings
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 80);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ---------- animated stat counters ----------
const statNums = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10);
            const duration = 1800;
            const startTime = performance.now();

            function update(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const value = Math.floor(eased * target);
                el.textContent = value + (target === 247 ? '+' : '');
                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    el.textContent = target + (target === 247 ? '+' : '');
                }
            }
            requestAnimationFrame(update);
            statObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

statNums.forEach(el => statObserver.observe(el));

// ---------- vibe card cursor spotlight ----------
const vibeCards = document.querySelectorAll('.vibe-card');
vibeCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', x + '%');
        card.style.setProperty('--my', y + '%');
    });

    // gentle 3d tilt
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rotateX = ((e.clientY - centerY) / rect.height) * -6;
        const rotateY = ((e.clientX - centerX) / rect.width) * 6;
        card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ---------- subtle parallax on orbs ----------
const orbs = document.querySelectorAll('.bg-orb');
window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    orbs.forEach((orb, i) => {
        const speed = (i + 1) * 8;
        orb.style.translate = `${x * speed}px ${y * speed}px`;
    });
});

// ---------- smooth anchor scroll with offset ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPos = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
    });
});

// ---------- subtle hero text parallax on scroll ----------
const heroTitle = document.querySelector('.hero-title');
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (heroTitle && scrolled < window.innerHeight) {
        heroTitle.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroTitle.style.opacity = 1 - (scrolled / window.innerHeight) * 0.6;
    }
});

console.log('%ckipliyaudah.v2', 'color:#ff4d6d;font-size:18px;font-weight:bold;');
console.log('%cno real name here. just vibes.', 'color:#8a8a96;font-style:italic;');
