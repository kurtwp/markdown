export function setupStatusbar() {
  window.addEventListener('statsUpdated', (e) => {
    const stats = e.detail;
    const wordsEl = document.getElementById('stat-words');
    const linesEl = document.getElementById('stat-lines');
    const charsEl = document.getElementById('stat-chars');
    const lnEl = document.getElementById('stat-ln');
    const colEl = document.getElementById('stat-col');
    if (wordsEl) wordsEl.textContent = stats.words;
    if (linesEl) linesEl.textContent = stats.lines;
    if (charsEl) charsEl.textContent = stats.chars;
    if (lnEl) lnEl.textContent = stats.ln;
    if (colEl) colEl.textContent = stats.col;

    // Reading time: ~200 wpm
    const mins = Math.max(1, Math.round(stats.words / 200));
    const rtEl = document.getElementById('stat-readtime');
    if (rtEl) rtEl.textContent = mins + ' min read';
  });
}
