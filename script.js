// NeuralTele Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Demo form handling
    const demoForm = document.getElementById('demo-form');
    const demoResult = document.getElementById('demo-result');
    const generatedPhone = document.getElementById('generated-phone');
    const agentType = document.getElementById('agent-type');
    const callNowBtn = document.getElementById('call-now-btn');

    // Demo phone numbers mapping
    const demoPhones = {
        'general': '+18566991536',
        'retail': '+18566991536',
        'hospitality': '+12136991613',
        'automotive': '+14234072111',
        'healthcare': '+18566991536',
        'finance': '+18566991536',
        'technology': '+18566991536',
        'real-estate': '+18566991536',
        'other': '+18566991536'
    };

    // Business type display names
    const businessTypes = {
        'general': 'General Business Agent',
        'retail': 'Retail & E-commerce Agent',
        'hospitality': 'Hospitality Agent',
        'automotive': 'Automotive Agent',
        'healthcare': 'Healthcare Agent',
        'finance': 'Financial Services Agent',
        'technology': 'Technology Agent',
        'real-estate': 'Real Estate Agent',
        'other': 'Custom Business Agent'
    };

    if (demoForm) {
        demoForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(demoForm);
            const website = formData.get('website');
            const businessType = formData.get('businessType') || 'general';

            // Simulate API call delay
            demoForm.classList.add('loading');

            setTimeout(() => {
                // Generate demo phone based on business type
                const phoneNumber = demoPhones[businessType] || demoPhones['general'];
                const agentName = businessTypes[businessType] || businessTypes['general'];

                // Update result display
                generatedPhone.textContent = phoneNumber;
                agentType.textContent = agentName;

                // Show result and hide form
                demoForm.style.display = 'none';
                demoResult.style.display = 'block';
                demoResult.classList.add('fade-in');

                demoForm.classList.remove('loading');
            }, 1500);
        });
    }

    // Call now button
    if (callNowBtn) {
        callNowBtn.addEventListener('click', function() {
            const phoneNumber = generatedPhone.textContent;
            if (phoneNumber) {
                window.open(`tel:${phoneNumber.replace(/\s+/g, '')}`, '_self');
            }
        });
    }

    // Contact form handling
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // Show loading state
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                alert('Thank you for your message! We\'ll get back to you within 24 hours.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }

        lastScrollY = currentScrollY;
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe all feature cards, pricing cards, and demo cards
    document.querySelectorAll('.feature-card, .pricing-card, .demo-card').forEach(card => {
        observer.observe(card);
    });

    // Pricing card hover effects
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add loading class for smooth transitions
    const style = document.createElement('style');
    style.textContent = `
        .loading {
            opacity: 0.6;
            pointer-events: none;
        }

        .fade-in {
            animation: fadeInUp 0.6s ease-out forwards;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Mobile menu toggle (if needed in future)
    // const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    // const navLinks = document.querySelector('.nav-links');

    // if (mobileMenuToggle && navLinks) {
    //     mobileMenuToggle.addEventListener('click', function() {
    //         navLinks.classList.toggle('active');
    //     });
    // }
});