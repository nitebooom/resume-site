/* =========================================================
   main.js — Никита, сайт-резюме
   Редирект на first_page.html выполняется в <head> sec_page.html —
   здесь его нет и быть не должно.
   ========================================================= */

/* ===== 1. СЛОВАРЬ ПЕРЕВОДА ===== */
const translations = {
    ru: {
        'nav.logo': 'Никита',
        'nav.about': 'Обо мне',
        'nav.skills': 'Навыки',
        'nav.experience': 'Опыт',
        'nav.education': 'Образование',
        'nav.contacts': 'Контакты',
        'logo.name': 'Черных Никита',

        'hero.badge': 'Менеджер проектов',
        'hero.greeting': 'Привет, я',
        'hero.name': 'Никита',
        'hero.rest': ' — запускаю продукты и выстраиваю процессы',
        'hero.sub1': 'Запускаю продукты в продакшен и выстраиваю процессы с нуля.',
        'hero.sub2': 'Работаю с командами, стейкхолдерами и релизами — от идеи до стабильного результата',
        'hero.cta1': 'Связаться со мной',
        'hero.cta2': 'Опыт работы',
        'hero.photoAlt': 'Фотография Никиты',

        'bento.photo.name': 'Никита',
        'bento.photo.desc': 'Запускаю продукты и выстраиваю процессы — там, где требования, сроки и люди пересекаются',
        'bento.chip1': 'Проекты',
        'bento.chip2': 'QA',
        'bento.chip3': 'Аналитика',

        'bento.exp.label': 'Опыт',
        'bento.exp.value': '2+',
        'bento.exp.caption': 'лет в разработке ПО',

        'bento.now.now': 'Сейчас',
        'bento.now.prev': 'Ранее',
        'bento.now.role': 'Менеджер проектов',
        'bento.now.role2': 'QA Team Lead / QA Middle',
        'bento.now.role3': 'QA Junior',
        'bento.now.role4': 'QA Intern',
        'bento.now.date': 'с апр. 2026',
        'bento.tooltip.site': 'Сайт компании',
        'bento.tooltip.notamedia': 'Интранет-системы для государственных заказчиков',
        'bento.tooltip.yandex': 'Интернет-экосистема: поиск и цифровые сервисы',

        'exp.yandex': 'Яндекс',

        'bento.contacts.label': 'Контакты',
        'bento.tile.telSub': 'Написать →',
        'bento.tile.emailSub': 'Нажми, чтобы скопировать →',
        'bento.tile.phone': 'Телефон',
        'bento.tile.phoneSub': 'Позвонить',
        'bento.tile.cv': 'Резюме',
        'bento.tile.cvSub': 'Скачать в PDF',

        'about.title': 'Обо мне',
        'about.p1': 'Менеджер проектов с опытом 2+ лет в разработке ПО: прошёл путь от тестировщика до руководителя команды. Умею запускать продукты в продакшен, выстраивать процессы тестирования и релизную политику с нуля, внедрять Scrum и управлять командой в Jira.',
        'about.p2': 'Помогаю бизнесу достигать целей: приоритизирую требования, синхронизирую ожидания стейкхолдеров с возможностями команды, учитываю потребности пользователей и рыночные тренды при развитии продукта.',

        'facts.cityLabel': 'Город:',
        'facts.city': 'Краснодар',
        'facts.expLabel': 'Опыт:',
        'facts.exp': '2+ года в разработке ПО',
        'facts.nowLabel': 'Сейчас:',
        'facts.now': 'менеджер проектов в Notamedia',
        'facts.langLabel': 'Языки:',
        'facts.lang': 'русский (родной), английский',

        'skills.title': 'Ключевые навыки',
        'skills.pm.title': 'Управление проектами',
        'skills.pm.t1': 'Scrum / Agile',
        'skills.pm.t2': 'Релизная политика',
        'skills.pm.t3': 'Планирование в Jira Structure',
        'skills.pm.t4': 'Работа со стейкхолдерами',
        'skills.pm.t5': 'ПМИ и ЧТЗ',
        'skills.pm.t6': 'Приёмо-сдаточные испытания',

        'skills.qa.title': 'QA',
        'skills.qa.t1': 'Исследовательское тестирование',
        'skills.qa.t2': 'Приёмочное тестирование',
        'skills.qa.t3': 'Нагрузочное (JMeter)',
        'skills.qa.t4': 'API (Postman)',
        'skills.qa.t5': 'Тестовая документация',
        'skills.qa.t6': 'Валидация требований',

        'skills.an.title': 'Аналитика и требования',
        'skills.an.t2': 'BPMN',
        'skills.an.t3': 'REST API и JSON',
        'skills.an.t4': 'User Stories',
        'skills.an.t5': 'Acceptance Criteria',

        'skills.ld.title': 'Лидерство',
        'skills.ld.t1': 'Наставничество',
        'skills.ld.t3': 'Онбординг',
        'skills.ld.t4': 'Развитие команды',

        'skills.tools.title': 'Инструменты',
        'skills.tools.excel': 'MS Excel',
        'skills.tools.ppt': 'MS PowerPoint',

        'exp.title': 'Опыт работы',
        'exp.now': 'настоящее время',
        'exp.j1.role': 'Менеджер проектов',
        'exp.j1.b1': 'Вывел систему в продуктивную среду, обеспечив доступность для пользователей.',
        'exp.j1.b2': 'С нуля разработал и внедрил релизную политику: перевёл команду на спринты, запустил регулярные ретроспективы.',
        'exp.j1.b3': 'Настроил планирование и оценку загрузки команды через Jira Structure.',
        'exp.j1.b4': 'Организовал коммуникацию с заказчиком: регулярные встречи, сбор обратной связи, формирование требований.',
        'exp.j1.b5': 'Подготовил ПМИ и ЧТЗ, провёл приёмо-сдаточные испытания, валидировал замечания и вносил корректировки.',
        'exp.j1.b6': 'Провёл адаптационные встречи с пользователями.',

        'exp.j2.b1': 'Руководил командой: онбординг, наставничество, регулярные 1:1, разбор ошибок, сбор обратной связи.',
        'exp.j2.b2': 'Запустил систему обучения: подобрал курсы для повышения квалификации команды.',
        'exp.j2.b3': 'Спроектировал и внедрил ролевую модель доступа и матрицу прав — решение согласовано с заказчиком и используется на проекте до сих пор.',
        'exp.j2.b4': 'Покрывал полный цикл тестирования релизов: функциональное, приёмочное, API (Postman), нагрузочное (JMeter).',
        'exp.j2.b5': 'Готовил документацию для приёмо-сдаточных испытаний и валидировал замечания.',

        'exp.j3.b1': 'Сформировал тестовую документацию с нуля при полном отсутствии спецификаций.',
        'exp.j3.b2': 'Разработал тестовые сценарии на базе исследовательского тестирования и анализа поведения системы — закрыл ключевые риски.',
        'exp.j3.b3': 'Повысил качество документации: внедрил проверки на непротиворечивость и выполнимость требований, организовал регулярные ревью.',

        'exp.j4.b1': 'Задокументировал более 100 тестовых сценариев — команда получила чёткие критерии проверки функциональности.',
        'exp.j4.b2': 'Поддерживал аналитическую команду в тестировании и верификации документации.',

        'edu.title': 'Образование',
        'edu.uni': 'МГТУ · 3-й курс',
        'edu.uniSpec': 'Прикладная информатика в экономике и юриспруденции',
        'edu.coursesTitle': 'Курсы',
        'edu.c1': '«Тестирование ПО: Нагрузочное тестирование с помощью JMeter»',
        'edu.c2': 'QA Manual — Power Academy Education',
        'edu.c3': 'Мини-курс по тестированию ПО — Skillbox',
        'edu.c4': '«Бизнес и системный анализ: с нуля до первых артефактов»',
        'edu.c5': '«Проджект менеджмент 101» — pmclub',
        'edu.c6': '«Погружение в SQL» — Sololern',
        'footer.copyright': 'Сайт-резюме Черных Никиты · 2026 · Краснодар, Россия',

        'tip.about': 'Подробнее обо мне',
        'tip.skills': 'PM / QA / Аналитика',
        'tip.experience': 'Подробнее о моём опыте',
        'tip.education': 'Учеба / Курсы',
        'tip.contacts': 'Как со мной связаться',
        'tip.telegram': 'Напишите мне в Telegram',
        'tip.email': 'Напишите мне на почту',
        'tip.cv': 'Скачать резюме в PDF',

        'exp.tl.1y': '2024',
        'exp.tl.1': 'Курсы по тестированию и SQL',
        'exp.tl.2y': '2024',
        'exp.tl.2': 'QA Intern — Яндекс',
        'exp.tl.3y': '2025',
        'exp.tl.3': 'QA Junior → QA Team Lead — Notamedia',
        'exp.tl.4y': '2026',
        'exp.tl.4': 'Менеджер проектов — Notamedia',

        'tabs.skills': 'Ключевые навыки',
        'tabs.experience': 'Опыт работы',
        'tabs.education': 'Образование'
    },

    en: {
        'nav.logo': 'Nikita',
        'nav.about': 'About me',
        'nav.skills': 'Skills',
        'nav.experience': 'Experience',
        'nav.education': 'Education',
        'nav.contacts': 'Contacts',
        'logo.name': 'Nikita Chernykh',

        'hero.badge': 'Project Manager',
        'hero.greeting': "Hi, I'm",
        'hero.name': 'Nikita',
        'hero.rest': ' — I launch products and build processes',
        'hero.sub1': 'I take products to production and build processes from scratch.',
        'hero.sub2': 'I work with teams, stakeholders and releases — from idea to stable results',
        'hero.cta1': 'Contact me',
        'hero.cta2': 'Work experience',
        'hero.photoAlt': 'Photo of Nikita',

        'bento.photo.name': 'Nikita',
        'bento.photo.desc': 'I launch products and build processes — where requirements, deadlines and people intersect',
        'bento.chip1': 'Projects',
        'bento.chip2': 'QA',
        'bento.chip3': 'Analytics',

        'bento.exp.label': 'Experience',
        'bento.exp.value': '2+',
        'bento.exp.caption': 'years in software development',

        'bento.now.now': 'Now',
        'bento.now.prev': 'Earlier',
        'bento.now.role': 'Project Manager',
        'bento.now.role2': 'QA Team Lead / QA Middle',
        'bento.now.role3': 'QA Junior',
        'bento.now.role4': 'QA Intern',
        'bento.now.date': 'since Apr 2026',
        'bento.tooltip.site': 'Company website',
        'bento.tooltip.notamedia': 'Intranet systems for public-sector customers',
        'bento.tooltip.yandex': 'Internet ecosystem: search and digital services',

        'exp.yandex': 'Yandex',

        'bento.contacts.label': 'Contacts',
        'bento.tile.telSub': 'Write me →',
        'bento.tile.emailSub': 'I reply within a day',
        'bento.tile.phone': 'Phone',
        'bento.tile.phoneSub': 'Call',
        'bento.tile.cv': 'CV',
        'bento.tile.cvSub': 'Download PDF',

        'about.title': 'About me',
        'about.p1': 'Project Manager with 2+ years in software development: went from QA engineer to team lead. I take products to production, build testing and release processes from scratch, implement Scrum and manage the team in Jira.',
        'about.p2': 'I help businesses reach their goals: I prioritize requirements, align stakeholder expectations with the team\u2019s capacity, and take user needs and market trends into account when developing the product.',

        'facts.cityLabel': 'City:',
        'facts.city': 'Krasnodar',
        'facts.expLabel': 'Experience:',
        'facts.exp': '2+ years in software development',
        'facts.nowLabel': 'Currently:',
        'facts.now': 'project manager at Notamedia',
        'facts.langLabel': 'Languages:',
        'facts.lang': 'Russian (native), English',

        'skills.title': 'Key skills',
        'skills.pm.title': 'Project management',
        'skills.pm.t1': 'Scrum / Agile',
        'skills.pm.t2': 'Release policy',
        'skills.pm.t3': 'Planning in Jira Structure',
        'skills.pm.t4': 'Stakeholder management',
        'skills.pm.t5': 'Acceptance docs and technical specs',
        'skills.pm.t6': 'Acceptance testing',

        'skills.qa.title': 'QA',
        'skills.qa.t1': 'Exploratory testing',
        'skills.qa.t2': 'Acceptance testing',
        'skills.qa.t3': 'Load testing (JMeter)',
        'skills.qa.t4': 'API (Postman)',
        'skills.qa.t5': 'Test documentation',
        'skills.qa.t6': 'Requirements validation',

        'skills.an.title': 'Analytics and requirements',
        'skills.an.t2': 'BPMN',
        'skills.an.t3': 'REST API and JSON',
        'skills.an.t4': 'User Stories',
        'skills.an.t5': 'Acceptance Criteria',

        'skills.ld.title': 'Leadership',
        'skills.ld.t1': 'Mentoring',
        'skills.ld.t3': 'Onboarding',
        'skills.ld.t4': 'Team development',

        'skills.tools.title': 'Tools',
        'skills.tools.excel': 'MS Excel',
        'skills.tools.ppt': 'MS PowerPoint',

        'exp.title': 'Work experience',
        'exp.now': 'present',
        'exp.j1.role': 'Project Manager',
        'exp.j1.b1': 'Brought the system to production, ensuring availability for users.',
        'exp.j1.b2': 'Designed and implemented a release policy from scratch: moved the team to sprints, launched regular retrospectives.',
        'exp.j1.b3': 'Set up planning and workload estimation via Jira Structure.',
        'exp.j1.b4': 'Organized communication with the customer: regular meetings, feedback collection, requirements formation.',
        'exp.j1.b5': 'Prepared acceptance documentation and technical specs, ran acceptance tests, validated issues and applied fixes.',
        'exp.j1.b6': 'Held onboarding meetings with users.',

        'exp.j2.b1': 'Led the team: onboarding, mentoring, regular 1:1s, error analysis, feedback collection.',
        'exp.j2.b2': 'Launched a training system: selected courses for team upskilling.',
        'exp.j2.b3': 'Designed and implemented a role-based access model and permission matrix — approved by the customer and still used on the project.',
        'exp.j2.b4': 'Covered the full release testing cycle: functional, acceptance, API (Postman), load testing (JMeter).',
        'exp.j2.b5': 'Prepared documentation for acceptance testing and validated issues.',

        'exp.j3.b1': 'Built test documentation from scratch with no specifications available.',
        'exp.j3.b2': 'Developed test scenarios based on exploratory testing and system behavior analysis — closed key risks.',
        'exp.j3.b3': 'Improved documentation quality: introduced consistency and feasibility checks, organized regular reviews.',

        'exp.j4.b1': 'Documented 100+ test scenarios — the team got clear functionality acceptance criteria.',
        'exp.j4.b2': 'Supported the analytics team in testing and documentation verification.',

        'edu.title': 'Education',
        'edu.uni': 'MSTU · 3rd year',
        'edu.uniSpec': 'Applied Informatics in Economics and Law',
        'edu.coursesTitle': 'Courses',
        'edu.c1': 'Software Testing: Load Testing with JMeter',
        'edu.c2': 'QA Manual — Power Academy Education',
        'edu.c3': 'Software testing mini-course — Skillbox',
        'edu.c4': 'Business and systems analysis: from zero to first artifacts',
        'edu.c5': 'Project Management 101 — pmclub',
        'edu.c6': 'SQL immersion — Sololern',
        'footer.copyright': 'Nikita Chernykh Resume Website · 2026 · Krasnodar, Russia',

        
        'tip.about': 'More about me',
        'tip.skills': 'PM / QA / Analytics',
        'tip.experience': 'More about my experience',
        'tip.education': 'Education / Courses',
        'tip.contacts': 'How to reach me',
        'tip.telegram': 'Message me on Telegram',
        'tip.email': 'Send me an email',
        'tip.cv': 'Download CV in PDF',

        
        'exp.tl.1y': '2024',
        'exp.tl.1': 'Testing and SQL courses',
        'exp.tl.2y': '2024',
        'exp.tl.2': 'QA Intern — Yandex',
        'exp.tl.3y': '2025',
        'exp.tl.3': 'QA Junior → QA Team Lead — Notamedia',
        'exp.tl.4y': '2026',
        'exp.tl.4': 'Project Manager — Notamedia',

        'tabs.skills': 'Key skills',
        'tabs.experience': 'Work experience',
        'tabs.education': 'Education'
    }
};

