//this gives each gallery picture a place in the stack
const stack = Array.from(document.querySelectorAll('.gallery img'));
stack.forEach((img, n) => { img.dataset.pos = n; });
const stackMode = window.matchMedia('(max-width: 960px)');
//this skips the animation when reduced motion is turned on
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.setInterval(() => {
    if (!stackMode.matches) return;
    //this moves the front picture to the back of the stack
    const top = stack.find(img => img.dataset.pos === '0');
    top.dataset.pos = 'out';
    window.setTimeout(() => {
      stack.forEach(img => { if (img !== top) img.dataset.pos = String(Number(img.dataset.pos) - 1); });
      top.dataset.pos = String(stack.length - 1);
    }, 450);
  }, 3000);
}

//these extra cards let the carousel move smoothly from end to end
const track = document.getElementById('track');
const cards = Array.from(track.children);
const cardCount = cards.length;
const lastClone = cards[cardCount - 1].cloneNode(true);
const firstClone = cards[0].cloneNode(true);
lastClone.setAttribute('aria-hidden', 'true');
firstClone.setAttribute('aria-hidden', 'true');
track.insertBefore(lastClone, cards[0]);
track.appendChild(firstClone);
let i = 1;
let wrapping = false;
const go = d => {
  if (wrapping) return;
  i += d;
  track.style.setProperty('--i', i);
  if (i === 0 || i === cardCount + 1) {
    wrapping = true;
    window.setTimeout(() => {
      track.classList.add('no-transition');
      i = i === 0 ? cardCount : 1;
      track.style.setProperty('--i', i);
      track.offsetWidth;
      track.classList.remove('no-transition');
      wrapping = false;
    }, 500);
  }
};
document.getElementById('prev').onclick = () => go(-1);
document.getElementById('next').onclick = () => go(1);
//this moves to the next card every five seconds
window.setInterval(() => go(1), 5000);

//these entries hold each quote and the name of the person
const quotes = [
  { text: "I've already used all the guides. My wardrobe is looking better and my sewing confidence is slowly catching up.", attribution: 'Anonymous' },
  { text: "I'd been putting off fixing my favourite jeans for months. The guide made it so much easier than I expected.", attribution: 'Alex, DIY Guide Member' },
  { text: 'I came in knowing absolutely nothing about sewing. Left with a repaired shirt and a new skill.', attribution: 'Jamie, Workshop Participant' },
  { text: "My favourite trousers had a pretty bad tear. They're back in my wardrobe and honestly look better than before.", attribution: 'Morgan, Repair Service Customer' },
  { text: 'The instructions were simple, the process was actually fun, and I finally know what to do with a loose button.', attribution: 'Taylor, DIY Guide Member' }
];
let q = 0;
const quoteCopy = document.getElementById('quoteCopy');
const qt = document.getElementById('quoteText');
const quoteAttribution = document.getElementById('quoteAttribution');
let quoteFadeTimeout;
const qgo = d => {
  //this moves to the first or last quote when it reaches an end
  q = (q + d + quotes.length) % quotes.length;
  //this fades the quote out before changing it
  quoteCopy.classList.add('is-fading');
  window.clearTimeout(quoteFadeTimeout);
  quoteFadeTimeout = window.setTimeout(() => {
    qt.textContent = `“${quotes[q].text}”`;
    quoteAttribution.textContent = quotes[q].attribution ? `— ${quotes[q].attribution}` : '';
    quoteCopy.classList.remove('is-fading');
  }, 250);
};
let quoteTimer = window.setInterval(() => qgo(1), 5000);
const resetQuoteTimer = () => {
  window.clearInterval(quoteTimer);
  quoteTimer = window.setInterval(() => qgo(1), 5000);
};
document.getElementById('qPrev').onclick = () => { qgo(-1); resetQuoteTimer(); };
document.getElementById('qNext').onclick = () => { qgo(1); resetQuoteTimer(); };

//this stops the page from reloading and shows a thank you
document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('newsletterStatus').textContent = 'Thanks for signing up! You will receive a confirmation email shortly.)';
  event.currentTarget.reset();
});
