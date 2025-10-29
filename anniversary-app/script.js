// ===================================
// ANNIVERSARY CELEBRATION APP - CLEANED & ENHANCED
// Features: countdown (future/past), particles, floating hearts,
// confetti, music toggle, lightbox gallery, ripple, notifications,
// scroll animations, parallax, and helpers.
// ===================================

const CONFIG = {
    // Tanggal anniversary ke-1 tahun (30 Oktober 2025, pukul 00:00)
    ANNIVERSARY_DATE: new Date('2025-10-30T00:00:00').getTime(),
    // Tanggal mulai hubungan (30 Oktober 2024, pukul 00:00)
    RELATIONSHIP_START: new Date('2024-10-30T00:00:00').getTime(),
    PARTICLES_COUNT: 50,
    HEART_INTERVAL_MS: 700,
    CONFETTI_PIECES: 50
};


// -----------------------------
// UTIL
// -----------------------------
const qs = s => document.querySelector(s);
const qsa = s => Array.from(document.querySelectorAll(s));
const createEl = (tag, props = {}) => {
    const el = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else el.setAttribute(k, v);
    });
    return el;
};

// -----------------------------
// INIT
// -----------------------------
document.addEventListener('DOMContentLoaded', () => {
    injectKeyframes();
    initializeApp();
    startAnimations();
    setupEventListeners();
    console.log('💖 Anniversary App Initialized!');
});

function initializeApp() {
    updateCountdown();
    updateAnniversaryInfo();
    createFloatingHearts();
    createParticleHoverEffects();
    setCurrentDate();
    animateOnScroll();
    setupLightbox();
    handleMobileOptimization();
    initializeHeroVideo();
    initializeBackgroundMusic();

    // update every second
    setInterval(updateCountdown, 1000);
}