/* ===== 2. ЯЗЫК + СКОЛЬЗЯЩИЙ ПЕРЕКЛЮЧАТЕЛЬ ===== */
(function () {
    const btnRu = document.getElementById('lang-ru');
    const btnEn = document.getElementById('lang-en');
    const switcher = document.querySelector('.lang-switch');
    if (!btnRu || !btnEn || !switcher) return;

    /* Бегунок создаём из JS — HTML менять не нужно */
    const slider = document.createElement('span');
    slider.className = 'lang-slider';
    switcher.prepend(slider);

    let lang = localStorage.getItem('siteLang') || 'ru';

    /* Позиционируем бегунок точно под активной кнопкой:
       transform двигает по горизонтали, width подгоняет размер —
       оба свойства анимируются CSS-переходом 0.35s */
    function moveSlider(btn) {
        if (!btn) return;
        slider.style.width = btn.offsetWidth + 'px';
        slider.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
    }

    function applyLang(newLang) {
        lang = newLang;
        const dict = translations[lang];

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const value = dict[el.dataset.i18n];
            if (value !== undefined) el.textContent = value;
        });

        document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
            const value = dict[el.dataset.i18nAlt];
            if (value !== undefined) el.setAttribute('alt', value);
        });

        document.querySelectorAll('[data-tooltip-i18n]').forEach((el) => {
            const value = dict[el.dataset.tooltipI18n];
            if (value !== undefined) el.dataset.tooltip = value;
        });

        document.documentElement.setAttribute('lang', lang);
        btnRu.classList.toggle('active', lang === 'ru');
        btnEn.classList.toggle('active', lang === 'en');
        moveSlider(lang === 'en' ? btnEn : btnRu);
        localStorage.setItem('siteLang', lang);
    }

    btnRu.addEventListener('click', () => applyLang('ru'));
    btnEn.addEventListener('click', () => applyLang('en'));

    /* Первичное применение языка при загрузке страницы */
    applyLang(lang);

    /* Пересинхронизация бегунка после загрузки шрифтов,
       если метрики кнопок изменились */
    window.addEventListener('load', () => {
        moveSlider(lang === 'en' ? btnEn : btnRu);
    });
})();


