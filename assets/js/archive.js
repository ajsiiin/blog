(function () {
  const archiveContainer = document.getElementById('archive');
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear().toString();
  if (!archiveContainer || !Array.isArray(window.POSTS)) return;

  const byYear = new Map();
  window.POSTS.forEach(p => {
    const year = new Date(p.date).getFullYear();
    if (!byYear.has(year)) byYear.set(year, []);
    byYear.get(year).push(p);
  });

  const years = Array.from(byYear.keys()).sort((a, b) => b - a);

  years.forEach(year => {
    const section = document.createElement('section');
    section.className = 'archive-year';
    const h2 = document.createElement('h2');
    h2.textContent = String(year);
    section.appendChild(h2);
    const list = document.createElement('div');
    byYear.get(year)
      .sort((a, b) => b.date.localeCompare(a.date))
      .forEach(post => {
        const row = document.createElement('div');
        row.className = 'archive-item';
        const left = document.createElement('a');
        left.href = post.url;
        left.textContent = post.title;
        const right = document.createElement('span');
        right.className = 'date';
        right.textContent = new Date(post.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
        row.appendChild(left);
        row.appendChild(right);
        list.appendChild(row);
      });
    section.appendChild(list);
    archiveContainer.appendChild(section);
  });
})();