// -----------------------------
// COUNTDOWN (handles future or past)
// -----------------------------
function updateCountdown() {
    const now = Date.now();
    const target = CONFIG.ANNIVERSARY_DATE;
    const distance = target - now; // positive => future (countdown), negative => past
    const absDist = Math.abs(distance);

    const days = Math.floor(absDist / (1000 * 60 * 60 * 24));
    const hours = Math.floor((absDist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((absDist % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((absDist % (1000 * 60)) / 1000);

    updateCountdownDigit('days', days);
    updateCountdownDigit('hours', hours);
    updateCountdownDigit('minutes', minutes);
    updateCountdownDigit('seconds', seconds);

    // update small label and CTA text logic
    const anniversaryTextEl = qs('.anniversary-date') || qs('#anniversaryDate');
    if (anniversaryTextEl) {
        if (distance > 0) {
            anniversaryTextEl.textContent = `Hitung mundur ke hari jadi kita — sebentar lagi!`;
        } else {
            anniversaryTextEl.textContent = `Sudah ${days} hari sejak hari jadi kita.`;
        }
    }
}

function updateCountdownDigit(elementId, value) {
    const el = document.getElementById(elementId);
    if (!el) return;
    const formatted = String(value).padStart(2, '0');

    if (el.textContent !== formatted) {
        el.classList.add('flip-animation');
        el.textContent = formatted;
        setTimeout(() => el.classList.remove('flip-animation'), 350);
    }
}

// -----------------------------
// ANNIVERSARY INFO & FOOTER DATE
// -----------------------------
function updateAnniversaryInfo() {
    const anniversaryDate = new Date(CONFIG.ANNIVERSARY_DATE);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = anniversaryDate.toLocaleDateString('id-ID', options);
    const el = document.getElementById('anniversaryDate');
    if (el) el.textContent = dateString;

    const daysTogether = calculateDaysTogether();
    const daysEl = document.getElementById('days-together');
    if (daysEl) daysEl.textContent = `${formatNumber(daysTogether)} hari bersama 💕`;

    const loveMeter = document.getElementById('loveMeter');
    if (loveMeter) {
        // example: 100% fill; you could compute based on daysTogether if desired
        loveMeter.style.width = '100%';
    }
}

function calculateDaysTogether() {
    const now = Date.now();
    const diff = now - CONFIG.RELATIONSHIP_START;
    const days = Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24));
    return days;
}

function formatNumber(n) {
    return n.toLocaleString('id-ID');
}

function setCurrentDate() {
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = today.toLocaleDateString('id-ID', options);
    const el = document.getElementById('footerDate');
    if (el) el.textContent = dateString;
}

// -----------------------------
// FLOATING HEARTS (DOM + animation via CSS variables)
// -----------------------------
let _heartIntervalId = null;
function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    if (!container) return;

    const hearts = ['❤', '💖', '💕', '❣️', '💗', '💞', '✨', '🌟'];

    const createOne = () => {
        const heart = createEl('div', { class: 'floating-heart' });
        const char = hearts[Math.floor(Math.random() * hearts.length)];
        heart.textContent = char;

        const size = Math.random() * 28 + 14; // px
        const left = Math.random() * 100; // vw
        const duration = Math.random() * 6 + 6; // s

        heart.style.left = `${left}vw`;
        heart.style.fontSize = `${size}px`;
        heart.style.animation = `float-heart ${duration}s linear forwards`;
        heart.style.opacity = '0';

        container.appendChild(heart);

        // cleanup when done
        setTimeout(() => heart.remove(), duration * 1000 + 500);
    };

    // initial burst
    for (let i = 0; i < 6; i++) createOne();

    // interval
    _heartIntervalId = setInterval(createOne, CONFIG.HEART_INTERVAL_MS);
}

// -----------------------------
// PARTICLE EFFECTS ON HOVER (small bursts)
// -----------------------------
function createParticleHoverEffects() {
    const containers = qsa('.reason-card, .gallery-item, .info-card, .timeline-item, .cta-button');
    containers.forEach(c => {
        c.addEventListener('mouseenter', function (e) {
            createParticles(this, e);
        });
    });
}

function createParticles(originEl, event) {
    const rect = originEl.getBoundingClientRect();
    const count = 8;

    for (let i = 0; i < count; i++) {
        const p = createEl('div', { class: 'flying-particle' });
        // random color pastel gradient
        p.style.width = '8px';
        p.style.height = '8px';
        p.style.borderRadius = '50%';
        p.style.position = 'fixed';
        p.style.left = `${rect.left + rect.width / 2}px`;
        p.style.top = `${rect.top + rect.height / 2}px`;
        p.style.zIndex = 9999;
        p.style.pointerEvents = 'none';
        p.style.background = `linear-gradient(135deg, rgba(255,107,157,1), rgba(192,108,132,1))`;
        p.style.opacity = '1';

        document.body.appendChild(p);

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 3;
        let vx = Math.cos(angle) * speed;
        let vy = Math.sin(angle) * speed;
        let x = rect.left + rect.width / 2;
        let y = rect.top + rect.height / 2;
        let life = 60 + Math.random() * 30; // frames

        function frame() {
            x += vx;
            y += vy;
            vy += 0.15; // gravity
            life--;
            p.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
            p.style.opacity = String(Math.max(0, life / 90));
            if (life > 0) requestAnimationFrame(frame);
            else p.remove();
        }
        requestAnimationFrame(frame);
    }
}

// -----------------------------
// LIGHTBOX / GALLERY
// -----------------------------
function setupLightbox() {
    // create overlay once
    let overlay = qs('.lightbox-overlay');
    if (!overlay) {
        overlay = createEl('div', { class: 'lightbox-overlay' });
        overlay.style.cssText = `
            position: fixed; inset: 0; display: none; align-items:center; justify-content:center;
            background: rgba(0,0,0,0.75); z-index: 2000; padding: 20px;
        `;
        document.body.appendChild(overlay);
    }

    overlay.addEventListener('click', () => {
        overlay.style.display = 'none';
        overlay.innerHTML = '';
    });

    qsa('.gallery-item').forEach(item => {
        item.addEventListener('click', function () {
            const img = this.querySelector('img');
            const memory = this.dataset.memory || '';
            if (img && img.dataset.src) {
                // if lazy-loaded
                img.src = img.dataset.src;
            }
            const src = (img && (img.src || img.dataset.src)) || null;
            if (src) {
                const imgEl = createEl('img');
                imgEl.src = src;
                imgEl.style.maxWidth = '90%';
                imgEl.style.maxHeight = '80%';
                imgEl.style.borderRadius = '12px';
                const caption = createEl('div', { text: memory, class: 'lightbox-caption' });
                caption.style.cssText = 'color:white; margin-top:10px; text-align:center;';
                overlay.innerHTML = '';
                overlay.appendChild(imgEl);
                if (memory) overlay.appendChild(caption);
                overlay.style.display = 'flex';
                createConfetti(); // celebrate when opening memory
                showNotification(`${memory || 'Beautiful Memory'}`, 'success');
            } else {
                // fallback: just notify
                createConfetti();
                showNotification(`${memory || 'Beautiful Memory'}`, 'success');
            }
        });
    });
}

// -----------------------------
// REASON CARDS INTERACTION (heart burst on click)
// -----------------------------
function setupReasonCardsInteraction() {
    qsa('.reason-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.add('card-active');
            createHeartBurst(card);
            setTimeout(() => card.classList.remove('card-active'), 600);
        });
    });
}
setupReasonCardsInteraction(); // call once in case DOM ready earlier