/* ===== 3. ТЕМА ===== */
(function () {
    const themeBtn = document.getElementById('theme-btn');
    if (!themeBtn) return;

    themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('siteTheme', next); // ключ siteTheme — его читает first_page.html
    });
})();

/* ===== 4. ПОЯВЛЕНИЕ ПРИ ПРОКРУТКЕ ===== */
(function () {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    items.forEach((el) => observer.observe(el));
})();

/* ===== 5. ТУЛТИПЫ (навигация) ===== */
(function () {
    const tooltip = document.createElement('div');
    tooltip.className = 'site-tooltip';
    document.body.appendChild(tooltip);

    let hideTimer = null;

    /* Позиция считается ОДИН РАЗ при наведении — и больше не меняется,
       куда бы курсор ни двигался внутри элемента */
    function show(text, target) {
        clearTimeout(hideTimer);
        tooltip.textContent = text;
        tooltip.classList.add('is-visible');

        /* Ставим тултип над элементом, по центру его ширины */
        const rect = target.getBoundingClientRect();
        const ttRect = tooltip.getBoundingClientRect();

        let left = rect.left + rect.width / 2 - ttRect.width / 2;
        let top = rect.top - ttRect.height - 10; /* 10px над элементом */

        /* Не выпускаем за границы окна */
        const pad = 8;
        if (left < pad) left = pad;
        if (left + ttRect.width > window.innerWidth - pad) {
            left = window.innerWidth - ttRect.width - pad;
        }
        if (top < pad) {
            /* не влезает сверху — показываем снизу элемента */
            top = rect.bottom + 10;
        }

        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
    }

    function hide() {
        hideTimer = setTimeout(() => tooltip.classList.remove('is-visible'), 60);
    }

    document.querySelectorAll('[data-tooltip]').forEach((el) => {
        el.addEventListener('mouseenter', () => {
            if (window.innerWidth <= 767) return;
            show(el.dataset.tooltip, el); /* позиция фиксируется здесь */
        });
        /* mousemove с переопределением позиции убран — тултип статичен */
        el.addEventListener('mouseleave', hide);
    });
})();

