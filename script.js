// ===== Снежинки =====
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
for (let i = 0; i < 30; i++) setTimeout(createSnowflake, i * 100);

// ===== Письмо =====
const btn        = document.getElementById('btn');
const overlay    = document.getElementById('letterOverlay');
const closeBtn   = document.getElementById('letterClose');
const letterEl   = overlay.querySelector('.letter');
const textEl     = document.getElementById('letterText');

// ✏️ ЗДЕСЬ ТВОЙ ТЕКСТ — меняй как угодно
const LETTER_TEXT = `С Новым Годом, моя любимая!

Пусть этот год будет для тебя волшебным — полным счастья, тепла и вдохновения. Пусть сбывается всё, о чём ты мечтаешь, а я буду рядом и помогу этому случиться.

Спасибо, что ты есть. За твой смех, за твои глаза, за каждый день, который ты делаешь ярче.

Я тебя очень люблю.`;

const TYPING_SPEED = 38; // мс между символами
let typingTimer = null;

function startTyping() {
  textEl.textContent = '';
  textEl.classList.remove('done');

  const chars = Array.from(LETTER_TEXT); // безопасно для эмодзи
  let i = 0;

  typingTimer = setInterval(() => {
    if (i < chars.length) {
      textEl.textContent += chars[i];
      i++;
      // автоскролл, если письмо длинное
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
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // печатаем после того, как письмо «вылетело» (≈ 0.9s)
  setTimeout(() => {
    if (overlay.classList.contains('open')) startTyping();
  }, 950);
}

function closeLetter() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (typingTimer) { clearInterval(typingTimer); typingTimer = null; }
}

btn.addEventListener('click', openLetter);
closeBtn.addEventListener('click', closeLetter);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeLetter(); // клик по фону
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) closeLetter();
});
// ===== Свечение под курсором =====
const glow = document.getElementById('cursorGlow');

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let currentX = targetX;
let currentY = targetY;
let rafId = null;

function animateGlow() {
  // плавное «догоняние» курсора (easing)
  currentX += (targetX - currentX) * 0.15;
  currentY += (targetY - currentY) * 0.15;

  glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

  // если ещё не доехали — продолжаем
  if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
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

// Поддержка касаний (если убрал media-query выше)
window.addEventListener('touchmove', (e) => {
  const t = e.touches[0];
  if (!t) return;
  glow.classList.add('visible');
  moveGlow(t.clientX, t.clientY);
}, { passive: true });

window.addEventListener('touchend', () => {
  glow.classList.remove('visible');
});
// ===== Счётчик «Мы вместе» =====
// 📅 УКАЖИ ЗДЕСЬ ДАТУ ВАШЕГО ЗНАКОМСТВА / НАЧАЛА ОТНОШЕНИЙ
// Формат: 'YYYY-MM-DDTHH:MM:SS' (локальное время)
const START_DATE = new Date('2023-12-31T00:00:00');

const elDays    = document.getElementById('days');
const elHours   = document.getElementById('hours');
const elMinutes = document.getElementById('minutes');
const elSeconds = document.getElementById('seconds');

function pad(n) { return String(n).padStart(2, '0'); }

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
  let diff = now - START_DATE;

  if (diff < 0) {           // если дата в будущем — показываем нули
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
}

updateCounter();
setInterval(updateCounter, 1000);