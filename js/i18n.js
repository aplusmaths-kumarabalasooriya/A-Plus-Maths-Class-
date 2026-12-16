/**
 * A PLUS MATHS CLASS - Shared Navigation, Bilingual UI Toggle & Utilities
 * Supports Sinhala ('si') and English ('en') across all pages cleanly.
 */

(function () {
  const LANG_KEY = 'aplus_maths_lang';

  const TRANSLATIONS = {
    si: {
      'ann.text': '2027 වසරේ 6 වසර නව මොඩියුල ගණිත පන්තිය සහ 6–11 ශ්‍රේණි සඳහා නවක සිසුන් දැන් බඳවා ගැනේ!',
      'nav.home': 'මුල් පිටුව',
      'nav.about': 'ගුරුවරයා',
      'nav.syllabus': 'විෂය නිර්දේශ',
      'nav.learn': 'ඉගෙනුම',
      'nav.activities': 'ක්‍රියාකාරකම්',
      'nav.media': 'පෝස්ටර්/වීඩියෝ',
      'nav.contact': 'සම්බන්ධ වන්න',
      'cta.join': 'පන්තියට බැඳෙන්න',
      'cta.practice': 'නොමිලේ ප්‍රශ්න කරන්න',
      'hero.kicker': 'විශිෂ්ට ප්‍රතිඵල සහිත ගණිත පන්තිය • Physical & Online Classes',
      'hero.title1': 'A සිහිනය සැබෑ කරන',
      'hero.title2': 'ගණිත ගුරුවරයා',
      'hero.desc': 'සිංහල හා ඉංග්‍රීසි මාධ්‍යයෙන් (Local, Cambridge, Edexcel & London Syllabus) 1 සිට 13 ශ්‍රේණි දක්වා සියලුම සිසුන්ට ගණිතය සරලව, නිවැරදිව සහ විභාග අරමුණින් ඉගෙන ගන්න.',
      'stat.pass': 'වසර 20+ අඛණ්ඩ සමත් ප්‍රතිශතය',
      'stat.apass': 'A සාමාර්ථ ප්‍රතිශතය',
      'stat.exp': 'වසරක ජාතික මට්ටමේ පළපුරුද්ද',
      'wa.float': 'WhatsApp: 0770 415 888',
      'footer.tagline': 'විශිෂ්ට ප්‍රතිඵල සහිත ගණිත පන්තිය — කුමාර බාලසූරිය සර් (B.Com Account Special - ජයවර්ධනපුර විශ්වවිද්‍යාලය, Dip.com, AAT, LICA).'
    },
    en: {
      'ann.text': '2027 Grade 6 New Module Intake & Grades 6–11 Physical / Online Admissions Now Open!',
      'nav.home': 'Home',
      'nav.about': 'About Sir',
      'nav.syllabus': 'Syllabi',
      'nav.learn': 'Learn Hub',
      'nav.activities': 'Activities',
      'nav.media': 'Media',
      'nav.contact': 'Contact',
      'cta.join': 'Enroll Now',
      'cta.practice': 'Start Free Practice',
      'hero.kicker': 'Results-Driven Mathematics Academy • Physical & Online Classes',
      'hero.title1': 'Turning Your',
      'hero.title2': '"A" Grade Dream Into Reality',
      'hero.desc': 'Structured, clear, and exam-focused Mathematics learning for every Sri Lankan student across Sinhala Medium, English Medium, Cambridge, and Edexcel / London syllabi.',
      'stat.pass': '20+ Years Unbroken Pass Rate',
      'stat.apass': 'A-Grade Achievement Rate',
      'stat.exp': 'Years National Teaching Exp.',
      'wa.float': 'WhatsApp: 0770 415 888',
      'footer.tagline': 'A Plus Maths Class — Led by Kumara Balasooriya (B.Com Account Special - University of Sri Jayewardenepura, Dip.com, AAT, LICA).'
    }
  };

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' ? 'en' : 'si';
    } catch (_) {
      return 'si';
    }
  }

  function applyLanguage(lang) {
    const chosen = lang === 'en' ? 'en' : 'si';
    try {
      localStorage.setItem(LANG_KEY, chosen);
    } catch (_) {}

    document.documentElement.lang = chosen === 'si' ? 'si' : 'en';

    const dict = TRANSLATIONS[chosen];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict && dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Elements with explicit inline bilingual attributes data-si / data-en
    document.querySelectorAll('[data-si][data-en]').forEach((el) => {
      el.textContent = el.getAttribute(chosen === 'si' ? 'data-si' : 'data-en');
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === chosen);
    });

    window.dispatchEvent(new CustomEvent('aplus:langchange', { detail: { lang: chosen } }));
  }

  function initHeaderNavigation() {
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.nav-link').forEach((link) => {
      const href = (link.getAttribute('href') || '').split('#')[0].toLowerCase();
      if (href === currentFile || (currentFile === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });

    const menuBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    applyLanguage(getSavedLang());
  }

  window.APlusUI = {
    getLang: getSavedLang,
    setLang: applyLanguage
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeaderNavigation);
  } else {
    initHeaderNavigation();
  }
})();
