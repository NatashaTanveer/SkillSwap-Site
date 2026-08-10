
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks){
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', open);
    });
    // close menu when a link is tapped
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.classList.remove('is-open');
      });
    });
  }

  /* ---------- Scroll reveals ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---------- Hero swap-card demo ---------- */
  const swapPairs = [
    { teach: 'Guitar Lessons',      learn: 'Web Design Basics' },
    { teach: 'Spanish Conversation',learn: 'Photography 101' },
    { teach: 'Excel & Data Skills', learn: 'Yoga Fundamentals' },
    { teach: 'Video Editing',       learn: 'Home Cooking' },
    { teach: 'Public Speaking',     learn: 'Digital Illustration' },
    { teach: 'Piano for Beginners', learn: 'Python Basics' }
  ];
  const teachCard = document.querySelector('.swap-card.teach h3');
  const learnCard = document.querySelector('.swap-card.learn h3');
  const swapArrow = document.querySelector('.swap-arrow');
  const shuffleBtn = document.querySelector('.swap-shuffle');
  let swapIndex = 0;

  function renderSwap(index){
    if (!teachCard || !learnCard) return;
    const pair = swapPairs[index % swapPairs.length];
    teachCard.closest('.swap-card').classList.remove('flash');
    learnCard.closest('.swap-card').classList.remove('flash');
    // force reflow so the flash animation can replay
    void teachCard.offsetWidth;
    teachCard.textContent = pair.teach;
    learnCard.textContent = pair.learn;
    teachCard.closest('.swap-card').classList.add('flash');
    learnCard.closest('.swap-card').classList.add('flash');
  }

  if (shuffleBtn){
    shuffleBtn.addEventListener('click', () => {
      swapIndex++;
      if (swapArrow){
        swapArrow.classList.add('spinning');
        setTimeout(() => swapArrow.classList.remove('spinning'), 500);
      }
      renderSwap(swapIndex);
    });
  }

  /* ---------- Browse page: category filter ---------- */
  const chips = document.querySelectorAll('.chip[data-filter]');
  const listingCards = document.querySelectorAll('.listing-card[data-category]');
  if (chips.length && listingCards.length){
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        const filter = chip.dataset.filter;
        listingCards.forEach(card => {
          const matches = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('hidden-card', !matches);
        });
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const q = item.querySelector('.faq-q');
    q.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      faqItems.forEach(i => i.classList.remove('is-open'));
      if (!wasOpen) item.classList.add('is-open');
    });
  });

  /* ---------- Contact form validation ---------- */
  const form = document.querySelector('.contact-form');
  if (form){
    const status = form.querySelector('.form-status');

    function setError(field, message){
      const wrap = field.closest('.field');
      wrap.classList.add('has-error');
      wrap.querySelector('.field-error').textContent = message;
    }
    function clearError(field){
      const wrap = field.closest('.field');
      wrap.classList.remove('has-error');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');

      [name, email, message].forEach(clearError);

      if (!name.value.trim()){
        setError(name, 'Tell us what to call you.');
        valid = false;
      }
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())){
        setError(email, 'That doesn\'t look like a valid email.');
        valid = false;
      }
      if (message.value.trim().length < 10){
        setError(message, 'A few more details would help — at least 10 characters.');
        valid = false;
      }

      if (valid){
        status.textContent = 'Message sent — we usually reply within a day.';
        status.classList.add('is-visible');
        form.reset();
      } else if (status){
        status.classList.remove('is-visible');
      }
    });

    // clear error as soon as the person starts fixing a field
    form.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('input', () => clearError(field));
    });
  }

});
