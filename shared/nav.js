const TOPICS = [
  { id: '01', slug: '01-intro',                title: 'מבוא לסטטיסטיקה רב-משתנית' },
  { id: '02', slug: '02-covariance',            title: 'מטריצת שונות-שונות משותפת' },
  { id: '03', slug: '03-multiple-regression',   title: 'רגרסיה מרובה' },
  { id: '04', slug: '04-logistic-regression',   title: 'רגרסיה לוגיסטית' },
  { id: '05', slug: '05-factor-analysis',       title: 'ניתוח גורמים' },
  { id: '06', slug: '06-pca',                   title: 'ניתוח רכיבים עיקריים (PCA)' },
  { id: '07', slug: '07-cluster',               title: 'ניתוח אשכולות' },
  { id: '08', slug: '08-discriminant',          title: 'ניתוח מפלה (LDA)' },
  { id: '09', slug: '09-manova',                title: 'MANOVA' },
];

function getActiveTopic() {
  const path = window.location.pathname;
  for (const t of TOPICS) {
    if (path.includes(t.slug)) return t.id;
  }
  return null;
}

function getTopicPath(slug) {
  const path = window.location.pathname;
  if (path.includes('/topics/')) return slug + '.html';
  return 'topics/' + slug + '.html';
}

function getHomePath() {
  const path = window.location.pathname;
  if (path.includes('/topics/')) return '../index.html';
  return 'index.html';
}

function buildSidebar() {
  const activeId = getActiveTopic();
  const allProgress = (typeof Progress !== 'undefined') ? Progress.allTopics() : [];
  const progressMap = {};
  allProgress.forEach(p => { progressMap[p.id] = p; });

  const completedCount = allProgress.filter(p => p.completed).length;

  const items = TOPICS.map(t => {
    const p = progressMap[t.id] || { completed: false, score: 0, total: 5 };
    const isActive = t.id === activeId;
    const badge = p.completed
      ? `<span class="nav-badge nav-badge-done">✓ ${p.score}/${p.total}</span>`
      : '';
    return `<a href="${getTopicPath(t.slug)}" class="sidebar-item${isActive ? ' active' : ''}">
      <span class="nav-num">${t.id}</span>
      <span class="nav-title">${t.title}</span>
      ${badge}
    </a>`;
  }).join('');

  const progressPct = Math.round((completedCount / 9) * 100);

  return `
    <div class="sidebar-inner">
      <a href="${getHomePath()}" class="sidebar-logo">
        <div class="sidebar-logo-icon">Σ</div>
        <div>
          <div class="sidebar-logo-title">סטטיסטיקה</div>
          <div class="sidebar-logo-sub">רב-משתנית</div>
        </div>
      </a>
      <div class="sidebar-progress-wrap">
        <div class="sidebar-progress-label">${completedCount}/9 נושאים הושלמו</div>
        <div class="sidebar-progress-bar"><div class="sidebar-progress-fill" style="width:${progressPct}%"></div></div>
      </div>
      <nav class="sidebar-nav">${items}</nav>
    </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const aside = document.querySelector('.sidebar');
  if (aside) aside.innerHTML = buildSidebar();

  const hamburger = document.querySelector('.hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      document.querySelector('.sidebar').classList.toggle('open');
    });
    document.addEventListener('click', e => {
      const sidebar = document.querySelector('.sidebar');
      if (sidebar && !sidebar.contains(e.target) && !hamburger.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }
});
