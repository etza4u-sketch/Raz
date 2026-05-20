## 2025-05-20 - Quiz Accessibility Enhancements
**Learning:** The quiz component lacked proper semantic roles (`radiogroup` and `radio`) and focus styles for keyboard navigation.
**Action:** Applied standard ARIA attributes (`role="radiogroup"`, `role="radio"`, `aria-checked`, `aria-labelledby`) and standard Tailwind `focus-visible` utility classes to interactive elements to improve accessibility without changing the visual layout.
