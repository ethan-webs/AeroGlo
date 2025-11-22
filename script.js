// AeroGlo Interactive Color Picker
document.addEventListener('DOMContentLoaded', function() {
    // Initialize color picker
    initColorPicker();
    
    // Initialize smooth scrolling for navigation
    initSmoothScrolling();
    
    // Initialize animations
    initAnimations();
});

function initColorPicker() {
    const colorWheel = document.getElementById('colorWheel');
    const colorPreview = document.getElementById('colorPreview');
    const colorHex = document.getElementById('colorHex');
    const demoSection = document.querySelector('.interactive-demo');
    
    if (!colorWheel) return;
    
    // Create color wheel with clickable areas
    createColorWheel(colorWheel);
    
    // Add click event listener
    colorWheel.addEventListener('click', function(e) {
        const color = getColorFromClick(e, colorWheel);
        if (color) {
            updateColors(color, colorPreview, colorHex, demoSection);
        }
    });
    
    // Add hover effects
    colorWheel.addEventListener('mousemove', function(e) {
        const color = getColorFromClick(e, colorWheel);
        if (color) {
            colorWheel.style.transform = 'scale(1.02)';
            colorWheel.style.boxShadow = `0 0 60px ${color}40`;
        }
    });
    
    colorWheel.addEventListener('mouseleave', function() {
        colorWheel.style.transform = 'scale(1)';
        colorWheel.style.boxShadow = '0 0 50px rgba(255, 255, 255, 0.1)';
    });
}

function createColorWheel(wheel) {
    // Create color segments for better interaction
    const colors = [
        '#ff0000', '#ff4000', '#ff8000', '#ffbf00', '#ffff00', '#bfff00',
        '#80ff00', '#40ff00', '#00ff00', '#00ff40', '#00ff80', '#00ffbf',
        '#00ffff', '#00bfff', '#0080ff', '#0040ff', '#0000ff', '#4000ff',
        '#8000ff', '#bf00ff', '#ff00ff', '#ff0080', '#ff0040', '#ff0000'
    ];
    
    // Add data attributes for color mapping
    wheel.setAttribute('data-colors', JSON.stringify(colors));
}

function getColorFromClick(e, wheel) {
    const rect = wheel.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate click position relative to center
    const clickX = e.clientX - rect.left - centerX;
    const clickY = e.clientY - rect.top - centerY;
    
    // Calculate distance from center
    const distance = Math.sqrt(clickX * clickX + clickY * clickY);
    const maxRadius = centerX;
    
    // Check if click is within the wheel
    if (distance > maxRadius || distance < 30) {
        return null;
    }
    
    // Calculate angle
    let angle = Math.atan2(clickY, clickX) * 180 / Math.PI;
    if (angle < 0) angle += 360;
    
    // Map angle to color
    const colors = JSON.parse(wheel.getAttribute('data-colors'));
    const colorIndex = Math.floor((angle / 360) * colors.length);
    
    return colors[colorIndex];
}

function updateColors(color, preview, hexDisplay, section) {
    // Update color preview
    preview.style.background = color;
    preview.style.boxShadow = `0 0 20px ${color}`;
    
    // Update hex display
    hexDisplay.textContent = color.toUpperCase();
    hexDisplay.style.color = color;
    
    // Update section background with smooth transition
    section.style.background = `linear-gradient(135deg, ${color}20 0%, ${color}10 50%, var(--dark-bg) 100%)`;
    
    // Add subtle animation
    section.style.animation = 'none';
    section.offsetHeight; // Trigger reflow
    section.style.animation = 'colorTransition 0.5s ease';
    
    // Update phone mockup color preview
    const phoneColorPreview = document.querySelector('.color-preview');
    if (phoneColorPreview) {
        phoneColorPreview.style.background = color;
        phoneColorPreview.style.boxShadow = `0 0 40px ${color}`;
    }
    
    // Update hero section overlay
    updateHeroOverlay(color);
}

function updateHeroOverlay(color) {
    const overlay = document.querySelector('.color-overlay');
    if (overlay) {
        overlay.style.background = `radial-gradient(circle at 30% 70%, ${color}20 0%, transparent 50%)`;
    }
}

function initSmoothScrolling() {
    // Smooth scrolling for navigation links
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
}

function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .gallery-item, .spec-row');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add CSS animation for color transitions
const style = document.createElement('style');
style.textContent = `
    @keyframes colorTransition {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(0deg); }
    }
    
    .interactive-demo {
        transition: background 0.5s ease;
    }
    
    .color-preview {
        transition: all 0.3s ease;
    }
    
    .color-hex {
        transition: color 0.3s ease;
    }
`;
document.head.appendChild(style);

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Add loading animation
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Add loading animation CSS
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    .hero-title, .hero-subtitle, .hero-buttons {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }
    
    body.loaded .hero-title {
        opacity: 1;
        transform: translateY(0);
        transition-delay: 0.2s;
    }
    
    body.loaded .hero-subtitle {
        opacity: 1;
        transform: translateY(0);
        transition-delay: 0.4s;
    }
    
    body.loaded .hero-buttons {
        opacity: 1;
        transform: translateY(0);
        transition-delay: 0.6s;
    }
`;
document.head.appendChild(loadingStyle);
