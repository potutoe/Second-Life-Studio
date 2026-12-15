//this finds the menu button and the navigation menu
const nav = document.querySelector('.nav');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

//this opens or closes the menu and updates the button label
const setNav = open => {
  nav.classList.toggle('open', open);
  navMenu.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};

//this opens or closes the menu when the button is clicked
navToggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
//this closes the menu after a page link is chosen
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setNav(false));
});
//this closes the menu with escape and returns focus to its button
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setNav(false);
    navToggle.focus();
  }
});

//this adds a button near the bottom of the page to return to the top
const backToTop = document.createElement('button');
backToTop.className = 'back-to-top';
backToTop.type = 'button';
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.innerHTML = '<span class="back-to-top-label">back to top</span><span class="back-to-top-arrow" aria-hidden="true">↑</span>';
document.body.appendChild(backToTop);

//this shows the button after scrolling down
const updateBackToTop = () => {
  backToTop.classList.toggle('is-visible', window.scrollY > 300);
};

//this scrolls smoothly to the top when the button is clicked
backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

window.addEventListener('scroll', updateBackToTop);
updateBackToTop();
