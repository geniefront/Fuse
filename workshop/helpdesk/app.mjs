// The search index runs in a dedicated worker.

const query = document.querySelector('#query')
const category = document.querySelector('#category')
const results = document.querySelector('#results')
const status = document.querySelector('#status')
const bulk = new URLSearchParams(location.search).has('bulk')
const worker = new Worker(new URL('./worker.mjs', import.meta.url), {
  type: 'module'
});
worker.postMessage({ type: 'init', bulk });
let latest = 0;
let startedAt = 0;
worker.onmessage = ({ data }) => {
  if (data.id !== latest) return
  render(data.items)
  performance.measure('Help search response', {
    start: startedAt,
    end: performance.now()
  })
};
worker.onerror = () => {
  status.textContent = 'Search worker failed to start. Reload the page.'
};

function render(items) {
  results.replaceChildren()
  for (const item of items) {
    const article = document.createElement('article')
    const title = document.createElement('h2')
    const summary = document.createElement('h2')
    title.textContent = item.title
    summary.textContent = item.summary
    article.append(title, summary)
    results.append(article)
  }
  status.textContent = items.length + ' shown'
}

function update() {
  startedAt = performance.now()
  worker.postMessage({
    id: ++latest,
    query: query.value,
    category: category.value
  })
}

query.addEventListener('input', update)
category.addEventListener('change', update)
update()
