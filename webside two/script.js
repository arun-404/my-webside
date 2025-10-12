// Shared interactions for all pages
(function () {
  // set year on all pages
  document.getElementById('year')?.textContent = new Date().getFullYear();
  document.getElementById('year2')?.textContent = new Date().getFullYear();
  document.getElementById('year3')?.textContent = new Date().getFullYear();
  document.getElementById('year4')?.textContent = new Date().getFullYear();

  // Smooth internal link scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // Contact form demo handling (contact.html)
  const contactDemo = document.getElementById('contactFormDemo');
  if (contactDemo) {
    contactDemo.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('cf-name').value.trim();
      const email = document.getElementById('cf-email').value.trim();
      const msg = document.getElementById('cf-message').value.trim();
      if (!name || !email || !msg) return alert('Please fill all fields');
      alert(`Thanks ${name}! Demo message captured:\n\n${msg}`);
      contactDemo.reset();
    });
    document.getElementById('cf-reset')?.addEventListener('click', ()=> contactDemo.reset());
  }

  // Optional: keyboard focus ring for accessibility
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') document.body.classList.add('user-is-tabbing');
  });
})();