/* ==========================================================================
   AURA CLINIC LAHORE — MULTI-PAGE SCRIPT ENGINE & 3D CANVAS SCRUBBER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  // Hide initial loader if present
  const initialLoader = document.getElementById('initial-loader');
  if (initialLoader) {
    initialLoader.style.opacity = '0';
    setTimeout(() => initialLoader.style.display = 'none', 200);
  }

  /* --------------------------------------------------------------------------
     1. Fast Lenis Smooth Scroll Setup
     -------------------------------------------------------------------------- */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({
      duration: 0.4,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      touchMultiplier: 1.2
    });

    function lenisFrame(time) {
      lenis.raf(time);
      requestAnimationFrame(lenisFrame);
    }
    requestAnimationFrame(lenisFrame);
  }

  /* --------------------------------------------------------------------------
     2. 3D Canvas Scroll Engine (Runs strictly on Home Page index.html)
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('cinematic-canvas');
  if (canvas) {
    const TOTAL_FRAMES = 180;
    const ctx = canvas.getContext('2d', { alpha: false });

    let canvasWidth = window.innerWidth;
    let canvasHeight = window.innerHeight;

    function resizeCanvas() {
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let globalAnimTime = 0;

    function renderCinematicFrame(oCtx, frameIdx, w, h) {
      globalAnimTime += 0.015;

      const cx = w / 2;
      const cy = h / 2;

      const progress = Math.max(0, Math.min(1, frameIdx / (TOTAL_FRAMES - 1)));
      const minDim = Math.min(w, h);
      const isPortrait = w < h;

      // Background Radial Gradient
      const bgGrad = oCtx.createRadialGradient(cx, cy, minDim * 0.05, cx, cy, Math.max(w, h) * 0.9);
      bgGrad.addColorStop(0, progress > 0.8 ? '#142E24' : '#141E28');
      bgGrad.addColorStop(0.4, progress > 0.8 ? '#0E2018' : '#0F151F');
      bgGrad.addColorStop(1, '#040608');
      oCtx.fillStyle = bgGrad;
      oCtx.fillRect(0, 0, w, h);

      // Central Glow
      const glowRadius = minDim * (0.45 + Math.sin(globalAnimTime) * 0.03);
      const glowGrad = oCtx.createRadialGradient(cx, cy - 20, 10, cx, cy - 20, glowRadius);
      glowGrad.addColorStop(0, progress > 0.8 ? 'rgba(82, 183, 136, 0.45)' : 'rgba(212, 175, 55, 0.35)');
      glowGrad.addColorStop(0.5, progress > 0.8 ? 'rgba(82, 183, 136, 0.12)' : 'rgba(212, 175, 55, 0.12)');
      glowGrad.addColorStop(1, 'transparent');
      oCtx.fillStyle = glowGrad;
      oCtx.fillRect(0, 0, w, h);

      let cupScale = 1.0;
      let cupRotationY = 0;
      let cupPosY = cy - (isPortrait ? 90 : 40);
      let cupPosX = cx;
      let bodyY = h * 0.54;
      let suctionElev = 0;
      let bloodLevel = 0;
      let particleOpacity = 0.3;

      if (progress <= 0.16) {
        const t = progress / 0.16;
        cupScale = 1.0 + Math.sin(t * Math.PI) * 0.15;
        cupRotationY = t * (Math.PI * 0.25);
        cupPosY = cy - (isPortrait ? 90 : 40) + Math.sin(globalAnimTime * 2) * 6;
        bodyY = h * 0.56 + (1 - t) * 60;
      } else if (progress <= 0.33) {
        const t = (progress - 0.16) / 0.17;
        cupScale = 1.15 + t * 0.3;
        cupRotationY = (Math.PI * 0.25) + t * (Math.PI * 0.75);
        cupPosY = cy - (isPortrait ? 90 : 40) - t * 20;
        bodyY = h * 0.56;
      } else if (progress <= 0.50) {
        const t = (progress - 0.33) / 0.17;
        cupScale = 1.45 - t * 0.45;
        cupRotationY = Math.PI;
        cupPosY = cy - (isPortrait ? 90 : 40) + t * (h * 0.24);
        bodyY = h * 0.56 - t * (h * 0.08);
      } else if (progress <= 0.67) {
        const t = (progress - 0.50) / 0.17;
        cupScale = 1.0;
        cupRotationY = Math.PI;
        cupPosY = cy + (isPortrait ? -25 : 15);
        bodyY = h * 0.48;
        suctionElev = t * 22;
        particleOpacity = 0.5 + t * 0.3;
      } else if (progress <= 0.83) {
        const t = (progress - 0.67) / 0.16;
        cupScale = 1.0 + Math.sin(t * Math.PI) * 0.06;
        cupRotationY = Math.PI;
        cupPosY = cy + (isPortrait ? -25 : 15);
        bodyY = h * 0.48;
        suctionElev = 22;
        bloodLevel = t;
        particleOpacity = 0.8 + Math.sin(globalAnimTime * 4) * 0.2;
      } else {
        const t = (progress - 0.83) / 0.17;
        cupScale = 1.05 + Math.sin(t * Math.PI) * 0.04;
        cupRotationY = Math.PI;
        cupPosY = cy + (isPortrait ? -25 : 15);
        bodyY = h * 0.48;
        suctionElev = 22;
        bloodLevel = 1.0;
        particleOpacity = 0.9 + Math.sin(globalAnimTime * 3) * 0.1;
      }

      // Anatomical Human Back Model
      oCtx.save();
      oCtx.translate(cx, bodyY);

      const backW = minDim * (isPortrait ? 0.55 : 0.45);
      const backH = minDim * (isPortrait ? 0.42 : 0.36);

      const backGrad = oCtx.createLinearGradient(0, -backH * 0.6, 0, backH + 0.1);
      backGrad.addColorStop(0, '#E0BAA3');
      backGrad.addColorStop(0.4, '#C89D82');
      backGrad.addColorStop(0.8, '#AA7E66');
      backGrad.addColorStop(1, '#7C5844');

      oCtx.fillStyle = backGrad;
      oCtx.beginPath();
      oCtx.moveTo(-backW * 1.2, backH);
      oCtx.quadraticCurveTo(-backW * 0.9, 0, -backW * 0.6, -backH * 0.55);
      oCtx.quadraticCurveTo(0, -backH * 0.7, backW * 0.6, -backH * 0.55);
      oCtx.quadraticCurveTo(backW * 0.9, 0, backW * 1.2, backH);
      oCtx.closePath();
      oCtx.fill();

      // Spine
      oCtx.strokeStyle = 'rgba(100, 60, 45, 0.45)';
      oCtx.lineWidth = 3.5;
      oCtx.beginPath();
      oCtx.moveTo(0, -backH * 0.65);
      oCtx.lineTo(0, backH);
      oCtx.stroke();

      // Spine Nodes
      const spineYStart = -backH * 0.55;
      const spineYEnd = backH * 0.8;
      const nodeCount = 7;
      for (let n = 0; n < nodeCount; n++) {
        const ny = spineYStart + (n / (nodeCount - 1)) * (spineYEnd - spineYStart);
        const isTargetNode = n === 3;

        oCtx.fillStyle = isTargetNode ? '#D4AF37' : 'rgba(212, 175, 55, 0.5)';
        oCtx.beginPath();
        oCtx.arc(0, ny, isTargetNode ? 6 : 3.5, 0, Math.PI * 2);
        oCtx.fill();

        if (isTargetNode) {
          oCtx.strokeStyle = 'rgba(212, 175, 55, 0.8)';
          oCtx.lineWidth = 2;
          oCtx.beginPath();
          oCtx.arc(0, ny, 12 + Math.sin(globalAnimTime * 3) * 3, 0, Math.PI * 2);
          oCtx.stroke();
        }
      }

      // Suction Skin Dome
      if (suctionElev > 0) {
        const domeRadius = minDim * 0.13;
        const domeGrad = oCtx.createRadialGradient(0, -10, 0, 0, -10, domeRadius + 0.1);
        domeGrad.addColorStop(0, '#E76F51');
        domeGrad.addColorStop(0.5, '#D65A31');
        domeGrad.addColorStop(0.85, '#C89D82');
        domeGrad.addColorStop(1, 'transparent');

        oCtx.fillStyle = domeGrad;
        oCtx.beginPath();
        oCtx.arc(0, -10, domeRadius, 0, Math.PI * 2);
        oCtx.fill();

        oCtx.strokeStyle = '#D4AF37';
        oCtx.lineWidth = 3;
        oCtx.stroke();
      }

      oCtx.restore();

      // Vacuum Beam
      if (progress > 0.45) {
        oCtx.save();
        const beamGrad = oCtx.createLinearGradient(cupPosX, cupPosY, cupPosX, bodyY - 10 + 0.1);
        beamGrad.addColorStop(0, 'rgba(82, 183, 136, 0.4)');
        beamGrad.addColorStop(1, 'rgba(212, 175, 55, 0.15)');
        oCtx.fillStyle = beamGrad;
        oCtx.beginPath();
        oCtx.moveTo(cupPosX - minDim * 0.08, cupPosY + 30);
        oCtx.lineTo(cupPosX + minDim * 0.08, cupPosY + 30);
        oCtx.lineTo(cupPosX + minDim * 0.12, bodyY - 10);
        oCtx.lineTo(cupPosX - minDim * 0.12, bodyY - 10);
        oCtx.closePath();
        oCtx.fill();
        oCtx.restore();
      }

      // 3D Glass Hijama Cup
      oCtx.save();
      oCtx.translate(cupPosX, cupPosY);
      oCtx.scale(cupScale, cupScale);

      const rotScaleX = Math.cos(cupRotationY);
      const baseCupW = minDim * (isPortrait ? 0.18 : 0.16);
      const cupW = baseCupW * (0.75 + Math.abs(rotScaleX) * 0.25);
      const cupH = baseCupW * 1.75;

      // Shadow
      const shadowGrad = oCtx.createRadialGradient(0, cupH / 2 + 15, 5, 0, cupH / 2 + 15, cupW * 1.3);
      shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.6)');
      shadowGrad.addColorStop(1, 'transparent');
      oCtx.fillStyle = shadowGrad;
      oCtx.beginPath();
      oCtx.ellipse(0, cupH / 2 + 15, cupW * 1.1, 18, 0, 0, Math.PI * 2);
      oCtx.fill();

      // Fluid
      if (bloodLevel > 0) {
        const fluidH = (cupH * 0.58) * bloodLevel;
        const fluidY = (cupH / 2 - 8) - fluidH;

        const bloodGrad = oCtx.createLinearGradient(0, fluidY, 0, cupH / 2 + 0.5);
        bloodGrad.addColorStop(0, 'rgba(192, 57, 43, 0.95)');
        bloodGrad.addColorStop(0.4, 'rgba(146, 43, 33, 0.98)');
        bloodGrad.addColorStop(1, 'rgba(100, 20, 20, 1.0)');

        oCtx.fillStyle = bloodGrad;
        oCtx.beginPath();
        oCtx.ellipse(0, fluidY, cupW * 0.82, 12, 0, 0, Math.PI * 2);
        oCtx.rect(-cupW * 0.82, fluidY, cupW * 1.64, fluidH);
        oCtx.fill();

        oCtx.strokeStyle = 'rgba(255, 220, 220, 0.85)';
        oCtx.lineWidth = 2.0;
        oCtx.beginPath();
        oCtx.ellipse(0, fluidY, cupW * 0.8, 10, 0, 0, Math.PI * 2);
        oCtx.stroke();
      }

      // Glass Bell Body
      const glassGrad = oCtx.createLinearGradient(-cupW, 0, cupW + 0.1, 0);
      glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
      glassGrad.addColorStop(0.18, 'rgba(220, 240, 255, 0.28)');
      glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
      glassGrad.addColorStop(0.82, 'rgba(220, 240, 255, 0.32)');
      glassGrad.addColorStop(1, 'rgba(255, 255, 255, 0.7)');

      oCtx.fillStyle = glassGrad;
      oCtx.beginPath();
      oCtx.moveTo(-cupW, cupH / 2);
      oCtx.quadraticCurveTo(-cupW * 1.08, -cupH * 0.2, -cupW * 0.38, -cupH / 2);
      oCtx.lineTo(cupW * 0.38, -cupH / 2);
      oCtx.quadraticCurveTo(cupW * 1.08, -cupH * 0.2, cupW, cupH / 2);
      oCtx.closePath();
      oCtx.fill();

      // Gold Rim
      oCtx.strokeStyle = '#D4AF37';
      oCtx.lineWidth = 4.5;
      oCtx.beginPath();
      oCtx.ellipse(0, cupH / 2, cupW, 16, 0, 0, Math.PI * 2);
      oCtx.stroke();

      oCtx.strokeStyle = '#F3E5AB';
      oCtx.lineWidth = 1.5;
      oCtx.beginPath();
      oCtx.ellipse(0, cupH / 2, cupW - 3, 14, 0, 0, Math.PI * 2);
      oCtx.stroke();

      // Emerald Seal
      oCtx.strokeStyle = '#52B788';
      oCtx.lineWidth = 2.5;
      oCtx.beginPath();
      oCtx.ellipse(0, -cupH * 0.05, cupW * 0.85, 12, 0, 0, Math.PI * 2);
      oCtx.stroke();

      // Highlights
      oCtx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
      oCtx.lineWidth = 3.5;
      oCtx.beginPath();
      oCtx.moveTo(-cupW * 0.75, cupH * 0.35);
      oCtx.quadraticCurveTo(-cupW * 0.88, -cupH * 0.1, -cupW * 0.32, -cupH * 0.42);
      oCtx.stroke();

      // Air Valve
      const valveY = -cupH / 2 - 15;
      oCtx.fillStyle = '#1A242D';
      oCtx.fillRect(-15, valveY - 12, 30, 16);

      oCtx.fillStyle = '#D4AF37';
      oCtx.beginPath();
      oCtx.arc(0, valveY - 12, 14, Math.PI, 0);
      oCtx.fill();

      oCtx.strokeStyle = '#52B788';
      oCtx.lineWidth = 2.5;
      oCtx.strokeRect(-16, valveY - 2, 32, 4);

      oCtx.restore();

      // Ambient Particles
      oCtx.save();
      oCtx.globalAlpha = particleOpacity;
      const pCount = 35;
      for (let i = 0; i < pCount; i++) {
        const pAngle = i * 1.1 + globalAnimTime * 0.8;
        const pRadius = (i * 7 + progress * 40) % (minDim * 0.35);
        const px = cx + Math.cos(pAngle) * pRadius;
        const py = cy - 30 + Math.sin(pAngle) * pRadius;
        const pSize = (i % 3) + 2.5;

        oCtx.fillStyle = i % 2 === 0 ? '#F3E5AB' : '#52B788';
        oCtx.beginPath();
        oCtx.arc(px, py, pSize, 0, Math.PI * 2);
        oCtx.fill();
      }
      oCtx.restore();
    }

    let scrollProgress = 0;
    let currentFrame = 0;

    function canvasRenderLoop() {
      requestAnimationFrame(canvasRenderLoop);
      const targetFrame = Math.floor(scrollProgress * (TOTAL_FRAMES - 1));
      currentFrame += (targetFrame - currentFrame) * 0.3;
      renderCinematicFrame(ctx, currentFrame, canvasWidth, canvasHeight);
    }
    canvasRenderLoop();

    const timelineProgressBar = document.getElementById('timeline-progress-bar');
    const timelineSteps = document.querySelectorAll('.timeline-step');
    const stageCards = {
      1: document.getElementById('stage-1-card'),
      2: document.getElementById('stage-2-card'),
      3: document.getElementById('stage-3-card'),
      4: document.getElementById('stage-4-card'),
      5: document.getElementById('stage-5-card'),
      6: document.getElementById('stage-6-card')
    };

    function setActiveStageCard(stageNum) {
      Object.keys(stageCards).forEach((num) => {
        const card = stageCards[num];
        if (card) {
          if (parseInt(num) === stageNum) card.classList.add('visible');
          else card.classList.remove('visible');
        }
      });

      timelineSteps.forEach((step) => {
        if (parseInt(step.dataset.step) === stageNum) step.classList.add('active');
        else step.classList.remove('active');
      });
    }

    setActiveStageCard(1);

    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      ScrollTrigger.config({ ignoreMobileResize: true });

      ScrollTrigger.create({
        trigger: '#scroll-story',
        start: 'top top',
        end: '+=180%',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.05,
        onUpdate: (self) => {
          scrollProgress = self.progress;

          if (timelineProgressBar) {
            timelineProgressBar.style.height = `${scrollProgress * 100}%`;
          }

          if (scrollProgress < 0.16) setActiveStageCard(1);
          else if (scrollProgress < 0.33) setActiveStageCard(2);
          else if (scrollProgress < 0.50) setActiveStageCard(3);
          else if (scrollProgress < 0.67) setActiveStageCard(4);
          else if (scrollProgress < 0.83) setActiveStageCard(5);
          else setActiveStageCard(6);
        }
      });

      timelineSteps.forEach((step) => {
        step.addEventListener('click', () => {
          const stepNum = parseInt(step.dataset.step);
          const storyWrapper = document.getElementById('scroll-story');
          if (storyWrapper && window.ScrollTrigger) {
            const totalHeight = window.innerHeight * 1.8;
            const targetPercentages = { 1: 0.05, 2: 0.22, 3: 0.42, 4: 0.58, 5: 0.75, 6: 0.92 };
            const targetScroll = storyWrapper.offsetTop + totalHeight * (targetPercentages[stepNum] || 0);

            if (lenis) {
              lenis.scrollTo(targetScroll, { duration: 0.4 });
            } else {
              window.scrollTo({ top: targetScroll, behavior: 'smooth' });
            }
          }
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. INTERACTIVE REVIEWS & SUBMISSION HANDLER
     -------------------------------------------------------------------------- */
  const reviewModal = document.getElementById('submit-review-modal');
  const openReviewBtns = [document.getElementById('open-review-btn'), document.getElementById('open-review-modal-btn')];
  const closeReviewBtn = document.getElementById('review-modal-close');
  const publicReviewForm = document.getElementById('public-review-form');
  const reviewsGrid = document.getElementById('reviews-grid');

  openReviewBtns.forEach((btn) => {
    btn?.addEventListener('click', () => reviewModal?.classList.add('active'));
  });

  closeReviewBtn?.addEventListener('click', () => reviewModal?.classList.remove('active'));
  reviewModal?.addEventListener('click', (e) => {
    if (e.target === reviewModal) reviewModal.classList.remove('active');
  });

  publicReviewForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('review-author')?.value || 'Valued Patient';
    const location = document.getElementById('review-location')?.value || 'Lahore, Pakistan';
    const service = document.getElementById('review-service')?.value || 'Hijama Therapy';
    const rating = parseInt(document.getElementById('review-rating')?.value || '5');
    const message = document.getElementById('review-message')?.value || '';

    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'P';
    const starsStr = '★'.repeat(rating) + '☆'.repeat(5 - rating);

    const card = document.createElement('div');
    card.className = 'review-card';
    card.style.opacity = '0';
    card.style.transform = 'translateY(-20px)';

    card.innerHTML = `
      <div class="review-top">
        <div class="reviewer-avatar">${initials}</div>
        <div class="reviewer-info">
          <h4>${name}</h4>
          <span class="reviewer-loc"><i data-lucide="map-pin"></i> ${location}</span>
        </div>
        <div class="review-stars">${starsStr}</div>
      </div>
      <p class="review-text">"${message}"</p>
      <div class="review-tag">Treatment: ${service}</div>
    `;

    reviewsGrid?.prepend(card);
    if (window.lucide) lucide.createIcons();

    setTimeout(() => {
      card.style.transition = 'all 0.4s ease-out';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 50);

    reviewModal?.classList.remove('active');
    publicReviewForm.reset();

    alert(`Thank you, ${name}! Your review has been published on AS Health & Wellness Centre.`);
  });

  /* --------------------------------------------------------------------------
     4. FAQ ACCORDION HANDLER
     -------------------------------------------------------------------------- */
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('active'));

      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });

  /* --------------------------------------------------------------------------
     5. NAVIGATION BAR & MOBILE DRAWER HANDLERS
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) navbar?.classList.add('scrolled');
    else navbar?.classList.remove('scrolled');
  });

  const mobileToggle = document.getElementById('mobile-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const navMenu = document.getElementById('nav-menu');
  const navBackdrop = document.getElementById('nav-backdrop');

  function closeMobileDrawer() {
    navMenu?.classList.remove('open');
    navBackdrop?.classList.remove('active');
  }

  mobileToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('open');
    navBackdrop?.classList.toggle('active');
  });

  drawerClose?.addEventListener('click', closeMobileDrawer);
  navBackdrop?.addEventListener('click', closeMobileDrawer);

  document.querySelectorAll('.nav-link, .drawer-cta-btn').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  // Treatment Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const treatmentCards = document.querySelectorAll('.treatment-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      treatmentCards.forEach((card) => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Quick Book Session Buttons
  const treatmentSelect = document.getElementById('treatment-select');
  document.querySelectorAll('.book-treatment-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tName = btn.dataset.treatment;
      if (treatmentSelect && tName) treatmentSelect.value = tName;
    });
  });

  // Appointment Form Submission
  const appointmentForm = document.getElementById('appointment-form');
  const bookingModal = document.getElementById('booking-modal');
  const bookingConfirmMsg = document.getElementById('booking-confirm-msg');

  appointmentForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('full-name')?.value || 'Valued Guest';
    const branch = document.getElementById('branch-select')?.value || 'Gulberg III';
    const treatment = document.getElementById('treatment-select')?.value || 'Hijama Therapy';
    const date = document.getElementById('pref-date')?.value || 'your requested date';

    if (bookingConfirmMsg) {
      bookingConfirmMsg.textContent = `Thank you, ${name}! Your reservation request at ${branch} for ${treatment} on ${date} has been confirmed. Our care coordinator will contact you via WhatsApp/Phone within 15 minutes.`;
    }

    bookingModal?.classList.add('active');
    appointmentForm.reset();
  });

  document.getElementById('booking-modal-close')?.addEventListener('click', () => bookingModal?.classList.remove('active'));
  bookingModal?.addEventListener('click', (e) => {
    if (e.target === bookingModal) bookingModal.classList.remove('active');
  });
});
