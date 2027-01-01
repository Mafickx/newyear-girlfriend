
const START_DATE = new Date('2026-11-01T20:50:00');

const LETTER_TEXT = `Соня, зайка моя, с Новым годом!

Я часто вспоминаю этот год, и один момент греет меня особенно сильно. Когда я приехал из Северобайкальска, мы на следующий же день пошли в кино. И там, в полумраке зала, ты тихо легла мне на плечо. В тот момент я почувствовал такое спокойствие и нежность, что понял: вот оно, самое настоящее счастье - быть рядом с тобой. Ты для меня значишь невероятно много. Ты — мой дом, моя поддержка и мой самый близкий человек. С тобой даже обычные дни становятся особенными.

В новом году я хочу пожелать исполнения нашей общей мечты - чтобы мы наконец съехались. Я очень жду этого, ведь каждый день, проведённый вместе, делает мою жизнь полнее и счастливее. Пусть этот год станет для нас годом новых начинаний и осуществления задуманного. 

Я тебя очень люблю, зайка. С праздником!`;

const TYPING_SPEED = 38;


const PHOTOS = [
  { src: 'photos/1.jpg', caption: 'Наша первое фото' },
  { src: 'photos/2.jpg', caption: 'Стичи)' },
  { src: 'photos/3.jpg', caption: 'Подарок от тебя' },
  { src: 'photos/4.jpg', caption: 'Мы <3' },
  { src: 'photos/5.jpg', caption: 'Лучший подарок^^' },
  { src: 'photos/6.jpg', caption: '' },
  { src: 'photos/7.png', caption: 'Котик UwU' },
  { src: 'photos/8.png', caption: 'Первый подарок' },
];



const snowContainer = document.getElementById('snow');
const snowflakes = ['❄', '❅', '❆', '•', '*'];

function createSnowflake() {
  const flake = document.createElement('div');
  flake.className = 'snowflake';
  flake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
  flake.style.left = Math.random() * 100 + 'vw';
  flake.style.fontSize = (Math.random() * 15 + 8) + 'px';
  flake.style.animationDuration = (Math.random() * 5 + 5) + 's';
  flake.style.opacity = Math.random() * 0.5 + 0.4;

  snowContainer.appendChild(flake);
  setTimeout(() => flake.remove(), 12000);
}

setInterval(createSnowflake, 150);
for (let i = 0; i < 30; i++) {
  setTimeout(createSnowflake, i * 100);
}


const starsContainer = document.getElementById('stars');
const STAR_COUNT = 40;

for (let i = 0; i < STAR_COUNT; i++) {
  const star = document.createElement('span');
  star.className = 'star';

  const size = Math.random() * 3 + 1.5;
  star.style.setProperty('--size', size + 'px');
  star.style.left = Math.random() * 100 + 'vw';
  star.style.top = Math.random() * 100 + 'vh';
  star.style.setProperty('--dur', (Math.random() * 2.5 + 1.5) + 's');
  star.style.setProperty('--delay', (Math.random() * 3) + 's');

  starsContainer.appendChild(star);
}


function buildGarland() {
  const svg = document.getElementById('garland');
  if (!svg) return;

  svg.innerHTML = '';

  const W = window.innerWidth;
  const H = 190;
  if (!W) return;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);

  const scallops  = Math.max(2, Math.round(W / 220));
  const scallopW  = W / scallops;
  const topY      = 22;
  const peakDroop = Math.min(105, scallopW * 0.42);
  const ctrlY     = 2 * peakDroop - topY;

  let d = `M 0 ${topY}`;
  for (let i = 0; i < scallops; i++) {
    const startX = i * scallopW;
    const endX   = (i + 1) * scallopW;
    const ctrlX  = startX + scallopW / 2;
    d += ` Q ${ctrlX} ${ctrlY} ${endX} ${topY}`;
  }

  const NS = 'http://www.w3.org/2000/svg';

  const wire = document.createElementNS(NS, 'path');
  wire.setAttribute('d', d);
  wire.setAttribute('fill', 'none');
  wire.setAttribute('stroke', 'rgba(190, 170, 130, 0.45)');
  wire.setAttribute('stroke-width', '2');
  wire.setAttribute('stroke-linecap', 'round');
  svg.appendChild(wire);

  const pathLength = wire.getTotalLength();
  const spacing = 42;
  const bulbCount = Math.max(6, Math.floor(pathLength / spacing));

  const colors = [
    '#ff3d7f',
    '#ffd54a',
    '#5ef2ff',
    '#b86bff',
    '#ff9a3d',
    '#4dff88'
  ];

  for (let i = 0; i < bulbCount; i++) {
    const t = (i + 0.5) / bulbCount;
    const pt = wire.getPointAtLength(t * pathLength);
    const col = colors[i % colors.length];

    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'bulb');
    g.style.setProperty('--c', col);
    g.style.animationDelay = (Math.random() * 2.4).toFixed(2) + 's';
    g.style.animationDuration = (1.4 + Math.random() * 1.4).toFixed(2) + 's';

    const light = document.createElementNS(NS, 'circle');
    light.setAttribute('cx', pt.x);
    light.setAttribute('cy', pt.y + 6);
    light.setAttribute('r', 5.5);
    light.setAttribute('fill', col);

    g.appendChild(light);
    svg.appendChild(g);
  }
}

