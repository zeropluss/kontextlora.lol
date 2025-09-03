// Kontext LoRA Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    initNavigation();
    
    // Smooth scrolling for anchor links
    initSmoothScrolling();
    
    // Intersection Observer for animations
    initScrollAnimations();
    
    // Loading optimization
    initLazyLoading();
    
    // Mobile menu functionality
    initMobileMenu();
    
    // Performance tracking
    initPerformanceTracking();
});

// Navigation functionality
function initNavigation() {
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav__link');
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Active link highlighting
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Intersection Observer for scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(`
        .feature__card,
        .tutorial__card,
        .gallery__item,
        .model__card,
        .spec__category
    `);
    
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.src = image.dataset.src || image.src;
                    image.classList.remove('lazy');
                    imageObserver.unobserve(image);
                }
            });
        });
        
        images.forEach(image => {
            imageObserver.observe(image);
        });
    }
}

// Mobile menu functionality
function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('show-menu');
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('show-menu');
                navToggle.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('show-menu');
                navToggle.classList.remove('active');
            }
        });
    }
}

// Performance tracking
function initPerformanceTracking() {
    // Track page load time
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`Page load time: ${loadTime.toFixed(2)}ms`);
        
        // Send to analytics if needed
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_load_time', {
                event_category: 'Performance',
                event_label: 'Load Time',
                value: Math.round(loadTime)
            });
        }
    });
    
    // Track iframe load status
    const demoIframe = document.querySelector('.demo-iframe');
    if (demoIframe) {
        demoIframe.addEventListener('load', function() {
            console.log('Demo iframe loaded successfully');
        });
        
        demoIframe.addEventListener('error', function() {
            console.error('Demo iframe failed to load');
            // Show fallback content
            showIframeFallback();
        });
        
        // Timeout fallback
        setTimeout(function() {
            if (!demoIframe.contentDocument) {
                console.warn('Demo iframe taking too long to load');
                showIframeFallback();
            }
        }, 10000);
    }
}

// Show fallback content if iframe fails
function showIframeFallback() {
    const demoContainer = document.querySelector('.demo-container');
    if (demoContainer) {
        const fallback = document.createElement('div');
        fallback.className = 'demo-fallback';
        fallback.innerHTML = `
            <div style="
                background: linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%);
                color: white;
                padding: 60px 40px;
                border-radius: 16px;
                text-align: center;
            ">
                <h3 style="margin-bottom: 16px; color: white;">Interactive Demo</h3>
                <p style="margin-bottom: 24px; opacity: 0.9;">
                    Experience Kontext LoRA AI generation with our interactive tools
                </p>
                <a href="https://huggingface.co/spaces/Shakker-Labs/FLUX-Kontext-LoRA-Gallery" 
                   target="_blank" 
                   class="btn btn--secondary"
                   style="background: white; color: #7c3aed; border: none;">
                    Try Demo →
                </a>
            </div>
        `;
        
        demoContainer.innerHTML = '';
        demoContainer.appendChild(fallback);
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Add scroll performance optimization
window.addEventListener('scroll', throttle(function() {
    // Scroll-based functionality here
}, 16)); // ~60fps

// Handle form submissions (if any)
document.addEventListener('submit', function(e) {
    const form = e.target;
    if (form.classList.contains('contact-form') || form.classList.contains('newsletter-form')) {
        e.preventDefault();
        handleFormSubmission(form);
    }
});

function handleFormSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.email || !isValidEmail(data.email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    showMessage('Thank you for your interest! We\'ll be in touch soon.', 'success');
    form.reset();
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showMessage(message, type = 'info') {
    const messageEl = document.createElement('div');
    messageEl.className = `message message--${type}`;
    messageEl.textContent = message;
    
    messageEl.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'error' ? '#ef4444' : '#10b981'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        z-index: 1000;
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(messageEl);
    
    // Animate in
    setTimeout(() => {
        messageEl.style.transform = 'translateX(0)';
    }, 10);
    
    // Animate out and remove
    setTimeout(() => {
        messageEl.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(messageEl);
        }, 300);
    }, 5000);
}

// Add additional CSS for mobile menu
const mobileMenuStyles = `
.nav__menu.show-menu {
    display: flex !important;
    position: fixed;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    z-index: 1000;
}

.nav__menu.show-menu .nav__list {
    flex-direction: column;
    gap: 1.5rem;
}

.nav__toggle.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
}

.nav__toggle.active span:nth-child(2) {
    opacity: 0;
}

.nav__toggle.active span:nth-child(3) {
    transform: rotate(-45deg) translate(7px, -6px);
}

@media (min-width: 769px) {
    .nav__menu {
        display: flex !important;
    }
    
    .nav__toggle {
        display: none !important;
    }
}
`;

// Inject mobile menu styles
const styleSheet = document.createElement('style');
styleSheet.textContent = mobileMenuStyles;
document.head.appendChild(styleSheet);

// Console branding
console.log(`
%c🚀 Kontext LoRA Website
%cPowered by FLUX.1 AI Technology
%cDeveloped with ❤️ for the AI community

Built with:
• Modern CSS Grid & Flexbox
• Vanilla JavaScript
• Performance Optimizations
• Mobile-First Design
• SEO Best Practices

`, 
'font-size: 18px; font-weight: bold; color: #7c3aed;',
'font-size: 14px; color: #6b7280;',
'font-size: 12px; color: #9ca3af;'
);