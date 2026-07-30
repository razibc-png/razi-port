/* ==========================================================================
   Muhammed Razi - Premium Frontend Developer Portfolio
   Vanilla JavaScript Controller (Particles, Animations, Interactivity & Controls)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. Preloader Dismissal
       -------------------------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
            }, 600);
        });
        // Fallback dismissal
        setTimeout(() => {
            if (!preloader.classList.contains('fade-out')) {
                preloader.classList.add('fade-out');
            }
        }, 2000);
    }

    /* --------------------------------------------------------------------------
       2. Scroll Progress Bar
       -------------------------------------------------------------------------- */
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (progressBar) {
            progressBar.style.width = `${scrollPercent}%`;
        }
    });

    /* --------------------------------------------------------------------------
       3. Custom Mouse Cursor Glow
       -------------------------------------------------------------------------- */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorGlow = document.getElementById('cursor-glow');

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    if (cursorDot && cursorGlow && window.innerWidth > 768) {
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        // Smooth Lerp animation for outer aura glow
        function animateCursor() {
            glowX += (mouseX - glowX) * 0.15;
            glowY += (mouseY - glowY) * 0.15;

            cursorGlow.style.left = `${glowX}px`;
            cursorGlow.style.top = `${glowY}px`;

            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Expand cursor on hover over interactive elements
        const interactiveSelectors = 'a, button, input, textarea, .glass-card, .social-icon, .hamburger-btn';
        document.querySelectorAll(interactiveSelectors).forEach((el) => {
            el.addEventListener('mouseenter', () => {
                cursorGlow.style.width = '60px';
                cursorGlow.style.height = '60px';
                cursorGlow.style.backgroundColor = 'rgba(250, 204, 21, 0.2)';
            });
            el.addEventListener('mouseleave', () => {
                cursorGlow.style.width = '40px';
                cursorGlow.style.height = '40px';
                cursorGlow.style.backgroundColor = 'rgba(250, 204, 21, 0.08)';
            });
        });
    } else if (cursorDot && cursorGlow) {
        cursorDot.style.display = 'none';
        cursorGlow.style.display = 'none';
    }

    /* --------------------------------------------------------------------------
       4. HTML5 Canvas Particles Background System
       -------------------------------------------------------------------------- */
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        let particles = [];
        const particleCount = Math.min(Math.floor(width / 15), 85);

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.6;
                this.vy = (Math.random() - 0.5) * 0.6;
                this.radius = Math.random() * 2 + 1;
                this.isRed = Math.random() > 0.65;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.isRed ? 'rgba(250, 204, 21, 0.6)' : 'rgba(255, 255, 255, 0.3)';
                ctx.shadowBlur = this.isRed ? 10 : 0;
                ctx.shadowColor = 'rgba(250, 204, 21, 0.8)';
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }
        initParticles();

        function connectParticles() {
            const maxDistance = 130;
            for (let a = 0; a < particles.length; a++) {
                for (let b = a + 1; b < particles.length; b++) {
                    const dx = particles[a].x - particles[b].x;
                    const dy = particles[a].y - particles[b].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < maxDistance) {
                        const opacity = 1 - dist / maxDistance;
                        ctx.strokeStyle = particles[a].isRed || particles[b].isRed 
                            ? `rgba(250, 204, 21, ${opacity * 0.25})`
                            : `rgba(255, 255, 255, ${opacity * 0.08})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function renderCanvas() {
            ctx.clearRect(0, 0, width, height);

            particles.forEach((p) => {
                p.update();
                p.draw();
            });

            connectParticles();
            requestAnimationFrame(renderCanvas);
        }
        renderCanvas();

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        });
    }

    /* --------------------------------------------------------------------------
       5. Sticky Header & Active Menu Highlight
       -------------------------------------------------------------------------- */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }

        // Active Section Highlight
        let currentSectionId = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    /* --------------------------------------------------------------------------
       6. Mobile Hamburger Drawer Menu
       -------------------------------------------------------------------------- */
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu on link click
        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!header.contains(e.target) && navMenu.classList.contains('active')) {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    /* --------------------------------------------------------------------------
       7. Hero Section Typing Effect
       -------------------------------------------------------------------------- */
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const words = [
            'Frontend Developer',
            'UI/UX Specialist',
            'Web Designer',
            'SASS Architect',
            'JavaScript Engineer'
        ];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typingSpeed = 100;
        const deletingSpeed = 50;
        const pauseTime = 2000;

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            let delta = isDeleting ? deletingSpeed : typingSpeed;

            if (!isDeleting && charIndex === currentWord.length) {
                delta = pauseTime;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                delta = 400;
            }

            setTimeout(typeEffect, delta);
        }

        typeEffect();
    }

    /* --------------------------------------------------------------------------
       8. Scroll Reveal Observer & Skill Progress Bars
       -------------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-zoom-in');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // If element is a skill card, fill progress bar
                if (entry.target.classList.contains('skill-card')) {
                    const progressBar = entry.target.querySelector('.progress-bar-fill');
                    if (progressBar) {
                        const targetWidth = progressBar.getAttribute('data-width');
                        progressBar.style.width = targetWidth;
                    }
                }

                // If element contains counters, trigger counter animation
                const counters = entry.target.querySelectorAll('.counter');
                counters.forEach((counter) => {
                    if (!counter.classList.contains('counted')) {
                        animateCounter(counter);
                    }
                });

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach((el) => revealObserver.observe(el));

    /* --------------------------------------------------------------------------
       9. Counter Animation
       -------------------------------------------------------------------------- */
    function animateCounter(counterElement) {
        counterElement.classList.add('counted');
        const target = parseInt(counterElement.getAttribute('data-target'), 10) || 0;
        const duration = 2000; // ms
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);

            // Ease out quad
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            const currentVal = Math.floor(easeProgress * target);

            counterElement.textContent = currentVal;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counterElement.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);
    }

    /* --------------------------------------------------------------------------
       10. Ripple Button Effect
       -------------------------------------------------------------------------- */
    const rippleButtons = document.querySelectorAll('.ripple-btn');
    rippleButtons.forEach((button) => {
        button.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    /* --------------------------------------------------------------------------
       11. Contact Form Submission & Toast Feedback
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formToast = document.getElementById('form-toast');

    if (contactForm && formToast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name')?.value.trim();
            const email = document.getElementById('email')?.value.trim();
            const message = document.getElementById('message')?.value.trim();

            if (!name || !email || !message) {
                formToast.className = 'form-toast error';
                formToast.textContent = 'Please fill out all required fields!';
                return;
            }

            // Simulate form dispatching
            const submitBtn = contactForm.querySelector('#submit-btn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
            }

            setTimeout(() => {
                formToast.className = 'form-toast success';
                formToast.textContent = 'Thank you, your message has been sent successfully!';
                contactForm.reset();

                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
                }

                setTimeout(() => {
                    formToast.style.display = 'none';
                }, 5000);
            }, 1200);
        });
    }

});

