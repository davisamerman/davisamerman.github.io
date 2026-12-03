// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Copy email button
const copyBtn = document.querySelector('.copy');
const status = document.querySelector('.status');

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.copy);
    status.textContent = 'Email copied';
  } catch (err) {
    status.textContent = 'Copy failed. Select the email and copy it manually.';
  }
  setTimeout(() => { status.textContent = ''; }, 2500);
});

// Hide the photo if profile.jpg has not been uploaded yet
const photo = document.getElementById('photo');
photo.addEventListener('error', () => { photo.style.display = 'none'; });

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
