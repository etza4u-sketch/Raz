## 2025-06-12 - Focus Management in Custom Components
**Learning:** Using standard `focus:` tailwind classes on buttons clicked heavily by mouse users causes lingering focus rings that can be distracting or misinterpreted as a selected state.
**Action:** Always prefer `focus-visible:` over `focus:` for interactive elements to ensure keyboard accessibility remains intact while hiding the focus ring for mouse clicks.
