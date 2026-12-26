const filterButtons = [...document.querySelectorAll('.project-filters button')];
const projectCards = [...document.querySelectorAll('.project-card')];
const projectCount = document.getElementById('project-count');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  let shown = 0, available = 0;
  projectCards.forEach(card => {
    const match = filter === 'all' || card.dataset.categories.split(' ').includes(filter);
    card.hidden = !match;
    if (match) { shown++; if (!card.classList.contains('planned')) available++; }
  });
  projectCount.textContent = shown + (shown === 1 ? ' projeto' : ' projetos') + ' · ' + available + (available === 1 ? ' disponível' : ' disponíveis');
}));
