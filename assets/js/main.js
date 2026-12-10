// mobile menu toggle
document.addEventListener('click', (e) => {
  if (e.target.closest('.burger')) {
    document.querySelector('.mobile-menu')?.classList.toggle('open');
  }
});

// donation card: frequency + amount selection (demo interactivity)
document.querySelectorAll('.donate-card').forEach(card => {
  const freqBtns = card.querySelectorAll('.toggle button');
  const amtBtns = card.querySelectorAll('.amts button');
  const give = card.querySelector('.give');
  const fine = card.querySelector('.fine');
  let freq = 'monthly', amt = 50;
  const impact = {
    25: '$25 helps stock a mentorship workshop with supplies.',
    50: '$50/mo gives one teen a full year of weekly mentorship.',
    100: '$100 sends a foster youth to a day of Future Heroes Camp.',
    150: '$150 covers a camper’s gear and meals for the retreat.'
  };
  const render = () => {
    if (give) give.textContent = (freq === 'monthly' ? `Give $${amt} / month` : `Give $${amt}`);
    if (fine) fine.textContent = impact[amt] || 'Every gift is Arizona tax-credit eligible.';
  };
  freqBtns.forEach(b => b.addEventListener('click', () => {
    freqBtns.forEach(x => x.classList.remove('on')); b.classList.add('on');
    freq = b.dataset.freq; render();
  }));
  amtBtns.forEach(b => b.addEventListener('click', () => {
    if (b.dataset.amt === 'other') return;
    amtBtns.forEach(x => x.classList.remove('on')); b.classList.add('on');
    amt = +b.dataset.amt; render();
  }));
  render();
});
