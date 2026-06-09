const Progress = (() => {
  const KEY = 'stats_progress';

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch { return {}; }
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  return {
    get(topicId) {
      return load()[topicId] || null;
    },
    set(topicId, score, total) {
      const data = load();
      data[topicId] = { completed: true, score, total };
      save(data);
    },
    reset() {
      localStorage.removeItem(KEY);
    },
    allTopics() {
      const data = load();
      return ['01','02','03','04','05','06','07','08','09'].map(id => ({
        id,
        ...(data[id] || { completed: false, score: 0, total: 5 })
      }));
    }
  };
})();
