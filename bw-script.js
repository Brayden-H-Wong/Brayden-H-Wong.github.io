// The first interaction layer is intentionally small.
// We will add the archive navigation and scroll-based tree movement later.

const exploreLink = document.querySelector('.explore-link');

exploreLink?.addEventListener('click', () => {
  document.body.classList.add('has-entered-archive');
});
