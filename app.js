/* ==========================================================================
   Devansh Bangar Portfolio — Interactive Drive Showcase & UI Logic
   ========================================================================== */

const DRIVE_PORTFOLIO = [
    // --- AI Production Videos (from "Ai videos" subfolder) ---
    {
        id: '1zeBHMgXilM654HJrlDeoCxT_-sh-UdYP',
        title: 'AI Commercial Concept 01',
        category: 'ai',
        categoryLabel: 'AI Production',
        badgeClass: 'badge-cyan',
        description: 'Generative AI video commercial engineered for high thumb-stop rate and paid social ad testing.'
    },
    {
        id: '1K3Lego52Bu-Bg4P-f4I8kgz5oYRzUWhj',
        title: 'AI Brand Story Film 02',
        category: 'ai',
        categoryLabel: 'AI Production',
        badgeClass: 'badge-cyan',
        description: 'AI-directed visual narrative combining prompt-engineered scenes, dynamic pacing, and voiceover alignment.'
    },
    {
        id: '1M4BWXRs9BNq20oplqPTQO8gyPcvTit3X',
        title: 'AI Product Showcase 03',
        category: 'ai',
        categoryLabel: 'AI Production',
        badgeClass: 'badge-cyan',
        description: 'Studio-style AI product commercial built for rapid Meta Ads creative iteration without shoot overhead.'
    },
    {
        id: '1I91sB9lSPCOuX51u20b9tLNZJl9ExwKS',
        title: 'AI Visual Hook Creative 04',
        category: 'ai',
        categoryLabel: 'AI Production',
        badgeClass: 'badge-cyan',
        description: 'Scroll-stopping AI visual sequence tailored for top-of-funnel brand awareness campaigns.'
    },
    {
        id: '1h0t_guw97urF5ztO7GvTsvnKw8AmTXjI',
        title: 'AI Motion Ad Sequence 05',
        category: 'ai',
        categoryLabel: 'AI Production',
        badgeClass: 'badge-cyan',
        description: 'High-retention AI motion production blending generative visuals with performance ad editing.'
    },
    {
        id: '1m6tRy5QEZGGlhpsCWXrbEMt-xERf1kCk',
        title: 'AI Creative Campaign 06',
        category: 'ai',
        categoryLabel: 'AI Production',
        badgeClass: 'badge-cyan',
        description: 'End-to-end AI ideation and visual storytelling asset crafted for digital brand positioning.'
    },
    {
        id: '1LXodZZOud0WRCxgmFrNxHZmy3YClkTGG',
        title: 'AI Concept Spot 07',
        category: 'ai',
        categoryLabel: 'AI Production',
        badgeClass: 'badge-cyan',
        description: 'Next-gen generative video spot showcasing scalable AI production workflows for modern brands.'
    },
    {
        id: '1PYXEOqSe-OMO-2mxiRVhUmz5joyS2DXs',
        title: 'AI Performance Reel 08',
        category: 'ai',
        categoryLabel: 'AI Production',
        badgeClass: 'badge-cyan',
        description: 'Fast-cut AI ad variation optimized for Instagram Reels and Facebook Feed placements.'
    },

    // --- Meta Ads & Performance Reels (from Root Drive Folder) ---
    {
        id: '1Zq_6loNHS1E38er0VgSXkvyFsFbyStpY',
        title: 'Menu Reel — Hospitality Ad',
        category: 'ads',
        categoryLabel: 'Meta Ads & Reels',
        badgeClass: 'badge-blue',
        description: 'Appetite-driving vertical reel engineered for local hospitality reach, saves, and Meta Ads engagement.'
    },
    {
        id: '1yusFe8XJpXoPUBb4j0jOji5i3mxlr29V',
        title: 'Performance Ad Creative 01',
        category: 'ads',
        categoryLabel: 'Meta Ads & Reels',
        badgeClass: 'badge-blue',
        description: 'High-energy promotional edit structured with a 3-second visual hook and conversion-focused pacing.'
    },
    {
        id: '1N6578ZAQUqJRnyjpdxqLCN3dRoMoMViP',
        title: 'Social Growth Reel 02',
        category: 'ads',
        categoryLabel: 'Meta Ads & Reels',
        badgeClass: 'badge-blue',
        description: 'Retention-edited short-form brand video designed for organic discovery and paid amplification.'
    },
    {
        id: '1UIaQe9E5eEUxsZg5TnchHDb2EMoBkK36',
        title: 'Brand Awareness Ad 03',
        category: 'ads',
        categoryLabel: 'Meta Ads & Reels',
        badgeClass: 'badge-blue',
        description: 'Targeted social campaign creative combining crisp typography, motion cuts, and clear brand messaging.'
    },
    {
        id: '1v6rcZczXrgfvEOEdZYDpPtTDeFQ7rLgG',
        title: 'Direct-Response Reel 04',
        category: 'ads',
        categoryLabel: 'Meta Ads & Reels',
        badgeClass: 'badge-blue',
        description: 'Conversion-oriented vertical video crafted for middle-of-funnel retargeting and product highlights.'
    },
    {
        id: '1fK5-xiwPwvyP0KsZQrfejpHJYeaI1nV5',
        title: 'Product Highlight Reel 05',
        category: 'ads',
        categoryLabel: 'Meta Ads & Reels',
        badgeClass: 'badge-blue',
        description: 'Dynamic visual showcase emphasizing product features and emotional appeal for D2C audiences.'
    },
    {
        id: '12jH5BJrbrvw1cCZgpb0OLB5XwMbhiwML',
        title: 'Campaign Story Cut 06',
        category: 'ads',
        categoryLabel: 'Meta Ads & Reels',
        badgeClass: 'badge-blue',
        description: 'Multi-platform social video asset adapted for Reels, Stories, and paid social feeds.'
    },
    {
        id: '1XfDOF0YE7aZOnyz6ebUrXRBJxrAyvmEu',
        title: 'Engagement Ad Edit 07',
        category: 'ads',
        categoryLabel: 'Meta Ads & Reels',
        badgeClass: 'badge-blue',
        description: 'Script-aligned promotional cut built to maximize watch time and click-through performance.'
    },
    {
        id: '1RJsh7vKBSfY4S58Y8ExidT6lYGfzYXKe',
        title: 'Viral Format Brand Reel 08',
        category: 'ads',
        categoryLabel: 'Meta Ads & Reels',
        badgeClass: 'badge-blue',
        description: 'Trend-aware short-form edit designed to elevate brand recall and social proof.'
    },

    // --- Cinematics (from "Cinematics" subfolder) ---
    {
        id: '1MQ6jVbFlhTplTt7fw0T2A7EnB1ETma2d',
        title: 'Cinematic Brand Film 01',
        category: 'cinematics',
        categoryLabel: 'Cinematics',
        badgeClass: 'badge-emerald',
        description: 'Precision video editing and atmospheric color grading crafted for premium brand storytelling.'
    },
    {
        id: '1Ah1LQDzc1vZLA_ZVTC_OIgwkaivU4Sqp',
        title: 'Visual Storytelling Cut 02',
        category: 'cinematics',
        categoryLabel: 'Cinematics',
        badgeClass: 'badge-emerald',
        description: 'Precision frame composition, camera movement, and sound design for luxury spaces and experiences.'
    },
    {
        id: '1u_KLlfvoucGz3pPyDN2FVymfa6Evb992',
        title: 'Cinematic Showcase 03',
        category: 'cinematics',
        categoryLabel: 'Cinematics',
        badgeClass: 'badge-emerald',
        description: 'Full-cycle production handling camera setup, on-set directing, and cinematic post-production.'
    },
    {
        id: '17Kew1whNZr5CycWkKt_KEsGO2oph-2WA',
        title: 'Atmosphere & Lifestyle Film 04',
        category: 'cinematics',
        categoryLabel: 'Cinematics',
        badgeClass: 'badge-emerald',
        description: 'Mood-driven visual piece elevating hospitality and lifestyle brand identity.'
    },
    {
        id: '1tiPmcZssbxXFon5EBzxOvf2RiRaSL15P',
        title: 'Director Cut Reel 05',
        category: 'cinematics',
        categoryLabel: 'Cinematics',
        badgeClass: 'badge-emerald',
        description: 'Signature motion-cut planning and cinematic visual flow from concept to final master.'
    }
];

