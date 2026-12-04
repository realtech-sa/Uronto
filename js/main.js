/* URONTO — shared layout + interactions */
(function () {
  const PHONE = '01823-766000';
  const TEL = 'tel:+8801823766000';
  const WA = 'https://wa.me/8801823766000';
  const MAIL = 'urontoservice@gmail.com';
  const FB = 'https://www.facebook.com/urontoservice/';
  window.URONTO = { PHONE, TEL, WA, MAIL, FB };

  /* ---------- Icon sprite ---------- */
  const P = {
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M15 18l-6-6 6-6"/>',
    right: '<path d="M9 18l6-6-6-6"/>',
    ext: '<path d="M7 17L17 7M8 7h9v9"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    pin: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    truck: '<path d="M1 4h14v12H1zM15 9h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    box: '<path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
    home: '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    vol: '<path d="M11 5L6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
    mute: '<path d="M11 5L6 9H2v6h4l5 4zM23 9l-6 6M17 9l6 6"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-3-3 8-8-2.3-2.3a4 4 0 0 0-5-5L14 6z"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
  };
  const sprite = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    Object.entries(P).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('') + '</svg>';
  const I = (n, c = '') => `<svg class="ico ${c}"><use href="#i-${n}"/></svg>`;
  window.I = I;

  const FBLOGO = '<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M13.4 19.5v-6.2h2.1l.3-2.4h-2.4V9.4c0-.7.2-1.2 1.2-1.2h1.3V6.1c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.6H8.7v2.4h2.1v6.2z"/></svg>';
  const WALOGO = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.5-8.5z"/></svg>';
  window.FBLOGO = FBLOGO; window.WALOGO = WALOGO;

  /* ---------- Header ---------- */
  const page = document.body.dataset.page || 'home';
  const navItems = [
    ['index.html#services', 'Services', 'সার্ভিস', 'services'],
    ['pricing.html', 'Pricing', 'মূল্য', 'pricing'],
    ['index.html#work', 'Our Work', 'আমাদের কাজ', 'work'],
    ['index.html#reviews', 'Reviews', 'রিভিউ', 'reviews'],
    ['index.html#areas', 'Service areas', 'এলাকা', 'areas'],
    ['contact.html', 'Contact', 'যোগাযোগ', 'contact'],
  ];
  const navHTML = navItems.map(([h, en, bn, k]) => `<a href="${h}" class="${k === page ? 'on' : ''}" data-bn="${bn}">${en}</a>`).join('');
  const header = `
  <header class="hdr" id="hdr"><div class="wrap">
    <a href="index.html" class="logo" aria-label="Uronto home"><img src="assets/img/logo-icon.png" alt=""><span>URONTO</span></a>
    <nav class="nav">${navHTML}</nav>
    <div class="hdr-r">
      <div class="lang" role="group" aria-label="Language"><button class="on" data-lang="en">EN</button><button data-lang="bn">বাংলা</button></div>
      <a href="index.html#quote" class="btn btn-p btn-pill">${I('arrow')}<span data-bn="ফ্রি কোটেশন">Instant Quotation</span></a>
      <a href="${TEL}" class="icbtn" aria-label="Call">${I('phone')}</a>
      <button class="icbtn burger" id="burger" aria-label="Menu">${I('menu')}</button>
    </div>
  </div></header>
  <nav class="mnav" id="mnav">${navHTML}<a href="${WA}" target="_blank" rel="noopener">WhatsApp ${PHONE}</a></nav>`;

  /* ---------- Footer ---------- */
  const footer = `
  <footer class="ftr"><div class="wrap">
    <div class="ftr-top">
      <div>
        <a href="index.html" class="logo-box"><img src="assets/img/logo-icon.png" alt=""><b>URONTO</b></a>
        <p>Home &amp; Office Relocation Specialist. Professional shifting and deep cleaning services in Dhaka, Bangladesh.</p>
        <div class="ftr-contact">
          <a href="${TEL}">${I('phone')} ${PHONE}</a>
          <a href="mailto:${MAIL}">${I('mail')} ${MAIL}</a>
        </div>
        <div class="socials">
          <a href="${FB}" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8.3v3.2h2.6V21H14v-9.3h2.6l.4-3.2z"/></svg></a>
          <a href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${WALOGO}</a>
          <a href="mailto:${MAIL}" aria-label="Email">${I('mail')}</a>
        </div>
      </div>
      <div><h5>Services</h5><ul>
        <li><a href="index.html#services">Home Shifting</a></li><li><a href="index.html#services">Office Relocation</a></li>
        <li><a href="index.html#services">Packing &amp; Wrapping</a></li><li><a href="index.html#services">Furniture Handling</a></li>
        <li><a href="index.html#services">Deep Cleaning</a></li><li><a href="index.html#services">Sofa &amp; Carpet Cleaning</a></li></ul></div>
      <div><h5>Company</h5><ul>
        <li><a href="index.html#work">Our work</a></li><li><a href="index.html#reviews">Reviews</a></li>
        <li><a href="pricing.html">Pricing</a></li><li><a href="index.html#faq">FAQ</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h5>Dhaka areas</h5><ul>
        <li><a href="index.html#areas">Uttara</a></li><li><a href="index.html#areas">Gulshan</a></li><li><a href="index.html#areas">Banani</a></li>
        <li><a href="index.html#areas">Dhanmondi</a></li><li><a href="index.html#areas">Mirpur</a></li><li><a href="index.html#areas">All areas</a></li></ul></div>
      <div><h5>Help</h5><ul>
        <li><a href="${TEL}">Call hotline</a></li><li><a href="${WA}" target="_blank" rel="noopener">WhatsApp us</a></li>
        <li><a href="contact.html">Book a free survey</a></li><li><a href="index.html#quote">Get instant quotation</a></li></ul></div>
    </div>
    <h6 style="color:#fff;font-size:12px;letter-spacing:1px;text-transform:uppercase;margin-bottom:12px">Verified &amp; secure</h6>
    <div class="ftr-box">
      <div>
        <a href="${FB}" target="_blank" rel="noopener" class="btn btn-d btn-sm" style="margin-bottom:12px">${FBLOGO} Facebook · 105K+ followers ${I('ext')}</a>
        <p>Official channels: facebook.com/urontoservice · ${PHONE} · uronto.xyz</p>
      </div>
      <div>
        <h6>We accept</h6>
        <div class="pay"><span style="color:#e2136e">bKash</span><span style="color:#f6921e">Nagad</span><span style="color:#1e5aa8">Bank</span><span>Cash</span></div>
        <p>Pay only to the official numbers shared by the Uronto team. Final amount is agreed in writing before work starts.</p>
      </div>
    </div>
    <details><summary>Official Verification Notice</summary><p>URONTO Professional Shifting &amp; Cleaning Services. Official hotline &amp; WhatsApp: ${PHONE}. Email: ${MAIL}. Facebook: facebook.com/urontoservice. We are not affiliated with other pages or phone numbers using a similar name.</p></details>
    <details><summary>Shifting &amp; cleaning guides</summary><p>Plan your move: list your items, book a free survey, get a written quote, and we handle packing, transport, unloading and setup. After shifting, book our deep cleaning so your new home is ready on day one.</p></details>
    <div class="ftr-bot"><span>© ${new Date().getFullYear()} URONTO. All rights reserved.</span><span>Privacy · Terms</span></div>
  </div></footer>
  <div class="fab">
    <a class="fab-help" href="${TEL}">${I('chat')}<span>Help &amp; Support<small>Call our team</small></span></a>
    <a class="fab-wa" href="${WA}" target="_blank" rel="noopener">${WALOGO}<span data-bn="হোয়াটসঅ্যাপে চ্যাট">Chat on WhatsApp</span></a>
  </div>`;

  document.body.insertAdjacentHTML('afterbegin', sprite + header);
  document.body.insertAdjacentHTML('beforeend', footer);
  // render icon placeholders: <i data-i="phone"></i>
  document.querySelectorAll('[data-i]').forEach(el => { el.outerHTML = I(el.dataset.i, el.className); });

  /* ---------- Header behaviour ---------- */
  const hdr = document.getElementById('hdr');
  const onScroll = () => hdr.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const mnav = document.getElementById('mnav');
  document.getElementById('burger').onclick = () => mnav.classList.toggle('open');
  mnav.addEventListener('click', e => { if (e.target.tagName === 'A') mnav.classList.remove('open'); });

  /* ---------- Language toggle ---------- */
  function setLang(l) {
    document.querySelectorAll('[data-bn]').forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = l === 'bn' ? el.dataset.bn : el.dataset.en;
    });
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    document.documentElement.lang = l;
    try { localStorage.setItem('uronto-lang', l); } catch (e) {}
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
  try { if (localStorage.getItem('uronto-lang') === 'bn') setLang('bn'); } catch (e) {}

  /* ---------- Quotation → WhatsApp ---------- */
  document.querySelectorAll('form[data-wa]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const lines = [f.dataset.wa];
    f.querySelectorAll('input,select,textarea').forEach(i => { if (i.value.trim()) lines.push(`${i.dataset.label || i.name}: ${i.value.trim()}`); });
    window.open(`${WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  }));

  /* ---------- Hero player ---------- */
  const pl = document.getElementById('player');
  if (pl) {
    const v = pl.querySelector('video'), scr = pl.querySelector('.screen'), bar = pl.querySelector('.progress i');
    const title = pl.querySelector('[data-title]'), top = pl.querySelector('[data-top]');
    const pauseBtn = pl.querySelector('.c-pause'), soundBtn = pl.querySelector('.c-sound');
    const sync = () => {
      scr.classList.toggle('paused', v.paused);
      pauseBtn.innerHTML = v.paused ? `${I('play')} Play` : `${I('pause')} Pause`;
      soundBtn.innerHTML = v.muted ? `${I('vol')} Watch with sound` : `${I('mute')} Mute`;
    };
    v.addEventListener('timeupdate', () => { bar.style.width = (v.currentTime / v.duration * 100 || 0) + '%'; });
    ['play', 'pause', 'volumechange'].forEach(ev => v.addEventListener(ev, sync));
    const toggle = () => (v.paused ? v.play() : v.pause());
    scr.onclick = toggle; pauseBtn.onclick = toggle;
    soundBtn.onclick = () => { v.muted = !v.muted; if (v.paused) v.play(); };
    pl.querySelectorAll('.tab').forEach(t => t.onclick = () => {
      pl.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x === t));
      v.src = t.dataset.src; title.textContent = t.dataset.label; top.textContent = t.dataset.top;
      v.play().catch(() => {});
    });
    sync();
  }

  /* ---------- Carousels ---------- */
  document.querySelectorAll('.car').forEach(c => {
    const tr = c.querySelector('.car-track'), cnt = c.querySelector('.car-count'), bar = c.querySelector('.car-bar i');
    const step = () => tr.firstElementChild.getBoundingClientRect().width + 18;
    const pages = () => Math.max(1, Math.ceil((tr.scrollWidth - 4) / tr.clientWidth));
    const upd = () => {
      const max = tr.scrollWidth - tr.clientWidth, p = max > 0 ? tr.scrollLeft / max : 0, n = pages();
      cnt.textContent = `${Math.min(n, Math.round(p * (n - 1)) + 1)} / ${n}`;
      bar.style.width = 100 / n + '%'; bar.style.transform = `translateX(${p * (n - 1) * 100}%)`;
    };
    c.querySelector('[data-prev]').onclick = () => tr.scrollBy({ left: -step(), behavior: 'smooth' });
    c.querySelector('[data-next]').onclick = () => tr.scrollBy({ left: step(), behavior: 'smooth' });
    tr.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  });

  /* hover-to-play portfolio videos */
  document.querySelectorAll('.ph video').forEach(v => {
    const card = v.closest('.ph');
    card.addEventListener('mouseenter', () => v.play().catch(() => {}));
    card.addEventListener('mouseleave', () => v.pause());
    card.addEventListener('click', () => (v.paused ? v.play() : v.pause()));
  });

  /* ---------- Contact seg ---------- */
  document.querySelectorAll('.seg').forEach(s => s.querySelectorAll('button').forEach(b => b.onclick = () => {
    s.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    const f = s.closest('form'); if (f) { f.dataset.wa = b.dataset.wa; f.querySelector('.msg-field').style.display = b.dataset.msg === '0' ? 'none' : ''; }
  }));

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
})();
