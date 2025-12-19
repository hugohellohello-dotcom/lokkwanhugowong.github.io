
// Smooth scrolling for anchor links
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const id = link.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  });
});

// Active nav link on scroll
const sections = ['#home', '#about', '#collab', '#contact'].map(sel => document.querySelector(sel));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const id = '#' + entry.target.id;
    const link = document.querySelector(`.nav-link[href="${id}"]`);
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link?.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0.1 });
sections.forEach(sec => observer.observe(sec));

// Chips toggle
const chips = document.querySelectorAll('.chip');
chips.forEach(chip => chip.addEventListener('click', () => chip.classList.toggle('active')));

// Back to top button
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.style.display = window.scrollY > 500 ? 'block' : 'none';
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Dynamic year
document.getElementById('year').textContent = new Date().getFullYear();

// CTA buttons
Array.from(document.querySelectorAll('.btn.primary, .btn.ghost')).forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Already handled by anchor default; kept for progressive enhancement
  });
});

// Contact form validation + simulated submit
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(id, message) {
  const el = document.getElementById(id);
  if (el) el.textContent = message || '';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  // Validate
  let valid = true;
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  setError('firstNameError', '');
  setError('lastNameError', '');
  setError('emailError', '');
  setError('messageError', '');

  if (!firstName) { setError('firstNameError', 'First name is required.'); valid = false; }
  if (!lastName) { setError('lastNameError', 'Last name is required.'); valid = false; }
  if (!email || !emailRegex.test(email)) { setError('emailError', 'Enter a valid email address.'); valid = false; }
  if (!message) { setError('messageError', 'Message cannot be empty.'); valid = false; }

  // Simulate submission
  if (valid) {
    const wantsNewsletter = document.getElementById('newsletter').checked;
    // Persist newsletter preference locally
    localStorage.setItem('newsletter_opt_in', wantsNewsletter ? 'yes' : 'no');

    statusEl.textContent = 'Thanks! Your message has been captured locally. Please email me directly if you need an immediate response.';
    statusEl.style.color = 'var(--success)';
    form.reset();
  } else {
    statusEl.textContent = 'Please fix the errors above and retry.';
    statusEl.style.color = 'var(--error)';
  }
});