/* ===== 6. ПЕРЕКЛЮЧЕНИЕ СЕЙЧАС / РАНЕЕ + СТРЕЛКИ ЛЕНТЫ ===== */
(function () {
    const card = document.querySelector('.card-now');
    if (!card) return;

    const tabs = card.querySelectorAll('.now-tab');
    const slides = card.querySelectorAll('.exp-slide');
    const viewport = card.querySelector('.exp-viewport');
    const track = card.querySelector('.exp-track');
    const arrowLeft = card.querySelector('#exp-arrow-left');
    const arrowRight = card.querySelector('#exp-arrow');
    if (!track || !arrowLeft || !arrowRight) return;

    let resetTimer = null;

    /* --- Высота viewport под активный слайд (плавная) --- */
    function syncHeight(instant) {
        const active = card.querySelector('.exp-slide.is-active');
        if (!active || !viewport) return;
        if (instant) {
            viewport.style.transition = 'none';
            viewport.style.height = active.offsetHeight + 'px';
            requestAnimationFrame(() => { viewport.style.transition = ''; });
        } else {
            viewport.style.height = active.offsetHeight + 'px';
        }
    }

    /* --- Переключение вкладок --- */
    function activate(target) {
        tabs.forEach((t) => t.classList.toggle('current', t.dataset.tab === target));
        slides.forEach((s) => s.classList.toggle('is-active', s.dataset.slide === target));
        card.classList.toggle('show-arrow', target === 'prev');
        syncHeight(false);

        clearTimeout(resetTimer);
        if (target === 'now') {
            // Сброс ленты после полного затухания слайда «Ранее»
            resetTimer = setTimeout(() => {
                track.scrollTo({ left: 0, behavior: 'auto' });
            }, 350);
        } else {
            // Сброс до показа — слайд ещё прозрачен
            track.scrollTo({ left: 0, behavior: 'auto' });
        }
    }

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => activate(tab.dataset.tab));
    });

    /* --- Стрелки: шаг на одну карточку в свою сторону.
           Обе всегда видны на вкладке «Ранее», видимость не зависит
           от текущей позиции прокрутки. --- */
    arrowRight.addEventListener('click', () => {
        track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
    });

    arrowLeft.addEventListener('click', () => {
        track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
    });

    /* Начальное состояние */
    syncHeight(true);
    window.addEventListener('load', () => syncHeight(true));
    window.addEventListener('resize', () => syncHeight(false));
})();

