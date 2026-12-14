// Navigation & Scroll to Top
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  const stb = document.getElementById('stb');
  const progress = document.getElementById('scrollProgress');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  if (stb) stb.classList.toggle('show', window.scrollY > 300);
  if (progress) {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${total > 0 ? (window.scrollY / total) * 100 : 0}%`;
  }
});

// Mobile Menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', navLinks.classList.contains('open').toString());
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Smooth Scrolling for In-Page Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const targetId = a.getAttribute('href');
    if (targetId && targetId !== '#') {
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// Skills Category Tabs
function switchTab(btn, id) {
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('on'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('on'));
  btn.classList.add('on');
  const targetPanel = document.getElementById(id);
  if (targetPanel) {
    targetPanel.classList.add('on');
  }
}
window.switchTab = switchTab;

// Scroll Reveal Animations
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('vis');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Animated Number Counters
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const text = el.textContent;
      const num = parseFloat(text);
      if (!isNaN(num) && !el.dataset.counted) {
        el.dataset.counted = '1';
        let start = 0, dur = 1500, step = 16;
        const inc = num / (dur / step);
        const timer = setInterval(() => {
          start += inc;
          if (start >= num) {
            start = num;
            clearInterval(timer);
          }
          el.textContent = (Number.isInteger(num) ? Math.floor(start) : start.toFixed(0)) + 
            (text.includes('+') ? '+' : text.includes('%') ? '%' : '');
        }, step);
      }
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => countObs.observe(el));

// Contact Form Submission Handler
function handleForm(e) {
  e.preventDefault();
  const btn = document.getElementById('subBtn');
  if (btn) {
    btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
    btn.style.background = 'linear-gradient(135deg, #15803d, #16a34a)';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      btn.style.background = '';
      e.target.reset();
    }, 3000);
  }
}
window.handleForm = handleForm;

// Certification Filter Functionality
document.querySelectorAll('.cert-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cert-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.cert-card').forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'flex';
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px)';
        setTimeout(() => {
          card.style.transition = 'all 0.4s cubic-bezier(.16, 1, .3, 1)';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 30);
      } else {
        card.style.display = 'none';
      }
    });
  });

  // Pointer glow and subtle card tilt
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', e => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
      cursorGlow.style.opacity = '1';
    });
    document.documentElement.addEventListener('mouseleave', () => cursorGlow.style.opacity = '0');
  }

  document.querySelectorAll('.proj-card, .cert-card, .edu-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      if (!window.matchMedia('(pointer: fine)').matches) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 4}deg) translateY(-6px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  // Highlight the current section in navigation
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('main section[id], section[id]').forEach(section => navObserver.observe(section));
});
