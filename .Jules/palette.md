## 2023-10-27 - Progress Bar and Option Toggle Accessibility
**Learning:** Custom UI elements acting as progress bars or option toggles in this app lacked native semantic meaning and focus states, leading to poor keyboard and screen reader experiences.
**Action:** Always apply `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to custom visual progress indicators. Always use `focus-visible:` utilities instead of standard `focus:` to avoid lingering focus rings for mouse users while supporting keyboard users, and provide `aria-pressed` for option toggles.
