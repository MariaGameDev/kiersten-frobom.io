// JavaScript for Kirsten Frobom's Academic Portfolio Website

// Password protection functionality
const CORRECT_PASSWORD = "demo123";
const PASSWORD_STORAGE_KEY = "kirsten_portfolio_access";

// DOM elements
const passwordModal = document.getElementById('passwordModal');
const passwordInput = document.getElementById('passwordInput');
const submitPasswordBtn = document.getElementById('submitPassword');
const cancelPasswordBtn = document.getElementById('cancelPassword');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const contactForm = document.getElementById('contactForm');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializePasswordProtection();
    initializeNavigation();
    initializeContactForm();
    initializeSmoothScrolling();
    initializeAnimations();
});

// Password Protection Functions
function initializePasswordProtection() {
    // Check if user has already entered correct password
    const hasAccess = localStorage.getItem(PASSWORD_STORAGE_KEY);
    
    if (!hasAccess) {
        showPasswordModal();
    } else {
        hidePasswordModal();
    }

    // Password submission
    if (submitPasswordBtn) {
        submitPasswordBtn.addEventListener('click', handlePasswordSubmit);
    }

    // Cancel password entry
    if (cancelPasswordBtn) {
        cancelPasswordBtn.addEventListener('click', hidePasswordModal);
    }

    // Enter key support for password input
    if (passwordInput) {
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handlePasswordSubmit();
            }
        });
    }

    // Close modal when clicking outside
    if (passwordModal) {
        passwordModal.addEventListener('click', function(e) {
            if (e.target === passwordModal) {
                hidePasswordModal();
            }
        });
    }
}

function showPasswordModal() {
    if (passwordModal) {
        passwordModal.style.display = 'block';
        passwordInput.focus();
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function hidePasswordModal() {
    if (passwordModal) {
        passwordModal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}

function handlePasswordSubmit() {
    const enteredPassword = passwordInput.value.trim();
    
    if (enteredPassword === CORRECT_PASSWORD) {
        // Store access permission
        localStorage.setItem(PASSWORD_STORAGE_KEY, 'true');
        hidePasswordModal();
        showSuccessMessage('Access granted! Welcome to Kirsten\'s portfolio.');
    } else {
        showErrorMessage('Incorrect password. Please try again.');
        passwordInput.value = '';
        passwordInput.focus();
    }
}

// Navigation Functions
function initializeNavigation() {
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', toggleMobileMenu);
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
}

// Contact Form Functions
function initializeContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const formObject = {};
    
    // Convert FormData to object
    for (let [key, value] of formData.entries()) {
        formObject[key] = value;
    }
    
    // Simulate form submission
    showSuccessMessage('Thank you for your message! Kirsten will get back to you soon.');
    contactForm.reset();
    
    // In a real application, you would send the data to a server
    console.log('Form submitted:', formObject);
}

// Smooth Scrolling Functions
function initializeSmoothScrolling() {
    // Add smooth scrolling to all anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animation Functions
function initializeAnimations() {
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
    const animatedElements = document.querySelectorAll('.highlight-card, .project-card, .program-card, .research-project, .sidebar-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Utility Functions
function showSuccessMessage(message) {
    showMessage(message, 'success');
}

function showErrorMessage(message) {
    showMessage(message, 'error');
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.message-toast');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `message-toast message-${type}`;
    messageEl.textContent = message;
    
    // Style the message
    messageEl.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        color: white;
        font-weight: 600;
        z-index: 3000;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    if (type === 'success') {
        messageEl.style.backgroundColor = '#4caf50';
    } else {
        messageEl.style.backgroundColor = '#f44336';
    }
    
    // Add to page
    document.body.appendChild(messageEl);
    
    // Animate in
    setTimeout(() => {
        messageEl.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        messageEl.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 300);
    }, 5000);
}

// PDF Link Handler
function initializePdfLinks() {
    const pdfLinks = document.querySelectorAll('.pdf-link');
    pdfLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showMessage('PDF download would start here. In a real implementation, this would link to actual PDF files.', 'info');
        });
    });
}

// Initialize PDF links when DOM is ready
document.addEventListener('DOMContentLoaded', initializePdfLinks);

// Keyboard Navigation Support
document.addEventListener('keydown', function(e) {
    // Escape key closes modals
    if (e.key === 'Escape') {
        if (passwordModal && passwordModal.style.display === 'block') {
            hidePasswordModal();
        }
        closeMobileMenu();
    }
});

// Page Load Performance
window.addEventListener('load', function() {
    // Add loaded class to body for any load-specific styling
    document.body.classList.add('loaded');
    
    // Preload critical images
    const criticalImages = document.querySelectorAll('img[data-preload]');
    criticalImages.forEach(img => {
        const imageUrl = img.getAttribute('data-preload');
        if (imageUrl) {
            const preloadImg = new Image();
            preloadImg.src = imageUrl;
        }
    });
});

// Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // In production, you might want to send errors to a logging service
});

// Service Worker Registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment when you have a service worker file
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}
