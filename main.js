// main.js — language switch, scroll animations, modals, basic helpers
document.addEventListener('DOMContentLoaded', () => {
  // Language handling: replace elements that have data-ru attribute
  const langSelects = document.querySelectorAll('#langSelect');
  const saved = localStorage.getItem('site-lang') || 'ru';
  langSelects.forEach(s=> s.value = saved);

  function applyLanguage(lang){
    document.querySelectorAll('[data-ru]').forEach(el=>{
      const key = (lang === 'ru') ? el.dataset.ru : (lang === 'en' ? el.dataset.en : el.dataset.zh);
      if(typeof key !== 'undefined') el.textContent = key;
    });
    localStorage.setItem('site-lang', lang);
    // set selects
    langSelects.forEach(s=> s.value = lang);
  }

  langSelects.forEach(s=>{
    s.addEventListener('change', (e)=> applyLanguage(e.target.value));
  });
  applyLanguage(saved);

  // IntersectionObserver for scroll animations
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting) ent.target.classList.add('show');
    });
  }, {threshold: 0.18});
  document.querySelectorAll('.fade-up, .slide-up, .zoom-in').forEach(el=> io.observe(el));

  // Modals open/close via data attributes
  document.querySelectorAll('[data-open-booking]').forEach(btn=>{
    btn.addEventListener('click', ()=> {
      const id = btn.dataset.openBooking;
      const m = document.getElementById(id);
      if(m) m.style.display = 'flex';
    });
  });
  document.addEventListener('click', (e)=>{
    if(e.target.classList && (e.target.classList.contains('modal'))) {
      e.target.style.display = 'none';
    }
    if(e.target.classList && e.target.classList.contains('modal-close')){
      e.target.closest('.modal').style.display = 'none';
    }
  });
});