buildGarland();

let garlandResizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(garlandResizeTimer);
  garlandResizeTimer = setTimeout(buildGarland, 200);
});



const glow = document.getElementById('cursorGlow');

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let currentX = targetX;
let currentY = targetY;
let rafId = null;

function animateGlow() {
  currentX += (targetX - currentX) * 0.15;
  currentY += (targetY - currentY) * 0.15;

  glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

  if (
    Math.abs(targetX - currentX) > 0.5 ||
    Math.abs(targetY - currentY) > 0.5
  ) {
    rafId = requestAnimationFrame(animateGlow);
  } else {
    rafId = null;
  }
}

function moveGlow(x, y) {
  targetX = x;
  targetY = y;
  if (!rafId) rafId = requestAnimationFrame(animateGlow);
}

window.addEventListener('mousemove', (e) => {
  glow.classList.add('visible');
  moveGlow(e.clientX, e.clientY);
});

window.addEventListener('mouseleave', () => {
  glow.classList.remove('visible');
});


const elDays    = document.getElementById('days');
const elHours   = document.getElementById('hours');
const elMinutes = document.getElementById('minutes');
const elSeconds = document.getElementById('seconds');

const lblDays    = document.getElementById('daysLabel');
const lblHours   = document.getElementById('hoursLabel');
const lblMinutes = document.getElementById('minutesLabel');
const lblSeconds = document.getElementById('secondsLabel');

function pad(n) {
  return String(n).padStart(2, '0');
}

function plural(n, forms) {
  const n10 = n % 10;
  const n100 = n % 100;

  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
}

function setValue(el, value) {
  const str = String(value);
  if (el.textContent !== str) {
    el.textContent = str;
    el.classList.add('tick');
    setTimeout(() => el.classList.remove('tick'), 180);
  }
}

function updateCounter() {
  const now = new Date();
  const diff = now - START_DATE;

  if (diff < 0) {
    setValue(elDays, 0);
    setValue(elHours, '00');
    setValue(elMinutes, '00');
    setValue(elSeconds, '00');
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days    = Math.floor(totalSeconds / 86400);
  const hours   = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  setValue(elDays, days);
  setValue(elHours, pad(hours));
  setValue(elMinutes, pad(minutes));
  setValue(elSeconds, pad(seconds));

  lblDays.textContent    = plural(days,    ['день', 'дня', 'дней']);
  lblHours.textContent   = plural(hours,   ['час', 'часа', 'часов']);
  lblMinutes.textContent = plural(minutes, ['минута', 'минуты', 'минут']);
  lblSeconds.textContent = plural(seconds, ['секунда', 'секунды', 'секунд']);
}

updateCounter();
setInterval(updateCounter, 1000);


const btn      = document.getElementById('btn');
const overlay  = document.getElementById('letterOverlay');
const closeBtn = document.getElementById('letterClose');
const letterEl = overlay.querySelector('.letter');
const textEl   = document.getElementById('letterText');

let typingTimer = null;

function startTyping() {
  textEl.textContent = '';
  textEl.classList.remove('done');

  const chars = Array.from(LETTER_TEXT);
  let i = 0;

  typingTimer = setInterval(() => {
    if (i < chars.length) {
      textEl.textContent += chars[i];
      i++;

      if (letterEl.scrollHeight > letterEl.clientHeight) {
        letterEl.scrollTop = letterEl.scrollHeight;
      }
    } else {
      clearInterval(typingTimer);
      typingTimer = null;
      textEl.classList.add('done');
    }
  }, TYPING_SPEED);
}

function openLetter() {
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }

  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');

  setTimeout(() => {
    if (overlay.classList.contains('open')) {
      startTyping();
    }
  }, 950);
}

