// app.js — Rafik Akaba | Assessment B Portfolio
// All JS logic: fetch data.json, render content, Three.js hero, GSAP animations, accordion

// new: wait for DOM to be fully ready before running any logic
document.addEventListener('DOMContentLoaded', () => {

    // ── Dark Mode Toggle ──────────────────────────────────────────────
    // new: dark mode toggle reusing exact Assessment A approach
    const themeBtn = document.getElementById('themeButton');
    if (themeBtn) {
        // new: persist dark mode preference in localStorage
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            themeBtn.textContent = '☀️';
        }
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            themeBtn.textContent = isDark ? '☀️' : '🌘';
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }

    // ── Footer Date ───────────────────────────────────────────────────
    // new: inject current date into footer, same method as Assessment A
    const dateEl = document.getElementById('current-date');
    if (dateEl) {
        const now = new Date();
        dateEl.textContent = now.toLocaleDateString('en-GB', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        });
    }

    // ── Fetch data.json and bootstrap the page ────────────────────────
    // new: all CV content loaded exclusively from data.json via fetch API
    fetch('data.json')
        .then(res => {
            if (!res.ok) throw new Error(`HTTP error ${res.status}`);
            return res.json();
        })
        .then(data => {
            // new: detect which page we are on by checking unique element IDs
            const isIndex = document.getElementById('hero-title');
            const isCV    = document.getElementById('cv-hero-name');

            if (isIndex) renderIndexPage(data);
            if (isCV)    renderCVPage(data);

            // new: initialise scroll-reveal for all .reveal elements after content injected
            initScrollReveal();
        })
        .catch(err => {
            console.error('Failed to load data.json:', err);
            // new: graceful fallback message if fetch fails (e.g. opened via file://)
            const body = document.querySelector('main') || document.body;
            const msg = document.createElement('p');
            msg.style.cssText = 'text-align:center;padding:40px;color:red;font-weight:bold;';
            msg.textContent = '⚠️ Could not load portfolio data. Please run via a local server (e.g. VS Code Live Server).';
            body.prepend(msg);
        });

    // ── Three.js Hero (index.html only) ──────────────────────────────
    // new: Three.js particle field initialised immediately (no data needed)
    const canvas = document.getElementById('hero-canvas');
    if (canvas) initThreeHero(canvas);

    // ── Accordion (cv.html only) ──────────────────────────────────────
    // new: event-delegated accordion for all .section-toggle buttons
    document.querySelectorAll('.section-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const panel = document.getElementById(targetId);
            if (!panel) return;
            // new: toggle hidden class and rotate arrow icon
            panel.classList.toggle('hidden');
            const arrow = btn.querySelector('.arrow');
            if (arrow) arrow.classList.toggle('rotated');
            btn.setAttribute('aria-expanded', !panel.classList.contains('hidden'));
        });
    });

});

