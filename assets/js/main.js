/* Basic client-side rendering of posts list with search and tag filters */
(function () {
  const postsContainer = document.getElementById('posts');
  const searchInput = document.getElementById('search');
  const tagsContainer = document.getElementById('tags');
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear().toString();

  if (!postsContainer || !Array.isArray(window.POSTS)) return;

  let activeTag = null;
  let searchQuery = '';

  const tags = Array.from(new Set(window.POSTS.flatMap(p => p.tags || []))).sort((a, b) => a.localeCompare(b));

  function renderTags() {
    if (!tagsContainer) return;
    tagsContainer.innerHTML = '';
    const all = document.createElement('button');
    all.className = 'tag' + (activeTag === null ? ' active' : '');
    all.textContent = 'All';
    all.onclick = () => { activeTag = null; render(); };
    tagsContainer.appendChild(all);
    tags.forEach(t => {
      const el = document.createElement('button');
      el.className = 'tag' + (activeTag === t ? ' active' : '');
      el.textContent = t;
      el.onclick = () => { activeTag = (activeTag === t ? null : t); render(); };
      tagsContainer.appendChild(el);
    });
  }

  function filterPosts(post) {
    const matchesTag = activeTag ? (post.tags || []).includes(activeTag) : true;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery = q.length === 0 ? true : (
      post.title.toLowerCase().includes(q) || (post.summary || '').toLowerCase().includes(q)
    );
    return matchesTag && matchesQuery;
  }

  function render() {
    const filtered = window.POSTS.filter(filterPosts).sort((a, b) => b.date.localeCompare(a.date));
    postsContainer.innerHTML = '';
    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'No posts match your filters yet.';
      postsContainer.appendChild(empty);
      renderTags();
      return;
    }
    filtered.forEach(post => {
      const card = document.createElement('article');
      card.className = 'post';
      const link = document.createElement('a');
      link.href = post.url;
      link.style.textDecoration = 'none';
      link.style.color = 'inherit';
      link.innerHTML = `
        <h2>${post.title}</h2>
        <div class="meta">${new Date(post.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</div>
        <p>${post.summary || ''}</p>
      `;
      const tagsEl = document.createElement('div');
      tagsEl.className = 'tags';
      (post.tags || []).forEach(t => {
        const te = document.createElement('span');
        te.className = 'tag';
        te.textContent = t;
        tagsEl.appendChild(te);
      });
      card.appendChild(link);
      card.appendChild(tagsEl);
      postsContainer.appendChild(card);
    });
    renderTags();
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      render();
    });
  }

  render();
})();