/* ===== 7. КАРТОЧКА КОМПАНИИ ПРИ НАВЕДЕНИИ (переход — только из тултипа) ===== */
(function () {
    const card = document.querySelector('.card-now');
    if (!card) return;

    const popup = document.createElement('div');
    popup.className = 'company-card';
    popup.innerHTML =
        '<span class="cc-dot"></span>' +
        '<p class="cc-name"></p>' +
        '<p class="cc-desc"></p>' +
        '<span class="cc-link"><span class="cc-link-text">Сайт компании</span> <span class="cc-arrow">↗</span></span>';
    document.body.appendChild(popup);

    const elName = popup.querySelector('.cc-name');
    const elDesc = popup.querySelector('.cc-desc');
    const elLinkText = popup.querySelector('.cc-link-text');
    const elDot = popup.querySelector('.cc-dot');

    const track = card.querySelector('.exp-track');

    /* Бренды: цвет «логотипа» и ключ описания по умолчанию */
    const BRANDS = {
        'https://notamedia.ru': {
            color: 'linear-gradient(135deg, #34c759 0%, #0a84ff 100%)',
            descKey: 'bento.tooltip.notamedia'
        },
        'https://yandex.ru': {
            color: '#fc3f1d',
            descKey: 'bento.tooltip.yandex'
        }
    };

    const SHOW_DELAY = 120;
    const HIDE_DELAY = 180;
    let showTimer = null;
    let hideTimer = null;
    let refreshTimer = null;
    let currentUrl = null;
    let inside = false;

    function dict() {
        return translations[localStorage.getItem('siteLang') || 'ru'];
    }

    /* Какая компания сейчас перед пользователем:
       на «Сейчас» — слайд now, на «Ранее» — видимая карточка ленты */
    function currentTrigger() {
        const activeTab = card.querySelector('.now-tab.current');
        if (!activeTab || activeTab.dataset.tab === 'now') {
            return card.querySelector('.exp-slide[data-slide="now"]');
        }

        const items = Array.from(card.querySelectorAll('.exp-item'));
        if (!items.length) return null;
        const step = track.clientWidth || 1;
        const index = Math.max(0, Math.min(items.length - 1, Math.round(track.scrollLeft / step)));
        return items[index];
    }

    function fill(trigger) {
        const href = trigger.getAttribute('data-href');
        const brand = BRANDS[href] || {};
        const d = dict();

        const companyEl = trigger.querySelector('.now-company');
        elName.textContent = companyEl ? companyEl.textContent : '';

        const descKey = trigger.getAttribute('data-desc-i18n') || brand.descKey;
        elDesc.textContent = (descKey && d[descKey]) || '';

        elLinkText.textContent = d['bento.tooltip.site'] || 'Сайт компании';
        elDot.style.background = brand.color || 'var(--accent)';

        currentUrl = href;
    }

    function position(trigger) {
        /* От границ самой карточки .card-now: тултип не перекрывает её правый край,
           и курсор не «выпадает» с карточки на тултип (иначе петля показ/скрытие) */
        const cr = card.getBoundingClientRect();
        const w = cr.width;
        const h = popup.offsetHeight;

        popup.style.width = w + 'px';

        let left = cr.right + 8;
        if (left + w > window.innerWidth - 8) left = cr.left - w - 8;
        if (left < 8) left = Math.max(8, window.innerWidth - w - 8);

        let top = cr.top;
        top = Math.max(8, Math.min(top, window.innerHeight - h - 8));

        popup.style.left = left + 'px';
        popup.style.top = top + 'px';
    }

    function show(delay) {
        const trigger = currentTrigger();
        if (!trigger) return;
        fill(trigger);
        clearTimeout(showTimer);
        showTimer = setTimeout(() => {
            const t = currentTrigger() || trigger;
            position(t);
            popup.classList.add('is-visible');
        }, delay);
    }

    function refreshNow() {
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => {
            if (inside) show(0);
        }, 60);
    }

    function scheduleHide() {
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => popup.classList.remove('is-visible'), HIDE_DELAY);
    }

    function hideNow() {
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
        popup.classList.remove('is-visible');
    }

    /* Наведение в ЛЮБОЙ точке карточки */
    card.addEventListener('mouseenter', () => {
        inside = true;
        if (window.innerWidth <= 767) return;
        show(SHOW_DELAY);
    });
    card.addEventListener('mouseleave', (e) => {
        inside = false;
        /* Курсор перешёл прямо на тултип — не прячем */
        if (e.relatedTarget && popup.contains(e.relatedTarget)) return;
        scheduleHide();
    });

    /* Клики по вкладкам и стрелкам управляют слайдером, переход не открывают */
    card.querySelectorAll('.now-tab, .exp-arrow').forEach((el) => {
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            hideNow();
            refreshNow();
        });
    });

    /* Прокрутка ленты (свайп, колесо) — обновляем содержимое под видимую карточку */
    if (track) {
        track.addEventListener('scroll', refreshNow, { passive: true });
    }

    /* Наведение на сам тултип не даёт ему исчезнуть */
    popup.addEventListener('mouseenter', () => {
        clearTimeout(hideTimer);
        clearTimeout(refreshTimer);
    });
    popup.addEventListener('mouseleave', scheduleHide);

    /* Клик по тултипу открывает сайт — единственный способ перехода */
    popup.addEventListener('click', () => {
        if (currentUrl) window.open(currentUrl, '_blank', 'noopener');
    });

    /* При прокрутке страницы прячем — позиция уже неверна */
    window.addEventListener('scroll', hideNow, { passive: true });
})();

