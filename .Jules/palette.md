## 2025-03-01 - Focus Visible for Interactive Elements
**Learning:** When using custom focus styles with Tailwind (like rings on selected answers), it's crucial to use `focus-visible:` instead of `focus:`. Standard `focus:` causes the focus ring to linger after a mouse click, which can be visually confusing.
**Action:** Always prefer `focus-visible:ring-2 focus-visible:ring-amber-500` over `focus:ring-2` for interactive elements to ensure the focus state is only shown to keyboard users while remaining invisible to mouse/touch users.
