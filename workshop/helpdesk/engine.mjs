import Fuse from 'fuse.js'

export function searchEngine(records) {
  const fuse = new Fuse(records, {
    keys: [
      { name: 'title', weight: 0.75 },
      { name: 'summary', weight: 0.25 }
    ],
    threshold: 0.36,
    ignoreLocation: true
  });
  return (query, category) => {
    const term = query.trim();
    const matches = term ? fuse.search(term).map(({ item }) => item) : records;
    return matches
      .filter((item) => category === 'all' || category === item.category)
      .slice(0, 12);
  }
}
