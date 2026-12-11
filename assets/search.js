'use strict';

const form = document.querySelector('#search');
const query = document.querySelector('#query');
const status = document.querySelector('#search-status');
const results = Array.from(document.querySelectorAll('[data-result]'));

function updateResults() {
  const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let count = 0;

  for (const result of results) {
    const text = result.dataset.result.toLowerCase();
    const match = terms.every(term => text.includes(term));
    result.hidden = !match;
    if (match) count += 1;
  }

  status.textContent = count === 0
    ? 'No articles match your search.'
    : `${count} ${count === 1 ? 'article' : 'articles'}`;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  updateResults();
});
query.addEventListener('input', updateResults);
query.value = new URLSearchParams(location.search).get('q') || '';
updateResults();