// -----------------------------
// RIPPLE EFFECT (buttons & nav)
// -----------------------------
function setupRippleEffect() {
    qsa('.cta-button, .nav-link').forEach(el => {
        el.addEventListener('click', function (e) {
            // allow anchor navigation to proceed after animation
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const ripple = createEl('span', { class: 'ripple' });
            ripple.style.cssText = `
                position:absolute; width:${size}px; height:${size}px; left:${e.clientX - rect.left - size/2}px;
                top:${e.clientY - rect.top - size/2}px; border-radius:50%; pointer-events:none; transform:scale(0);
                background: rgba(255,255,255,0.5); animation: ripple-animation 0.6s ease-out forwards; z-index:2;
            `;
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 700);
        });
    });
}
setupRippleEffect();

// -----------------------------
// CONFETTI
// -----------------------------
function createConfetti() {
    const colors = ['#ff6b9d', '#c06c84', '#ffa07a', '#f8b500', '#ff69b4'];
    for (let i = 0; i < CONFIG.CONFETTI_PIECES; i++) {
        const el = createEl('div', { class: 'confetti-piece' });
        const size = Math.random() * 10 + 6;
        el.style.position = 'fixed';
        el.style.width = `${size}px`;
        el.style.height = `${size * 0.6}px`;
        el.style.left = `${Math.random() * 100}vw`;
        el.style.top = `-20px`;
        el.style.background = colors[Math.floor(Math.random() * colors.length)];
        el.style.opacity = '1';
        el.style.zIndex = 9999;
        el.style.borderRadius = '3px';
        el.style.transform = `rotate(${Math.random() * 360}deg)`;
        el.style.pointerEvents = 'none';

        document.body.appendChild(el);

        const duration = 2000 + Math.random() * 2000;
        const destX = (Math.random() - 0.5) * 2 * window.innerWidth * 0.5;
        const destY = window.innerHeight + 50 + Math.random() * 200;

        const start = performance.now();
        function frame(t) {
            const elapsed = t - start;
            const progress = Math.min(1, elapsed / duration);
            el.style.top = `${-20 + (destY + 20) * progress}px`;
            el.style.left = `calc(${parseFloat(el.style.left)}px + ${destX * progress}px)`;
            el.style.opacity = String(1 - progress);
            el.style.transform = `rotate(${progress * 720}deg)`;
            if (progress < 1) requestAnimationFrame(frame);
            else el.remove();
        }
        requestAnimationFrame(frame);
    }
}

