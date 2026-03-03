// Navigation Scrolled Effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
const links = document.querySelectorAll('.nav-links li a');
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileBtn.querySelector('i').classList.remove('fa-times');
        mobileBtn.querySelector('i').classList.add('fa-bars');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animate numbers for stats (Optional/Bonus)
const statNumbers = document.querySelectorAll('.stat-number, .cp-stat-box .count');

const animateNumbers = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            // A simple pop animation class能be added here if defined in CSS
            target.style.opacity = 1;
            target.style.transform = 'translateY(0)';
            observer.unobserve(target);
        }
    });
};

const numberObserver = new IntersectionObserver(animateNumbers, {
    root: null,
    threshold: 0.5
});

statNumbers.forEach(num => {
    num.style.opacity = 0;
    num.style.transform = 'translateY(20px)';
    num.style.transition = 'all 0.6s ease-out';
    numberObserver.observe(num);
});

// Reveal Elements on Scroll
const revealElements = document.querySelectorAll('.glass-card, .section-title, .hero-content');

const revealOnScroll = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
};

const revealObserver = new IntersectionObserver(revealOnScroll, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    revealObserver.observe(el);
});

// Custom Cursor Canvas Trail
const cursorDot = document.querySelector('[data-cursor-dot]');
if (cursorDot) cursorDot.style.display = 'none';

const trailCanvas = document.createElement('canvas');
trailCanvas.id = "cursor-canvas";
document.body.appendChild(trailCanvas);

const ctx = trailCanvas.getContext('2d');
let width = window.innerWidth;
let height = window.innerHeight;
trailCanvas.width = width;
trailCanvas.height = height;

window.addEventListener('resize', () => {
    width = window.innerWidth;
    height = window.innerHeight;
    trailCanvas.width = width;
    trailCanvas.height = height;
});

const points = [];
const config = {
    trailLength: 20, // Duration of trail
    color: '236, 72, 153', // Neon Pink
    size: 15 // Starting thickness
};

window.addEventListener('mousemove', (e) => {
    points.push({ x: e.clientX, y: e.clientY, age: 0 });
});

function animateTrail() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < points.length; i++) {
        points[i].age++;
    }

    while (points.length > 0 && points[0].age > config.trailLength) {
        points.shift();
    }

    if (points.length > 1) {
        ctx.beginPath();
        for (let i = 0; i < points.length - 1; i++) {
            const p1 = points[i];
            const p2 = points[i + 1];
            // 1 at the start, 0 at the end of the trail
            const agePercent = 1 - (p1.age / config.trailLength);

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);

            ctx.strokeStyle = `rgba(${config.color}, ${Math.pow(agePercent, 2)})`;
            ctx.lineWidth = agePercent * config.size;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.stroke();
        }
    }

    requestAnimationFrame(animateTrail);
}

animateTrail();

// Typewriter Effect
const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan = document.querySelector(".cursor");

const textArray = [
    "Computer Science Engineer",
    "Full Stack Developer",
    "Problem Solver",
    "Competitive Programmer"
];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000; // Delay between current and next text
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (!typedTextSpan || !cursorSpan) return;

    if (charIndex < textArray[textArrayIndex].length) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    }
    else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (!typedTextSpan || !cursorSpan) return;

    if (charIndex > 0) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    }
    else {
        cursorSpan.classList.remove("typing");
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    if (textArray.length) setTimeout(type, newTextDelay + 250);
});

// Contact Form Handler
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnHTML = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    formStatus.textContent = "Message sent successfully!";
                    formStatus.className = "form-status success";
                    formStatus.style.display = "block";
                    contactForm.reset();
                } else {
                    formStatus.textContent = json.message || "Oops! Something went wrong.";
                    formStatus.className = "form-status error";
                    formStatus.style.display = "block";
                }
            })
            .catch(error => {
                formStatus.textContent = "Something went wrong! Please try again later.";
                formStatus.className = "form-status error";
                formStatus.style.display = "block";
            })
            .finally(() => {
                submitBtn.innerHTML = originalBtnHTML;
                submitBtn.disabled = false;
                setTimeout(() => {
                    formStatus.style.display = "none";
                }, 5000);
            });
    });
}
