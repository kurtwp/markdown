# Markdown Editor Improvement Tasks

## Keep the repo clean
- Add `.gitignore` to exclude local IDE files, logs, temp files, and build artifacts.
- Avoid checking in generated or local-only files such as editor caches, temp folders, and personal VS Code settings.

## Highest priority (easy + high impact)
1. Add `package.json` with `type: module`, lint, and test scripts.
2. Cache DOM references in setup functions to reduce repeated lookups.
3. Remove or properly integrate unused code like `src/interactions/events.js`. (completed)
4. Harden clipboard and clipboard-failure handling in `src/ui/editor.js` and `src/ui/toolbar.js`. (completed)

## Medium priority (useful UX improvements)
5. Improve find/replace: (completed)
    - case-sensitive mode
    - whole-word matching
    - regex option
    - highlight matches in preview
6. Add keyboard shortcut help or a shortcuts overlay. (completed)
7. Add save-as and open-recent file support. (completed)
8. Persist theme and font preferences more reliably. (completed)

## Longer-term / more feature-rich
9. Add scroll sync between editor and preview.
10. Add export to HTML/PDF.
11. Add smart formatting helpers:
    - toggle formatting when content is already wrapped
    - preserve indentation inside code blocks
    - continue list/quote formatting on new lines
12. Add drag-and-drop file open support.
13. Add large-document performance improvements and preview throttling.
14. Add automated tests and GitHub Actions for CI.

## Suggested priority ordering
1. Clean repo + setup (`.gitignore`, `package.json`, DOM caching, cleanup)
2. Editor stability and UX helpers (`find/replace`, keyboard help, clipboard error handling)
3. User-facing features (`scroll sync`, export options, smart formatting)
4. Quality infrastructure (`tests`, CI, performance for large docs)

## Notes
- The current repo is already on GitHub, so these tasks can be tracked in `TASKS.md` and implemented incrementally.
- Keep the repository focused on source files and avoid committing local environment or personal configuration files.
- Current feature work is complete and deployed; remaining items are future enhancements.