// -----------------------------
// HEART BURST (around element center)
// -----------------------------
function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const hearts = ['💖', '❤', '💞', '💕', '❣️'];
    const count = 8;
    for (let i = 0; i < count; i++) {
        const h = createEl('div', { class: 'burst-heart', text: hearts[Math.floor(Math.random() * hearts.length)] });
        h.style.position = 'fixed';
        h.style.left = `${rect.left + rect.width / 2}px`;
        h.style.top = `${rect.top + rect.height / 2}px`;
        h.style.zIndex = 9999;
        h.style.pointerEvents = 'none';
        h.style.fontSize = `${12 + Math.random() * 18}px`;
        document.body.appendChild(h);

        const angle = (i / count) * Math.PI * 2;
        const dist = 60 + Math.random() * 80;
        const duration = 700 + Math.random() * 300;
        const start = performance.now();

        function frame(t) {
            const elapsed = t - start;
            const p = Math.min(1, elapsed / duration);
            const x = rect.left + rect.width / 2 + Math.cos(angle) * dist * p;
            const y = rect.top + rect.height / 2 + Math.sin(angle) * dist * p - (p * 30); // slight up
            h.style.left = `${x}px`;
            h.style.top = `${y}px`;
            h.style.opacity = String(1 - p);
            h.style.transform = `translate(-50%,-50%) scale(${1 - 0.5 * p})`;
            if (p < 1) requestAnimationFrame(frame);
            else h.remove();
        }
        requestAnimationFrame(frame);
    }
}

// -----------------------------
// NOTIFICATIONS
// -----------------------------
function showNotification(message, type = 'info') {
    const icons = {
        success: '✅',
        info: '💬',
        warning: '⚠️',
        error: '❌'
    };
    const n = createEl('div', { class: 'app-notification' });
    n.style.cssText = `
        position: fixed; top: 20px; right: 20px; z-index:99999;
        background: white; padding: 12px 16px; border-radius: 10px;
        box-shadow: 0 8px 30px rgba(0,0,0,0.12); display:flex; align-items:center; gap:8px;
        max-width:320px; font-size:14px;
    `;
    const icon = createEl('div', { text: icons[type] || icons.info });
    n.appendChild(icon);
    const msg = createEl('div', { text: message });
    n.appendChild(msg);
    document.body.appendChild(n);

    setTimeout(() => {
        n.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
        n.style.transform = 'translateX(20px)';
        n.style.opacity = '0';
        setTimeout(() => n.remove(), 350);
    }, 2800);
}

// -----------------------------
// SCROLL ANIMATIONS (IntersectionObserver)
// -----------------------------
function animateOnScroll() {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    qsa('.reason-card, .gallery-item, .timeline-item, .info-card, .hero-content, .hero-image')
        .forEach(el => {
            el.style.opacity = 0;
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            el.classList.add('fade-in');
            observer.observe(el);
        });
}

// -----------------------------
// START HERO ANIMATIONS
// -----------------------------
function startAnimations() {
    const heroTitle = qs('.hero-title');
    const heroSubtitle = qs('.hero-subtitle');
    const cta = qs('.cta-button');

    if (heroTitle) heroTitle.style.animation = 'slideInLeft 0.8s ease-out';
    if (heroSubtitle) heroSubtitle.style.animation = 'slideInLeft 0.8s ease-out 0.2s backwards';
    if (cta) cta.style.animation = 'slideInLeft 0.8s ease-out 0.4s backwards';
}

// -----------------------------
// INJECT KEYFRAMES & SMALL CSS
// -----------------------------
function injectKeyframes() {
    const style = createEl('style');
    style.textContent = `
    @keyframes float-heart {
        0% { transform: translateY(0) scale(0.9); opacity: 0; }
        10% { opacity: 1; }
        80% { opacity: 1; }
        100% { transform: translateY(-110vh) scale(1.2); opacity: 0; }
    }
    @keyframes ripple-animation {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(4); opacity: 0; }
    }
    @keyframes flip-animation {
        0% { transform: rotateX(0deg); }
        50% { transform: rotateX(90deg); }
        100% { transform: rotateX(0deg); }
    }
    .flip-animation { animation: flip-animation 0.35s ease-out; display:inline-block; }
    .floating-heart { position: absolute; bottom: -40px; will-change: transform, opacity; }
    .ripple { pointer-events:none; }
    .fade-in.visible { opacity:1 !important; transform: translateY(0) !important; }
    .card-active { transform: scale(1.05) !important; box-shadow: 0 20px 40px rgba(0,0,0,0.12) !important; }
    `;
    document.head.appendChild(style);
}

