// highlight the nav link for the section currently on screen
const sectionLinks = document.querySelectorAll('nav a[href^="#"]');
const sections = document.querySelectorAll('.container .section[id]');

window.addEventListener('scroll', () => {
  let currentId = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    if (window.scrollY >= sectionTop) {
      currentId = section.getAttribute('id');
    }
  });

  sectionLinks.forEach((link) => {
    link.classList.remove('nav-btn--active');
    if (link.getAttribute('href') === `#${currentId}`) {
      link.classList.add('nav-btn--active');
    }
  });
});

// click-to-copy for email and phone cards on the home page
const contactCards = document.querySelectorAll('.contact-card');

contactCards.forEach((card) => {
  const title = card.querySelector('.contact-title');
  const value = card.querySelectorAll('p')[1];

  if (!title || !value) return;

  const label = title.textContent.trim();
  if (label === 'Email' || label === 'Phone') {
    card.style.cursor = 'pointer';
    card.title = `Click to copy ${label}`;

    card.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = value.textContent.trim();

      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = value.textContent;
        value.textContent = `${label} copied!`;
        setTimeout(() => {
          value.textContent = originalText;
        }, 1500);
      });
    });
  }
});