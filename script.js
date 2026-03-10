// Fade-in animation for elements using IntersectionObserver
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target); // Stop observing once animated
        }
    });
}, observerOptions);

// Select elements to animate
const projects = document.querySelectorAll('.project');
const statement = document.querySelector('.statement h2');

// Add staggered transition delays for grid items and 3D Tilt Effect
projects.forEach((project, index) => {
    project.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    // Small delay based on index for staggering effect
    project.style.transitionDelay = `${(index % 3) * 0.15}s`;
    observer.observe(project);

    // 3D Tilt Effect on Hover
    project.addEventListener('mousemove', (e) => {
        const rect = project.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element
        const y = e.clientY - rect.top;  // y position within the element
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
        const rotateY = ((x - centerX) / centerX) * 10;
        
        // Remove specific transition defined above during mousemove for instant tilt
        project.style.transition = 'transform 0.1s ease, box-shadow 0.1s ease';
        project.style.transform = `perspective(1000px) scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        project.style.boxShadow = '0 20px 40px rgba(0,0,0,0.5), 0 0 20px rgba(43, 92, 255, 0.1)';
    });

    project.addEventListener('mouseleave', () => {
        // Restore intersection observer styles and reset tilt
        project.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.8s ease';
        project.style.transform = 'perspective(1000px) scale(1) rotateX(0deg) rotateY(0deg)';
        project.style.boxShadow = 'none';
        
        // Let intersection observer handle transform if it hasn't appeared yet
        if(project.style.opacity !== '1') {
             project.style.transform = 'translateY(40px)';
        }
    });

    // Add pointer enter specific for custom cursor from earlier code
    project.addEventListener('mouseenter', () => cursor && cursor.classList.add('cursor-hover'));
    project.addEventListener('mouseleave', () => cursor && cursor.classList.remove('cursor-hover'));
});

// Animate statement section
if (statement) {
    statement.style.opacity = '0';
    statement.style.transform = 'translateY(30px)';
    statement.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(statement);
}

// Custom Cursor Implementation
const cursor = document.querySelector('.custom-cursor');

if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Add interactive hover states for links and clickable elements
    const interactiveElements = document.querySelectorAll('a, button, .project');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
    });
}

// Initial hero section animation on load
window.addEventListener('load', () => {
    const heroElements = document.querySelectorAll('.hero-left h1, .hero-left p, .hero-img-wrapper');

    heroElements.forEach((el, index) => {
        // Set initial state
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + (index * 0.15)}s`;

        // Trigger animation shortly after load
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100);
    });
});

// Parallax Effect for Hero Section
let currentScrollY = window.scrollY;
let targetScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY;
});

function parallaxAnimation() {
    // Smooth scroll interpolation
    currentScrollY += (targetScrollY - currentScrollY) * 0.08;

    const heroRight = document.querySelector('.hero-right');
    const heroLeft = document.querySelector('.hero-left');

    if (heroRight && heroLeft) {
        // Apply parallax only on desktop viewports and within the hero section height
        if (window.innerWidth > 900 && currentScrollY < window.innerHeight) {
            // Image moves down much slower to avoid overlapping the marquee
            heroRight.style.transform = `translateY(${currentScrollY * 0.12}px)`;
            // Text content moves up
            heroLeft.style.transform = `translateY(${currentScrollY * -0.15}px)`;
        } else {
            // Reset position on mobile or when scrolled past to avoid awkward layout issues
            heroRight.style.transform = `translateY(0px)`;
            heroLeft.style.transform = `translateY(0px)`;
        }
    }
    
    requestAnimationFrame(parallaxAnimation);
}

// Start animation loop
requestAnimationFrame(parallaxAnimation);