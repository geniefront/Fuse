import { catalog } from '/.workshop/catalog.mjs'
import { searchEngine } from './engine.mjs'

let find;
self.onmessage = ({ data }) => {
  if (data.type === 'init') {
    find = searchEngine(catalog(data.bulk))
    return;
  }
  performance.mark('worker-search-start');
  const items = find(data.query, data.category);
  performance.measure('Worker search', 'worker-search-start');
  self.postMessage({ id: data.id, items });
};
