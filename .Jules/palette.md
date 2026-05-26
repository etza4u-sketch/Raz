## 2025-05-26 - Quiz Component Accessibility Improvements
**Learning:** Custom interactive elements, like buttons styled to look like radio options or visual-only progress bars, often lack semantics. Additionally, users (especially screen reader and keyboard users) struggle when disabled states lack context.
**Action:** Always use `aria-pressed` for custom toggle/radio buttons. Add `role="progressbar"` with `aria-valuenow` for visual progress indicators. Provide context for disabled buttons using the `title` attribute so users know what action is required.
