(function () {
const { skills, projects } = window.PortfolioData;

function renderSkills() {
  const container = document.getElementById('skillsCards');

  container.innerHTML = skills.map(skill => `
    <div class="col-auto">
      <div class="skill-box" title="${skill.name}">
        <p>${skill.name}</p>
        <img src="${skill.icon}" alt="${skill.name}" loading="lazy" class="${skill.badgeBg ? 'badge-bg' : ''}">
      </div>
    </div>
  `).join('');
}

function renderProjects() {
  const container = document.getElementById('projectsCards');

  container.innerHTML = projects.map(project => `
    <div class="col-12 col-md-6">
      <div class="project-box" data-id="${project.id}" tabindex="0" role="button" aria-label="Ver detalhes do projeto ${project.title}">
        <div class="cover">
          <img src="${project.image}" alt="Capa do projeto ${project.title}" loading="lazy">
        </div>
        <div class="info">
          <div class="info-head">
            <h4>${project.title}</h4>
            <a href="${project.site}" target="_blank" rel="noopener" class="external-link" aria-label="Abrir ${project.title} em nova aba"><i class="ri-arrow-right-up-line"></i></a>
          </div>
          <p class="tagline">${project.tagline}</p>
          <div class="tech-pills">${project.tech.map(t => `<span>${t}</span>`).join('')}</div>
          <span class="view-details">Ver detalhes<i class="ri-arrow-right-line"></i></span>
        </div>
      </div>
    </div>
  `).join('');

  initProjectModal();
}

function initProjectModal() {
  const modalEl = document.getElementById('projectModal');
  const modal = new bootstrap.Modal(modalEl);

  const modalTitle = document.getElementById('projectModalTitle');
  const modalImage = document.getElementById('projectModalImage');
  const modalDescription = document.getElementById('projectModalDescription');
  const modalTech = document.getElementById('projectModalTech');
  const modalSite = document.getElementById('projectModalSite');
  const modalRepo = document.getElementById('projectModalRepo');

  const openModalFor = (box) => {
    const project = projects.find(p => p.id === Number(box.dataset.id));
    if (!project) return;

    modalTitle.textContent = project.title;
    modalImage.src = project.image;
    modalImage.alt = `Capa do projeto ${project.title}`;
    modalDescription.innerHTML = project.description;
    modalTech.innerHTML = project.tech.map(t => `<span>${t}</span>`).join('');
    modalSite.href = project.site;
    modalRepo.href = project.repo;

    modal.show();
  };

  document.querySelectorAll('.project-box').forEach(box => {
    box.addEventListener('click', (event) => {
      if (event.target.closest('a')) return;
      openModalFor(box);
    });

    box.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openModalFor(box);
      }
    });
  });
}

window.PortfolioRender = { renderSkills, renderProjects };
})();