/* ===== 8. ПЕРЕВОРОТ КАРТОЧКИ-ФОТО ===== */
/* Десктоп: переворот делает CSS-:hover (см. media (hover: hover) в styles.css).
   JS на десктопе обслуживает только клавиатуру.
   Тач: наведения нет — работает прежний тап по карточке */
(function () {
    const card = document.getElementById('card-photo');
    if (!card) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    function flip() {
        const flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
    }

    /* Переворот с клавиатуры — на всех устройствах */
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            flip();
        }
    });

    if (canHover) {
        /* Десктоп: hover-переворот в CSS, JS-клик не нужен —
           иначе карточка осталась бы перевёрнутой после ухода курсора */
        return;
    }

    /* Тач: тап переворачивает, повторный тап возвращает */
    card.addEventListener('click', flip);
})();

/* ===== 8.1. НАВИГАЦИЯ ПО ЯКОРЯМ: мгновенный прыжок без борьбы с пользователем ===== */
/* Клик по ссылке шапки: один прыжок к цели + до двух доземных поправок
   (пока доигрывают анимации раскладки). ЛЮБОЕ вмешательство пользователя
   (колесо, тач, клавиши) немедленно отменяет поправки —
   скролл пользователя никогда не перехватывается.
   «Обо мне» ведёт к карточке-фото и переворачивает её */
