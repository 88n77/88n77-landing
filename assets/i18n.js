/* 88n77 — EN (primary) / UK language toggle.
   HTML source is English; this maps English → Ukrainian and swaps on toggle.
   Snapshot-based: English originals are kept, so switching back is lossless. */
(() => {
  const UA = {
    // nav / header / footer
    'Skip to content': 'Перейти до вмісту',
    'Socials': 'Соцмережі',
    'Projects': 'Проєкти',
    'About 88n77': 'Про 88n77',
    'Custom work': 'На замовлення',
    'Get in touch': 'Зв’язатись',
    'Custom development': 'Розробка на замовлення',
    'Contact': 'Контакт',
    'Home': 'Головна',
    'Top ↑': 'Нагору ↑',
    // home — hero + sections
    'To projects': 'До проєктів',
    'Code & repositories': 'Код і репозиторії',
    'Blog & updates': 'Блог та оновлення',
    'My': 'Мої',
    'projects': 'проєкти',
    'Products, development & media.': 'Продукти, розробка та медіа.',
    'Pick what to open.': 'Обирай, що відкрити.',
    'Product / 01': 'Продукт / 01',
    'Profiles': 'Профілі',
    '+ Create': '+ Створити',
    'Separate profile.': 'Окремий профіль.',
    'Separate space.': 'Окремий простір.',
    'Antidetect browser for working with accounts.': 'Антидетект-браузер для роботи з акаунтами.',
    'Development / 02': 'Розробка / 02',
    "'your task'": "'твоя задача'",
    'Bots, automations & tools for your task.': 'Боти, автоматизації та інструменти під твою задачу.',
    'Media / 03': 'Медіа / 03',
    'Agency / 03': 'Агенція / 03',
    'X agency · @radius__X': 'Агенція по X · @radius__X',
    'Media project · @radius__X': 'Медіапроєкт · @radius__X',
    'Video project on YouTube.': 'Відеопроєкт на YouTube.',
    'About': 'Про',
    '88n77 is my space for code, ideas and my own projects.': '88n77 — мій простір для коду, ідей та власних проєктів.',
    'I build bots, scripts and tools that take out the routine and simplify work tasks. Here are the projects I’m working on and the things I share online.': 'Створюю ботів, скрипти й інструменти, які прибирають рутину та спрощують робочі задачі. Тут зібрані проєкти, над якими працюю, і те, чим ділюся в мережі.',
    'What you can order': 'Що можна замовити',
    'What do we build': 'Що створимо',
    'An idea, a task or a collab — message me directly.': 'Ідея, задача чи співпраця — пиши напряму.',
    // software page
    '← To projects': '← До проєктів',
    'Development': 'Розробка',
    'for your': 'під твою',
    'task': 'задачу',
    'Bots, scripts, automations and tools for a specific process. From a short idea to a working solution you can test and use.': 'Боти, скрипти, автоматизації та інструменти під конкретний процес. Від короткої ідеї до робочого рішення, яке можна перевірити й використовувати.',
    'Discuss a project': 'Обговорити замовлення',
    '// your next project': '// твій наступний проєкт',
    '"your idea"': '"твоя ідея"',
    '"we discuss together"': '"обговоримо разом"',
    'Scripts & utilities': 'Скрипти й утиліти',
    'Small programs for a specific action: process files, collect data, run a batch operation or simplify a workflow.': 'Невеликі програми під конкретну дію: обробити файли, зібрати дані, виконати пакетну операцію або спростити робочий процес.',
    'Bots for your task': 'Боти під задачу',
    'Telegram bots, notifications, forms, commands and workflows. Logic for a specific process.': 'Telegram-боти, сповіщення, форми, команди та сценарії роботи. Логіка під конкретний процес.',
    'Automations': 'Автоматизації',
    'Scripts for repetitive actions, data and file processing. Tools that remove manual steps.': 'Скрипти для повторюваних дій, обробки даних і файлів. Інструменти, які прибирають ручні кроки.',
    'Web tools': 'Вебінструменти',
    'Dashboards, internal services, trackers and handy interfaces for work tasks.': 'Панелі керування, внутрішні сервіси, трекери та зручні інтерфейси для робочих задач.',
    'APIs & integrations': 'API та інтеграції',
    'Data exchange between services, API connections and automatic actions on events.': 'Обмін даними між сервісами, підключення API та автоматичні дії за подіями.',
    'Prototypes & MVP': 'Прототипи та MVP',
    'A first working version of the idea: build the core logic, test the scenario and define the next step.': 'Перша робоча версія ідеї: зібрати основну логіку, перевірити сценарій та визначити наступний крок.',
    'Websites': 'Сайти',
    'Landing pages, business sites and online ordering: fast, adaptive, with forms, payments and analytics.': 'Лендинги, сайти для бізнесу й онлайн-замовлення: швидкі, адаптивні, з формами, оплатою та аналітикою.',
    'Design': 'Дизайн',
    'Interfaces for sites and apps, logos, banners, social covers and a consistent brand style.': 'Інтерфейси сайтів і програм, логотипи, банери, обкладинки для соцмереж та єдиний стиль бренду.',
    'Admin panels & CRM': 'Адмінки та CRM',
    'Orders, clients, payments and statistics in one panel. Run the business without spreadsheets.': 'Замовлення, клієнти, оплати й статистика в одній панелі. Керуєш бізнесом без таблиць.',
    'Telegram Mini Apps': 'Telegram Mini Apps',
    'Shops, dashboards and staff panels that open right inside Telegram, no install needed.': 'Магазини, дашборди й панелі для персоналу, які відкриваються просто в Telegram, без встановлення.',
    'AI integrations': 'AI-інтеграції',
    'Chatbots, assistants and agents on Claude, Gemini or a local model. Voice to text, summaries, answers on your data.': 'Чат-боти, асистенти й агенти на Claude, Gemini або локальній моделі. Голос у текст, вижимки, відповіді по твоїх даних.',
    'Desktop apps': 'Десктопні програми',
    'Windows programs with a clean design and an installer: managers, checkers and work tools.': 'Програми для Windows з охайним дизайном та інсталятором: менеджери, чекери, робочі інструменти.',
    'Mobile apps': 'Мобільні застосунки',
    'Android and iOS apps, and PWAs that install straight from the browser.': 'Застосунки для Android та iOS, а також PWA, що ставляться просто з браузера.',
    'Parsers & monitors': 'Парсери й монітори',
    'Collect data from sites and services, track prices, spreads and new posts, get a ping in Telegram.': 'Збір даних із сайтів і сервісів, відстеження цін, спредів і нових постів, сповіщення в Telegram.',
    'Web3 & crypto': 'Web3 та крипта',
    'Wallet tools, on-chain transactions, exchange and DEX bots, signals and balance checkers.': 'Інструменти для гаманців, ончейн-транзакції, боти для бірж і DEX, сигнали та чекери балансів.',
    'Browser extensions': 'Розширення для браузера',
    'Chrome extensions that take routine actions on a page off your hands.': 'Розширення для Chrome, які беруть рутинні дії на сторінці на себе.',
    'Scripts & automations': 'Скрипти та автоматизації',
    'Scripts for repetitive actions, data and file processing. Tools that remove manual steps.': 'Скрипти для повторюваних дій, обробки даних і файлів. Інструменти, які прибирають ручні кроки.',
    'APIs & integrations': 'API та інтеграції',
    'Data exchange between services, API and payment connections, automatic actions on events.': 'Обмін даними між сервісами, підключення API та оплат, автоматичні дії за подіями.',
    'Servers & launch': 'Сервери та запуск',
    'Deploy to a server, domain, SSL, backups and monitoring. The project keeps running 24/7.': 'Розгортання на сервері, домен, SSL, бекапи й моніторинг. Проєкт працює 24/7.',
    'How to start': 'Як почати',
    'Describe the task': 'Опиши задачу',
    'What the tool should do, who it’s for and the result you need. A few sentences is enough to start.': 'Що має робити інструмент, для кого він і який результат потрібен. Можна почати з кількох речень.',
    'Agree on scope': 'Узгодимо обсяг',
    'We go through scenarios, the features needed, timeline and cost. We fix exactly what we build.': 'Розберемо сценарії, потрібні функції, терміни та вартість. Зафіксуємо, що саме робимо.',
    'Build & verify': 'Зберемо й перевіримо',
    'A working version, testing on your task and fixes within the agreed scope.': 'Робоча версія, перевірка на твоїй задачі та правки в межах узгодженого обсягу.',
    'Easiest to start in Telegram. Send a description of the task and examples, if you have any.': 'Найзручніше почати в Telegram. Надішли опис задачі й приклади, якщо вони є.',
    'Got a task': 'Є задача',
    'Tell me what you need built.': 'Напиши, що потрібно створити.',
    // attributes (aria-label / alt)
    '88n77 — home': '88n77 — головна',
    'Navigation': 'Навігація',
    'Open menu': 'Відкрити меню',
    'Mobile navigation': 'Мобільна навігація',
    'Interactive 88n77 brand animation': 'Інтерактивна анімація бренду 88n77',
    '88n77 formed from white and orange particles that react to the cursor': '88n77 із білих та помаранчевих частинок, що реагують на курсор',
    'Pause animation': 'Призупинити анімацію',
    '88n77 socials': 'Соцмережі 88n77',
    'RadiusX avatar': 'Аватар RadiusX',
    'Rayon avatar': 'Аватар Rayon',
    // document titles
    '88n77 — projects & development': '88n77 — проєкти та розробка',
    '88n77 — developer & crypto/AI creator': '88n77 — розробник і крипто/AI-автор',
    'Featured': 'Згадки',
    'Elon Musk quote-posted my X article on Grok 4.5 + Blender MCP': 'Ілон Маск процитував мою статтю в X про Grok 4.5 + Blender MCP',
    'More about 88n77': 'Більше про 88n77',
    'Custom development — 88n77': 'Розробка на замовлення — 88n77',
    // cases (home block + /cases page; item texts use data-l="en|uk")
    'Cases': 'Кейси',
    'See cases': 'Дивитись кейси',
    'Selected': 'Вибрані',
    'cases': 'кейси',
    'Platforms, apps and bots.': 'Платформи, застосунки й боти.',
    'See them working.': 'Дивись, як вони працюють.',
    'Close': 'Закрити',
    'Cases — 88n77': 'Кейси — 88n77',
  };

  const KEY = 'lang';
  const toggle = document.querySelector('[data-lang-toggle]');

  // snapshot translatable text nodes
  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentNode;
      if (p && (p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE')) return NodeFilter.FILTER_REJECT;
      return UA[n.nodeValue.trim()] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const raw = n.nodeValue;
    textNodes.push({ node: n, en: raw, pre: raw.match(/^\s*/)[0], post: raw.match(/\s*$/)[0], key: raw.trim() });
  }

  // snapshot translatable attributes
  const attrNodes = [];
  document.querySelectorAll('[aria-label],[alt]').forEach(el => {
    ['aria-label', 'alt'].forEach(attr => {
      const v = el.getAttribute(attr);
      if (v && UA[v.trim()]) attrNodes.push({ el, attr, en: v, key: v.trim() });
    });
  });

  const titleEN = document.title;
  const titleUA = UA[titleEN.trim()];

  function apply(lang) {
    const uk = lang === 'uk';
    document.documentElement.lang = uk ? 'uk' : 'en';
    textNodes.forEach(o => { o.node.nodeValue = uk ? o.pre + UA[o.key] + o.post : o.en; });
    attrNodes.forEach(o => { o.el.setAttribute(o.attr, uk ? UA[o.key] : o.en); });
    if (titleUA) document.title = uk ? titleUA : titleEN;
    if (toggle) {
      toggle.textContent = uk ? 'EN' : 'UA';
      toggle.setAttribute('aria-pressed', String(uk));
      toggle.setAttribute('aria-label', uk ? 'Switch to English' : 'Перемкнути на українську');
    }
    try { localStorage.setItem(KEY, uk ? 'uk' : 'en'); } catch (_) {}
  }

  let stored = 'en';
  try { stored = localStorage.getItem(KEY) || 'en'; } catch (_) {}
  // ?lang=uk|en in the link (ads, shared links) wins over the saved choice and becomes the saved choice
  const asked = new URLSearchParams(location.search).get('lang');
  if (asked === 'uk' || asked === 'en') stored = asked;
  apply(stored === 'uk' ? 'uk' : 'en');

  toggle?.addEventListener('click', () => {
    apply(document.documentElement.lang === 'uk' ? 'en' : 'uk');
  });
})();
