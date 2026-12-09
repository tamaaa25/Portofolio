lucide.createIcons();

// =========================================================================
// 1. Bilingual Dictionary (ID / EN)
// =========================================================================
const translations = {
  id: {
    'nav.about': 'Tentang',
    'nav.portfolio': 'Portofolio',
    'nav.contact': 'Kontak',
    'hero.greeting': 'Halo, Saya',
    'hero.bio': 'Saya merupakan siswa Pengembangan Perangkat Lunak dan Gim di SMKN 2 Banjarmasin yang memiliki ketertarikan pada pengembangan website, pemrograman, desain digital, dan pembuatan game interaktif. Saya senang mempelajari teknologi baru serta mengembangkan ide menjadi karya digital.',
    'hero.ctaCv': 'Lihat CV',
    'hero.ctaProjects': 'Lihat Proyek',
    'edu.title': 'Pendidikan',
    'edu.period': '2024 – Sekarang',
    'edu.majorDesc': 'Pengembangan Perangkat Lunak dan Gim',
    'skills.title': 'Keahlian',
    'skills.gameDev': 'Pengembangan Game',
    'skills.vscode': 'VS Code',
    'skills.teamwork': 'Komunikasi & Kerja Sama Tim',
    'skills.timeManagement': 'Manajemen Waktu',
    'skills.gitGithub': 'Git & GitHub',
    'folder.open': 'Buka Folder',
    'folder.exploreProjects': 'Lihat Semua Proyek',
    'folder.exploreCertificates': 'Lihat Semua Sertifikat',
    'tabs.projects': 'Proyek',
    'tabs.certificates': 'Sertifikat',
    'tabs.awards': 'Penghargaan',
    'project.desc': 'Game edukasi untuk anak PAUD yang bertujuan mengenalkan angka 1 sampai 7.',
    'project.modalDesc': 'Game edukasi untuk anak PAUD yang bertujuan mengenalkan angka 1 sampai 7 melalui mekanik permainan interaktif dan menyenangkan.',
    'project.ngawiDesc': 'Project ini dikembangkan bersama Claude sebagai bagian dari proses pengembangan dan eksplorasi ide.',
    'project.ngawiModalDesc': 'Project ini dikembangkan bersama Claude sebagai bagian dari proses pengembangan dan eksplorasi ide.',
    'project.webAgensiDesc': 'Website latihan untuk belajar HTML yang masih berjalan lokal dan belum di-hosting.',
    'project.webAgensiModalDesc': 'Website latihan untuk belajar HTML yang dibuat sebagai wadah eksperimen struktur halaman dan tampilan; saat ini masih lokal dan belum di-hosting.',
    'project.details': 'Detail',
    'cert.badge': 'Sertifikat',
    'cert.view': 'Lihat Sertifikat',
    'cert.openFull': 'Buka Gambar Penuh',
    'cert.manajemenTitle': 'Belajar Manajemen Proyek',
    'cert.manajemenDesc': 'Sertifikat kelulusan kelas Belajar Manajemen Proyek.',
    'empty.certificates': 'Belum ada sertifikat',
    'empty.awards': 'Belum ada penghargaan',
    'contact.heading': 'Hubungi Saya',
    'contact.title': 'Hubungi',
    'contact.subtitle': 'Ada yang mau didiskusikan? Langsung kirim pesan aja ya..!',
    'contact.findMe': 'Temukan Saya',
    'form.name': 'Nama',
    'form.namePlaceholder': 'Nama Anda',
    'form.emailPlaceholder': 'Email Anda',
    'form.message': 'Pesan',
    'form.messagePlaceholder': 'Pesan Anda',
    'form.sendMessage': 'Kirim Pesan',
    'form.sentSuccess': 'Pesan berhasil dikirim! Terima kasih sudah menghubungi.',
    'comments.writeTitle': 'Tulis Komentar',
    'comments.namePlaceholder': 'Masukkan nama kamu',
    'comments.commentLabel': 'Komentar',
    'comments.textPlaceholder': 'Tulis komentar kamu di sini...',
    'comments.photoLabel': 'Foto Profil (opsional)',
    'comments.photoChoose': 'Pilih Foto Profil',
    'comments.maxSize': 'Maksimal ukuran file 5MB',
    'comments.submit': 'Kirim Komentar',
    'comments.listTitle': 'Komentar',
  },
  en: {
    'nav.about': 'About',
    'nav.portfolio': 'Portfolio',
    'nav.contact': 'Contact',
    'hero.greeting': "Hi, I'm",
    'hero.bio': 'I am a Software and Game Development student at SMKN 2 Banjarmasin with an interest in web development, programming, digital design, and interactive game creation. I enjoy learning new technologies and turning ideas into digital works.',
    'hero.ctaCv': 'View CV',
    'hero.ctaProjects': 'View Projects',
    'edu.title': 'Education',
    'edu.period': '2024 – Present',
    'edu.majorDesc': 'Software & Game Development',
    'skills.title': 'Skills',
    'skills.gameDev': 'Game Development',
    'skills.vscode': 'VS Code',
    'skills.teamwork': 'Communication & Teamwork',
    'skills.timeManagement': 'Time Management',
    'skills.gitGithub': 'Git & GitHub',
    'folder.open': 'Open Folder',
    'folder.exploreProjects': 'Explore All Projects',
    'folder.exploreCertificates': 'Explore All Certificates',
    'tabs.projects': 'Projects',
    'tabs.certificates': 'Certificates',
    'tabs.awards': 'Awards',
    'project.desc': 'An educational game for early childhood (PAUD) designed to introduce numbers 1 through 7.',
    'project.modalDesc': 'An educational game for early childhood (PAUD) designed to introduce numbers 1 through 7 with fun, interactive gameplay.',
    'project.ngawiDesc': 'This project was developed together with Claude as part of the development and idea exploration process.',
    'project.ngawiModalDesc': 'This project was developed together with Claude as part of the development and idea exploration process.',
    'project.webAgensiDesc': 'A practice website for learning HTML that currently runs locally and has not been hosted yet.',
    'project.webAgensiModalDesc': 'A practice website built to learn HTML page structure and layout; currently local and not yet hosted online.',
    'project.details': 'Details',
    'cert.badge': 'Certificate',
    'cert.view': 'View Certificate',
    'cert.openFull': 'Open Full Image',
    'cert.manajemenTitle': 'Belajar Manajemen Proyek',
    'cert.manajemenDesc': 'Certificate of completion for Belajar Manajemen Proyek.',
    'empty.certificates': 'No certificates yet',
    'empty.awards': 'No awards yet',
    'contact.heading': 'Contact Me',
    'contact.title': 'Contact',
    'contact.subtitle': 'Have something to discuss? Feel free to send a message!',
    'contact.findMe': 'Find Me',
    'form.name': 'Name',
    'form.namePlaceholder': 'Your Name',
    'form.emailPlaceholder': 'Your Email',
    'form.message': 'Message',
    'form.messagePlaceholder': 'Your Message',
    'form.sendMessage': 'Send Message',
    'form.sentSuccess': 'Message sent! Thank you for reaching out.',
    'comments.writeTitle': 'Write a Comment',
    'comments.namePlaceholder': 'Enter your name',
    'comments.commentLabel': 'Comment',
    'comments.textPlaceholder': 'Write your comment here...',
    'comments.photoLabel': 'Profile Photo (optional)',
    'comments.photoChoose': 'Choose Profile Photo',
    'comments.maxSize': 'Max file size 5MB',
    'comments.submit': 'Post Comment',
    'comments.listTitle': 'Comments',
  },
};