// -----------------------------
// PARALLAX (light & safe)
// -----------------------------
function setupParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const hero = qs('.hero');
        if (hero) {
            // small parallax translate
            hero.style.transform = `translateY(${scrolled * -0.03}px)`;
        }
        const gallery = qs('.gallery-section');
        if (gallery) {
            gallery.style.transform = `translateY(${scrolled * -0.01}px)`;
        }
    }, { passive: true });
}
setupParallax();

// -----------------------------
// EASTER EGG (click big heart 3x)
// -----------------------------
let clickCount = 0;
qs('.big-heart')?.addEventListener('click', () => {
    clickCount++;
    if (clickCount === 3) {
        createConfetti();
        showNotification('I LOVE YOU! 💖', 'success');
        clickCount = 0;
    }
    setTimeout(() => clickCount = 0, 2000); // reset if slow clicks
});

// -----------------------------
// MOBILE OPTIMIZATION
// -----------------------------
function handleMobileOptimization() {
    if (window.innerWidth < 768) {
        qsa('.gallery-grid').forEach(g => {
            g.style.gridTemplateColumns = 'repeat(auto-fill, minmax(120px, 1fr))';
        });
    }
}
window.addEventListener('resize', handleMobileOptimization);

// -----------------------------
// PERFORMANCE / lazy load images
// -----------------------------
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    }, { rootMargin: '200px 0px' });

    qsa('img[data-src]').forEach(img => imageObserver.observe(img));
}

// -----------------------------
// SIMPLE GALLERY PLACEHOLDER HANDLING
// If user later adds actual <img data-src="..."> inside .gallery-item, the lightbox will use it.
// -----------------------------

// -----------------------------
// HERO VIDEO INITIALIZATION
// -----------------------------
function initializeHeroVideo() {
    const video = qs('.big-heart video');
    if (!video) return;

    // Handle video loading and autoplay
    video.addEventListener('loadeddata', () => {
        console.log('Video loaded successfully');
        
        // Try to play the video
        const playPromise = video.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    console.log('Video autoplay started');
                    // If autoplay works, we can remove muted after a short delay
                    setTimeout(() => {
                        video.muted = false;
                    }, 1000);
                })
                .catch(error => {
                    console.log('Autoplay prevented:', error);
                    // Autoplay was prevented, show controls
                    video.controls = true;
                    
                    // Add click handler to unmute when user interacts
                    video.addEventListener('click', () => {
                        video.muted = false;
                    }, { once: true });
                });
        }
    });

    // Handle video errors
    video.addEventListener('error', (e) => {
        console.error('Video error:', e);
        console.error('Video error details:', video.error);
        
        // Fallback to image if video fails
        const img = createEl('img', {
            src: 'logo.jpg',
            alt: 'Our Logo',
            style: 'width: 100%; height: 100%; object-fit: cover; border-radius: 15px;'
        });
        
        video.parentNode.replaceChild(img, video);
    });

    // Add user interaction handler for unmuting
    document.addEventListener('click', () => {
        if (video.muted) {
            video.muted = false;
        }
    }, { once: true });
}

