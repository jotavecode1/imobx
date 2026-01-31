// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// Smooth Header Background Change
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '1rem 10%';
        nav.style.background = 'rgba(2, 6, 23, 0.95)';
    } else {
        nav.style.padding = '1.5rem 10%';
        nav.style.background = 'rgba(2, 6, 23, 0.8)';
    }
});

// Mouse Move Parallax Effect for Hero Image
const heroImage = document.querySelector('.hero-image');
if (heroImage) {
    window.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        heroImage.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
    });
}

// Button Hover Ripple Effect (Optional but sophisticated)
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function(e) {
        this.style.transform = 'scale(1.05) translateY(-5px)';
    });
    button.addEventListener('mouseleave', function(e) {
        this.style.transform = 'scale(1) translateY(0)';
    });
});
