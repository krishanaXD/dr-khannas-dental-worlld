/* ==========================================================================
   Dr. Khanna’s Dental Worlld — interactions (vanilla JS, no dependencies)
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = reduceMotion ? 'auto' : 'smooth';

  /* ----------------------------------------------------------------------
     Header: scroll state, progress bar, hide-on-scroll, active nav link
     ---------------------------------------------------------------------- */
  const header = $('#header');
  const progressBar = $('#progressBar');
  const navLinks = $$('[data-nav]');
  const sectionIds = ['story', 'treatments', 'reviews', 'faq', 'visit'];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  let lastY = window.scrollY;
  let ticking = false;
  let menuOpen = false;

  function updateOnScroll() {
    const y = window.scrollY;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${p})`;

    header.classList.toggle('is-scrolled', y > 18);

    if (!menuOpen) {
      if (y > lastY + 6 && y > 620) header.classList.add('is-hidden');
      else if (y < lastY - 6 || y <= 620) header.classList.remove('is-hidden');
    } else {
      header.classList.remove('is-hidden');
    }
    lastY = y;

    // Active nav link
    let current = '';
    const probe = y + (parseInt(getComputedStyle(doc).getPropertyValue('--header-h'), 10) || 86) + 140;
    sections.forEach(sec => { if (sec.offsetTop <= probe) current = sec.id; });
    if (y + window.innerHeight >= doc.scrollHeight - 4) current = 'visit';
    navLinks.forEach(link => {
      const on = link.dataset.nav === current;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(() => { updateOnScroll(); ticking = false; });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  updateOnScroll();

  /* ----------------------------------------------------------------------
     Mobile menu with focus trap + Escape
     ---------------------------------------------------------------------- */
  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  let lastFocused = null;

  function focusablesInMenu() {
    const els = [menuToggle, ...$$('a[href], button:not([disabled])', mobileMenu)];
    return els.filter(el => el.offsetParent !== null || el === menuToggle);
  }

  function openMenu() {
    lastFocused = document.activeElement;
    menuOpen = true;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileMenu.removeAttribute('inert');
    mobileMenu.inert = false;
    document.body.classList.add('menu-open');
    header.classList.remove('is-hidden');
    const first = $('a[href]', mobileMenu);
    if (first) window.setTimeout(() => first.focus(), 60);
  }

  function closeMenu(returnFocus = true) {
    if (!menuOpen) return;
    menuOpen = false;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.setAttribute('inert', '');
    mobileMenu.inert = true;
    document.body.classList.remove('menu-open');
    if (returnFocus && lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));
    $$('a[href]', mobileMenu).forEach(link => {
      link.addEventListener('click', () => closeMenu(false));
    });
    document.addEventListener('keydown', e => {
      if (!menuOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      if (e.key === 'Tab') {
        const list = focusablesInMenu();
        if (!list.length) return;
        const first = list[0];
        const last = list[list.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !list.includes(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 1000) closeMenu(false); });
  }

  /* ----------------------------------------------------------------------
     Reveal on scroll
     ---------------------------------------------------------------------- */
  const revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const revealIO = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(el => revealIO.observe(el));
  }

  /* ----------------------------------------------------------------------
     Count-up stats
     ---------------------------------------------------------------------- */
  const statEls = $$('.stat__num[data-count]');
  const statObservers = [];

  function animateStat(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    if (!Number.isFinite(target)) return;
    if (reduceMotion) { el.textContent = target.toFixed(decimals); return; }
    const duration = 1500;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) window.requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals);
    }
    window.requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window && !reduceMotion) {
    const statIO = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStat(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.45 });
    statEls.forEach(el => statIO.observe(el));
    statObservers.push(statIO);
  }

  /* ----------------------------------------------------------------------
     Live open / closed status (IST, open 9 AM–9 PM every day)
     ---------------------------------------------------------------------- */
  const statusDots = $$('[data-status-dot]');
  const statusText = $('[data-status-text]');
  const statusShort = $('[data-status-short]');

  function updateOpenStatus() {
    const now = new Date();
    const ist = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 330 * 60000);
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const isOpen = mins >= 9 * 60 && mins < 21 * 60;
    statusDots.forEach(dot => {
      dot.classList.toggle('is-open', isOpen);
      dot.classList.toggle('is-closed', !isOpen);
    });
    if (statusText) statusText.textContent = isOpen ? 'Open now · until 9 PM' : 'Closed now · opens at 9 AM';
    if (statusShort) statusShort.textContent = isOpen ? 'Open now' : 'Closed now';
  }
  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);

  /* ----------------------------------------------------------------------
     Treatments picker
     ---------------------------------------------------------------------- */
  const serviceEls = $$('.service');
  const previewImgs = $$('.svc-preview__img');
  const svcCount = $('[data-svc-count]');
  const svcTitle = $('[data-svc-title]');
  const previewCta = $('.svc-preview__cta');
  let activeService = 0;

  function selectService(index) {
    if (!serviceEls.length) return;
    const i = ((index % serviceEls.length) + serviceEls.length) % serviceEls.length;
    activeService = i;
    serviceEls.forEach((el, n) => {
      const on = n === i;
      el.classList.toggle('is-open', on);
      const btn = $('.service__trigger', el);
      if (btn) btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      const panel = $('.service__body', el);
      if (panel) {
        panel.inert = !on;
        if (on) panel.removeAttribute('aria-hidden');
        else panel.setAttribute('aria-hidden', 'true');
      }
    });
    previewImgs.forEach((img, n) => img.classList.toggle('is-active', n === i));
    if (svcCount) svcCount.textContent = String(i + 1).padStart(2, '0');
    if (svcTitle) svcTitle.textContent = serviceEls[i].dataset.title || '';
    if (previewCta) {
      const svc = serviceEls[i].dataset.service || '';
      previewCta.dataset.bookService = svc;
      previewCta.setAttribute('aria-label', `Ask about this — ${serviceEls[i].dataset.title || 'treatment'} (go to the booking form)`);
    }
  }

  if (serviceEls.length) {
    serviceEls.forEach((el, i) => {
      const btn = $('.service__trigger', el);
      if (!btn) return;
      btn.addEventListener('click', () => selectService(i));
      btn.addEventListener('keydown', e => {
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        const next = (i + (e.key === 'ArrowDown' ? 1 : -1) + serviceEls.length) % serviceEls.length;
        const nextBtn = $('.service__trigger', serviceEls[next]);
        selectService(next);
        if (nextBtn) nextBtn.focus();
      });

      // Extra "Ask about this" button inside each row, shown on tablet/mobile
      const bodyInner = $('.service__body-inner', el);
      if (bodyInner) {
        const ask = document.createElement('button');
        ask.type = 'button';
        ask.className = 'service__ask';
        ask.dataset.bookService = el.dataset.service || '';
        ask.innerHTML = 'Ask about this <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg>';
        ask.setAttribute('aria-label', `Ask about this — ${el.dataset.title || 'treatment'} (go to the booking form)`);
        bodyInner.appendChild(ask);
      }
    });
    selectService(0);
  }

  /* ----------------------------------------------------------------------
     Reviews carousel
     ---------------------------------------------------------------------- */
  const track = $('#reviewTrack');
  const prevBtn = $('#reviewsPrev');
  const nextBtn = $('#reviewsNext');
  const reviewProgress = $('#reviewsProgress');
  const reviewCards = $$('.review-card', track || document);

  function updateMoreButtons() {
    reviewCards.forEach(card => {
      const p = $('.review-card__quote p', card);
      const btn = $('.review-card__more', card);
      if (!p || !btn) return;
      if (card.classList.contains('is-expanded')) { btn.hidden = false; return; }
      btn.hidden = !(p.scrollHeight > p.clientHeight + 2);
    });
  }

  if (track) {
    const stepSize = () => {
      const card = $('.review-card', track);
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '22') || 22;
      return card ? card.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
    };

    const updateCarousel = () => {
      const max = track.scrollWidth - track.clientWidth;
      const x = track.scrollLeft;
      const snappedX = x <= 2 ? 0 : x;
      if (prevBtn) prevBtn.disabled = x <= 2;
      if (nextBtn) nextBtn.disabled = x >= max - 2;
      if (reviewProgress) {
        const visible = max > 0 ? Math.min(1, track.clientWidth / track.scrollWidth) : 1;
        const widthPct = visible * 100;
        const ratio = max > 0 ? Math.min(1, Math.max(0, snappedX / max)) : 0;
        reviewProgress.style.width = `${widthPct}%`;
        reviewProgress.style.marginLeft = `${ratio * (100 - widthPct)}%`;
      }
    };

    const scrollByStep = dir => {
      track.scrollBy({ left: dir * stepSize(), behavior: scrollBehavior });
    };
    if (prevBtn) prevBtn.addEventListener('click', () => scrollByStep(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollByStep(1));
    track.addEventListener('scroll', () => window.requestAnimationFrame(updateCarousel), { passive: true });
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); scrollByStep(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByStep(-1); }
    });
    window.addEventListener('resize', () => { updateCarousel(); updateMoreButtons(); });

    // Pointer drag (mouse only; touch uses native scrolling)
    let dragging = false, dragStartX = 0, dragStartScroll = 0, dragMoved = 0;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (e.target.closest('button, a')) return;
      dragging = true;
      dragMoved = 0;
      dragStartX = e.clientX;
      dragStartScroll = track.scrollLeft;
      track.classList.add('is-dragging');
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointermove', e => {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      dragMoved = Math.max(dragMoved, Math.abs(dx));
      track.scrollLeft = dragStartScroll - dx;
    });
    const endDrag = e => {
      if (!dragging) return;
      dragging = false;
      track.classList.remove('is-dragging');
      if (e.pointerId != null && track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('click', e => {
      if (dragMoved > 8) { e.preventDefault(); e.stopPropagation(); dragMoved = 0; }
    }, true);

    reviewCards.forEach(card => {
      const btn = $('.review-card__more', card);
      if (!btn) return;
      btn.addEventListener('click', () => {
        const expanded = card.classList.toggle('is-expanded');
        btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        btn.textContent = expanded ? 'Show less' : 'Read more';
        updateMoreButtons();
        updateCarousel();
      });
    });

    updateCarousel();
    updateMoreButtons();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { updateMoreButtons(); updateCarousel(); });
    window.addEventListener('load', () => { updateMoreButtons(); updateCarousel(); });
  }

  /* ----------------------------------------------------------------------
     FAQ accordion
     ---------------------------------------------------------------------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach(item => {
    const btn = $('.faq-item__q', item);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      faqItems.forEach(other => {
        other.classList.remove('is-open');
        const b = $('.faq-item__q', other);
        if (b) b.setAttribute('aria-expanded', 'false');
        const a = $('.faq-item__a', other);
        if (a) {
          a.inert = true;
          a.setAttribute('aria-hidden', 'true');
        }
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        const a = $('.faq-item__a', item);
        if (a) {
          a.inert = false;
          a.removeAttribute('aria-hidden');
        }
      }
    });
  });

  /* ----------------------------------------------------------------------
     Booking form → WhatsApp handoff (no data stored on this site)
     ---------------------------------------------------------------------- */
  const form = $('#bookingForm');
  const success = $('#bookingSuccess');
  const successWa = $('#successWhatsapp');
  const editBtn = $('#bookingEdit');
  const WHATSAPP_NUMBER = '919888022104';

  function normalizePhone(raw) {
    let d = String(raw || '').replace(/\D/g, '');
    if (d.length > 10 && d.startsWith('91')) d = d.slice(2);
    if (d.length > 10 && d.startsWith('0')) d = d.slice(1);
    return d.slice(0, 10);
  }

  function setFieldError(fieldName, invalid, message) {
    const field = $(`[data-field="${fieldName}"]`, form);
    if (!field) return;
    field.classList.toggle('is-invalid', invalid);
    const input = $('input, select, textarea', field);
    if (input) input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    const err = $('.field__error', field);
    if (err) {
      if (message) err.textContent = message;
      err.hidden = !invalid;
    }
  }

  function validateName(show = true) {
    const input = $('#name', form);
    const ok = input.value.trim().length >= 2;
    if (show || !ok) setFieldError('name', !ok, 'Please tell us your name.');
    return ok;
  }
  function validatePhone(show = true) {
    const input = $('#phone', form);
    const digits = normalizePhone(input.value);
    const ok = /^[6-9]\d{9}$/.test(digits);
    if (show || !ok) setFieldError('phone', !ok, 'Enter a valid 10-digit mobile number.');
    return ok;
  }
  function validateService(show = true) {
    const input = $('#service', form);
    const ok = input.value.trim() !== '';
    if (show || !ok) setFieldError('service', !ok, 'Please choose what you’d like to visit for.');
    return ok;
  }

  if (form) {
    const nameInput = $('#name', form);
    const phoneInput = $('#phone', form);
    const serviceInput = $('#service', form);

    // Format phone as 5 + 5 digits while typing / pasting
    phoneInput.addEventListener('input', () => {
      const d = normalizePhone(phoneInput.value);
      phoneInput.value = d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5)}` : d;
      if ($('[data-field="phone"]', form).classList.contains('is-invalid') && validatePhone(false)) validatePhone(true);
    });
    nameInput.addEventListener('input', () => { if ($('[data-field="name"]', form).classList.contains('is-invalid')) validateName(true); });
    serviceInput.addEventListener('change', () => { if ($('[data-field="service"]', form).classList.contains('is-invalid')) validateService(true); });
    [nameInput, phoneInput, serviceInput].forEach(el => {
      el.addEventListener('blur', () => {
        if (el === nameInput) validateName(el.value.trim().length > 0 ? true : false);
        if (el === phoneInput && el.value.trim().length > 0) validatePhone(true);
        if (el === serviceInput) validateService(true);
      });
    });

    const buildMessage = () => {
      const name = nameInput.value.trim().replace(/\s+/g, ' ');
      const phone = normalizePhone(phoneInput.value);
      const service = serviceInput.value;
      const day = $('#day', form).value;
      const time = $('#time', form).value;
      const notes = $('#notes', form).value.trim();
      const lines = [
        'Hello Dr. Khanna’s Dental Worlld 👋',
        'I’d like to request an appointment.',
        '',
        `Name: ${name}`,
        `Mobile: +91 ${phone}`,
        `For: ${service}`,
        `Preferred day: ${day}`,
        `Preferred time: ${time}`
      ];
      if (notes) lines.push(`Note: ${notes}`);
      lines.push('', 'Sent from your website.');
      return { text: lines.join('\n'), name, phone, service, day, time };
    };

    form.addEventListener('submit', e => {
      e.preventDefault();
      const okName = validateName(true);
      const okPhone = validatePhone(true);
      const okService = validateService(true);
      if (!okName || !okPhone || !okService) {
        const firstInvalid = $('.field.is-invalid input, .field.is-invalid select', form);
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      const data = buildMessage();
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.text)}`;
      if (successWa) successWa.href = url;
      const setText = (sel, val) => { const el = $(sel, success); if (el) el.textContent = val; };
      setText('[data-success-name]', data.name.split(/\s+/)[0]);
      setText('[data-success-service]', data.service);
      setText('[data-success-when]', `${data.day} · ${data.time}`);

      form.hidden = true;
      success.hidden = false;
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: scrollBehavior, block: 'nearest' });

      // Open WhatsApp in a new tab with the prefilled request
      try {
        const win = window.open(url, '_blank');
        if (win) { try { win.opener = null; } catch (err) { /* noop */ } }
      } catch (err) { /* the fallback button below handles it */ }
    });

    if (editBtn) {
      editBtn.addEventListener('click', () => {
        success.hidden = true;
        form.hidden = false;
        form.scrollIntoView({ behavior: scrollBehavior, block: 'center' });
        nameInput.focus({ preventScroll: true });
      });
    }
  }

  // "Ask about this" buttons: preselect the service, jump to booking form
  function goToBooking(serviceValue) {
    if (!form || !success) return;
    success.hidden = true;
    form.hidden = false;
    const serviceInput = $('#service', form);
    if (serviceInput && serviceValue) {
      const match = Array.from(serviceInput.options).find(o => o.value === serviceValue);
      if (match) serviceInput.value = serviceValue;
      setFieldError('service', false, 'Please choose what you’d like to visit for.');
    }
    const target = $('.visit__form-col');
    (target || form).scrollIntoView({ behavior: scrollBehavior, block: 'center' });
    window.setTimeout(() => {
      const nameInput = $('#name', form);
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 520);
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-book-service]');
    if (!btn) return;
    e.preventDefault();
    goToBooking(btn.dataset.bookService || '');
  });
})();