// -----------------------------
// BACKGROUND MUSIC INITIALIZATION
// -----------------------------
function initializeBackgroundMusic() {
    const audio = qs('#backgroundMusic');
    const musicToggle = qs('#musicToggle');
    const musicIcon = qs('.music-icon');
    
    if (!audio || !musicToggle) return;

    let isPlaying = false;
    let userInteracted = false;

    // Update button appearance
    function updateMusicButton() {
        if (isPlaying) {
            musicToggle.classList.add('playing');
            musicToggle.classList.remove('paused');
            musicIcon.textContent = '🎵';
            musicToggle.title = 'Pause Music';
        } else {
            musicToggle.classList.remove('playing');
            musicToggle.classList.add('paused');
            musicIcon.textContent = '🔇';
            musicToggle.title = 'Play Music';
        }
    }

    // Play music function
    function playMusic() {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    isPlaying = true;
                    updateMusicButton();
                    console.log('Background music started');
                })
                .catch(error => {
                    console.log('Music autoplay prevented:', error);
                    isPlaying = false;
                    updateMusicButton();
                });
        }
    }

    // Pause music function
    function pauseMusic() {
        audio.pause();
        isPlaying = false;
        updateMusicButton();
        console.log('Background music paused');
    }

    // Toggle music function
    function toggleMusic() {
        userInteracted = true;
        if (isPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    }

    // Music toggle button click handler
    musicToggle.addEventListener('click', toggleMusic);

    // Handle audio events
    audio.addEventListener('play', () => {
        isPlaying = true;
        updateMusicButton();
    });

    audio.addEventListener('pause', () => {
        isPlaying = false;
        updateMusicButton();
    });

    audio.addEventListener('ended', () => {
        isPlaying = false;
        updateMusicButton();
    });

    audio.addEventListener('error', (e) => {
        console.error('Audio error:', e);
        console.error('Audio error details:', audio.error);
        isPlaying = false;
        updateMusicButton();
        
        // Show message instead of hiding button
        musicIcon.textContent = '❌';
        musicToggle.title = 'Music file not found. Please upload background-music.mp3';
        musicToggle.style.opacity = '0.5';
        
        // Show notification
        showMusicNotification('File musik tidak ditemukan. Silakan upload file "background-music.mp3" ke folder website.');
    });

    // Try to start music after user interaction
    document.addEventListener('click', () => {
        if (!userInteracted && !isPlaying) {
            console.log('User clicked, trying to start music...');
            playMusic();
        }
    }, { once: true });

    // Initialize button state
    updateMusicButton();

    // Set volume
    audio.volume = 0.5; // 50% volume

    // Function to show music notification
    function showMusicNotification(message) {
        // Create notification element
        const notification = createEl('div', {
            class: 'music-notification',
            text: message,
            style: `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, var(--primary), var(--secondary));
                color: white;
                padding: 15px 20px;
                border-radius: 10px;
                box-shadow: 0 8px 25px rgba(255, 107, 157, 0.4);
                z-index: 1001;
                max-width: 300px;
                font-size: 14px;
                line-height: 1.4;
                animation: slideInRight 0.5s ease;
            `
        });

        document.body.appendChild(notification);

        // Remove notification after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }, 5000);
    }

    // Debug: Check if audio file can be loaded
    audio.addEventListener('loadstart', () => {
        console.log('Audio loading started');
    });

    audio.addEventListener('canplay', () => {
        console.log('Audio can start playing');
    });

    audio.addEventListener('loadedmetadata', () => {
        console.log('Audio metadata loaded, duration:', audio.duration);
    });
}

// -----------------------------
// EXPORT small helper for other scripts
// -----------------------------
window.anniversaryHelpers = {
    createConfetti,
    createHeartBurst,
    calculateMemoryLength: function () {
        const days = calculateDaysTogether();
        const months = Math.floor(days / 30);
        const years = Math.floor(days / 365);
        let result = '';
        if (years > 0) result += years + ' tahun ';
        if (months % 12 > 0) result += (months % 12) + ' bulan ';
        result += (days % 30) + ' hari';
        return result;
    }
};

// update status text after DOM ready
document.addEventListener('DOMContentLoaded', () => {
    const statusElement = document.getElementById('status');
    if (statusElement) {
        statusElement.textContent = 'Bersama ' + window.anniversaryHelpers.calculateMemoryLength() + ' 💕';
    }
});

// ========================================
// ENHANCED FEATURES & INTERACTIONS
// ========================================

// Loading Screen
function initializeLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Hide loading screen after 3 seconds
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 3000);
}

// Theme Toggle
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            const icon = themeToggle.querySelector('.fab-icon');
            icon.textContent = body.classList.contains('dark-theme') ? '☀️' : '🌙';
            
            // Save theme preference
            localStorage.setItem('theme', body.classList.contains('dark-theme') ? 'dark' : 'light');
            
            showNotification('Theme changed! ✨', 'success');
        });
        
        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            body.classList.add('dark-theme');
            themeToggle.querySelector('.fab-icon').textContent = '☀️';
        }
    }
}