function closeLetter() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');

  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }
}

btn.addEventListener('click', openLetter);
closeBtn.addEventListener('click', closeLetter);

overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeLetter();
});

// ==========================================
// 8. ГАЛЕРЕЯ + ЛАЙТБОКС (FLIP + слайд-перелистывание)
// ==========================================
const galleryBtn     = document.getElementById('galleryBtn');
const galleryOverlay = document.getElementById('galleryOverlay');
const galleryClose   = document.getElementById('galleryClose');
const galleryGrid    = document.getElementById('galleryGrid');

const lightbox            = document.getElementById('lightbox');
const lightboxMedia       = document.getElementById('lightboxMedia');
const lightboxImg         = document.getElementById('lightboxImg');
const lightboxPlaceholder = document.getElementById('lightboxPlaceholder');
const lightboxCaption     = document.getElementById('lightboxCaption');
const lightboxClose       = document.getElementById('lightboxClose');
const lightboxPrev        = document.getElementById('lightboxPrev');
const lightboxNext        = document.getElementById('lightboxNext');

let currentPhotoIndex = 0;
let flipAnimating = false;
let openFallback = null;
let swipeMoved = false;
let switching = false;
const preloaded = [];

function resetMediaTransform() {
  lightboxMedia.style.transition = '';
  lightboxMedia.style.transform = '';
  lightboxMedia.style.transformOrigin = '';
  lightboxMedia.style.opacity = '';
  lightbox.classList.remove('flipping');
  lightbox.classList.remove('switching');
  flipAnimating = false;
}

function buildGallery() {
  galleryGrid.innerHTML = '';

  if (!PHOTOS.length) {
    const empty = document.createElement('p');
    empty.className = 'gallery-empty';
    empty.textContent = 'Скоро здесь появятся наши фото 💖';
    galleryGrid.appendChild(empty);
    return;
  }

  PHOTOS.forEach((photo, i) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'gallery-item';
    item.style.setProperty('--i', i);
    item.setAttribute('aria-label', photo.caption || `Фото ${i + 1}`);

    const img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = photo.caption || '';
    img.src = photo.src;
    img.addEventListener('error', () => item.classList.add('missing'));

    const cap = document.createElement('span');
    cap.className = 'gallery-caption';
    cap.textContent = photo.caption || '';

    item.append(img, cap);
    item.addEventListener('click', () => openLightbox(i, item));

    galleryGrid.appendChild(item);
  });
}

// Предзагрузка, чтобы перелистывание было мгновенным
function preloadPhotos() {
  PHOTOS.forEach((photo) => {
    const im = new Image();
    im.src = photo.src;
    preloaded.push(im);
  });
}

function openGallery() {
  galleryOverlay.classList.add('open');
  galleryOverlay.setAttribute('aria-hidden', 'false');
}

function closeGallery() {
  galleryOverlay.classList.remove('open');
  galleryOverlay.setAttribute('aria-hidden', 'true');
}