(function () {
    const nav = document.querySelector('.nav');
    const links = document.querySelectorAll('.nav-links a[href^="#"]');
    if (!links.length) return;

    const cardPhoto = document.getElementById('card-photo');
    let resetArmed = false;
    let navActive = false;      // идёт программная навигация (для секции 10)
    let userMoved = false;      // пользователь скроллил сам — поправки отменены
    let timers = [];

    function unflip() {
        if (!cardPhoto) return;
        cardPhoto.classList.remove('is-flipped');
        cardPhoto.setAttribute('aria-pressed', 'false');
        resetArmed = false;
    }

    /* Вмешательство пользователя: отменяем все отложенные поправки.
       passive: true — не влияет на производительность скролла */
    function markUserMoved() {
        if (!navActive) return;
        userMoved = true;
        timers.forEach(clearTimeout);
        timers = [];
        navActive = false;
        window.__navLock = false;
    }
    ['wheel', 'touchstart', 'keydown'].forEach(ev =>
        window.addEventListener(ev, markUserMoved, { passive: true })
    );

    /* Первый пользовательский скролл после программного переворота — возврат к фото */
    window.addEventListener('scroll', () => {
        if (resetArmed && !navActive) unflip();
    }, { passive: true });

    /* «Обо мне» → карточка-фото; остальные — секции по хэшу */
    function targetFor(hash) {
        return hash === '#about'
            ? document.getElementById('card-photo')
            : document.querySelector(hash);
    }

    function jump(hash) {
        const target = targetFor(hash);
        if (!target) return;

        markUserMoved();          // гасим возможную прошлую навигацию
        userMoved = false;
        navActive = true;
        window.__navLock = true;  // секция 10 (колода) не реагирует на scroll
        unflip();

        const navH = nav ? nav.offsetHeight : 0;
        const goalOf = () =>
            Math.max(0, target.getBoundingClientRect().top + window.scrollY - navH - 12);

        // 1) мгновенный прыжок: behavior 'auto' перекрывает CSS smooth
        window.scrollTo({ top: goalOf(), behavior: 'auto' });

        // 2) максимум две поправки — и только если пользователь не скроллил сам
        let flipped = false;

        function arrive() {
            if (hash === '#about' && cardPhoto && !flipped) {
                flipped = true;
                cardPhoto.classList.add('is-flipped');
                cardPhoto.setAttribute('aria-pressed', 'true');
                setTimeout(() => {
                    resetArmed = true;
                    navActive = false;
                    window.__navLock = false;
                }, 150);
            } else {
                navActive = false;
                window.__navLock = false;
            }
        }

        function correct(atMs) {
            timers.push(setTimeout(() => {
                if (userMoved || !navActive) return;   // пользователь вмешался — выходим
                const goal = goalOf();
                if (Math.abs(goal - window.scrollY) > 40) {
                    // цель уехала из-за анимаций раскладки — один точный прыжок
                    window.scrollTo({ top: goal, behavior: 'auto' });
                }
            }, atMs));
        }

        correct(250);
        correct(600);
        timers.push(setTimeout(arrive, 700));
    }

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const hash = link.getAttribute('href');
            if (!targetFor(hash)) return;   // цели нет — клик не перехватываем
            e.preventDefault();
            jump(hash);
        });
    });
})();


