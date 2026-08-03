import { State } from '../state.js';

export function setupFindbar() {
  let findMatches = [];
  let findIndex = -1;

  const findInput = document.getElementById('find-input');
  const findCountLbl = document.getElementById('find-count-lbl');
  const editor = State.editor || document.getElementById('editor');

  const caseChk = document.getElementById('find-case-chk');
  const wholeChk = document.getElementById('find-whole-chk');
  const regexChk = document.getElementById('find-regex-chk');
  const highlightPreviewChk = document.getElementById('find-highlight-preview-chk');

  if (!findInput || !editor) {
    return;
  }

  const toggleFindBar = () => {
    const bar = document.getElementById('find-bar');
    if (!bar) return;
    bar.classList.toggle('open');
    if (bar.classList.contains('open')) {
      findInput.focus();
      findInput.select();
    }
  };

  window.addEventListener('toggleFind', toggleFindBar);

  const findToggleBtn = document.getElementById('find-toggle-btn');
  if (findToggleBtn) {
    findToggleBtn.addEventListener('click', toggleFindBar);
  }

  function doFind(focusEditor = false, minIndexToFind = -1) {
    const q = findInput.value;
    const ed = State.editor || editor;
    const lbl = findCountLbl;
    findMatches = [];

    if (!q || !ed) {
      if (lbl) lbl.textContent = '';
      findIndex = -1;
      return;
    }
    // Build search regex according to options
    const isRegex = !!(regexChk && regexChk.checked);
    const caseSensitive = !!(caseChk && caseChk.checked);
    const wholeWord = !!(wholeChk && wholeChk.checked);

    let pattern;
    if (isRegex) {
      pattern = q;
    } else {
      // Escape literal
      pattern = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    if (wholeWord) {
      pattern = `\\b(?:${pattern})\\b`;
    }

    const flags = `g${caseSensitive ? '' : 'i'}`;
    let re;
    try {
      re = new RegExp(pattern, flags);
    } catch (err) {
      // Invalid regex
      if (lbl) lbl.textContent = 'Invalid regex';
      findIndex = -1;
      return;
    }

    const text = ed.value;
    let m;
    while ((m = re.exec(text)) !== null) {
      findMatches.push({ index: m.index, length: m[0].length });
      // Avoid zero-length match infinite loop
      if (re.lastIndex === m.index) re.lastIndex = m.index + 1;
    }
    
    if (findMatches.length) {
      if (minIndexToFind !== -1) {
        findIndex = findMatches.findIndex(m => m.index >= minIndexToFind);
        if (findIndex === -1) findIndex = 0;
      } else if (findIndex === -1 || findIndex >= findMatches.length) {
        findIndex = 0;
      }
      
      if (lbl) lbl.textContent = `${findIndex + 1}/${findMatches.length}`;
      highlightMatch(ed, findMatches[findIndex].length, focusEditor);
      // Update preview highlights if enabled
      if (highlightPreviewChk && highlightPreviewChk.checked) {
        highlightPreviewMatches(re);
      } else {
        clearPreviewHighlights();
      }
    } else {
      findIndex = -1;
      if (lbl) lbl.textContent = '0/0';
    }
  }

  function highlightMatch(ed, len, focusEditor = true) {
    const m = findMatches[findIndex];
    if (!m) return;
    const idx = m.index;
    len = m.length;
    
    const lbl = document.getElementById('find-count-lbl');
    if (lbl) lbl.textContent = `${findIndex + 1}/${findMatches.length}`;
    
    // Set selection range first
    ed.setSelectionRange(idx, idx + len);
    
    // Only focus the editor if we want the highlight to be fully visible 
    // (We skip this while the user is actively typing to prevent hijacking their keyboard)
    if (focusEditor) {
      ed.focus();
    }
  }

  if (findInput) {
    findInput.addEventListener('input', () => {
      findIndex = -1; // Reset when search query changes
      doFind(false);
    });
    
    // Allow pressing Enter to find next
    findInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const nextBtn = document.getElementById('find-next-btn');
        if (nextBtn) nextBtn.click();
      }
    });
  }

  // When the document is edited, we must update the matches so the highlight
  // doesn't become misaligned with the text
  const ed = document.getElementById('editor');
  if (ed) {
    ed.addEventListener('input', () => {
      const bar = document.getElementById('find-bar');
      if (bar && bar.classList.contains('open')) {
        doFind(false);
      }
    });
  }

  const findPrevBtn = document.getElementById('find-prev-btn');
  if (findPrevBtn) {
    findPrevBtn.addEventListener('click', () => {
      if (!findMatches.length) return;
      findIndex = (findIndex - 1 + findMatches.length) % findMatches.length;
      highlightMatch(State.editor, findMatches[findIndex].length, true);
    });
  }

  const findNextBtn = document.getElementById('find-next-btn');
  if (findNextBtn) {
    findNextBtn.addEventListener('click', () => {
      if (!findMatches.length) return;
      findIndex = (findIndex + 1) % findMatches.length;
      highlightMatch(State.editor, findMatches[findIndex].length, true);
    });
  }

  const replaceBtn = document.getElementById('replace-btn');
  if (replaceBtn) {
    replaceBtn.addEventListener('click', () => {
      const q = document.getElementById('find-input').value;
      const r = document.getElementById('replace-input').value;
      if (!q || !findMatches.length) return;

      const ed = State.editor;
      const match = findMatches[findIndex] ?? findMatches[0];
      const idx = match.index;
      const len = match.length;

      ed.setRangeText(r, idx, idx + len, 'end');
      ed.dispatchEvent(new Event('input'));

      // Find the next occurrence strictly after the inserted text to avoid infinite loops
      const minNextIndex = idx + r.length;
      doFind(true, minNextIndex);
    });
  }

  const replaceAllBtn = document.getElementById('replace-all-btn');
  if (replaceAllBtn) {
    replaceAllBtn.addEventListener('click', () => {
      const q = document.getElementById('find-input').value;
      const r = document.getElementById('replace-input').value;
      if (!q) return;

      const ed = State.editor;

      // Build regex according to options (reuse same rules as searching)
      const isRegex = !!(regexChk && regexChk.checked);
      const caseSensitive = !!(caseChk && caseChk.checked);
      const wholeWord = !!(wholeChk && wholeChk.checked);

      let pattern;
      if (isRegex) {
        pattern = q;
      } else {
        pattern = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }

      if (wholeWord) {
        pattern = `\\b(?:${pattern})\\b`;
      }

      const flags = `g${caseSensitive ? '' : 'i'}`;
      let re;
      try {
        re = new RegExp(pattern, flags);
      } catch (err) {
        return;
      }

      ed.value = ed.value.replace(re, r);

      ed.dispatchEvent(new Event('input'));

      doFind(false);
    });
  }

  const findCloseBtn = document.querySelector('.find-close');
  
  // Preview highlight helpers
  function clearPreviewHighlights() {
    const preview = document.getElementById('preview');
    if (!preview) return;
    // Remove any mark elements we previously inserted
    const marks = preview.querySelectorAll('mark.find-mark');
    marks.forEach(m => {
      const parent = m.parentNode;
      while (m.firstChild) parent.insertBefore(m.firstChild, m);
      parent.removeChild(m);
      parent.normalize && parent.normalize();
    });
  }

  function highlightPreviewMatches(re) {
    clearPreviewHighlights();
    const preview = document.getElementById('preview');
    if (!preview) return;

    // Walk text nodes and replace matches with <mark class="find-mark">wrapped</mark>
    const walker = document.createTreeWalker(preview, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(textNode => {
      const parent = textNode.parentNode;
      const text = textNode.nodeValue;
      let lastIndex = 0;
      let m;
      const frag = document.createDocumentFragment();
      re.lastIndex = 0;
      let found = false;
      while ((m = re.exec(text)) !== null) {
        found = true;
        const before = text.slice(lastIndex, m.index);
        if (before) frag.appendChild(document.createTextNode(before));
        const mark = document.createElement('mark');
        mark.className = 'find-mark';
        mark.textContent = m[0];
        frag.appendChild(mark);
        lastIndex = m.index + m[0].length;
        if (re.lastIndex === m.index) re.lastIndex = m.index + 1;
      }
      if (found) {
        const after = text.slice(lastIndex);
        if (after) frag.appendChild(document.createTextNode(after));
        parent.replaceChild(frag, textNode);
      }
    });
  }
  if (findCloseBtn) {
    findCloseBtn.addEventListener('click', () => {
      const bar = document.getElementById('find-bar');
      if (bar) bar.classList.remove('open');
      
      const findInp = document.getElementById('find-input');
      const replaceInp = document.getElementById('replace-input');
      if (findInp) findInp.value = '';
      if (replaceInp) replaceInp.value = '';
      
      findMatches = []; 
      findIndex = -1;
      
      const lbl = document.getElementById('find-count-lbl');
      if (lbl) lbl.textContent = '';
      
      State.editor.focus();
    });
  }
}