// Curated featured subset for the default "All Work" view (3 AI + 3 Ads + 3 Cinematics)
const FEATURED_ALL_IDS = new Set([
    '1zeBHMgXilM654HJrlDeoCxT_-sh-UdYP',
    '1K3Lego52Bu-Bg4P-f4I8kgz5oYRzUWhj',
    '1M4BWXRs9BNq20oplqPTQO8gyPcvTit3X',
    '1Zq_6loNHS1E38er0VgSXkvyFsFbyStpY',
    '1yusFe8XJpXoPUBb4j0jOji5i3mxlr29V',
    '1N6578ZAQUqJRnyjpdxqLCN3dRoMoMViP',
    '1MQ6jVbFlhTplTt7fw0T2A7EnB1ETma2d',
    '1Ah1LQDzc1vZLA_ZVTC_OIgwkaivU4Sqp',
    '1u_KLlfvoucGz3pPyDN2FVymfa6Evb992'
]);

let activeFilter = 'all';
let showAllExpanded = false;

const videoGrid = document.getElementById('videoGrid');
const toggleAllBtn = document.getElementById('toggleAllVideosBtn');
const filterButtons = document.querySelectorAll('.filter-btn');

// Modal elements
const videoModal = document.getElementById('videoModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalIframe = document.getElementById('modalIframe');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');

