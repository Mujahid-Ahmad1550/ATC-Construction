// ===================================
// ATC CONSTRUCTION — script.js
// Enhanced: Gallery, Quotation Form,
// Scroll Animations + all original JS
// ===================================

// ===================================
// NAVIGATION FUNCTIONALITY
// ===================================
const navbar     = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navMenu    = document.getElementById('navMenu');
const navLinks   = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active link tracking
function setActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
        const top    = section.offsetTop;
        const height = section.offsetHeight;
        const id     = section.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}
window.addEventListener('scroll', setActiveLink);

// ===================================
// SMOOTH SCROLL
// ===================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        }
    });
});

// Also smooth scroll for any internal href="#..." links not in nav
document.querySelectorAll('a[href^="#"]').forEach(a => {
    if (!a.classList.contains('nav-link')) {
        a.addEventListener('click', (e) => {
            const href = a.getAttribute('href');
            if (href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
                }
            }
        });
    }
});

// ===================================
// GENERAL SCROLL ANIMATIONS (existing)
// ===================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

document.querySelectorAll('.service-card, .value-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// ANIMATE-ON-SCROLL for new sections
// ===================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.animate-on-scroll').forEach(el => revealObserver.observe(el));

// Gallery is handled by gallery.js


// ===================================
// QUOTATION FORM VALIDATION
// ===================================
const quoteForm      = document.getElementById('quoteForm');
const quoteSuccess   = document.getElementById('quoteSuccess');
const quoteResetBtn  = document.getElementById('quoteResetBtn');
const quoteSubmitBtn = document.getElementById('quoteSubmitBtn');

// Field definitions for quote form
const qFields = [
    { id: 'qFullName',  errId: 'qNameErr',     validate: v => !v ? 'Full name is required.' : v.length < 2 ? 'Name too short.' : '' },
    { id: 'qPhone',     errId: 'qPhoneErr',    validate: v => {
        if (!v) return 'Phone number is required.';
        const clean = v.replace(/[\s\-\+]/g,'');
        return /^(91)?[6-9]\d{9}$/.test(clean) ? '' : 'Enter a valid 10-digit Indian number.';
    }},
    { id: 'qEmail',     errId: 'qEmailErr',    validate: v => {
        if (!v) return 'Email is required.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address.';
    }},
    { id: 'qWorkType',  errId: 'qWorkErr',     validate: v => !v ? 'Please select type of work.' : '' },
    { id: 'qLocation',  errId: 'qLocationErr', validate: v => !v ? 'Project location is required.' : v.length < 3 ? 'Please be more specific.' : '' },
    { id: 'qMessage',   errId: 'qMsgErr',      validate: v => !v ? 'Please describe your requirements.' : v.length < 15 ? 'Please provide more details (min 15 chars).' : '' },
];

function setQError(fieldId, errId, msg) {
    const el  = document.getElementById(fieldId);
    const err = document.getElementById(errId);
    if (!el) return;
    if (msg) { el.classList.add('qerror');    if (err) err.textContent = msg; }
    else     { el.classList.remove('qerror'); if (err) err.textContent = ''; }
}

// Live blur + input validation
if (quoteForm) {
    qFields.forEach(({ id, errId, validate }) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('blur',  () => setQError(id, errId, validate(el.value.trim())));
        el.addEventListener('input', () => { el.classList.remove('qerror'); const e = document.getElementById(errId); if (e) e.textContent = ''; });
    });

    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let hasErr = false;
        qFields.forEach(({ id, errId, validate }) => {
            const val = (document.getElementById(id) || {}).value || '';
            const msg = validate(val.trim());
            setQError(id, errId, msg);
            if (msg) hasErr = true;
        });
        if (hasErr) {
            const firstErr = quoteForm.querySelector('.qerror');
            if (firstErr) { firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' }); firstErr.focus(); }
            return;
        }
        // Simulate sending
        quoteSubmitBtn.disabled = true;
        quoteSubmitBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 11 16 11"></polyline><path d="M20.49 15a9 9 0 1 1-.18-5.5"></path></svg> Sending...';
        setTimeout(() => {
            quoteForm.style.display = 'none';
            quoteSuccess.classList.add('show');
            quoteSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 800);
    });
}

// Reset quotation form
if (quoteResetBtn) {
    quoteResetBtn.addEventListener('click', () => {
        if (quoteForm) {
            quoteForm.reset();
            quoteForm.style.display = 'block';
        }
        quoteSuccess.classList.remove('show');
        quoteSubmitBtn.disabled = false;
        quoteSubmitBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg> Submit Request';
        qFields.forEach(({ id, errId }) => setQError(id, errId, ''));
        if (quoteForm) quoteForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
}

// ===================================
// CONTACT FORM (existing) — WhatsApp
// ===================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
let   formSubmitted = false;

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (formSubmitted) return;
        formSubmitted = true;
        const name    = document.getElementById('name').value;
        const phone   = document.getElementById('phone').value;
        const message = document.getElementById('message').value;
        const waMsg   = `*New Contact Form Submission*%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Message:* ${message}`;
        contactForm.style.display = 'none';
        formSuccess.classList.add('show');
        setTimeout(() => window.open(`https://wa.me/917972084280?text=${waMsg}`, '_blank'), 500);
        setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'block';
            formSuccess.classList.remove('show');
            formSubmitted = false;
        }, 5000);
    });
}

// ===================================
// MOBILE ACTIONS — hide on scroll down
// ===================================
const mobileActions = document.querySelector('.mobile-actions');
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    if (mobileActions) {
        mobileActions.style.transform = (scrollTop > lastScrollTop && scrollTop > 200) ? 'translateX(100px)' : 'translateX(0)';
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);

// ===================================
// SCROLL INDICATOR
// ===================================
const scrollIndicator = document.querySelector('.scroll-indicator');
window.addEventListener('scroll', () => {
    if (!scrollIndicator) return;
    scrollIndicator.style.opacity = window.scrollY > 100 ? '0' : '1';
    scrollIndicator.style.pointerEvents = window.scrollY > 100 ? 'none' : 'auto';
});

// ===================================
// PARALLAX HERO BACKGROUND
// ===================================
const heroBg = document.querySelector('.hero-background');
window.addEventListener('scroll', () => {
    if (heroBg) heroBg.style.transform = `translateY(${window.pageYOffset * 0.5}px)`;
});

// ===================================
// FORM VALIDATION — Contact (existing)
// ===================================
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('blur',  () => { if (!input.value.trim() && input.required) input.style.borderColor = '#F44336'; });
    input.addEventListener('focus', () => { input.style.borderColor = 'var(--primary-color)'; });
    input.addEventListener('input', () => { input.style.borderColor = ''; });
});

const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g,'');
        if (v.length > 10) v = v.slice(0,10);
        e.target.value = v;
    });
}

// ===================================
// ACCESSIBILITY — Escape closes menu
// ===================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===================================
// SCROLL TO TOP ON PAGE LOAD
// ===================================
if (history.scrollRestoration) history.scrollRestoration = 'manual';
window.addEventListener('beforeunload', () => window.scrollTo(0,0));

// ===================================
// CONSOLE STAMP
// ===================================
console.log('%cATC Construction Website', 'font-size:20px;font-weight:bold;color:#D84315;');
console.log('%cBuilding Excellence, One Tile at a Time', 'font-size:14px;color:#757575;');
console.log('%cContact: +91 79720 84280 | +91 74988 07178', 'font-size:12px;color:#424242;');
