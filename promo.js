// 首頁「最新課程・活動」輪播
// 新增一則：在 index.html 的 .promo-track 裡複製一個 <article class="promo-slide">
// 加上 data-until="YYYY-MM-DD"，那天過後就會自動隱藏
(() => {
  const section = document.querySelector('#workshop');
  const track = section.querySelector('.promo-track');
  const dotsBox = section.querySelector('.promo-dots');
  const today = new Date().toLocaleDateString('sv'); // YYYY-MM-DD, local time

  for (const slide of track.querySelectorAll('.promo-slide')) {
    if (slide.dataset.until && today > slide.dataset.until) slide.remove();
  }
  const slides = [...track.querySelectorAll('.promo-slide')];
  if (!slides.length) { section.remove(); return; }

  // 點海報放大
  const poster = document.querySelector('#poster');
  for (const button of track.querySelectorAll('.promo-poster')) {
    button.addEventListener('click', () => {
      const img = button.querySelector('img');
      document.querySelector('#poster-photo').src = img.src;
      document.querySelector('#poster-photo').alt = img.alt;
      poster.showModal();
    });
  }
  poster.addEventListener('click', (event) => { if (event.target === poster) poster.close(); });

  if (slides.length === 1) { section.classList.add('single'); return; }

  let current = 0;
  const dots = slides.map((slide, i) => {
    slide.setAttribute('aria-label', `${i + 1} / ${slides.length}`);
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', slide.querySelector('h3').textContent);
    dot.addEventListener('click', () => go(i));
    dotsBox.append(dot);
    return dot;
  });

  // 輪播高度跟著目前這一則走，避免短的那則下面留一大塊空白
  function fitHeight() {
    track.style.height = `${slides[current].offsetHeight}px`;
  }
  function mark(i) {
    current = i;
    dots.forEach((dot, k) => dot.setAttribute('aria-selected', String(k === i)));
    fitHeight();
  }
  window.addEventListener('resize', fitHeight);
  for (const img of track.querySelectorAll('img')) img.addEventListener('load', fitHeight);
  function go(i) {
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[n].offsetLeft - track.offsetLeft, behavior: 'smooth' });
    mark(n);
  }
  section.querySelector('.promo-prev').addEventListener('click', () => go(current - 1));
  section.querySelector('.promo-next').addEventListener('click', () => go(current + 1));

  // 手指滑動後，圓點跟著更新
  let scrollTimer;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => mark(Math.round(track.scrollLeft / track.clientWidth)), 80);
  }, { passive: true });

  // 自動輪播：每 6 秒換一則；客人在看、在滑或畫面不在時暫停
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = false, visible = false;
  const pause = () => { paused = true; };
  const resume = () => { paused = false; };
  section.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pause(); });
  section.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') resume(); });
  section.addEventListener('focusin', pause);
  section.addEventListener('focusout', resume);
  track.addEventListener('touchstart', () => { pause(); clearTimeout(touchTimer); }, { passive: true });
  let touchTimer;
  track.addEventListener('touchend', () => { touchTimer = setTimeout(resume, 8000); }, { passive: true });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.25 }).observe(track);

  mark(0);
  if (!reduceMotion) {
    setInterval(() => {
      if (!paused && visible && !document.hidden && !poster.open) go(current + 1);
    }, 6000);
  }
})();
