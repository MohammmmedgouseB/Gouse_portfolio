// Intersection Observer for Fade Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up').forEach(el => {
    observer.observe(el);
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        // Add minimal styling for mobile menu overlay here if needed or handle via CSS class toggling
        if (navLinks.style.display === 'flex') {
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(5, 5, 5, 0.95)';
            navLinks.style.flexDirection = 'column';
            navLinks.style.padding = '20px';
            navLinks.style.borderRadius = '0 0 16px 16px';
        }
    });
}

// Parallax Effect for Background Lights (Subtle)
document.addEventListener('mousemove', (e) => {
    const lights = document.querySelectorAll('.ambient-light');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    lights.forEach((light, index) => {
        const speed = (index + 1) * 20;
        light.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});
