/* ============================================================
   ATC CONSTRUCTION — GALLERY.JS
   Modern Image Gallery with Lightbox, Filters & Keyboard Nav
   Drop this script AFTER your main script.js
   ============================================================ */

(function () {
    'use strict';

    /* ----------------------------------------------------------
       1. PROJECT DATA
       ----------------------------------------------------------
       To add more images:
       - Add a new object to the PROJECTS array below
       - Set "image" to the path in images/projects/
       - The "fallback" URL loads if the file is missing (placeholder)
       - "category" must match a filter-btn data-filter value
    ---------------------------------------------------------- */
    const PROJECTS = [
        /* ---- FLOOR TILES ---- */
        {
            id: 1,
            title: 'Large Format Vitrified Floor',
            desc: '800×800 vitrified tiles installed in a residential hall — perfect alignment and mirror finish throughout.',
            category: 'floor',
            label: 'Floor Tiles',
            image: 'images/projects/floor-1.jpg',
            fallback: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
        },
        {
            id: 2,
            title: 'Wooden-Finish Bedroom Floor',
            desc: 'Old mosaic replaced with warm-toned wood-effect vitrified tiles — seamless look across the entire room.',
            category: 'floor',
            label: 'Floor Tiles',
            image: 'images/projects/floor-2.jpg',
            fallback: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80'
        },
        {
            id: 3,
            title: 'Chequered Pattern Hallway',
            desc: 'Classic black and white chequered tiles for a stylish entrance hallway — timeless and durable.',
            category: 'floor',
            label: 'Floor Tiles',
            image: 'images/projects/floor-3.jpg',
            fallback: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
        },
        {
            id: 4,
            title: 'Outdoor Terrace Tiles',
            desc: 'Anti-skid outdoor tiles laid on a rooftop terrace — weather-resistant and low maintenance.',
            category: 'floor',
            label: 'Floor Tiles',
            image: 'images/projects/floor-4.jpg',
            fallback: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=800&q=80'
        },

        /* ---- BATHROOM ---- */
        {
            id: 5,
            title: 'Complete Bathroom Renovation',
            desc: 'Full bathroom makeover — anti-skid floor tiles, wall cladding, and waterproof grouting throughout.',
            category: 'bathroom',
            label: 'Bathroom',
            image: 'images/projects/bathroom-1.jpg',
            fallback: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80'
        },
        {
            id: 6,
            title: 'Master Bathroom Tiles',
            desc: 'Textured stone-look tiles for bathroom walls paired with dark slip-resistant floor tiles.',
            category: 'bathroom',
            label: 'Bathroom',
            image: 'images/projects/bathroom-2.jpg',
            fallback: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80'
        },
        {
            id: 7,
            title: 'Luxury Spa-Style Bathroom',
            desc: 'Large-format marble-effect wall tiles with frameless shower enclosure — spa finish at home.',
            category: 'bathroom',
            label: 'Bathroom',
            image: 'images/projects/bathroom-3.jpg',
            fallback: 'https://images.unsplash.com/photo-1620626011761-996317702782?w=800&q=80'
        },
        {
            id: 8,
            title: 'Compact Bathroom Makeover',
            desc: 'Smart use of vertical tiles to make a small bathroom feel taller and brighter.',
            category: 'bathroom',
            label: 'Bathroom',
            image: 'images/projects/bathroom-4.jpg',
            fallback: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?w=800&q=80'
        },

        /* ---- KITCHEN ---- */
        {
            id: 9,
            title: 'Modular Kitchen Subway Tiles',
            desc: 'Designer subway tiles for kitchen dado with high-gloss finish and seamless grout lines.',
            category: 'kitchen',
            label: 'Kitchen',
            image: 'images/projects/kitchen-1.jpg',
            fallback: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80'
        },
        {
            id: 10,
            title: 'Hexagon Kitchen Backsplash',
            desc: 'Modern hexagonal mosaic backsplash behind the cooking range — bold, easy-to-clean finish.',
            category: 'kitchen',
            label: 'Kitchen',
            image: 'images/projects/kitchen-2.jpg',
            fallback: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80'
        },
        {
            id: 11,
            title: 'Full Kitchen Tile Package',
            desc: 'End-to-end kitchen tiling — floor, dado and countertop edging in a cohesive stone palette.',
            category: 'kitchen',
            label: 'Kitchen',
            image: 'images/projects/kitchen-3.jpg',
            fallback: 'https://images.unsplash.com/photo-1556909211-36987daf7b4d?w=800&q=80'
        },

        /* ---- MARBLE / GRANITE ---- */
        {
            id: 12,
            title: 'Italian Marble Living Room',
            desc: 'Italian marble flooring with laser-cut inlay borders for a luxury residential living area.',
            category: 'marble',
            label: 'Marble / Granite',
            image: 'images/projects/marble-1.jpg',
            fallback: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80'
        },
        {
            id: 13,
            title: 'Black Galaxy Granite Counter',
            desc: 'Black galaxy granite countertop with polished edges and seamless joints — zero porosity surface.',
            category: 'marble',
            label: 'Marble / Granite',
            image: 'images/projects/granite-1.jpg',
            fallback: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80'
        },
        {
            id: 14,
            title: 'Marble Staircase Cladding',
            desc: 'White Carrara marble stair cladding with contrasting dark nosing — residential duplex project.',
            category: 'marble',
            label: 'Marble / Granite',
            image: 'images/projects/marble-2.jpg',
            fallback: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80'
        },
        {
            id: 15,
            title: 'Onyx Feature Wall',
            desc: 'Backlit onyx stone feature wall in a master bedroom — dramatic effect and natural veining.',
            category: 'marble',
            label: 'Marble / Granite',
            image: 'images/projects/marble-3.jpg',
            fallback: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80'
        },

        /* ---- COMMERCIAL ---- */
        {
            id: 16,
            title: 'Showroom Polished Porcelain',
            desc: '1200×600 polished porcelain tiles for a commercial showroom — seamless look across 4,000 sq.ft.',
            category: 'commercial',
            label: 'Commercial',
            image: 'images/projects/commercial-1.jpg',
            fallback: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'
        },
        {
            id: 17,
            title: 'Corporate Office Lobby',
            desc: 'Diagonal-pattern vitrified tiles for a corporate office entrance lobby — 2,500 sq.ft project.',
            category: 'commercial',
            label: 'Commercial',
            image: 'images/projects/commercial-2.jpg',
            fallback: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80'
        },
        {
            id: 18,
            title: 'Restaurant Floor Tiling',
            desc: 'Heavy-duty non-slip tiles for a busy restaurant floor — food-safe grout and commercial grade.',
            category: 'commercial',
            label: 'Commercial',
            image: 'images/projects/commercial-3.jpg',
            fallback: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80'
        },
        {
            id: 19,
            title: 'Hotel Corridor Tiles',
            desc: 'Continuous-look plank tiles installed in a 180-room hotel corridor — minimal joints, maximum impact.',
            category: 'commercial',
            label: 'Commercial',
            image: 'images/projects/commercial-4.jpg',
            fallback: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80'
        },
        {
            id: 20,
            title: 'Retail Mall Concourse',
            desc: 'Large-format outdoor-grade tiles for a retail mall entrance — high footfall, zero compromise.',
            category: 'commercial',
            label: 'Commercial',
            image: 'images/projects/commercial-5.jpg',
            fallback: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=800&q=80'
        }
    ];

    /* ----------------------------------------------------------
       2. STATE
    ---------------------------------------------------------- */
    let activeFilter   = 'all';
    let filteredList   = [...PROJECTS];
    let lbIndex        = 0;          // current lightbox index
    let lbIsOpen       = false;
    let isListView     = false;
    let touchStartX    = 0;
    let touchStartY    = 0;

    /* ----------------------------------------------------------
       3. DOM REFERENCES
    ---------------------------------------------------------- */
    const workGrid       = document.getElementById('workGrid');
    const filterBtns     = document.querySelectorAll('.filter-btn');

    /* We inject these elements dynamically */
    let lightbox, lbImage, lbPrev, lbNext, lbClose, lbSpinner,
        lbCaptionTitle, lbCaptionTag, lbCaptionDesc,
        lbCounter, lbThumbsWrap, resultsBar, resultsCount;

    /* ----------------------------------------------------------
       4. BOOTSTRAP
    ---------------------------------------------------------- */
    function init() {
        if (!workGrid) return; // bail if no grid on page

        buildResultsBar();
        buildLightbox();
        attachFilterListeners();
        renderGallery('all');
    }

    /* ----------------------------------------------------------
       5. RESULTS BAR (count + view toggle)
    ---------------------------------------------------------- */
    function buildResultsBar() {
        resultsBar = document.createElement('div');
        resultsBar.className = 'gallery-results-bar';
        resultsBar.innerHTML = `
            <span class="gallery-results-count">
                Showing <strong id="galleryCount">${PROJECTS.length}</strong> projects
            </span>
            <div class="gallery-view-toggle" title="Toggle view">
                <button class="view-btn active" id="gridViewBtn" aria-label="Grid view">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="0" y="0" width="7" height="7" rx="1" fill="currentColor"/>
                        <rect x="9" y="0" width="7" height="7" rx="1" fill="currentColor"/>
                        <rect x="0" y="9" width="7" height="7" rx="1" fill="currentColor"/>
                        <rect x="9" y="9" width="7" height="7" rx="1" fill="currentColor"/>
                    </svg>
                </button>
                <button class="view-btn" id="listViewBtn" aria-label="List view">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="0" y="1" width="16" height="3" rx="1" fill="currentColor"/>
                        <rect x="0" y="7" width="16" height="3" rx="1" fill="currentColor"/>
                        <rect x="0" y="13" width="16" height="3" rx="1" fill="currentColor"/>
                    </svg>
                </button>
            </div>
        `;
        workGrid.parentNode.insertBefore(resultsBar, workGrid);
        resultsCount = document.getElementById('galleryCount');

        document.getElementById('gridViewBtn').addEventListener('click', () => setView(false));
        document.getElementById('listViewBtn').addEventListener('click', () => setView(true));
    }

    function setView(list) {
        isListView = list;
        workGrid.classList.toggle('list-view', list);
        document.getElementById('gridViewBtn').classList.toggle('active', !list);
        document.getElementById('listViewBtn').classList.toggle('active', list);
    }

    /* ----------------------------------------------------------
       6. FILTER BUTTONS — add count badges
    ---------------------------------------------------------- */
    function attachFilterListeners() {
        filterBtns.forEach(btn => {
            const cat = btn.dataset.filter;
            const count = cat === 'all' ? PROJECTS.length :
                PROJECTS.filter(p => p.category === cat).length;

            // Inject count badge
            if (!btn.querySelector('.filter-count')) {
                btn.innerHTML += ` <span class="filter-count">${count}</span>`;
            }

            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderGallery(cat);
            });
        });
    }

    /* ----------------------------------------------------------
       7. RENDER GALLERY
    ---------------------------------------------------------- */
    function renderGallery(filter) {
        activeFilter = filter;
        filteredList = filter === 'all'
            ? [...PROJECTS]
            : PROJECTS.filter(p => p.category === filter);

        // Update results count
        if (resultsCount) resultsCount.textContent = filteredList.length;

        // Fade grid before swap
        workGrid.classList.add('filtering');

        setTimeout(() => {
            workGrid.innerHTML = '';

            if (filteredList.length === 0) {
                workGrid.innerHTML = `
                    <div class="gallery-empty">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" stroke-width="1.5">
                            <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                            <polyline points="21 15 16 10 5 21"/>
                        </svg>
                        <h3>No Projects Found</h3>
                        <p>No projects in this category yet. Check back soon!</p>
                    </div>`;
                workGrid.classList.remove('filtering');
                return;
            }

            filteredList.forEach((project, idx) => {
                const card = createCard(project, idx);
                workGrid.appendChild(card);
            });

            /* Staggered reveal animation */
            requestAnimationFrame(() => {
                const cards = workGrid.querySelectorAll('.project-card');
                cards.forEach((card, i) => {
                    card.style.transitionDelay = `${i * 0.06}s`;
                    setTimeout(() => {
                        card.classList.add('in-view');
                    }, 60 + i * 65);
                });
                workGrid.classList.remove('filtering');
            });
        }, 220);
    }

    /* Build a single card element */
    function createCard(project, idx) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `View ${project.title}`);
        card.dataset.idx = idx;

        card.innerHTML = `
            <div class="project-img">
                <img
                    src="${project.image}"
                    alt="${project.title}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='${project.fallback}'"
                    decoding="async"
                >
                <div class="project-overlay">
                    <div class="overlay-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <circle cx="11" cy="11" r="8"/>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                            <line x1="11" y1="8" x2="11" y2="14"/>
                            <line x1="8" y1="11" x2="14" y2="11"/>
                        </svg>
                    </div>
                </div>
                <span class="project-tag">${project.label}</span>
                <div class="img-number"><span>${idx + 1}</span></div>
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.desc}</p>
            </div>
        `;

        /* Open lightbox on click */
        card.addEventListener('click', () => openLightbox(idx));

        /* Keyboard accessibility: open on Enter/Space */
        card.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(idx);
            }
        });

        return card;
    }

    /* ----------------------------------------------------------
       8. BUILD LIGHTBOX (injected once into DOM)
    ---------------------------------------------------------- */
    function buildLightbox() {
        lightbox = document.createElement('div');
        lightbox.id = 'galleryLightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Image lightbox');

        lightbox.innerHTML = `
            <!-- Click-outside backdrop -->
            <div class="lb-backdrop" id="lbBackdrop"></div>

            <!-- Close button -->
            <button id="lbClose" aria-label="Close lightbox">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>

            <!-- Main container -->
            <div class="lb-container" id="lbContainer">

                <!-- Image area -->
                <div class="lb-img-wrap" id="lbImgWrap">
                    <!-- Prev -->
                    <button class="lb-nav-btn" id="lbPrev" aria-label="Previous image">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <polyline points="15 18 9 12 15 6"/>
                        </svg>
                    </button>

                    <div class="lb-spinner" id="lbSpinner"></div>
                    <img id="lbImage" src="" alt="" draggable="false">

                    <!-- Next -->
                    <button class="lb-nav-btn" id="lbNext" aria-label="Next image">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <polyline points="9 18 15 12 9 6"/>
                        </svg>
                    </button>

                    <!-- Mobile swipe hint -->
                    <span class="lb-swipe-hint">← Swipe to navigate →</span>
                </div>

                <!-- Caption row -->
                <div class="lb-caption">
                    <div class="lb-caption-text">
                        <div>
                            <span class="lb-caption-tag" id="lbTag"></span>
                        </div>
                        <div class="lb-caption-title" id="lbTitle"></div>
                        <div class="lb-caption-desc" id="lbDesc"></div>
                    </div>
                    <div class="lb-counter">
                        <span class="lb-current" id="lbCurrent">1</span>
                        <span>&nbsp;/&nbsp;</span>
                        <span id="lbTotal">1</span>
                    </div>
                </div>

                <!-- Thumbnail strip -->
                <div class="lb-thumbs" id="lbThumbs"></div>

                <!-- Keyboard hint (desktop) -->
                <span class="lb-keyboard-hint">← → arrow keys to navigate &nbsp;·&nbsp; Esc to close</span>
            </div>
        `;

        document.body.appendChild(lightbox);

        /* Grab refs */
        lbImage         = lightbox.querySelector('#lbImage');
        lbPrev          = lightbox.querySelector('#lbPrev');
        lbNext          = lightbox.querySelector('#lbNext');
        lbClose         = lightbox.querySelector('#lbClose');
        lbSpinner       = lightbox.querySelector('#lbSpinner');
        lbCaptionTitle  = lightbox.querySelector('#lbTitle');
        lbCaptionTag    = lightbox.querySelector('#lbTag');
        lbCaptionDesc   = lightbox.querySelector('#lbDesc');
        lbCounter       = lightbox.querySelector('#lbCurrent');
        lbThumbsWrap    = lightbox.querySelector('#lbThumbs');

        /* Events */
        lbClose.addEventListener('click', closeLightbox);
        lightbox.querySelector('#lbBackdrop').addEventListener('click', closeLightbox);
        lbPrev.addEventListener('click', showPrev);
        lbNext.addEventListener('click', showNext);

        /* Keyboard nav */
        document.addEventListener('keydown', onKeyDown);

        /* Touch swipe support */
        lightbox.addEventListener('touchstart', onTouchStart, { passive: true });
        lightbox.addEventListener('touchend', onTouchEnd, { passive: true });
    }

    /* ----------------------------------------------------------
       9. OPEN / CLOSE LIGHTBOX
    ---------------------------------------------------------- */
    function openLightbox(idx) {
        lbIndex = idx;
        lbIsOpen = true;
        buildThumbs();
        loadImage(idx);
        lightbox.classList.add('lb-open');
        document.body.classList.add('lb-open');
        lbClose.focus();
    }

    function closeLightbox() {
        lightbox.classList.remove('lb-open');
        document.body.classList.remove('lb-open');
        lbIsOpen = false;
        /* Reset image state for next open */
        lbImage.classList.remove('lb-img-loaded');
    }

    /* ----------------------------------------------------------
       10. LOAD IMAGE INTO LIGHTBOX
    ---------------------------------------------------------- */
    function loadImage(idx) {
        const project = filteredList[idx];
        if (!project) return;

        /* Show spinner */
        lbSpinner.classList.add('visible');
        lbImage.classList.remove('lb-img-loaded');

        /* Preload */
        const tmp = new Image();
        tmp.onload = () => {
            lbImage.src = tmp.src;
            lbImage.alt = project.title;
            lbSpinner.classList.remove('visible');
            requestAnimationFrame(() => lbImage.classList.add('lb-img-loaded'));
        };
        tmp.onerror = () => {
            tmp.src = project.fallback;
        };
        tmp.src = project.image;

        /* Caption */
        lbCaptionTitle.textContent = project.title;
        lbCaptionTag.textContent   = project.label;
        lbCaptionDesc.textContent  = project.desc;

        /* Counter */
        lbCounter.textContent = idx + 1;
        lightbox.querySelector('#lbTotal').textContent = filteredList.length;

        /* Update active thumbnail */
        updateActiveThumbs(idx);

        /* Preload adjacent images silently */
        preloadAdjacent(idx);
    }

    /* ----------------------------------------------------------
       11. NAVIGATION
    ---------------------------------------------------------- */
    function showNext() {
        lbIndex = (lbIndex + 1) % filteredList.length;
        loadImage(lbIndex);
    }

    function showPrev() {
        lbIndex = (lbIndex - 1 + filteredList.length) % filteredList.length;
        loadImage(lbIndex);
    }

    /* Preload next & previous images for smooth nav */
    function preloadAdjacent(idx) {
        const total = filteredList.length;
        [idx - 1, idx + 1].forEach(i => {
            const p = filteredList[(i + total) % total];
            if (p) {
                const img = new Image();
                img.src = p.image;
            }
        });
    }

    /* ----------------------------------------------------------
       12. THUMBNAIL STRIP
    ---------------------------------------------------------- */
    function buildThumbs() {
        lbThumbsWrap.innerHTML = '';
        filteredList.forEach((project, i) => {
            const thumb = document.createElement('div');
            thumb.className = 'lb-thumb';
            thumb.dataset.idx = i;
            thumb.setAttribute('role', 'button');
            thumb.setAttribute('aria-label', `View ${project.title}`);
            thumb.innerHTML = `<img src="${project.image}" alt="${project.title}"
                onerror="this.src='${project.fallback}'" loading="lazy">`;
            thumb.addEventListener('click', () => {
                lbIndex = i;
                loadImage(i);
            });
            lbThumbsWrap.appendChild(thumb);
        });
    }

    function updateActiveThumbs(idx) {
        lbThumbsWrap.querySelectorAll('.lb-thumb').forEach((t, i) => {
            t.classList.toggle('lb-thumb-active', i === idx);
        });
        /* Scroll active thumb into view */
        const active = lbThumbsWrap.querySelector('.lb-thumb-active');
        if (active) {
            active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    }

    /* ----------------------------------------------------------
       13. KEYBOARD HANDLER
    ---------------------------------------------------------- */
    function onKeyDown(e) {
        if (!lbIsOpen) return;
        switch (e.key) {
            case 'ArrowRight': case 'ArrowDown':
                e.preventDefault(); showNext(); break;
            case 'ArrowLeft': case 'ArrowUp':
                e.preventDefault(); showPrev(); break;
            case 'Escape':
                closeLightbox(); break;
        }
    }

    /* ----------------------------------------------------------
       14. TOUCH SWIPE HANDLER
    ---------------------------------------------------------- */
    function onTouchStart(e) {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
    }

    function onTouchEnd(e) {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        /* Only horizontal swipes wider than 50px and not dominantly vertical */
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (dx < 0) showNext();
            else showPrev();
        }
    }

    /* ----------------------------------------------------------
       15. FIRE IT UP
    ---------------------------------------------------------- */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