// =========================================================================
// 2. Animated Interactive Topographic Contour Canvas
// =========================================================================
let targetLightMix = 0;

function initTopoBackground() {
  const canvas = document.getElementById('topo-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CELL = 16;
  const LEVELS = [-0.95, -0.78, -0.61, -0.44, -0.27, -0.1, 0.07, 0.24, 0.41, 0.58, 0.75, 0.92];

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let field = new Float32Array(0);

  let pointerPxX = -9999;
  let pointerPxY = -9999;
  let smoothPtrX = -9999;
  let smoothPtrY = -9999;
  let pointerActive = false;
  let currentLightMix = 0;
  let rafId = 0;
  let startTime = performance.now();

  const ripples = [];
  const MAX_RIPPLES = 6;

  const spawnRipple = (x, y, isClick) => {
    if (prefersReduced || currentLightMix < 0.5) return;
    if (ripples.length >= MAX_RIPPLES) ripples.shift();
    const maxR = isClick ? Math.min(width, height) * 0.32 : 120;
    ripples.push({
      x,
      y,
      start: performance.now(),
      maxR,
      speed: isClick ? 130 : 80,
      amp: isClick ? 0.14 : 0.04,
      sigma: isClick ? 46 : 34,
      freq: isClick ? 0.085 : 0.075,
    });
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(width / CELL) + 3;
    rows = Math.ceil(height / CELL) + 3;
    field = new Float32Array(cols * rows);
  };

  const sampleElevation = (wx, wy, t) => {
    const nx = wx * 0.0028;
    const ny = wy * 0.0028;
    const a = Math.sin(nx * 1.15 + t * 0.1) * Math.cos(ny * 0.95 - t * 0.08);
    const b = Math.sin((nx * 0.72 - ny * 1.08) + t * 0.065) * 0.65;
    const c = Math.cos((nx * 1.55 + ny * 1.32) - t * 0.085) * 0.4;
    const d = Math.sin(nx * 2.1 + Math.cos(ny * 1.65 + t * 0.055)) * 0.25;
    return (a + b + c + d) * 0.58;
  };

  const lerpVal = (a, b, t) => a + (b - a) * t;

  const drawFrame = (now) => {
    const elapsed = prefersReduced ? 0 : (now - startTime) * 0.001;

    currentLightMix += (targetLightMix - currentLightMix) * 0.24;
    const isLightInteractive = currentLightMix >= 0.5 && !prefersReduced;

    if (!isLightInteractive) {
      smoothPtrX = -9999;
      smoothPtrY = -9999;
      ripples.length = 0;
    } else if (pointerActive) {
      if (smoothPtrX < -900) {
        smoothPtrX = pointerPxX;
        smoothPtrY = pointerPxY;
      } else {
        smoothPtrX += (pointerPxX - smoothPtrX) * 0.09;
        smoothPtrY += (pointerPxY - smoothPtrY) * 0.09;
      }
    }

    const scrollOffset = (window.scrollY || 0) * 0.1;
    const driftX = elapsed * 5.0;
    const driftY = elapsed * 3.5;

    const bgR = Math.round(lerpVal(5, 248, currentLightMix));
    const bgG = Math.round(lerpVal(8, 250, currentLightMix));
    const bgB = Math.round(lerpVal(17, 252, currentLightMix));
    ctx.fillStyle = `rgb(${bgR}, ${bgG}, ${bgB})`;
    ctx.fillRect(0, 0, width, height);

    const originX = -CELL + driftX;
    const originY = -CELL + scrollOffset + driftY;

    if (isLightInteractive) {
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        const radius = ((now - rp.start) * 0.001) * rp.speed;
        if (radius - rp.sigma * 2.5 > rp.maxR) {
          ripples.splice(i, 1);
        } else {
          rp._r = radius;
          rp._decay = Math.max(0, 1 - radius / rp.maxR);
        }
      }
    }

    const bumpRadius = 210;
    const bumpRadiusSq = bumpRadius * bumpRadius;

    for (let r = 0; r < rows; r++) {
      const sy = (r - 1) * CELL;
      const wy = originY + r * CELL;
      const rowOffset = r * cols;
      for (let c = 0; c < cols; c++) {
        const sx = (c - 1) * CELL;
        let val = sampleElevation(originX + c * CELL, wy, elapsed);

        if (isLightInteractive) {
          if (pointerActive && smoothPtrX > -900) {
            const dx = sx - smoothPtrX;
            const dy = sy - smoothPtrY;
            const distSq = dx * dx + dy * dy;
            if (distSq < bumpRadiusSq) {
              const normDist = Math.sqrt(distSq) / bumpRadius;
              const falloff = Math.cos(normDist * Math.PI * 0.5);
              val += falloff * falloff * 0.34 * currentLightMix;
            }
          }

          for (let i = 0; i < ripples.length; i++) {
            const rp = ripples[i];
            const band = rp.sigma * 2.4;
            const dx = sx - rp.x;
            const dy = sy - rp.y;
            if (Math.abs(dx) > rp._r + band || Math.abs(dy) > rp._r + band) continue;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const delta = dist - rp._r;
            if (Math.abs(delta) <= band) {
              const env = Math.exp(-(delta * delta) / (2 * rp.sigma * rp.sigma)) * rp._decay;
              val += rp.amp * env * Math.sin(delta * rp.freq) * currentLightMix;
            }
          }
        }

        field[rowOffset + c] = val;
      }
    }

    ctx.lineWidth = 1.05;
    ctx.lineCap = 'round';

    for (let l = 0; l < LEVELS.length; l++) {
      const iso = LEVELS[l];
      const strokeR = Math.round(lerpVal(96, 148, currentLightMix));
      const strokeG = Math.round(lerpVal(130, 163, currentLightMix));
      const strokeB = Math.round(lerpVal(182, 184, currentLightMix));
      const alpha = lerpVal(0.14 + (l % 2) * 0.03, 0.25 + (l % 2) * 0.05, currentLightMix);
      ctx.strokeStyle = `rgba(${strokeR}, ${strokeG}, ${strokeB}, ${alpha.toFixed(3)})`;

      ctx.beginPath();
      for (let r = 0; r < rows - 1; r++) {
        const y0 = (r - 1) * CELL;
        const y1 = y0 + CELL;
        const row0 = r * cols;
        const row1 = (r + 1) * cols;

        for (let c = 0; c < cols - 1; c++) {
          const v0 = field[row0 + c];
          const v1 = field[row0 + c + 1];
          const v2 = field[row1 + c + 1];
          const v3 = field[row1 + c];

          const mask =
            (v0 > iso ? 8 : 0) |
            (v1 > iso ? 4 : 0) |
            (v2 > iso ? 2 : 0) |
            (v3 > iso ? 1 : 0);

          if (mask === 0 || mask === 15) continue;

          const x0 = (c - 1) * CELL;
          const x1 = x0 + CELL;

          const interp = (a, b) => {
            const diff = b - a;
            if (Math.abs(diff) < 1e-5) return 0.5;
            return Math.max(0, Math.min(1, (iso - a) / diff));
          };

          const topX = x0 + CELL * interp(v0, v1);
          const rightY = y0 + CELL * interp(v1, v2);
          const bottomX = x0 + CELL * interp(v3, v2);
          const leftY = y0 + CELL * interp(v0, v3);

          switch (mask) {
            case 1:
            case 14:
              ctx.moveTo(x0, leftY);
              ctx.lineTo(bottomX, y1);
              break;
            case 2:
            case 13:
              ctx.moveTo(bottomX, y1);
              ctx.lineTo(x1, rightY);
              break;
            case 3:
            case 12:
              ctx.moveTo(x0, leftY);
              ctx.lineTo(x1, rightY);
              break;
            case 4:
            case 11:
              ctx.moveTo(topX, y0);
              ctx.lineTo(x1, rightY);
              break;
            case 5:
              ctx.moveTo(x0, leftY);
              ctx.lineTo(topX, y0);
              ctx.moveTo(bottomX, y1);
              ctx.lineTo(x1, rightY);
              break;
            case 6:
            case 9:
              ctx.moveTo(topX, y0);
              ctx.lineTo(bottomX, y1);
              break;
            case 7:
            case 8:
              ctx.moveTo(x0, leftY);
              ctx.lineTo(topX, y0);
              break;
            case 10:
              ctx.moveTo(topX, y0);
              ctx.lineTo(x1, rightY);
              ctx.moveTo(x0, leftY);
              ctx.lineTo(bottomX, y1);
              break;
          }
        }
      }
      ctx.stroke();
    }

    if (!prefersReduced) {
      rafId = requestAnimationFrame(drawFrame);
    }
  };

  const onPointerMove = (e) => {
    pointerPxX = e.clientX;
    pointerPxY = e.clientY;
    pointerActive = true;
  };

  const onPointerLeave = () => {
    pointerActive = false;
  };

  const onPointerDown = (e) => {
    if (currentLightMix >= 0.5) {
      spawnRipple(e.clientX, e.clientY, true);
    }
  };

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerleave', onPointerLeave, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  resize();
  rafId = requestAnimationFrame(drawFrame);
}

