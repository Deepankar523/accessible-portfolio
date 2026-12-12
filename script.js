// Mobile menu
const menuBtn = document.getElementById('menu-toggle');
const navList = document.getElementById('nav-list');
menuBtn.addEventListener('click', () => {
  const open = navList.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// Theme toggle (remembers choice, respects system setting)
const themeBtn = document.getElementById('theme-toggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
let theme = 'light';
try {
  theme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
} catch (e) {
  theme = prefersDark ? 'dark' : 'light';
}

function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  themeBtn.setAttribute('aria-pressed', t === 'dark');
  themeBtn.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
}
applyTheme(theme);
themeBtn.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', theme); } catch (e) {}
  applyTheme(theme);
});

// Contact form
// To receive messages directly (no email app needed), create a free form at formspree.io
// and paste its URL here, like 'https://formspree.io/f/abcdwxyz'.
// While this is empty, the form opens Gmail with your message ready to send.
const FORM_ENDPOINT = '';
const MY_EMAIL = 'adeepankarreddy@gmail.com';

const form = document.getElementById('contact-form');
if (form) {
  const status = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalid = null;
    ['name', 'email', 'message'].forEach((id) => {
      const field = document.getElementById(id);
      const error = document.getElementById(id + '-error');
      if (!field.validity.valid) {
        error.textContent = field.validity.valueMissing
          ? 'Please enter your ' + id + '.'
          : 'Please enter a valid ' + id + ' address.';
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', id + '-error');
        if (!firstInvalid) firstInvalid = field;
      } else {
        error.textContent = '';
        field.removeAttribute('aria-invalid');
      }
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (FORM_ENDPOINT) {
      status.textContent = 'Sending your message...';
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, email: email, message: message })
      }).then((r) => {
        if (!r.ok) throw new Error('Request failed');
        status.textContent = 'Thank you. Your message was sent.';
        form.reset();
      }).catch(() => {
        status.textContent = 'Sorry, your message could not be sent. Please email me at ' + MY_EMAIL + '.';
      });
    } else {
      const subject = encodeURIComponent('Portfolio message from ' + name);
      const body = encodeURIComponent(message + '\n\nReply to: ' + email);
      const url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + MY_EMAIL + '&su=' + subject + '&body=' + body;
      window.open(url, '_blank', 'noopener');
      status.textContent = 'Gmail is opening in a new tab with your message. Press Send there to finish.';
      form.reset();
    }
  });
}