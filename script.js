// Audio Player Functionality
const playBtn = document.getElementById('playBtn');
const volumeSlider = document.getElementById('volumeSlider');

// Create audio element
const audio = new Audio();
// Using a more reliable MP3 source
audio.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
audio.loop = true;
audio.volume = 0.3;
audio.crossOrigin = 'anonymous';

let isPlaying = false;

// Play/Pause button
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        playBtn.innerHTML = '<span class=\"play-icon\">▶</span>';
        isPlaying = false;
    } else {
        audio.play().catch(err => {
            console.log('Audio play error:', err);
            alert('Please allow audio to play. Click OK and try again.');\n        });
        playBtn.innerHTML = '<span class=\"play-icon\">⏸</span>';
        isPlaying = true;
    }
});

// Volume control
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value / 100;
});

// Smooth scroll for navigation links
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// CTA Button scroll
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('click', () => {
    const classicsSection = document.getElementById('classics');
    classicsSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// Intersection Observer for fade-in animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.classic-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Handle contact form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message. We will be in touch shortly.');
        contactForm.reset();
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.borderBottomColor = 'rgba(212, 175, 55, 0.2)';
    } else {
        navbar.style.borderBottomColor = '#333333';
    }
});

// Initialize audio on user interaction (for autoplay policies)
document.addEventListener('click', () => {
    if (!isPlaying && audio.paused) {
        // Audio is ready but user hasn't clicked play
    }
}, { once: true });