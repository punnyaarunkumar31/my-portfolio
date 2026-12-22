// Open and close the mobile menu
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

// Underline the link for the section on screen
const links = nav.querySelectorAll('a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) =>
      link.classList.toggle('active', link.hash === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section').forEach((s) => observer.observe(s));

// Show the current year in the footer
document.querySelector('#year').textContent = new Date().getFullYear();