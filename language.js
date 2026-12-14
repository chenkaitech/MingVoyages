(() => {
  'use strict';
  function setLanguage(language) {
    const lang = language === 'zh' ? 'zh' : 'en';
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    document.querySelectorAll('[data-en][data-zh]').forEach(element => {
      const text = element.getAttribute(`data-${lang}`);
      // Only authored, static translation attributes can contain the line break markup.
      if (element.hasAttribute('data-html')) element.innerHTML = text;
      else element.textContent = text;
    });
    document.querySelectorAll('[data-lang]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
    document.querySelectorAll('img[data-en-src][data-zh-src]').forEach(image => {
      const next = image.getAttribute(`data-${lang}-src`);
      if (image.getAttribute('src') !== next) image.setAttribute('src', next);
    });
  }
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });
  setLanguage(navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en');
})();
