const categories = document.querySelectorAll<HTMLButtonElement>('.menu-category');
const cards = document.querySelectorAll<HTMLElement>('.menu-card');
const search = document.querySelector<HTMLInputElement>('.search input');
const emptyState = document.querySelector<HTMLElement>('.empty-state');
let selectedCategory = 'all';

function filterMenu() {
  const query = search?.value.trim().toLocaleLowerCase('ru') ?? '';
  let visibleCount = 0;
  cards.forEach((card) => {
    const matchesCategory = selectedCategory === 'all' || card.dataset.category === selectedCategory;
    const matchesSearch = card.dataset.search?.includes(query) ?? false;
    card.hidden = !matchesCategory || !matchesSearch;
    if (!card.hidden) visibleCount++;
  });
  if (emptyState) emptyState.hidden = visibleCount > 0;
}

categories.forEach((button) => button.addEventListener('click', () => {
  selectedCategory = button.dataset.filter ?? 'all';
  categories.forEach((item) => {
    const active = item === button;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  filterMenu();
}));
search?.addEventListener('input', filterMenu);

const dialog = document.querySelector<HTMLDialogElement>('#order-dialog');
document.querySelectorAll<HTMLButtonElement>('.order-open').forEach((button) => button.addEventListener('click', () => dialog?.showModal()));
document.querySelectorAll<HTMLButtonElement>('.dialog-close, .dialog-back').forEach((button) => button.addEventListener('click', () => dialog?.close()));
dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
