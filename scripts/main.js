(function () {
const { renderSkills, renderProjects } = window.PortfolioRender;

const initLightMode = () => {
  document.querySelector('input[type="checkbox"]').addEventListener('change', () => {
    document.body.classList.toggle('light-mode');
  });
};

const initSideMenu = () => {
  const sideMenuEl = document.getElementById('sideMenu');
  const header = document.querySelector('header');
  const offcanvas = new bootstrap.Offcanvas(sideMenuEl);

  sideMenuEl.addEventListener('show.bs.offcanvas', () => header.classList.add('open'));
  sideMenuEl.addEventListener('hidden.bs.offcanvas', () => header.classList.remove('open'));

  sideMenuEl.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => offcanvas.hide());
  });
};

const initAnimationScroll = () => {
  const sections = document.querySelectorAll('.js-section');
  const windowHalfSize = window.innerHeight * 0.6;

  const animateScroll = () => {
    sections.forEach(item => {
      const sectionTop = item.getBoundingClientRect().top;
      const isSectionVisible = (sectionTop - windowHalfSize) < 0;
      item.classList.toggle('active', isSectionVisible);
    });
  };

  animateScroll();
  window.addEventListener('scroll', animateScroll);
};

const initScrollSmooth = () => {
  document.querySelectorAll('a[href^="#"]').forEach(item => {
    item.addEventListener('click', (event) => {
      const href = event.currentTarget.getAttribute('href');
      const section = document.querySelector(href);
      if (!section) return;

      event.preventDefault();
      window.scrollTo({ top: section.offsetTop - 100, behavior: 'smooth' });
    });
  });
};

const initTypingAnimation = () => {
  const title = document.querySelector('#sobre .banner h1');
  const span = document.querySelector('#sobre .banner span');
  const paragraph = document.querySelector('#sobre .banner p');

  const typingAnimation = (element, text, speed) => {
    const textToArray = text.split('');
    element.innerHTML = '';
    textToArray.forEach((letter, index) => {
      setTimeout(() => element.innerHTML += letter, speed * index);
    });
  };

  typingAnimation(title, 'Olá, eu sou a', 120);
  setTimeout(() => typingAnimation(span, 'Eduarda :)', 150), 1600);
  setTimeout(() => typingAnimation(paragraph, 'Desenvolvedora Front-End | HTML5 | CSS3 | JavaScript | React', 75), 3700);
};

const initFooterYear = () => {
  document.getElementById('year').textContent = new Date().getFullYear();
};

renderSkills();
renderProjects();
initSideMenu();
initAnimationScroll();
initScrollSmooth();
initLightMode();
initTypingAnimation();
initFooterYear();
})();
