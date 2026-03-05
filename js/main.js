/* ===========================
   THE SCOUT in BUSAN — Scripts
   =========================== */

document.addEventListener('DOMContentLoaded', () => {
  initHookPage();
  initAccordions();
  initFAQ();
  initIndexNav();
  initStickyCTA();
  initPurchaseForm();
  initScrollAnimations();
});


/* ===========================
   HOOK PAGE
   =========================== */

function initHookPage() {
  const messages = [
    '긴급 전송 수신 중...',
    '',
    '요원, 당신에게 새로운 작전이 할당되었습니다.',
    '작전명: 해운대 프로토콜',
    '작전 구역: 부산광역시 전역',
    '',
    '지원하시겠습니까?'
  ];

  const typewriterEl = document.getElementById('hook-typewriter');
  if (!typewriterEl) return;

  let msgIndex = 0;
  let charIndex = 0;
  let currentText = '';

  function typeNext() {
    if (msgIndex >= messages.length) return;

    const line = messages[msgIndex];

    if (line === '') {
      currentText += '\n';
      typewriterEl.innerHTML = currentText.replace(/\n/g, '<br>');
      msgIndex++;
      setTimeout(typeNext, 400);
      return;
    }

    if (charIndex < line.length) {
      currentText += line[charIndex];
      typewriterEl.innerHTML = currentText.replace(/\n/g, '<br>');
      charIndex++;
      setTimeout(typeNext, 50);
    } else {
      currentText += '\n';
      typewriterEl.innerHTML = currentText.replace(/\n/g, '<br>');
      msgIndex++;
      charIndex = 0;
      setTimeout(typeNext, 300);
    }
  }

  setTimeout(typeNext, 800);

  // Enter button
  const enterBtn = document.getElementById('hook-enter-btn');
  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      const hookPage = document.getElementById('hook-page');
      hookPage.classList.add('fade-out');

      setTimeout(() => {
        hookPage.classList.add('hidden');
        hookPage.style.display = 'none';
        const mainPage = document.getElementById('main-page');
        mainPage.classList.remove('hidden');
        document.body.style.overflow = 'auto';

        // Trigger animations
        requestAnimationFrame(() => {
          document.querySelectorAll('.fade-in-up').forEach(el => {
            observeElement(el);
          });
        });
      }, 800);
    });
  }
}


/* ===========================
   ACCORDION SECTIONS
   =========================== */

function initAccordions() {
  const headers = document.querySelectorAll('.section-header');

  headers.forEach(header => {
    const section = header.dataset.section;
    const body = document.getElementById(`${section}-body`);

    // Set initial state
    if (body && body.classList.contains('open')) {
      header.setAttribute('aria-expanded', 'true');
    } else {
      header.setAttribute('aria-expanded', 'false');
    }

    header.addEventListener('click', () => {
      const isOpen = body.classList.contains('open');

      if (isOpen) {
        body.classList.remove('open');
        header.setAttribute('aria-expanded', 'false');
      } else {
        body.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });
}


/* ===========================
   FAQ ACCORDION
   =========================== */

function initFAQ() {
  const questions = document.querySelectorAll('.faq-question');

  questions.forEach(q => {
    q.addEventListener('click', () => {
      const answer = q.nextElementSibling;
      const isOpen = answer.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
      document.querySelectorAll('.faq-question').forEach(btn => btn.classList.remove('active'));

      if (!isOpen) {
        answer.classList.add('open');
        q.classList.add('active');
      }
    });
  });
}


/* ===========================
   INDEX NAVIGATION
   =========================== */

function initIndexNav() {
  const links = document.querySelectorAll('.index-link');
  const sections = [];

  links.forEach(link => {
    const targetId = link.dataset.target;
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      sections.push({ link, el: targetEl });
    }

    link.addEventListener('click', () => {
      if (targetEl) {
        // Open the section if collapsed
        const header = targetEl.querySelector('.section-header');
        const sectionName = header?.dataset.section;
        const body = document.getElementById(`${sectionName}-body`);
        if (body && !body.classList.contains('open')) {
          body.classList.add('open');
          header.setAttribute('aria-expanded', 'true');
        }

        const offset = 100; // top-bar + index-nav height
        const y = targetEl.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  // Highlight active on scroll
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120;

    let activeIndex = 0;
    sections.forEach((s, i) => {
      if (s.el.offsetTop <= scrollY) {
        activeIndex = i;
      }
    });

    links.forEach(l => l.classList.remove('active'));
    if (links[activeIndex]) {
      links[activeIndex].classList.add('active');
    }
  });
}


/* ===========================
   STICKY CTA
   =========================== */

function initStickyCTA() {
  const stickyCTA = document.getElementById('sticky-cta');
  const heroSection = document.querySelector('.hero-section');
  if (!stickyCTA || !heroSection) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        stickyCTA.classList.remove('visible');
      } else {
        stickyCTA.classList.add('visible');
      }
    },
    { threshold: 0.1 }
  );

  observer.observe(heroSection);
}


function scrollToPurchase() {
  const pricingSection = document.getElementById('section-pricing');
  if (pricingSection) {
    const header = pricingSection.querySelector('.section-header');
    const body = document.getElementById('pricing-body');
    if (body && !body.classList.contains('open')) {
      body.classList.add('open');
      header.setAttribute('aria-expanded', 'true');
    }

    const offset = 100;
    const y = pricingSection.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}


/* ===========================
   PAGE NAVIGATION
   =========================== */

function goToPurchase() {
  const mainPage = document.getElementById('main-page');
  const purchasePage = document.getElementById('purchase-page');

  mainPage.classList.add('hidden');
  purchasePage.classList.remove('hidden');
  window.scrollTo(0, 0);
}

function goBackToMain() {
  const mainPage = document.getElementById('main-page');
  const purchasePage = document.getElementById('purchase-page');

  purchasePage.classList.add('hidden');
  mainPage.classList.remove('hidden');
}


/* ===========================
   PURCHASE FORM
   =========================== */

let quantity = 2;

function initPurchaseForm() {
  updateSummary();

  // Ticket type change
  document.querySelectorAll('input[name="ticket"]').forEach(input => {
    input.addEventListener('change', updateSummary);
  });
}

function changeQty(delta) {
  quantity = Math.max(2, Math.min(6, quantity + delta));
  const qtyDisplay = document.getElementById('qty-value');
  if (qtyDisplay) qtyDisplay.textContent = quantity;
  updateSummary();
}

function updateSummary() {
  const ticketType = document.querySelector('input[name="ticket"]:checked')?.value || 'standard';
  const price = ticketType === 'premium' ? 35000 : 25000;
  const total = price * quantity;
  const typeName = ticketType === 'premium' ? 'PREMIUM' : 'STANDARD';

  const summaryTicket = document.getElementById('summary-ticket');
  const summaryTotal = document.getElementById('summary-total');

  if (summaryTicket) summaryTicket.textContent = `${typeName} x ${quantity}`;
  if (summaryTotal) summaryTotal.textContent = `₩${total.toLocaleString()}`;
}


/* ===========================
   SCROLL ANIMATIONS
   =========================== */

function initScrollAnimations() {
  const elements = document.querySelectorAll('.benefit-card, .step-card, .pricing-card, .review-card');

  elements.forEach(el => {
    el.classList.add('fade-in-up');
    observeElement(el);
  });
}

function observeElement(el) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('visible');
        observer.unobserve(el);
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );
  observer.observe(el);
}