// Fullscreen Toggle
function initializeFullscreen() {
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().then(() => {
                    fullscreenBtn.querySelector('.fab-icon').textContent = '⛶';
                    showNotification('Entered fullscreen mode! 🖥️', 'success');
                });
            } else {
                document.exitFullscreen().then(() => {
                    fullscreenBtn.querySelector('.fab-icon').textContent = '⛶';
                    showNotification('Exited fullscreen mode! 📱', 'success');
                });
            }
        });
    }
}

// Share Feature
function initializeShare() {
    const shareBtn = document.getElementById('shareBtn');
    
    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            if (navigator.share) {
                navigator.share({
                    title: 'Our Anniversary Website',
                    text: 'Check out our beautiful love story! 💕',
                    url: window.location.href
                }).then(() => {
                    showNotification('Thanks for sharing our love! 💌', 'success');
                });
            } else {
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(window.location.href).then(() => {
                    showNotification('Link copied to clipboard! 📋', 'success');
                });
            }
        });
    }
}

// Enhanced Notification System
function showNotification(message, type = 'info') {
    const container = document.getElementById('notificationContainer');
    if (!container) return;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    container.appendChild(notification);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Love Quiz System
const loveQuizData = [
    {
        question: "Kapan kita pertama kali bertemu? 💕",
        options: ["Juli 2024", "Agustus 2024", "September 2024", "Oktober 2024"],
        correct: 2
    },
    {
        question: "Apa makanan favorit kita berdua? 🍜",
        options: ["Bakso", "Sushi", "Burger", "Pasta"],
        correct: 0
    },
    {
        question: "Di mana kita pertama kali bertemu atau melihat satu sama lain? 🌟",
        options: ["Kampus", "Darra'", "Lolai", "Rantepao"],
        correct: 0
    },
    {
        question: "Apa warna favorit pasangan kita? 🎨",
        options: ["Biru", "Pink", "Merah", "Ungu"],
        correct: 0
    },
    {
        question: "Berapa lama kita sudah bersama? ⏰",
        options: ["1 tahun", "1.1 tahun", "1.3 tahun", "1.5 tahun"],
        correct: 1
    }
];

let currentQuizQuestion = 0;
let quizScore = 0;

function initializeLoveQuiz() {
    loadQuizQuestion();
}

function loadQuizQuestion() {
    const questionEl = document.getElementById('quizQuestion');
    const optionsEl = document.getElementById('quizOptions');
    const scoreEl = document.getElementById('quizScore');
    
    if (!questionEl || !optionsEl) return;
    
    if (currentQuizQuestion >= loveQuizData.length) {
        questionEl.textContent = `Quiz Complete! Final Score: ${quizScore}/${loveQuizData.length} 🎉`;
        optionsEl.innerHTML = '<button class="interactive-btn" onclick="restartQuiz()">Play Again</button>';
        return;
    }
    
    const question = loveQuizData[currentQuizQuestion];
    questionEl.textContent = question.question;
    
    optionsEl.innerHTML = '';
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        button.textContent = option;
        button.onclick = () => answerQuiz(index);
        optionsEl.appendChild(button);
    });
    
    scoreEl.textContent = quizScore;
}

function answerQuiz(selectedIndex) {
    const question = loveQuizData[currentQuizQuestion];
    const options = document.querySelectorAll('.quiz-option');
    
    options.forEach((option, index) => {
        if (index === question.correct) {
            option.classList.add('correct');
        } else if (index === selectedIndex && index !== question.correct) {
            option.classList.add('wrong');
        }
        option.disabled = true;
    });
    
    if (selectedIndex === question.correct) {
        quizScore++;
        showNotification('Correct! You know us well! 💕', 'success');
    } else {
        showNotification('Oops! Better luck next time! 💔', 'error');
    }
    
    setTimeout(() => {
        currentQuizQuestion++;
        loadQuizQuestion();
    }, 2000);
}

function restartQuiz() {
    currentQuizQuestion = 0;
    quizScore = 0;
    loadQuizQuestion();
}

