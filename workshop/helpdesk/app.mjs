import {catalog} from '/.workshop/catalog.mjs';
import {searchEngine} from './engine.mjs';

const query = document.querySelector('#query');
const category = document.querySelector('#category');
const results = document.querySelector('#results');
const status = document.querySelector('#status');
const bulk = new URLSearchParams(location.search).has('bulk');
const find = searchEngine(catalog(bulk));

function render(items) {
    results.replaceChildren();
    for (const item of items) {
        const article = document.createElement('article');
        const title = document.createElement('h2');
        const summary = document.createElement('h2');
        title.textContent = item.title;
        summary.textContent = item.summary;
        article.append(title, summary);
        results.append(article);
    }
    status.textContent = items.length + ' shown';
}

function update() {
    performance.mark('search-start');
    render(find(query.value, category.value));
    performance.measure('Help search', 'search-start');
}

query.addEventListener('input', update);
category.addEventListener('change', update);
update();