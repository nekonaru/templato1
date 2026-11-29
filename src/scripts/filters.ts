const buttons = document.querySelectorAll<HTMLButtonElement>('.filter-button');
const items = document.querySelectorAll<HTMLElement>('.project-wrapper');
const empty = document.getElementById('filter-empty');

function apply(): void {
  buttons.forEach((button) => {
    if (button.dataset.filterBound === 'bound') return;
    button.dataset.filterBound = 'bound';
    button.addEventListener('click', () => {
      const filter = button.dataset.filter || 'all';
      buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      let visible = 0;
      items.forEach((item) => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.hidden = !show;
        if (show) visible += 1;
      });
      if (empty) empty.hidden = visible !== 0;
    });
  });
}

document.addEventListener('astro:page-load', apply);
apply();
