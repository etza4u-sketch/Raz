## 2024-06-14 - Progress bars accessibility

**Learning:** Visual progress indicators without explicit ARIA roles are opaque to screen readers, leaving users unaware of their completion status during quizzes.
**Action:** Always add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-labelledby` to non-standard visual progress bars built with `div` elements.

## 2024-06-14 - Quiz buttons keyboard navigation

**Learning:** Quiz option buttons built as interactive lists lack proper feedback for keyboard and screen reader users about which option is currently selected.
**Action:** Apply `aria-pressed` to indicate selection state and use `focus-visible:ring-X` classes to provide clear keyboard focus indicators without disrupting mouse users.
