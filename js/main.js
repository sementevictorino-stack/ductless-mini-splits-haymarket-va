// Ductless Mini Splits Haymarket VA - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 100; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.background = 'rgba(26, 0, 51, 0.95)';
        } else {
            header.style.background = 'linear-gradient(135deg, #1a0033 0%, #2a0055 100%)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Phone number formatting
    function formatPhoneNumber(phoneNumberString) {
        const cleaned = ('' + phoneNumberString).replace(/\D/g, '');
        const match = cleaned.match(/^(\d{1})?(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            const intlCode = (match[1] ? '+1 ' : '');
            return [intlCode, '(', match[2], ') ', match[3], '-', match[4]].join('');
        }
        return null;
    }
    
    // Initialize phone number formatting on all phone displays
    const phoneElements = document.querySelectorAll('.phone-number');
    phoneElements.forEach(element => {
        const originalText = element.textContent;
        const formatted = formatPhoneNumber(originalText);
        if (formatted) {
            element.textContent = formatted;
        }
    });
    
    // Intersection Observer for animations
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
    const animatedElements = document.querySelectorAll('.service-card, .trust-item, .about-text');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // Form validation and submission
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#dc3545';
                } else {
                    field.style.borderColor = '#e0e0e0';
                }
            });
            
            if (isValid) {
                // Show success message
                alert('Thank you for your inquiry! We will contact you within 30 minutes during business hours.');
                form.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    });
    
    // Click to call functionality
    const callButtons = document.querySelectorAll('.call-btn, .floating-cta');
    callButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Track click event for analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'phone_call', {
                    'event_category': 'contact',
                    'event_label': 'phone_click'
                });
            }
        });
    });
    
    // Service area zip codes for Haymarket, VA
    const haymarketZipCodes = [
        '20169', '20181', '20186', '20187', '20143', '20152', '20155', '20194'
    ];
    
    // Display zip codes if element exists
    const zipCodeContainer = document.querySelector('.zip-codes');
    if (zipCodeContainer) {
        zipCodeContainer.innerHTML = haymarketZipCodes.join(', ');
    }
    
    // Emergency service hours display
    function updateEmergencyStatus() {
        const emergencyElements = document.querySelectorAll('.emergency-status');
        const now = new Date();
        const hour = now.getHours();
        
        emergencyElements.forEach(element => {
            element.innerHTML = '<strong>24/7 Emergency Service Available</strong> - Call Now!';
            element.style.color = '#FFD700';
        });
    }
    
    updateEmergencyStatus();
    
    // Update emergency status every minute
    setInterval(updateEmergencyStatus, 60000);
    
    // Lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// SEO and performance optimizations
window.addEventListener('load', function() {
    // Preload critical resources
    const criticalResources = [
        '/css/style.css',
        'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap'
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = resource.endsWith('.css') ? 'style' : 'font';
        link.href = resource;
        if (resource.includes('font')) {
            link.crossOrigin = 'anonymous';
        }
        document.head.appendChild(link);
    });
});

// Schema markup injection for better SEO
function injectSchema(schemaData) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemaData);
    document.head.appendChild(script);
}

// Local business hours
const businessHours = [
    { day: 'Monday', hours: '7:00 AM - 9:00 PM' },
    { day: 'Tuesday', hours: '7:00 AM - 9:00 PM' },
    { day: 'Wednesday', hours: '7:00 AM - 9:00 PM' },
    { day: 'Thursday', hours: '7:00 AM - 9:00 PM' },
    { day: 'Friday', hours: '7:00 AM - 9:00 PM' },
    { day: 'Saturday', hours: '8:00 AM - 8:00 PM' },
    { day: 'Sunday', hours: '8:00 AM - 6:00 PM' }
];

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        businessHours,
        haymarketZipCodes: ['20169', '20181', '20186', '20187', '20143', '20152', '20155', '20194'],
        formatPhoneNumber: function(phoneNumberString) {
            const cleaned = ('' + phoneNumberString).replace(/\D/g, '');
            const match = cleaned.match(/^(\d{1})?(\d{3})(\d{3})(\d{4})$/);
            if (match) {
                const intlCode = (match[1] ? '+1 ' : '');
                return [intlCode, '(', match[2], ') ', match[3], '-', match[4]].join('');
            }
            return null;
        }
    };
}
