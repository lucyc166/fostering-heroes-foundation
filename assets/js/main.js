// ---------- mobile menu ----------
document.addEventListener('click', (e) => {
  if (e.target.closest('.burger')) {
    document.querySelector('.mobile-menu')?.classList.toggle('open');
  }
});

// ---------- inline donation card (donate page) ----------
document.querySelectorAll('.donate-card').forEach(card => {
  const freqBtns = card.querySelectorAll('.toggle button');
  const amtBtns = card.querySelectorAll('.amts button');
  const give = card.querySelector('.give');
  const fine = card.querySelector('.fine');
  let freq = card.querySelector('.toggle button.on')?.dataset.freq || 'monthly';
  let amt = +(card.querySelector('.amts button.on')?.dataset.amt || 50);
  const impact = {
    25:'$25 helps stock a mentorship workshop with supplies.',
    50:'$50/mo gives one teen a full year of weekly mentorship.',
    100:'$100 sends a foster youth to a day of Future Heroes Camp.',
    150:'$150 covers a camper’s gear and meals for the retreat.',
    250:'$250 fuels career workshops for a group of teens.',
    618:'Max individual AZ tax credit. May come back to you dollar for dollar.',
    1234:'Max joint AZ tax credit. May come back to you dollar for dollar.'
  };
  const render = () => {
    if (give) give.lastChild.textContent = (freq === 'monthly' ? `Give $${amt.toLocaleString()} / month` : `Give $${amt.toLocaleString()}`);
    if (fine) fine.textContent = impact[amt] || 'Every gift is Arizona tax-credit eligible.';
  };
  freqBtns.forEach(b => b.addEventListener('click', () => { freqBtns.forEach(x => x.classList.remove('on')); b.classList.add('on'); freq = b.dataset.freq; render(); }));
  amtBtns.forEach(b => b.addEventListener('click', () => { if (b.dataset.amt === 'other') return; amtBtns.forEach(x => x.classList.remove('on')); b.classList.add('on'); amt = +b.dataset.amt; render(); }));
  render();
});

// ---------- donation pop-up (Step Up style) ----------
(function () {
  const heroImg = 'assets/img/youth-2.jpg';
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="Make a donation">
      <button class="modal-close" aria-label="Close">&times;</button>
      <div class="modal-left" style="background-image:url('${heroImg}')">
        <div class="msg">
          <h3>Your gift will change a foster youth's life</h3>
          <p>Every dollar funds mentorship, skills and camp for Arizona teens aging out of care. Thank you for being a hero.</p>
        </div>
      </div>
      <div class="modal-right">
        <div class="modal-secure"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Secure Donation</div>
        <div class="modal-tabs">
          <button data-freq="once">Give once</button>
          <button class="on" data-freq="monthly"><svg class="hrt" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>Monthly</button>
          <button data-freq="annually">Annually</button>
        </div>
        <div class="modal-amts">
          <button data-amt="1234">$1,234</button>
          <button data-amt="618">$618</button>
          <button data-amt="250">$250</button>
          <button data-amt="100">$100</button>
          <button class="on" data-amt="55">$55</button>
          <button data-amt="25">$25</button>
        </div>
        <div class="modal-custom"><span>$</span><input type="text" inputmode="numeric" value="55" aria-label="Custom amount"><span class="cur">USD</span></div>
        <label class="modal-dedicate"><input type="checkbox"> Dedicate this donation</label>
        <div class="modal-impact">Every gift is Arizona tax-credit eligible, up to $618 single or $1,234 joint.</div>
        <button class="modal-donate"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Donate $55 / month</button>
        <a class="modal-fulllink" href="donate.html">See full Arizona tax-credit details</a>
      </div>
    </div>`;
  document.body.appendChild(modal);

  const freqBtns = modal.querySelectorAll('.modal-tabs button');
  const amtBtns = modal.querySelectorAll('.modal-amts button');
  const custom = modal.querySelector('.modal-custom input');
  const donateBtn = modal.querySelector('.modal-donate');
  const impactEl = modal.querySelector('.modal-impact');
  let freq = 'monthly', amt = 55;

  const suffix = () => freq === 'monthly' ? ' / month' : (freq === 'annually' ? ' / year' : '');
  const impacts = {
    25:'$25 helps stock a mentorship workshop with supplies.',
    55:'$55 gives a teen a month of weekly mentorship.',
    100:'$100 sends a foster youth to a day of Future Heroes Camp.',
    250:'$250 fuels career workshops for a group of teens.',
    618:'$618 is the max individual Arizona tax credit. It can come back to you dollar for dollar.',
    1234:'$1,234 is the max joint Arizona tax credit. It can come back to you dollar for dollar.'
  };
  const render = () => {
    const n = amt.toLocaleString();
    donateBtn.lastChild.textContent = `Donate $${n}${suffix()}`;
    impactEl.textContent = impacts[amt] || 'Every gift is Arizona tax-credit eligible.';
  };
  freqBtns.forEach(b => b.addEventListener('click', () => { freqBtns.forEach(x => x.classList.remove('on')); b.classList.add('on'); freq = b.dataset.freq; render(); }));
  amtBtns.forEach(b => b.addEventListener('click', () => { amtBtns.forEach(x => x.classList.remove('on')); b.classList.add('on'); amt = +b.dataset.amt; custom.value = amt; render(); }));
  custom.addEventListener('input', () => { const v = parseInt(custom.value.replace(/[^0-9]/g, ''), 10); if (!isNaN(v)) { amt = v; amtBtns.forEach(x => x.classList.remove('on')); render(); } });

  const open = () => { modal.classList.add('open'); document.body.style.overflow = 'hidden'; render(); };
  const close = () => { modal.classList.remove('open'); document.body.style.overflow = ''; };
  modal.querySelector('.modal-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  // open on any primary Donate / Give / Sponsor button
  const triggers = document.querySelectorAll('[data-donate], a.btn-blue[href="donate.html"], a.btn-ghost-white[href="donate.html"], .nav .btn-blue, .mobile-menu .btn-blue');
  triggers.forEach(t => t.addEventListener('click', (e) => { e.preventDefault(); open(); }));
})();