/* ===== 9. ПЕРЕКЛЮЧАТЕЛЬ РАЗДЕЛОВ (Опыт / Навыки / Образование) ===== */
(function () {
    const btns = document.querySelectorAll('.switch-btn');
    if (!btns.length) return;

    const sections = {
        skills: document.getElementById('skills'),
        experience: document.getElementById('experience'),
        education: document.getElementById('education')
    };

    function activate(name) {
        // Кнопки: взаимное исключение — активна ровно одна
        btns.forEach(b => {
            const on = b.dataset.target === name;
            b.classList.toggle('active', on);
            b.setAttribute('aria-selected', on ? 'true' : 'false');
        });

        // Секции: выбранная показывается с анимацией, остальные скрываются
        Object.keys(sections).forEach(key => {
            const sec = sections[key];
            if (!sec) return;

            if (key === name) {
                sec.classList.remove('is-hidden');

                // Перезапуск анимации появления (иначе повторный клик не проиграет её)
                sec.classList.remove('is-showing');
                void sec.offsetWidth; // форсируем reflow
                sec.classList.add('is-showing');

                // Важно: секция была display:none на старте — IntersectionObserver
                // никогда не видел её на экране и не добавил .visible контейнеру .reveal.
                // Проявляем вручную, иначе секция показалась бы пустой.
                const reveal = sec.querySelector('.reveal');
                if (reveal) reveal.classList.add('visible');
            } else {
                sec.classList.add('is-hidden');
            }
        });
    }

    btns.forEach(b => b.addEventListener('click', () => activate(b.dataset.target)));

    // Пункты меню ведут на скрытые секции: перед скроллом активируем нужную вкладку,
    // иначе браузер не сможет прокрутить к display:none
    document.querySelectorAll('.nav-links a[href="#skills"], .nav-links a[href="#experience"], .nav-links a[href="#education"]')
        .forEach(a => a.addEventListener('click', () => {
            activate(a.getAttribute('href').slice(1));
        }));
})();

/* ===== 10. ОПЫТ РАБОТЫ: колода → стек, плавное непрерывное раскрытие ===== */
/* Раскрытие: нижний край блока доехал до нижнего края экрана.
   Схлопывание: только после того, как пользователь проскроллил вверх
   до НАЧАЛА блока — его верхний край появился на экране */
(function () {
    const wrap = document.getElementById('exp-cards');
    if (!wrap) { console.warn('[exp-cards] контейнер не найден — проверь id в HTML'); return; }
    const cards = Array.from(wrap.children).filter(el => el.classList.contains('job'));
    if (!cards.length) { console.warn('[exp-cards] внутри нет карточек .job'); return; }

    const mq = window.matchMedia('(max-width: 860px)');
    const GAP = 14;    // зазор между карточками в раскрытом стеке, px
    const STEP = 40;   // шаг каскада в колоде, px — синхронно с --fy в CSS
    const PAD = 6;     // внутренний верхний отступ контейнера (padding-top), px
    let lastY = window.scrollY;
    let expanded = false;
    let seen = false;

    function layout(isExpanded) {
        if (mq.matches) {                    // узкий экран: обычный поток
            cards.forEach(c => c.style.removeProperty('--fy'));
            wrap.style.height = '';
            return;
        }
        expanded = isExpanded;
        wrap.classList.toggle('is-expanded', isExpanded);

        // 1) меряем высоты ОДНИМ пакетом ДО любых записей стилей;
        //    transform высоту не меняет — замер чистый
        const heights = cards.map(c => c.getBoundingClientRect().height);
        if (heights.some(h => h > 5000)) return;   // страховка от раздутых замеров

        // 2) позиция каждой карточки одним инлайном: между состояниями
        //    она едет плавным transition'ом
        if (isExpanded) {
            // СТЕК: накопительные сдвиги вниз с зазором
            let offset = 0;
            cards.forEach((c, i) => {
                c.style.setProperty('--fy', offset + 'px');
                offset += heights[i] + GAP;
            });
            wrap.style.height = (offset - GAP + PAD) + 'px';
        } else {
            // КОЛОДА: зеркальный каскад — сверху текущее место работы,
            // старые позиции выглядывают шапками над ним
            const collapsedHeight = cards.reduce((max, _c, i) => {
                const fy = (cards.length - 1 - i) * STEP;   // 120/80/40/0
                cards[i].style.setProperty('--fy', fy + 'px');
                return Math.max(max, fy + heights[i]);
            }, 0);
            wrap.style.height = (collapsedHeight + PAD) + 'px';
        }
    }

    function onScroll() {
        if (mq.matches) return;
        const y = window.scrollY;
        const down = y > lastY;
        lastY = y;
        const rect = wrap.getBoundingClientRect();
        const viewportBottom = window.innerHeight;

        if (down && rect.bottom <= viewportBottom) {
            // конец блока вошёл в экран — раскрываем
            if (!seen) seen = true;
            if (!expanded) layout(true);
        } else if (!down && seen && expanded && rect.top >= 0) {
            // скролл вверх, начало блока «Опыт работы» дошло до экрана —
            // только теперь собираем колоду
            layout(false);
        }
    }

    // первый расчёт — через два кадра: не пересекаемся с анимацией перехода страницы
    requestAnimationFrame(() => requestAnimationFrame(() => layout(false)));

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => layout(expanded));
    mq.addEventListener ? mq.addEventListener('change', () => layout(expanded))
                        : mq.addListener(() => layout(expanded));
})();
