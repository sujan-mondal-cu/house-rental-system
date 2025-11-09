export function pushRecentSearch(key = 'recent_location_searches', value) {
  if (!value) return;
  try {
    const raw = localStorage.getItem(key);
    const arr = raw ? JSON.parse(raw) : [];
    // dedupe & keep most recent first
    const newArr = [value, ...arr.filter(x => x !== value)].slice(0, 5);
    localStorage.setItem(key, JSON.stringify(newArr));
  } catch (e) {
    // ignore storage errors
  }
}