// Мгновенная установка фото (без анимации)
function showPhoto(index) {
  if (!PHOTOS.length) return;

  currentPhotoIndex = (index + PHOTOS.length) % PHOTOS.length;
  const photo = PHOTOS[currentPhotoIndex];

  lightboxImg.classList.remove('hidden');
  lightboxPlaceholder.classList.remove('show');

  lightboxImg.onerror = () => {
    lightboxImg.classList.add('hidden');
    lightboxPlaceholder.classList.add('show');
  };

  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.caption || '';
  lightboxCaption.textContent = photo.caption || '';

  if (lightboxImg.complete && lightboxImg.naturalWidth === 0) {
    lightboxImg.onerror();
  }
}
function whenImageReady(img, cb) {
  const run = () => {
    if (img.decode) {
      img.decode().then(cb).catch(cb);
    } else {
      cb();
    }
  };

  if (img.complete && img.naturalWidth > 0) {
    run();
    return;
  }

  let called = false;
  const done = () => {
    if (called) return;
    called = true;
    img.removeEventListener('load', done);
    img.removeEventListener('error', done);
    run();
  };

  img.addEventListener('load', done);
  img.addEventListener('error', done);
  setTimeout(done, 300); // страховка, чтобы не зависнуть
}
// Плавное перелистывание: старая уезжает, новая выезжает с другой стороны
function animateSwitchTo(newIndex, dir) {
  if (switching || flipAnimating) return;

  switching = true;
  lightbox.classList.add('switching');

  const media = lightboxMedia;

  // 1. Старая картинка уезжает
  media.style.transition = 'transform 0.18s ease, opacity 0.18s ease';
  media.style.transform = `translateX(${-42 * dir}px) scale(0.96)`;
  media.style.opacity = '0';

  setTimeout(() => {
    // 2. Подменяем src
    showPhoto(newIndex);

    // 3. Ждём, пока новая картинка декодируется, и только потом анимируем
    const startEnter = () => {
      media.style.transition = 'none';
      media.style.transform = `translateX(${42 * dir}px) scale(1.04)`;
      media.style.opacity = '0';
      void media.offsetWidth;

      requestAnimationFrame(() => {
        media.style.transition =
          'transform 0.28s cubic-bezier(0.22, 0.8, 0.2, 1), opacity 0.28s ease';
        media.style.transform = 'translateX(0) scale(1)';
        media.style.opacity = '1';
      });

      setTimeout(() => {
        media.style.transition = '';
        media.style.transform = '';
        media.style.opacity = '';
        lightbox.classList.remove('switching');
        switching = false;
      }, 340);
    };

    whenImageReady(lightboxImg, startEnter);
  }, 190);
}

function changePhoto(direction) {
  if (!PHOTOS.length) return;
  if (switching || flipAnimating) return;

  const newIndex = (currentPhotoIndex + direction + PHOTOS.length) % PHOTOS.length;
  animateSwitchTo(newIndex, direction);
}

function openLightbox(index, tile) {
  if (openFallback) {
    clearTimeout(openFallback);
    openFallback = null;
  }

  const media = lightboxMedia;

  media.style.transition = 'none';
  media.style.opacity = '0';

  showPhoto(index);

  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');

  if (!tile) {
    media.style.opacity = '';
    media.style.transition = '';
    return;
  }

  const firstRect = tile.getBoundingClientRect();

  media.style.transition = 'none';
  media.style.transform = 'none';
  void media.offsetWidth;

  const startFlip = () => {
    if (!lightbox.classList.contains('open')) return;

    media.style.transition = 'none';
    media.style.transform = 'none';
    media.style.opacity = '0';
    void media.offsetWidth;

    const lastRect = media.getBoundingClientRect();
    if (!lastRect.width || !lastRect.height) return;

    const dx = (firstRect.left + firstRect.width / 2) -
               (lastRect.left + lastRect.width / 2);
    const dy = (firstRect.top + firstRect.height / 2) -
               (lastRect.top + lastRect.height / 2);
    const scaleX = firstRect.width / lastRect.width;
    const scaleY = firstRect.height / lastRect.height;

    media.style.transformOrigin = 'center center';
    media.style.transform = `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`;
    void media.offsetWidth;

    lightbox.classList.add('flipping');
    flipAnimating = true;

    requestAnimationFrame(() => {
      media.style.transition = 'transform 0.5s cubic-bezier(0.22, 0.8, 0.2, 1)';
      media.style.opacity = '1';
      media.style.transform = 'translate(0, 0) scale(1, 1)';
    });

    const done = (e) => {
      if (e && e.target !== media) return;
      if (e && e.propertyName && e.propertyName !== 'transform') return;
      media.removeEventListener('transitionend', done);
      clearTimeout(openFallback);
      openFallback = null;
      resetMediaTransform();
    };

    media.addEventListener('transitionend', done);
    openFallback = setTimeout(() => {
      media.removeEventListener('transitionend', done);
      openFallback = null;
      resetMediaTransform();
    }, 700);
  };

  const img = lightboxImg;
  if (img.complete && img.naturalWidth > 0) {
    startFlip();
  } else {
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      startFlip();
    };
    img.addEventListener('load', start, { once: true });
    img.addEventListener('error', start, { once: true });
    setTimeout(start, 350);
  }
}

