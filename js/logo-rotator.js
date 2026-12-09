/* ===== РОТАЦИЯ СТИКЕРОВ В ЛОГОТИПЕ (с привязкой к теме) =====
   Светлая тема -> ../photos/photos_white/
   Тёмная тема  -> ../photos/photos_black/
   Имена файлов одинаковые в обеих папках — меняется только папка-источник.
   Интервал 10 с, crossfade 350 мс, пауза при hover, фолбэк на текст «Никита». */
(function () {
  /* ===== НАСТРОЙКИ ===== */
  const FOLDERS = {
    light: '../photos_white/',
    dark: '../photos_black/'
  };

  /* Имена файлов одинаковые в обеих папках — меняется только папка-источник */
  const NAMES = Array.from({ length: 25 }, (_, i) => 'sticker_' + (i + 1) + '.png');

  const INTERVAL = 10000; /* мс между сменами кадра */

  const logo = document.getElementById('logo-rotator');
  const box = document.getElementById('logo-stickers');
  if (!logo || !box) return;

  /* ===== СОСТОЯНИЕ ===== */
  let currentTheme = null;
  let frames = [];
  let current = 0;
  let timer = null;
  let started = false;
  let switching = false;     /* защита от гонки при частых сменах темы */

  /* ===== ТЕМА ===== */
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  /* ===== ПОСТРОЕНИЕ КАДРОВ ПОД ТЕМУ =====
     Пересобирает img-элементы с путями новой папки.
     current сохраняется — активный номер кадра не сбрасывается. */
  function build(theme) {
    box.innerHTML = '';
    frames = NAMES.map((name, i) => {
      const img = document.createElement('img');
      img.className = 'logo-sticker' + (i === current ? ' is-active' : '');
      img.alt = '';
      img.src = FOLDERS[theme] + name;
      box.appendChild(img);
      return img;
    });
    box.classList.remove('is-empty');
    logo.classList.remove('no-stickers');
  }

  /* ===== РОТАЦИЯ ===== */
  function show(index) {
    frames.forEach((img, i) => img.classList.toggle('is-active', i === index));
    current = index;
  }

  function next() {
    if (frames.length) show((current + 1) % frames.length);
  }

  function startRotation() {
    if (started) return;
    started = true;
    timer = setInterval(next, INTERVAL); /* первый сдвиг — через 10 с */
  }

  function pauseRotation() {
    if (timer !== null) { clearInterval(timer); timer = null; }
  }

  function resumeRotation() {
    if (started && timer === null) timer = setInterval(next, INTERVAL);
  }

  /* Пауза при наведении на хеддер, продолжение с того же кадра */
  const header = document.querySelector('.nav');
  header.addEventListener('mouseenter', pauseRotation);
  header.addEventListener('mouseleave', resumeRotation);

  /* ===== ОЖИДАНИЕ ЗАГРУЗКИ + ФОЛБЭК =====
     Загрузившиеся кадры работают, несуществующие игнорируются.
     Если не загрузился ни один — фолбэк на текст «Никита». */
  function waitAndStart(cb) {
    let settled = 0;
    let failed = 0;
    const total = frames.length;

    if (total === 0) { cb(false); return; }

    function onSettled(ok) {
      if (!ok) failed++;
      settled++;
      if (settled < total) return;
      cb(failed < total);
    }

    frames.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        onSettled(true);
      } else if (img.complete) {
        onSettled(false);
      } else {
        img.addEventListener('load', () => onSettled(true));
        img.addEventListener('error', () => onSettled(false));
      }
    });
  }

  /* ===== ПРЕФЕТЧ ПАПКИ (чтобы смена темы не мигала пустотой) ===== */
  function preloadFolder(theme, cb) {
    let done = 0;
    NAMES.forEach((name) => {
      const probe = new Image();
      const finish = () => { done++; if (done === NAMES.length) cb(); };
      probe.onload = finish;
      probe.onerror = finish; /* не блокируем — фолбэк обработает позже */
      probe.src = FOLDERS[theme] + name;
    });
  }

  /* ===== СМЕНА ТЕМЫ =====
     1) префетчим новую папку;
     2) одним кадром пересобираем кадры с новыми путями;
     3) ждём загрузки и (при успехе) продолжаем ротацию.
     Если тема сменилась снова во время загрузки — берём актуальную. */
  function applyTheme(target, instant) {
    if (target === currentTheme) return;
    currentTheme = target;

    if (instant) {
      build(target);
      waitAndStart((ok) => {
        if (!ok) {
          logo.classList.add('no-stickers');
        } else {
          requestAnimationFrame(startRotation);
        }
      });
      return;
    }

    if (switching) return;
    switching = true;
    pauseRotation();

    preloadFolder(target, () => {
      switching = false;
      const actual = getTheme();
      if (actual !== currentTheme) {
        currentTheme = null;
        applyTheme(actual, false);
        return;
      }
      build(actual);
      waitAndStart((ok) => {
        if (!ok) {
          logo.classList.add('no-stickers');
        } else {
          resumeRotation();
        }
      });
    });
  }

  /* Слежу за data-theme на <html>: меняют и кнопка в main.js,
     и инлайн-скрипт в <head> до отрисовки */
  new MutationObserver(() => {
    applyTheme(getTheme(), false);
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  /* ===== СТАРТ ===== */
  applyTheme(getTheme(), true);
})();

