## 2025-06-16 - Tailwind CSS and Focus Management
**Learning:** Standard Tailwind `focus:ring` classes create lingering focus rings after a mouse click, which degrades the experience for non-keyboard users.
**Action:** When working on interactive UI elements in this repository, always use `focus-visible:` utilities (`focus-visible:ring`, `focus-visible:outline-none`, etc.) instead of standard `focus:` utilities. This ensures focus rings only appear for keyboard navigation while remaining invisible to mouse users.

## 2025-06-16 - Custom Progress Bars
**Learning:** Visual progress bars built with standard `div` elements and width percentages (like the ones used in `LessonScreen` and `ProgressScreen`) are completely invisible to screen readers without specific ARIA attributes.
**Action:** Whenever building or modifying a custom visual progress indicator, always add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to the parent container to provide context to assistive technologies. Ensure `aria-label` values match the application's Hebrew localization.
