const translations = {
  zh: {
    brand: '鍾娸',
    eyebrow: '學生 / 一位兔兔的主人',
    heroName: '嗨，我是 鍾娸',
    heroLead: '我是97，喜歡用創意與溫度記錄生活，也希望透過這個網站讓大家更認識我。',
    contactBtn: '聯絡我',
    aboutBtn: '了解更多',
    profileTitle: '學生 / 一位兔兔的主人',
    profileText: '熱愛分享、善於觀察，也珍惜與兔兔相處的每一刻。',
    aboutTitle: '關於我',
    aboutText:
      '我是97，喜歡用簡單而有溫度的方式表達自己，也希望透過作品與大家分享生活中的小小感動。',
    skillsTitle: '技能專長',
    experienceTitle: '經歷與亮點',
    exp1Title: '作品介紹',
    exp1Text: '我是97，這是一段用來介紹我的小小作品與自我風格的文字。',
    exp2Title: '優化跨裝置使用者體驗',
    exp2Text: '專注於手機與桌面端的一致與流暢體驗。',
    exp3Title: '持續探索設計與開發結合',
    exp3Text: '將視覺美感與技術實作緊密結合，創造更有說服力的產品。',
    contactTitle: '聯絡方式',
    contactText: '歡迎透過以下方式與我交流。'
  },
  en: {
    brand: 'Chung Chi',
    eyebrow: 'Student / A bunny owner',
    heroName: 'Hi, I am Chung Chi',
    heroLead: 'I am 97, and I enjoy recording life with creativity and warmth. I hope this website helps others know me better.',
    contactBtn: 'Contact Me',
    aboutBtn: 'Learn More',
    profileTitle: 'Student / A bunny owner',
    profileText: 'I love sharing, observing, and cherishing every moment spent with my bunny.',
    aboutTitle: 'About Me',
    aboutText:
      'I am 97, and I like expressing myself in a simple and warm way. I hope to share the little joys of life through my work.',
    skillsTitle: 'Skills',
    experienceTitle: 'Experience & Highlights',
    exp1Title: 'Portfolio Introduction',
    exp1Text: 'I am 97, and this is a short note introducing my little works and personal style.',
    exp2Title: 'Optimized cross-device experiences',
    exp2Text: 'Focused on consistent and smooth experiences across mobile and desktop.',
    exp3Title: 'Explored the blend of design and development',
    exp3Text: 'Combined visual aesthetics with technical implementation to create more persuasive products.',
    contactTitle: 'Contact',
    contactText: 'Feel free to connect with me through the options below.'
  }
};

const elements = {
  brand: document.getElementById('brand'),
  eyebrow: document.getElementById('eyebrow'),
  heroName: document.getElementById('heroName'),
  heroLead: document.getElementById('heroLead'),
  contactBtn: document.getElementById('contactBtn'),
  aboutBtn: document.getElementById('aboutBtn'),
  profileTitle: document.getElementById('profileTitle'),
  profileText: document.getElementById('profileText'),
  aboutTitle: document.getElementById('aboutTitle'),
  aboutText: document.getElementById('aboutText'),
  skillsTitle: document.getElementById('skillsTitle'),
  experienceTitle: document.getElementById('experienceTitle'),
  exp1Title: document.getElementById('exp1Title'),
  exp1Text: document.getElementById('exp1Text'),
  exp2Title: document.getElementById('exp2Title'),
  exp2Text: document.getElementById('exp2Text'),
  exp3Title: document.getElementById('exp3Title'),
  exp3Text: document.getElementById('exp3Text'),
  contactTitle: document.getElementById('contactTitle'),
  contactText: document.getElementById('contactText')
};

let currentLang = localStorage.getItem('siteLang') || 'zh';
let currentTheme = localStorage.getItem('siteTheme') || 'light';

function applyLanguage(lang) {
  const data = translations[lang];
  Object.entries(data).forEach(([key, value]) => {
    if (elements[key]) {
      elements[key].textContent = value;
    }
  });
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  document.getElementById('langToggle').textContent = lang === 'zh' ? 'EN' : '中';
  currentLang = lang;
  localStorage.setItem('siteLang', lang);
}

function applyTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.textContent = theme === 'dark' ? '☀' : '☾';
  currentTheme = theme;
  localStorage.setItem('siteTheme', theme);
}

function animatePage() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.hero', { y: 40, opacity: 0, duration: 0.8 })
    .from('.card', { y: 24, opacity: 0, stagger: 0.15, duration: 0.7 }, '-=0.4');
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
});

document.getElementById('themeToggle').addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

applyTheme(currentTheme);
applyLanguage(currentLang);
window.addEventListener('load', animatePage);