// ═══════════════════════════════════════════════════════════
// THREE.JS PARTICLE HERO
// new: immersive mouse-reactive particle field using Three.js r128
// ═══════════════════════════════════════════════════════════
function initThreeHero(canvas) {
    // new: set up Three.js scene, camera, and WebGL renderer
    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 3;

    // new: generate 3000 random particles in a sphere distribution
    const PARTICLE_COUNT = 3000;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors    = new Float32Array(PARTICLE_COUNT * 3);

    // new: Assessment A primary blue colour used for particles
    const baseColor   = new THREE.Color(0x0a4a80);
    const accentColor = new THREE.Color(0xcaeaf5); // --light-blue

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        // new: spread particles in a cube volume around the camera
        positions[i * 3]     = (Math.random() - 0.5) * 10;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

        // new: interpolate colours between primary and light-blue for variety
        const t = Math.random();
        const c = baseColor.clone().lerp(accentColor, t);
        colors[i * 3]     = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

    // new: points material with vertex colours and additive blending for glow
    const material = new THREE.PointsMaterial({
        size:           0.022,
        vertexColors:   true,
        blending:       THREE.AdditiveBlending,
        transparent:    true,
        opacity:        0.85,
        sizeAttenuation: true
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // new: mouse position tracking for parallax reactive effect
    let mouseX = 0;
    let mouseY = 0;
    document.addEventListener('mousemove', e => {
        mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // new: resize handler so canvas always fills the hero section
    window.addEventListener('resize', () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    });

    // new: animation loop — rotate particles and react to mouse movement
    function animate() {
        requestAnimationFrame(animate);

        // new: slow continuous rotation for depth effect
        particles.rotation.y += 0.0008;
        particles.rotation.x += 0.0003;

        // new: smooth camera drift based on mouse position (parallax)
        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.04;
        camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.04;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }
    animate();
}

// ═══════════════════════════════════════════════════════════
// INDEX PAGE RENDERER
// new: injects all homepage content from data.json
// ═══════════════════════════════════════════════════════════
function renderIndexPage(data) {

    // ── Hero ─────────────────────────────────────────────
    // new: inject name and tagline into hero from data.json
    setEl('hero-title',   data.name);
    setEl('hero-tagline', data.heroTagline);

    // ── About ────────────────────────────────────────────
    // new: inject about paragraph from data.json
    setEl('about-text', data.about);

    // new: inject profile card name and title
    setEl('profile-name',  data.name);
    setEl('profile-title', data.title);

    // new: render first 4 skill items as profile badges
    const badgeContainer = document.getElementById('profile-badges');
    if (badgeContainer && data.skills[0]) {
        data.skills[0].items.slice(0, 4).forEach(skill => {
            const badge = document.createElement('span');
            badge.className = 'badge';
            badge.textContent = skill;
            badgeContainer.appendChild(badge);
        });
    }

    // new: render about meta list (university, email, location)
    const metaList = document.getElementById('about-meta');
    if (metaList) {
        const metaItems = [
            `🎓 ${data.university}`,
            `📧 ${data.email}`,
            `📍 ${data.location}`,
            `🔗 Student ID: ${data.studentId}`
        ];
        metaItems.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            metaList.appendChild(li);
        });
    }

    // ── Skills Snapshot ───────────────────────────────────
    // new: render skill category cards from data.json skills array
    const skillsGrid = document.getElementById('skills-snap-grid');
    if (skillsGrid) {
        data.skills.forEach(cat => {
            const card = document.createElement('div');
            card.className = 'skill-card reveal';
            // new: build skill list items from each category's items array
            const items = cat.items.map(i => `<li>${i}</li>`).join('');
            card.innerHTML = `<h3>${cat.category}</h3><ul>${items}</ul>`;
            skillsGrid.appendChild(card);
        });
    }

    // ── Projects Preview ───────────────────────────────────
    // new: render project cards from data.json projects array
    const projGrid = document.getElementById('projects-grid');
    if (projGrid) {
        data.projects.forEach(proj => {
            projGrid.appendChild(buildProjectCard(proj));
        });
    }

    // ── Contact Links ──────────────────────────────────────
    // new: render contact buttons from data.json fields
    const contactLinks = document.getElementById('contact-links');
    if (contactLinks) {
        const links = [
            { label: '📧 Email Me',     href: `mailto:${data.email}` },
            { label: '💻 GitHub',       href: data.github },
            { label: '🔗 LinkedIn',     href: data.linkedin }
        ];
        links.forEach(l => {
            const a = document.createElement('a');
            a.className = 'contact-link';
            a.href = l.href;
            a.textContent = l.label;
            if (!l.href.startsWith('mailto')) a.target = '_blank';
            contactLinks.appendChild(a);
        });
    }
}

// ═══════════════════════════════════════════════════════════
// CV PAGE RENDERER
// new: injects all CV content from data.json into cv.html
// ═══════════════════════════════════════════════════════════
function renderCVPage(data) {

    // ── CV Hero ───────────────────────────────────────────
    // new: inject name and title into CV hero banner
    setEl('cv-hero-name',  data.name);
    setEl('cv-hero-title', data.title);

    // new: render meta chips (email, GitHub, location)
    const metaBar = document.getElementById('cv-hero-meta');
    if (metaBar) {
        const chips = [
            { label: `📧 ${data.email}`,    href: `mailto:${data.email}` },
            { label: `📍 ${data.location}`, href: '#' },
            { label: '💻 GitHub',           href: data.github },
            { label: `🆔 ${data.studentId}`, href: '#' }
        ];
        chips.forEach(c => {
            const a = document.createElement('a');
            a.className = 'meta-chip';
            a.href = c.href;
            a.textContent = c.label;
            if (c.href.startsWith('http')) a.target = '_blank';
            metaBar.appendChild(a);
        });
    }

    // ── Education ─────────────────────────────────────────
    // new: build education entry blocks from data.json education array
    const eduList = document.getElementById('education-list');
    if (eduList) {
        data.education.forEach(edu => {
            const div = document.createElement('div');
            div.className = 'entry';
            div.innerHTML = `
                <h3>${edu.degree}</h3>
                <p class="entry-meta">📍 ${edu.institution} &nbsp;|&nbsp; 📅 ${edu.period}</p>
                <p>${edu.details}</p>
            `;
            eduList.appendChild(div);
        });
    }

    // ── Skills ────────────────────────────────────────────
    // new: build skill rows with tag chips from data.json skills array
    const skillsList = document.getElementById('skills-list');
    if (skillsList) {
        data.skills.forEach(cat => {
            const row = document.createElement('div');
            row.className = 'skill-row';
            // new: each skill item rendered as a coloured chip
            const tags = cat.items.map(i => `<span class="skill-tag">${i}</span>`).join('');
            row.innerHTML = `<h4>${cat.category}</h4><div class="skill-tags">${tags}</div>`;
            skillsList.appendChild(row);
        });
    }

    // ── Projects ──────────────────────────────────────────
    // new: build detailed project entries for CV page
    const projList = document.getElementById('projects-list');
    if (projList) {
        data.projects.forEach(proj => {
            projList.appendChild(buildProjectCard(proj));
        });
    }

    // ── Experience ────────────────────────────────────────
    // new: build experience entries from data.json experience array
    const expList = document.getElementById('experience-list');
    if (expList) {
        data.experience.forEach(exp => {
            const div = document.createElement('div');
            div.className = 'entry';
            div.innerHTML = `
                <h3>${exp.role}</h3>
                <p class="entry-meta">🏛️ ${exp.organisation} &nbsp;|&nbsp; 📅 ${exp.period}</p>
                <p>${exp.details}</p>
            `;
            expList.appendChild(div);
        });
    }

    // ── Interests ─────────────────────────────────────────
    // new: render interest tags from data.json interests array
    const interestsList = document.getElementById('interests-list');
    if (interestsList) {
        data.interests.forEach(interest => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = interest;
            interestsList.appendChild(span);
        });
    }
}

// ═══════════════════════════════════════════════════════════
// SHARED HELPERS
// ═══════════════════════════════════════════════════════════

// new: helper function to safely set innerHTML of element by ID
function setEl(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

// new: builds a reusable project card element from a project object
function buildProjectCard(proj) {
    const card = document.createElement('div');
    card.className = 'project-card';

    // new: tech tags rendered as chips from project.tech array
    const tags = (proj.tech || []).map(t => `<span class="tech-tag">${t}</span>`).join('');

    card.innerHTML = `
        <h3>${proj.title}</h3>
        <div class="tech-tags">${tags}</div>
        <p>${proj.description}</p>
        <a class="project-link" href="${proj.link || '#'}" target="_blank">
            View Project →
        </a>
    `;
    return card;
}

// ═══════════════════════════════════════════════════════════
// SCROLL REVEAL (IntersectionObserver)
// new: observe all .reveal elements and add .visible class when in viewport
// ═══════════════════════════════════════════════════════════
function initScrollReveal() {
    // new: IntersectionObserver triggers CSS fade-up transition on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // new: stop observing once revealed to save performance
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    // new: observe all .reveal elements (both pre-existing and newly injected)
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