document.addEventListener('DOMContentLoaded', () => {
  initTopoBackground();

  // =========================================================================
  // 3. Language Toggle (ID / EN)
  // =========================================================================
  let currentLang = 'id';
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const langLabel = document.getElementById('lang-label');
  const photoInput = document.getElementById('comment-photo');
  const photoLabel = document.getElementById('comment-photo-label');

  const applyLanguage = (lang) => {
    currentLang = lang;
    if (langLabel) langLabel.textContent = lang.toUpperCase();
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (translations[lang][key]) {
        if (key === 'comments.photoChoose' && photoInput?.files?.length) {
          return;
        }
        el.textContent = translations[lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (translations[lang][key]) {
        el.setAttribute('placeholder', translations[lang][key]);
      }
    });

    positionNavIndicator();
    positionTabIndicator();
  };

  langToggleBtn?.addEventListener('click', () => {
    applyLanguage(currentLang === 'id' ? 'en' : 'id');
  });

  // =========================================================================
  // 4. Adaptive Navbar + Cursor-Tracked Zoom-Through "PORTFOLIO" Transition
  // =========================================================================
  const navbar = document.getElementById('navbar');
  const navIndicator = document.getElementById('nav-indicator');
  const navMascot = document.getElementById('nav-mascot');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = document.querySelectorAll('section[id]');
  const zoomWrapper = document.getElementById('portfolio-zoom-wrapper');
  const zoomText = document.getElementById('portfolio-zoom-text');

  let targetOriginX = 50;
  let targetOriginY = 50;
  let smoothOriginX = 50;
  let smoothOriginY = 50;
  let zoomProgress = 0;

  window.addEventListener('pointermove', (e) => {
    if (!zoomText || !zoomWrapper) return;
    const wRect = zoomWrapper.getBoundingClientRect();
    if (wRect.bottom > 0 && wRect.top < window.innerHeight && zoomProgress < 0.42) {
      const tRect = zoomText.getBoundingClientRect();
      if (tRect.width > 0 && tRect.height > 0) {
        const relX = ((e.clientX - tRect.left) / tRect.width) * 100;
        const relY = ((e.clientY - tRect.top) / tRect.height) * 100;
        targetOriginX = Math.max(8, Math.min(92, relX));
        targetOriginY = Math.max(25, Math.min(75, relY));
      }
    }
  }, { passive: true });

  const updateZoomOriginLoop = () => {
    if (zoomText) {
      smoothOriginX += (targetOriginX - smoothOriginX) * 0.14;
      smoothOriginY += (targetOriginY - smoothOriginY) * 0.14;
      zoomText.style.transformOrigin = `${smoothOriginX.toFixed(2)}% ${smoothOriginY.toFixed(2)}%`;
    }
    requestAnimationFrame(updateZoomOriginLoop);
  };
  requestAnimationFrame(updateZoomOriginLoop);

  function positionNavIndicator() {
    const activeLink = navLinks.find((l) => l.classList.contains('active'));
    if (!activeLink || !navIndicator || !navbar) return;
    const navRect = navbar.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${linkRect.left - navRect.left}px)`;

    if (navMascot) {
      const mascotWidth = navMascot.offsetWidth || 42;
      const centerOffset = (linkRect.left - navRect.left) + linkRect.width / 2 - mascotWidth / 2;
      navMascot.style.transform = `translateX(${centerOffset.toFixed(1)}px)`;
    }
  }

  const getDocTop = (el) => (el ? el.getBoundingClientRect().top + window.scrollY : 0);

  const handleScroll = () => {
    const scrollY = window.scrollY;
    const portfolioSection = document.getElementById('portfolio');
    const lightSwitchY = portfolioSection ? getDocTop(portfolioSection) - 180 : 1200;

    if (zoomWrapper && zoomText) {
      const rect = zoomWrapper.getBoundingClientRect();
      const scrollable = Math.max(zoomWrapper.offsetHeight - window.innerHeight, 1);
      zoomProgress = Math.min(Math.max(-rect.top / scrollable, 0), 1);

      const scale = 1 + Math.pow(zoomProgress, 2.35) * 44;
      zoomText.style.transform = `scale(${scale.toFixed(3)})`;

      const isFilledWhite = zoomProgress >= 0.86 || scrollY >= lightSwitchY;
      targetLightMix = isFilledWhite ? 1 : 0;

      if (isFilledWhite) {
        navbar?.classList.add('nav-light');
      } else {
        navbar?.classList.remove('nav-light');
      }
    } else {
      const isLight = scrollY >= lightSwitchY;
      targetLightMix = isLight ? 1 : 0;
      navbar?.classList.toggle('nav-light', isLight);
    }

    let currentId = 'about';
    sections.forEach((sec) => {
      if (scrollY >= getDocTop(sec) - 260) {
        currentId = sec.getAttribute('id');
      }
    });

    let changed = false;
    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === currentId;
      if (link.classList.contains('active') !== isMatch) {
        link.classList.toggle('active', isMatch);
        changed = true;
      }
    });

    if (changed) positionNavIndicator();
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', () => {
    positionNavIndicator();
    positionTabIndicator();
  }, { passive: true });
  handleScroll();
  requestAnimationFrame(positionNavIndicator);

  // =========================================================================
  // 5. 3D Folder Interaction (Hover, Click-to-Open Preview, External Popover)
  // =========================================================================
  const folderShells = document.querySelectorAll('.folder-item-shell');
  const folders = document.querySelectorAll('.folder-3d');
  const folderPopovers = document.querySelectorAll('[data-folder-popover]');
  const folderMenuBtns = document.querySelectorAll('[data-folder-menu-btn]');

  const closeAllFolderPopovers = () => {
    folderShells.forEach((s) => s.classList.remove('has-menu-open'));
    folderPopovers.forEach((pop) => pop.classList.add('hidden'));
    folderMenuBtns.forEach((b) => b.setAttribute('aria-expanded', 'false'));
  };

  folders.forEach((folder) => {
    folder.addEventListener('pointermove', (e) => {
      const rect = folder.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      folder.style.setProperty('--rx', `${(-ny * 5).toFixed(2)}deg`);
      folder.style.setProperty('--ry', `${(nx * 7).toFixed(2)}deg`);
    });

    folder.addEventListener('pointerleave', () => {
      folder.style.setProperty('--rx', '0deg');
      folder.style.setProperty('--ry', '0deg');
    });

    folder.addEventListener('click', (e) => {
      if (e.target.closest('[data-folder-menu-btn]')) {
        return;
      }
      e.stopPropagation();
      const willOpen = !folder.classList.contains('is-open');
      folders.forEach((f) => f.classList.remove('is-open'));
      closeAllFolderPopovers();
      if (willOpen) folder.classList.add('is-open');
    });
  });

  folderMenuBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const name = btn.dataset.folderMenuBtn;
      const shell = btn.closest('.folder-item-shell');
      const targetPop = shell?.querySelector(`[data-folder-popover="${name}"]`);
      const wasOpen = shell?.classList.contains('has-menu-open');
      closeAllFolderPopovers();
      if (!wasOpen && shell && targetPop) {
        shell.classList.add('has-menu-open');
        targetPop.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.querySelectorAll('[data-folder-action]').forEach((actionBtn) => {
    actionBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetTab = actionBtn.dataset.tab || 'projects';
      closeAllFolderPopovers();
      activateTab(targetTab);
      document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.folder-item-shell')) {
      closeAllFolderPopovers();
      folders.forEach((f) => f.classList.remove('is-open'));
    }
  });

  // =========================================================================
  // 5b. Soft Cursor Glow Tracking on Interactive Elements
  // =========================================================================
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('[data-glow]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--gx', `${(e.clientX - rect.left).toFixed(1)}px`);
        el.style.setProperty('--gy', `${(e.clientY - rect.top).toFixed(1)}px`);
        el.classList.add('is-glowing');
      });
      el.addEventListener('pointerleave', () => {
        el.classList.remove('is-glowing');
      });
    });
  }

  // =========================================================================
  // 6. Portfolio Rounded-Corner Card Tabs + Sliding Indicator + Carousel
  // =========================================================================
  const tabList = document.getElementById('portfolio-tablist');
  const tabIndicator = document.getElementById('tab-indicator');
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const tabPanels = document.querySelectorAll('.tab-panel');

  function positionTabIndicator() {
    const activeBtn = tabButtons.find((b) => b.classList.contains('active'));
    if (!activeBtn || !tabIndicator || !tabList) return;
    const listRect = tabList.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    tabIndicator.style.width = `${btnRect.width}px`;
    tabIndicator.style.transform = `translateX(${btnRect.left - listRect.left}px)`;
  }

  function activateTab(tabName) {
    tabButtons.forEach((btn) => {
      const isTarget = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isTarget);
      btn.setAttribute('aria-selected', String(isTarget));
      if (isTarget) {
        btn.classList.add('text-white');
        btn.classList.remove('text-slate-600', 'hover:text-slate-900');
      } else {
        btn.classList.remove('text-white');
        btn.classList.add('text-slate-600', 'hover:text-slate-900');
      }
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle('hidden', panel.id !== `tab-${tabName}`);
    });

    positionTabIndicator();
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });
  requestAnimationFrame(positionTabIndicator);

  const setupCarousel = (trackId, prevId, nextId) => {
    const track = document.getElementById(trackId);
    const prev = document.getElementById(prevId);
    const next = document.getElementById(nextId);

    prev?.addEventListener('click', () => {
      track?.scrollBy({ left: -500, behavior: 'smooth' });
    });
    next?.addEventListener('click', () => {
      track?.scrollBy({ left: 500, behavior: 'smooth' });
    });

    if (track) {
      let isDragging = false;
      let startX = 0;
      let scrollStart = 0;

      track.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, a')) return;
        isDragging = true;
        startX = e.clientX;
        scrollStart = track.scrollLeft;
      });

      window.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        track.scrollLeft = scrollStart - (e.clientX - startX);
      });

      window.addEventListener('pointerup', () => {
        isDragging = false;
      });
    }
  };

  setupCarousel('projects-carousel', 'carousel-prev', 'carousel-next');
  setupCarousel('certificates-carousel', 'cert-carousel-prev', 'cert-carousel-next');

  // =========================================================================
  // 7. Project Detail Modal & Certificate View Modal
  // =========================================================================
  const PROJECT_DATA = {
    berburu: {
      title: 'Berburu Bola Naga',
      img: 'assets/berburu-bola-naga.jpg',
      badges: [
        { text: 'Scratch', cls: 'bg-amber-500/15 text-amber-800' },
        { text: 'PAUD', cls: 'bg-blue-500/15 text-blue-800' },
      ],
      descKey: 'project.modalDesc',
      link: '[https://scratch.mit.edu/projects/1375821049](https://scratch.mit.edu/projects/1375821049)',
      linkLabel: 'Scratch (Berburu Bola Naga)',
    },
    ngawi: {
      title: 'Ngawi Fighter',
      img: 'assets/ngawi-fighter.png',
      badges: [
        { text: 'Game', cls: 'bg-blue-500/15 text-blue-800' },
        { text: 'Action', cls: 'bg-indigo-500/15 text-indigo-800' },
      ],
      descKey: 'project.ngawiModalDesc',
      link: '[https://scratch.mit.edu/projects/1397618176](https://scratch.mit.edu/projects/1397618176)',
      linkLabel: 'Scratch (Ngawi Fighter)',
    },
    webAgensi: {
      title: 'Web Agensi',
      img: 'assets/web-agensi.jpg',
      badges: [
        { text: 'HTML', cls: 'bg-orange-500/15 text-orange-800' },
        { text: 'Local', cls: 'bg-slate-500/15 text-slate-700' },
      ],
      descKey: 'project.webAgensiModalDesc',
      link: '',
      linkLabel: '',
    },
  };

  const modal = document.getElementById('project-modal');
  const modalImg = document.getElementById('modal-project-img');
  const modalBadges = document.getElementById('modal-project-badges');
  const modalTitle = document.getElementById('modal-project-title');
  const modalDesc = document.getElementById('modal-project-desc');
  const modalActions = document.getElementById('modal-project-actions');
  const modalLink = document.getElementById('modal-project-link');
  const openModalBtns = document.querySelectorAll('.open-project-modal-btn');
  const closeModalBtn = document.getElementById('close-project-modal');

  const closeModal = () => {
    modal?.classList.add('hidden');
    modal?.classList.remove('flex');
  };

  openModalBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.projectDetail || 'berburu';
      const data = PROJECT_DATA[key] || PROJECT_DATA.berburu;

      if (modalImg) {
        modalImg.src = data.img;
        modalImg.alt = data.title;
      }
      if (modalTitle) modalTitle.textContent = data.title;
      if (modalDesc) modalDesc.textContent = translations[currentLang][data.descKey] || '';
      if (modalBadges) {
        modalBadges.innerHTML = '';
        data.badges.forEach((b) => {
          const span = document.createElement('span');
          span.className = `px-3 py-1 rounded-full text-xs font-semibold ${b.cls}`;
          span.textContent = b.text;
          modalBadges.appendChild(span);
        });
      }
      if (modalActions && modalLink) {
        if (data.link) {
          modalActions.classList.remove('hidden');
          modalLink.href = data.link;
          const span = modalLink.querySelector('span');
          if (span) span.textContent = data.linkLabel;
        } else {
          modalActions.classList.add('hidden');
        }
      }

      modal?.classList.remove('hidden');
      modal?.classList.add('flex');
    });
  });

  closeModalBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Certificate Modal
  const CERT_DATA = {
    manajemenProyek: {
      img: 'assets/Belajar-Manajemen-Proyek.png',
      titleKey: 'cert.manajemenTitle',
      descKey: 'cert.manajemenDesc',
    },
  };

  const certModal = document.getElementById('cert-modal');
  const modalCertImg = document.getElementById('modal-cert-img');
  const modalCertTitle = document.getElementById('modal-cert-title');
  const modalCertDesc = document.getElementById('modal-cert-desc');
  const modalCertOpenFull = document.getElementById('modal-cert-open-full');
  const closeCertModalBtn = document.getElementById('close-cert-modal');

  const closeCertModal = () => {
    certModal?.classList.add('hidden');
    certModal?.classList.remove('flex');
  };

  document.querySelectorAll('[data-cert-detail]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = trigger.dataset.certDetail || 'manajemenProyek';
      const data = CERT_DATA[key] || CERT_DATA.manajemenProyek;

      if (modalCertImg) {
        modalCertImg.src = data.img;
        modalCertImg.alt = translations[currentLang][data.titleKey] || 'Certificate';
      }
      if (modalCertTitle) modalCertTitle.textContent = translations[currentLang][data.titleKey] || '';
      if (modalCertDesc) modalCertDesc.textContent = translations[currentLang][data.descKey] || '';
      if (modalCertOpenFull) modalCertOpenFull.href = data.img;

      certModal?.classList.remove('hidden');
      certModal?.classList.add('flex');
    });
  });

  closeCertModalBtn?.addEventListener('click', closeCertModal);
  certModal?.addEventListener('click', (e) => {
    if (e.target === certModal) closeCertModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeCertModal();
    }
  });

  // =========================================================================
  // 8. Contact Form Feedback
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (contactStatus) {
      contactStatus.textContent = translations[currentLang]['form.sentSuccess'];
      contactStatus.classList.remove('hidden');
      setTimeout(() => contactStatus.classList.add('hidden'), 4000);
    }
    contactForm.reset();
  });

  // =========================================================================
  // 9. Real-Time Comments Section (Supabase)
  // =========================================================================
  const SUPABASE_URL = '[https://mrfvkmoetuocbjwqvewv.supabase.co](https://mrfvkmoetuocbjwqvewv.supabase.co)';
  const SUPABASE_ANON_KEY = 'sb_publishable_BwquQVgN3orvzmY_CPIt7w_veudTQ4T';

  const isSupabaseConfigured =
    SUPABASE_URL.startsWith('https://') &&
    !SUPABASE_URL.includes('GANTI_DENGAN') &&
    !SUPABASE_ANON_KEY.includes('GANTI_DENGAN');

  const supabaseClient =
    isSupabaseConfigured && window.supabase
      ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
      : null;

  const commentsList = document.getElementById('comments-list');
  const commentCount = document.getElementById('comment-count');
  const commentForm = document.getElementById('comment-form');
  const photoPreview = document.getElementById('comment-photo-preview');
  let pendingAvatarDataUrl = '';
  let commentsData = [];

  const formatCommentDate = (isoString) => {
    const dateObj = isoString ? new Date(isoString) : new Date();
    return dateObj.toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const renderComments = () => {
    if (!commentsList || !commentCount) return;
    commentCount.textContent = String(commentsData.length);
    commentsList.innerHTML = '';

    commentsData.forEach((c) => {
      const item = document.createElement('div');
      item.className = 'p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70 flex items-start gap-3.5';

      const avatarWrap = document.createElement('div');
      avatarWrap.className = 'w-10 h-10 rounded-full bg-blue-600/15 text-blue-700 font-bold text-sm flex items-center justify-center shrink-0 overflow-hidden';
      if (c.avatar_url) {
        const img = document.createElement('img');
        img.src = c.avatar_url;
        img.alt = c.name;
        img.className = 'w-full h-full object-cover';
        avatarWrap.appendChild(img);
      } else {
        avatarWrap.textContent = (c.name || '?').trim().charAt(0).toUpperCase();
      }

      const body = document.createElement('div');
      body.className = 'flex-1 min-w-0';

      const topRow = document.createElement('div');
      topRow.className = 'flex items-center justify-between gap-2';

      const nameEl = document.createElement('p');
      nameEl.className = 'text-sm font-bold text-slate-900 truncate';
      nameEl.textContent = c.name;

      const dateEl = document.createElement('span');
      dateEl.className = 'text-[11px] text-slate-400 font-mono shrink-0';
      dateEl.textContent = formatCommentDate(c.created_at);

      const textEl = document.createElement('p');
      textEl.className = 'text-xs sm:text-sm text-slate-600 mt-1 break-words';
      textEl.textContent = c.message;

      topRow.append(nameEl, dateEl);
      body.append(topRow, textEl);
      item.append(avatarWrap, body);
      commentsList.appendChild(item);
    });
  };

  const loadInitialComments = async () => {
    if (!supabaseClient) return;
    const { data, error } = await supabaseClient
      .from('comments')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(data)) {
      commentsData = data;
      renderComments();
    }
  };

  const subscribeRealtimeComments = () => {
    if (!supabaseClient) return;
    supabaseClient
      .channel('public:comments')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'comments' },
        (payload) => {
          const incoming = payload.new;
          if (!incoming) return;
          const alreadyExists = commentsData.some((item) => item.id === incoming.id);
          if (!alreadyExists) {
            commentsData.unshift(incoming);
            renderComments();
          }
        }
      )
      .subscribe();
  };

  photoInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert(translations[currentLang]['comments.maxSize']);
      photoInput.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      pendingAvatarDataUrl = String(reader.result || '');
      if (photoPreview) {
        photoPreview.src = pendingAvatarDataUrl;
        photoPreview.classList.remove('hidden');
      }
      if (photoLabel) photoLabel.textContent = file.name;
    };
    reader.readAsDataURL(file);
  });

  commentForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('comment-name');
    const textInput = document.getElementById('comment-text');
    const submitBtn = commentForm.querySelector('button[type="submit"]');
    const name = nameInput?.value.trim();
    const message = textInput?.value.trim();
    if (!name || !message) return;

    if (!supabaseClient) {
      alert('Isi SUPABASE_URL dan SUPABASE_ANON_KEY di script.js terlebih dahulu.');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;

    const { data, error } = await supabaseClient
      .from('comments')
      .insert([
        {
          name,
          message,
          avatar_url: pendingAvatarDataUrl || null,
        },
      ])
      .select()
      .single();

    if (submitBtn) submitBtn.disabled = false;

    if (error) {
      console.error('Supabase insert error:', error);
      alert('Gagal mengirim komentar. Pastikan tabel comments dan policy sudah aktif.');
      return;
    }

    if (data && !commentsData.some((item) => item.id === data.id)) {
      commentsData.unshift(data);
      renderComments();
    }

    commentForm.reset();
    pendingAvatarDataUrl = '';
    photoPreview?.classList.add('hidden');
    if (photoLabel) photoLabel.textContent = translations[currentLang]['comments.photoChoose'];
  });

  loadInitialComments();
  subscribeRealtimeComments();

  // =========================================================================
  // 10. Scroll Reveal Observer
  // =========================================================================
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
// =========================================================================
  // 11. Skills Hover Spotlight (Default Baris #1 Menyala, Ikut Kursor Saat Hover)
  // =========================================================================
  const skillsBox = document.getElementById('skills-scroll-box');
  const skillRows = Array.from(document.querySelectorAll('#skills-scroll-box .skill-row'));

  const setActiveSkillRow = (targetRow) => {
    skillRows.forEach((row) => {
      row.classList.toggle('is-spotlight', row === targetRow);
    });
  };

  if (skillsBox && skillRows.length > 0) {
    setActiveSkillRow(skillRows[0]);

    skillRows.forEach((row) => {
      row.addEventListener('pointerenter', () => setActiveSkillRow(row));
    });

    skillsBox.addEventListener('pointerleave', () => {
      setActiveSkillRow(skillRows[0]);
    });
  }});