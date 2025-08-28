// Portfolio Website JavaScript

// DOM Elements
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navigation functionality
function initNavigation() {
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Skill bar animations
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width');
                skillBar.style.width = width + '%';
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => observer.observe(bar));
}

// Code block functionality
function initCodeBlocks() {
    const copyButtons = document.querySelectorAll('.code-copy');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', async () => {
            const codeBlock = button.closest('.code-block');
            const codeContent = codeBlock.querySelector('.code-content');
            
            try {
                await navigator.clipboard.writeText(codeContent.textContent);
                button.textContent = 'Copied!';
                setTimeout(() => {
                    button.textContent = 'Copy';
                }, 2000);
            } catch (err) {
                console.error('Failed to copy text: ', err);
            }
        });
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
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

// Interactive background color changer (for JavaScript demo page)
function initColorChanger() {
    const colorButton = document.getElementById('colorButton');
    const messageElement = document.getElementById('message');
    
    if (colorButton && messageElement) {
        let clickCount = 0;
        const colors = [
            '#1e1e2f', // dark indigo
            '#2c2c3e', // charcoal
            '#3a3a4f', // slate
            '#2a1a2f', // deep purple
            '#1f2a3a', // dark blue
            '#2f2a28'  // muted brown/gray
            ];

        colorButton.addEventListener('click', () => {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.style.background = `linear-gradient(135deg, ${randomColor}20, var(--background-deep))`;
            clickCount++;
            messageElement.textContent = `Background changed! You've clicked ${clickCount} times.`;
            
            // Add animation
            messageElement.style.transform = 'scale(1.1)';
            setTimeout(() => {
                messageElement.style.transform = 'scale(1)';
            }, 200);
        });
    }
}

// Bootstrap component demos
function initBootstrapDemos() {
    // Button click handlers
    const demoButtons = document.querySelectorAll('.demo-button');
    demoButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Create a temporary alert-like effect
            const alert = document.createElement('div');
            alert.className = 'demo-alert';
            alert.textContent = `${button.textContent} clicked!`;
            alert.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--gradient-primary);
                color: var(--primary-foreground);
                padding: 1rem 2rem;
                border-radius: var(--radius);
                box-shadow: var(--glow-primary);
                z-index: 10000;
                animation: slideIn 0.3s ease-out;
            `;
            
            document.body.appendChild(alert);
            
            setTimeout(() => {
                alert.remove();
            }, 3000);
        });
    });
}

// Card hover effects
function initCardEffects() {
    const cards = document.querySelectorAll('.glow-card, .skill-card, .journey-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// Parallax effect for floating elements
function initParallaxEffect() {
    const floatingElements = document.querySelectorAll('.floating');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        floatingElements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    animateSkillBars();
    initCodeBlocks();
    initSmoothScrolling();
    initColorChanger();
    initBootstrapDemos();
    initCardEffects();
    initParallaxEffect();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // Re-animate elements when page becomes visible
        animateSkillBars();
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger skill bar animations after page load
    setTimeout(() => {
        animateSkillBars();
    }, 500);
});

// Export functions for use in other pages
window.PortfolioJS = {
    initNavigation,
    animateSkillBars,
    initCodeBlocks,
    initSmoothScrolling,
    initColorChanger,
    initBootstrapDemos,
    initCardEffects,
    initParallaxEffect
};