// Love Calculator
function calculateLove() {
    const percentageEl = document.getElementById('lovePercentage');
    const percentages = [98, 99, 100, 97, 96, 100, 99, 98];
    const randomPercentage = percentages[Math.floor(Math.random() * percentages.length)];
    
    // Animate the percentage
    let current = 0;
    const interval = setInterval(() => {
        current += 2;
        percentageEl.textContent = current + '%';
        
        if (current >= randomPercentage) {
            clearInterval(interval);
            percentageEl.textContent = randomPercentage + '%';
            
            if (randomPercentage >= 98) {
                showNotification('Perfect match! You two are soulmates! 💕', 'success');
                createHeartBurst();
            }
        }
    }, 50);
}

// Memory Game
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;

function startMemoryGame() {
    const gameGrid = document.getElementById('gameGrid');
    const symbols = ['💕', '💖', '💗', '💝', '🌹', '⭐', '✨', '💫'];
    const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    
    gameGrid.innerHTML = '';
    memoryCards = [];
    flippedCards = [];
    matchedPairs = 0;
    
    cards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.symbol = symbol;
        card.dataset.index = index;
        card.onclick = () => flipCard(card);
        gameGrid.appendChild(card);
        memoryCards.push(card);
    });
    
    showNotification('Memory game started! Find the matching pairs! 🧠', 'success');
}

function flipCard(card) {
    if (flippedCards.length >= 2 || card.classList.contains('flipped')) return;
    
    card.classList.add('flipped');
    card.textContent = card.dataset.symbol;
    flippedCards.push(card);
    
    if (flippedCards.length === 2) {
        setTimeout(checkMatch, 1000);
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.dataset.symbol === card2.dataset.symbol) {
        matchedPairs++;
        showNotification('Match found! 🎉', 'success');
        
        if (matchedPairs === 8) {
            showNotification('Congratulations! You won the memory game! 🏆', 'success');
            createConfetti();
        }
    } else {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        card1.textContent = '';
        card2.textContent = '';
    }
    
    flippedCards = [];
}

// Wish Maker
function makeWish() {
    const wishText = document.getElementById('wishText');
    const wish = wishText.value.trim();
    
    if (!wish) {
        showNotification('Please write a wish first! ✨', 'error');
        return;
    }
    
    // Save wish to localStorage
    const wishes = JSON.parse(localStorage.getItem('loveWishes') || '[]');
    wishes.push({
        text: wish,
        date: new Date().toLocaleDateString(),
        id: Date.now()
    });
    localStorage.setItem('loveWishes', JSON.stringify(wishes));
    
    wishText.value = '';
    showNotification('Your wish has been sent to the universe! 🌟', 'success');
    createHeartBurst();
    
    // Create floating wish
    createFloatingWish(wish);
}

function createFloatingWish(wishText) {
    const wish = document.createElement('div');
    wish.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 1000;
        animation: wishFloat 4s ease-out forwards;
        max-width: 300px;
        text-align: center;
        box-shadow: 0 8px 25px rgba(240, 147, 251, 0.4);
    `;
    wish.textContent = `"${wishText}"`;
    
    document.body.appendChild(wish);
    
    setTimeout(() => {
        if (wish.parentNode) {
            wish.parentNode.removeChild(wish);
        }
    }, 4000);
}

// Enhanced Stats Update
function updateTotalDays() {
    const totalDaysEl = document.getElementById('totalDays');
    if (totalDaysEl) {
        const days = calculateDaysTogether();
        totalDaysEl.textContent = days;
    }
}

// Initialize all enhanced features
document.addEventListener('DOMContentLoaded', () => {
    initializeLoadingScreen();
    initializeThemeToggle();
    initializeFullscreen();
    initializeShare();
    initializeLoveQuiz();
    updateTotalDays();
    
    // Add CSS animations for floating wishes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes wishFloat {
            0% {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            100% {
                opacity: 0;
                transform: translateX(-50%) translateY(-200px) scale(0.8);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Start floating messages animation
    setTimeout(() => {
        const messages = document.querySelectorAll('.love-message');
        messages.forEach((message, index) => {
            message.style.animationDelay = (index * 2) + 's';
        });
    }, 1000);
});