function hideLightboxInstant() {
  lightbox.style.transition = 'none';
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  void lightbox.offsetWidth;
  lightbox.style.transition = '';

  lightbox.classList.remove('flipping');
  lightbox.classList.remove('switching');
  flipAnimating = false;
  switching = false;
  lightboxMedia.style.opacity = '';
}

function closeLightboxAnimated() {
  if (!lightbox.classList.contains('open')) return;

  if (openFallback) {
    clearTimeout(openFallback);
    openFallback = null;
  }

  // Если сейчас идёт перелистывание — просто закрываем без FLIP
  if (switching) {
    lightboxMedia.style.transition = '';
    lightboxMedia.style.transform = '';
    lightboxMedia.style.opacity = '';
    hideLightboxInstant();
    return;
  }

  if (flipAnimating) {
    hideLightboxInstant();
    return;
  }

  const tile = galleryGrid.children[currentPhotoIndex];
  if (!tile) {
    hideLightboxInstant();
    return;
  }

  const firstRect = lightboxMedia.getBoundingClientRect();
  const lastRect = tile.getBoundingClientRect();

  if (
    lastRect.bottom < -80 ||
    lastRect.top > window.innerHeight + 80 ||
    lastRect.right < -80 ||
    lastRect.left > window.innerWidth + 80
  ) {
    hideLightboxInstant();
    return;
  }

  const dx = (lastRect.left + lastRect.width / 2) -
             (firstRect.left + firstRect.width / 2);
  const dy = (lastRect.top + lastRect.height / 2) -
             (firstRect.top + firstRect.height / 2);
  const scaleX = lastRect.width / firstRect.width;
  const scaleY = lastRect.height / firstRect.height;

  const media = lightboxMedia;

  media.style.transition = 'none';
  media.style.transform = 'none';
  media.style.transformOrigin = 'center center';
  void media.offsetWidth;

  lightbox.classList.add('flipping');
  flipAnimating = true;

  requestAnimationFrame(() => {
    media.style.transition = 'transform 0.45s cubic-bezier(0.22, 0.8, 0.2, 1)';
    media.style.transform = `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`;
  });

  let closeFallback = null;

  const finish = (e) => {
    if (e && e.target !== media) return;
    if (e && e.propertyName && e.propertyName !== 'transform') return;
    media.removeEventListener('transitionend', finish);
    if (closeFallback) {
      clearTimeout(closeFallback);
      closeFallback = null;
    }
    hideLightboxInstant();
  };

  closeFallback = setTimeout(() => {
    media.removeEventListener('transitionend', finish);
    closeFallback = null;
    hideLightboxInstant();
  }, 600);

  media.addEventListener('transitionend', finish);
}

galleryBtn.addEventListener('click', openGallery);
galleryClose.addEventListener('click', closeGallery);

galleryOverlay.addEventListener('click', (e) => {
  if (e.target === galleryOverlay) closeGallery();
});

lightboxClose.addEventListener('click', closeLightboxAnimated);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightboxAnimated();
});

lightboxMedia.addEventListener('click', () => {
  if (swipeMoved || switching) return;
  closeLightboxAnimated();
});

lightboxPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  changePhoto(-1);
});

lightboxNext.addEventListener('click', (e) => {
  e.stopPropagation();
  changePhoto(1);
});

let touchStartX = null;

lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  swipeMoved = false;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
  if (touchStartX === null) return;

  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) {
    swipeMoved = true;
    changePhoto(dx < 0 ? 1 : -1);
    setTimeout(() => { swipeMoved = false; }, 320);
  }
  touchStartX = null;
}, { passive: true });

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (lightbox.classList.contains('open')) {
      closeLightboxAnimated();
      return;
    }
    if (galleryOverlay.classList.contains('open')) {
      closeGallery();
      return;
    }
    if (overlay.classList.contains('open')) {
      closeLetter();
      return;
    }
  }

  if (lightbox.classList.contains('open')) {
    if (e.key === 'ArrowLeft') changePhoto(-1);
    if (e.key === 'ArrowRight') changePhoto(1);
  }
});

buildGallery();
preloadPhotos();