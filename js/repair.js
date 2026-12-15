// repair page: quote estimate and member quotes slider

// quote form: show a starting price
const quoteForm = document.getElementById('quoteForm');
const repairType = document.getElementById('repairType');
const estimate = document.getElementById('estimate');
const quoteStatus = document.getElementById('quoteStatus');
const estimateNote = '<small>Starting price only. Your final quote is confirmed by email.</small>';

// work out the estimate from the chosen repair and turnaround
const updateEstimate = () => {
  if (!repairType.value) {
    estimate.innerHTML = 'Estimate: choose a repair' + estimateNote;
    return;
  }
  const base = Number(repairType.value);
  // a value of 0 means "something else", which needs a manual quote
  if (base === 0) {
    estimate.innerHTML = 'Estimate: we’ll quote after we see it' + estimateNote;
    return;
  }
  const rush = quoteForm.elements.speed.value === 'rush';
  const price = rush ? Math.round(base * 1.5) : base;
  estimate.innerHTML = 'Estimate: from $' + price + estimateNote;
};

repairType.addEventListener('change', updateEstimate);
quoteForm.addEventListener('change', updateEstimate);

// stop the form from refreshing the page and show a simple thank you
quoteForm.addEventListener('submit', event => {
  event.preventDefault();
  // replace this with a real submit (fetch to your backend or a form service)
  quoteStatus.textContent =
    `Thanks, ${quoteForm.elements.name.value}! We’ll email your quote to ` +
    `${quoteForm.elements.email.value} within two working days.`;
  quoteForm.reset();
  updateEstimate();
});

// member quotes slider
const quotes = [
  { text: "My favourite trousers had a pretty bad tear. They're back in my wardrobe and honestly look better than before.", attribution: 'Morgan, Repair Service Customer' },
  { text: "I'd been putting off fixing my favourite jeans for months. The guide made it so much easier than I expected.", attribution: 'Alex, DIY Guide Member' },
  { text: 'I came in knowing absolutely nothing about sewing. Left with a repaired shirt and a new skill.', attribution: 'Jamie, Workshop Participant' },
  { text: 'The instructions were simple, the process was actually fun, and I finally know what to do with a loose button.', attribution: 'Taylor, DIY Guide Member' },
  { text: "I've already used all the guides. My wardrobe is looking better and my sewing confidence is slowly catching up.", attribution: 'Anonymous' }
];

let q = 0;
const quoteCopy = document.getElementById('quoteCopy');
const quoteText = document.getElementById('quoteText');
const quoteAttribution = document.getElementById('quoteAttribution');
let quoteFadeTimeout;

const qgo = d => {
  q = (q + d + quotes.length) % quotes.length;
  // fade out, change the words, then fade back in
  quoteCopy.classList.add('is-fading');
  window.clearTimeout(quoteFadeTimeout);
  quoteFadeTimeout = window.setTimeout(() => {
    quoteText.textContent = `“${quotes[q].text}”`;
    quoteAttribution.textContent = `— ${quotes[q].attribution}`;
    quoteCopy.classList.remove('is-fading');
  }, 250);
};

// change the quote automatically every five seconds
let quoteTimer = window.setInterval(() => qgo(1), 5000);
const resetQuoteTimer = () => {
  window.clearInterval(quoteTimer);
  quoteTimer = window.setInterval(() => qgo(1), 5000);
};

document.getElementById('qPrev').onclick = () => { qgo(-1); resetQuoteTimer(); };
document.getElementById('qNext').onclick = () => { qgo(1); resetQuoteTimer(); };