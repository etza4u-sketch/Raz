## 2025-03-08 - Added Quiz Form Accessibility
**Learning:** React quizzes lacking native form elements (using divs and buttons instead of fieldset and radio inputs) fail to group answers properly for screen readers. In Right-To-Left (RTL) applications, keyboard focus visibility is easily lost without explicit focus-visible rules.
**Action:** Always implement ARIA `role="radiogroup"` linked with `aria-labelledby` for custom quiz containers, apply `role="radio"` with `aria-checked` on the option buttons, and consistently apply `focus-visible:ring-2` for keyboard navigation.