function openVideoModal(fileId, title, categoryLabel, badgeClass = 'badge-cyan') {
    if (!videoModal || !modalIframe) return;
    modalTitle.textContent = title;
    modalCategory.textContent = categoryLabel;
    modalCategory.className = `badge ${badgeClass}`;
    modalIframe.src = `https://drive.google.com/file/d/${fileId}/preview`;
    videoModal.classList.add('open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    if (!videoModal || !modalIframe) return;
    videoModal.classList.remove('open');
    videoModal.setAttribute('aria-hidden', 'true');
    modalIframe.src = '';
    document.body.style.overflow = '';
}

function renderVideos() {
    if (!videoGrid) return;

    let items = DRIVE_PORTFOLIO.filter(item => activeFilter === 'all' || item.category === activeFilter);

    if (activeFilter === 'all' && !showAllExpanded) {
        const featured = items.filter(item => FEATURED_ALL_IDS.has(item.id));
        if (toggleAllBtn) {
            toggleAllBtn.style.display = 'inline-flex';
            toggleAllBtn.innerHTML = `<span>Show All ${items.length} Productions</span><i class="bx bx-chevron-down"></i>`;
        }
        items = featured;
    } else if (activeFilter === 'all' && showAllExpanded) {
        if (toggleAllBtn) {
            toggleAllBtn.style.display = 'inline-flex';
            toggleAllBtn.innerHTML = `<span>Show Featured Only</span><i class="bx bx-chevron-up"></i>`;
        }
    } else {
        if (toggleAllBtn) {
            toggleAllBtn.style.display = 'none';
        }
    }

    videoGrid.innerHTML = items.map(item => `
        <article class="video-card">
            <div class="video-thumb" data-play-id="${item.id}">
                <span class="badge ${item.badgeClass} video-badge-pos">${item.categoryLabel}</span>
                <img
                    src="https://drive.google.com/thumbnail?id=${item.id}&sz=w800"
                    alt="${item.title}"
                    loading="lazy"
                    onerror="this.style.opacity='0'"
                >
                <div class="video-thumb-overlay">
                    <button class="video-play-btn" type="button" aria-label="Play ${item.title}">
                        <i class="bx bx-play"></i>
                    </button>
                </div>
            </div>
            <div class="video-body">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="video-actions">
                    <button class="video-watch-link" type="button" data-play-id="${item.id}">
                        <i class="bx bx-play-circle"></i> Watch Preview
                    </button>
                </div>
            </div>
        </article>
    `).join('');

    // Attach click listeners for preview playback
    videoGrid.querySelectorAll('[data-play-id]').forEach(el => {
        el.addEventListener('click', () => {
            const id = el.getAttribute('data-play-id');
            const found = DRIVE_PORTFOLIO.find(v => v.id === id);
            if (found) {
                openVideoModal(found.id, found.title, found.categoryLabel, found.badgeClass);
            }
        });
    });
}

// Category filter clicks
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        activeFilter = btn.getAttribute('data-filter') || 'all';
        renderVideos();
    });
});

if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
        showAllExpanded = !showAllExpanded;
        renderVideos();
    });
}

