document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Product category tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const showcaseCards = document.querySelectorAll('.showcase-card');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');

      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      showcaseCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (target === 'all' || category === target) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Interactive size pills inside each showcase card
  const cellSelect = document.getElementById('cellType');

  function syncDropdown(sizeValue) {
    if (!cellSelect || !sizeValue) return;
    for (const option of cellSelect.options) {
      if (option.value === sizeValue) {
        cellSelect.value = option.value;
        break;
      }
    }
  }

  document.querySelectorAll('.showcase-card').forEach((card) => {
    const pills = card.querySelectorAll('.size-pill');
    const askBtn = card.querySelector('.btn-ask-brands');
    const formLink = card.querySelector('.card-cta');

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');

        const selectedSize = pill.getAttribute('data-size') || '';
        if (askBtn) {
          askBtn.setAttribute('data-selected', selectedSize);
        }
        if (formLink) {
          formLink.setAttribute('data-inquiry', selectedSize);
        }
        syncDropdown(selectedSize);
      });
    });

    if (askBtn) {
      askBtn.addEventListener('click', () => {
        const activePill = card.querySelector('.size-pill.active');
        const selectedSize =
          askBtn.getAttribute('data-selected') ||
          activePill?.getAttribute('data-size') ||
          askBtn.getAttribute('data-default') ||
          'Battery Cells';

        const text = encodeURIComponent(
          `Hello JM Technochem Pvt Ltd,\n` +
          `I am interested in ${selectedSize}. Please let me know which brands you are selling, pricing, and availability.`
        );
        window.open(`https://wa.me/919213231797?text=${text}`, '_blank', 'noopener,noreferrer');
      });
    }

    if (formLink) {
      formLink.addEventListener('click', () => {
        const inquiry = formLink.getAttribute('data-inquiry') || '';
        syncDropdown(inquiry);
      });
    }
  });

  // Inquiry form handlers (Email + WhatsApp)
  const inquiryForm = document.getElementById('inquiryForm');
  const whatsappBtn = document.getElementById('whatsappBtn');
  const feedback = document.getElementById('formFeedback');

  function getFormData() {
    const name = document.getElementById('name')?.value.trim() || '';
    const phone = document.getElementById('phone')?.value.trim() || '';
    const cellType = document.getElementById('cellType')?.value || '';
    const message = document.getElementById('message')?.value.trim() || '';
    return { name, phone, cellType, message };
  }

  function validateForm(data) {
    if (!data.name || !data.phone) {
      if (feedback) {
        feedback.textContent = 'Please enter your name/company and phone number.';
      }
      return false;
    }
    return true;
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getFormData();
      if (!validateForm(data)) return;

      const subject = encodeURIComponent(`Cell Inquiry: ${data.cellType} - ${data.name}`);
      const body = encodeURIComponent(
        `Hello JM Technochem Team,\n\n` +
        `Name / Company: ${data.name}\n` +
        `Phone: ${data.phone}\n` +
        `Cell Requirement: ${data.cellType}\n` +
        `Notes: ${data.message || 'Please let us know which brands you are selling, pricing, and availability.'}\n`
      );

      if (feedback) {
        feedback.textContent = 'Opening your email app addressed to jmtechnochempvt@gmail.com...';
      }
      window.location.href = `mailto:jmtechnochempvt@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const data = getFormData();

      const lines = [
        'Hello JM Technochem Pvt Ltd,',
        data.name ? `Name/Company: ${data.name}` : null,
        data.phone ? `Phone: ${data.phone}` : null,
        `Requirement: ${data.cellType}`,
        `Message: ${data.message || 'Please let me know which brands you are selling, pricing, and availability.'}`
      ].filter(Boolean);

      const text = encodeURIComponent(lines.join('\n'));

      if (feedback) {
        feedback.textContent = 'Opening WhatsApp chat with Raghav Aggarwal (+91 9213231797)...';
      }
      window.open(`https://wa.me/919213231797?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  }
});
