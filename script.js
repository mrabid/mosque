// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');

function handleNavScroll() {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}
window.addEventListener('scroll', handleNavScroll);
handleNavScroll();

// ===== MOBILE MENU =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

mobileMenuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('hidden', !menuOpen);
    mobileMenuBtn.innerHTML = menuOpen
        ? '<i class="fas fa-xmark"></i>'
        : '<i class="fas fa-bars"></i>';
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = navbar.offsetHeight + 10;
            const pos = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: pos, behavior: 'smooth' });
        }
    });
});

// ===== LIGHTBOX GALLERY =====
const galleryImages = [
    'images/1.jpg',
    'images/2.jpg',
    'images/3.jpg',
    'images/4.jpg',
    'images/5.jpg'
];
let currentImageIndex = 0;
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

function openLightbox(index) {
    currentImageIndex = index;
    lightboxImg.src = galleryImages[index];
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
    if (e && e.target !== lightbox && e.target !== lightboxImg) return;
    if (!e || e.target === lightbox) {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
    }
}

function nextImage(e) {
    if (e) e.stopPropagation();
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
}

function prevImage(e) {
    if (e) e.stopPropagation();
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
}

document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
    }
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

// ===== DONATION TABS =====
const tabs = document.querySelectorAll('.donate-tab');
const panels = document.querySelectorAll('.donate-panel');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`panel-${target}`).classList.add('active');
    });
});

// ===== COPY TO CLIPBOARD =====
function copyNumber(elementId) {
    const el = document.getElementById(elementId);
    const text = el.textContent.trim();
    if (text === 'শীঘ্রই আসছে') {
        showToast('নম্বর এখনো যোগ করা হয়নি');
        return;
    }
    navigator.clipboard.writeText(text).then(() => {
        showToast('কপি হয়েছে!');
    }).catch(() => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try {
            document.execCommand('copy');
            showToast('কপি হয়েছে!');
        } catch (_) {
            showToast('কপি করতে সমস্যা হয়েছে');
        }
        selection.removeAllRanges();
    });
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    toastMsg.textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
        toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2500);
}

// ===== FUND FILTER BUTTONS =====
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterTransactions(btn.dataset.filter);
    });
});

function filterTransactions(type) {
    const rows = document.querySelectorAll('#transactionTable tr[data-type]');
    rows.forEach(row => {
        if (type === 'all' || row.dataset.type === type) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// ===== SCROLL REVEAL ANIMATION =====
function revealOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            el.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== NUMBER COUNTER ANIMATION =====
function toBengaliNum(num) {
    const bengali = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
    return String(num).replace(/\d/g, d => bengali[d]);
}

function formatBDT(num) {
    const str = String(num);
    let result = '';
    let count = 0;
    for (let i = str.length - 1; i >= 0; i--) {
        count++;
        result = str[i] + result;
        if (i > 0) {
            if (count === 3 && str.length > 3) { result = ',' + result; }
            else if (count > 3 && (count - 3) % 2 === 0) { result = ',' + result; }
        }
    }
    return result;
}

function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const rect = counter.getBoundingClientRect();
        if (rect.top > window.innerHeight || counter.dataset.animated) return;
        counter.dataset.animated = 'true';
        const target = parseInt(counter.dataset.count);
        const prefix = counter.dataset.prefix || '';
        const suffix = counter.dataset.suffix || '';
        const duration = 1500;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            const formatted = prefix === '৳'
                ? '৳' + toBengaliNum(formatBDT(current))
                : toBengaliNum(current) + suffix;
            counter.textContent = formatted;
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}
window.addEventListener('scroll', animateCounters);
window.addEventListener('load', animateCounters);

// ===== PROGRESS BAR ANIMATION =====
function animateProgressBar() {
    const bar = document.getElementById('progressBar');
    const label = document.getElementById('progressPercent');
    if (!bar || bar.dataset.animated) return;
    const rect = bar.parentElement.getBoundingClientRect();
    if (rect.top > window.innerHeight) return;
    bar.dataset.animated = 'true';

    const targetPercent = 0; // Update this as project progresses
    bar.style.width = targetPercent + '%';
    label.textContent = toBengaliNum(targetPercent) + '%';
}
window.addEventListener('scroll', animateProgressBar);
window.addEventListener('load', animateProgressBar);

// ===== TOUCH SWIPE FOR LIGHTBOX =====
let touchStartX = 0;
lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
lightbox.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 50) {
        if (diff > 0) prevImage();
        else nextImage();
    }
}, { passive: true });