// Hero preview card click
const heroPreview = document.querySelector('.studio-preview');
if (heroPreview) {
    heroPreview.addEventListener('click', () => {
        const id = heroPreview.getAttribute('data-video-id');
        const title = heroPreview.getAttribute('data-video-title') || 'Featured Production';
        const category = heroPreview.getAttribute('data-video-category') || 'AI Production';
        openVideoModal(id, title, category, 'badge-cyan');
    });
}

// Modal close listeners
if (modalClose) modalClose.addEventListener('click', closeVideoModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeVideoModal);

// Mobile Drawer
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const mobileDrawer = document.getElementById('mobileDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const mobileLinks = document.querySelectorAll('.mobile-link');

function openDrawer() {
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
}

function closeDrawer() {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

if (menuToggle) menuToggle.addEventListener('click', openDrawer);
if (menuClose) menuClose.addEventListener('click', closeDrawer);
if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
mobileLinks.forEach(link => link.addEventListener('click', closeDrawer));

// Escape key closes modal or drawer
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (videoModal && videoModal.classList.contains('open')) {
            closeVideoModal();
        }
        if (mobileDrawer && mobileDrawer.classList.contains('open')) {
            closeDrawer();
        }
    }
});

// Header scroll styling & active nav link spy
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

window.addEventListener('scroll', () => {
    if (header) {
        header.classList.toggle('scrolled', window.scrollY > 24);
    }

    let currentId = '';
    sections.forEach(sec => {
        const top = sec.offsetTop - 140;
        if (window.scrollY >= top) {
            currentId = sec.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === `#${currentId}`);
    });
}, { passive: true });

// Scroll Reveal Observer
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => observer.observe(el));
} else {
    revealEls.forEach(el => el.classList.add('visible'));
}

// Contact Form -> Opens pre-filled email draft + shows confirmation
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('senderName').value.trim();
        const email = document.getElementById('senderEmail').value.trim();
        const service = document.getElementById('projectType').value;
        const message = document.getElementById('senderMessage').value.trim();

        const subject = encodeURIComponent(`[Portfolio Inquiry] ${service} — ${name}`);
        const body = encodeURIComponent(
            `Hi Devansh,\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nProject Details:\n${message}\n`
        );

        window.location.href = `mailto:devanshbangar2646@gmail.com?subject=${subject}&body=${body}`;

        if (formFeedback) {
            formFeedback.textContent = 'Opening your email client with your project brief pre-filled. You can also reach Devansh directly at +91 7619703803.';
        }
        contactForm.reset();
    });
}

// Initial render
renderVideos();

// ==========================================================================
// Interactive 3D Tray-Tilt Physics (edge under pointer presses down)
// ==========================================================================
function initTrayTilt() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tiltCards = document.querySelectorAll('[data-tray-tilt]');

    tiltCards.forEach(card => {
        const maxTilt = parseFloat(card.getAttribute('data-max-tilt')) || 14;
        const glare = card.querySelector('.tray-glare');

        card.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch') return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Normalized -1 to +1 from center
            const nx = Math.max(-1, Math.min(1, (x / rect.width) * 2 - 1));
            const ny = Math.max(-1, Math.min(1, (y / rect.height) * 2 - 1));

            // Tray-press physics: edge under cursor tilts DOWN into the screen
            const rotateY = (nx * maxTilt).toFixed(2);
            const rotateX = (-ny * maxTilt).toFixed(2);

            card.classList.add('is-tilting');
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(0.992, 0.992, 0.992)`;

            if (glare) {
                const px = ((x / rect.width) * 100).toFixed(1);
                const py = ((y / rect.height) * 100).toFixed(1);
                glare.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(125, 211, 252, 0.24), transparent 60%)`;
            }
        });

        card.addEventListener('pointerleave', () => {
            card.classList.remove('is-tilting');
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // Subtle mouse parallax for floating 3D ambient objects
    const floatObjs = document.querySelectorAll('.float-obj');
    if (floatObjs.length > 0) {
        window.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch') return;
            const mx = (e.clientX / window.innerWidth - 0.5) * 24;
            const my = (e.clientY / window.innerHeight - 0.5) * 24;
            floatObjs.forEach((obj, idx) => {
                const depth = (idx + 1) * 0.45;
                obj.style.marginLeft = `${(-mx * depth).toFixed(1)}px`;
                obj.style.marginTop = `${(-my * depth).toFixed(1)}px`;
            });
        }, { passive: true });
    }
}

initTrayTilt();
