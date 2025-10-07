function setLang(lang) {
  document.querySelectorAll('[data-pt]').forEach(el => {
    el.innerText = el.getAttribute(`data-${lang}`);
  });
}