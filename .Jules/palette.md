
## 2023-10-27 - Focus Visibility and Semantic Elements
**Learning:** Found that custom stylized progress bars (divs) lack accessibility context and that standard `:focus` selectors can cause lingering rings for mouse users, detracting from the UI. Using `role="progressbar"` is essential for custom indicators, and custom button selections greatly benefit from `aria-pressed`.
**Action:** Always prefer `:focus-visible` over standard `:focus` across interactive elements to respect keyboard navigation while providing a cleaner mouse experience. Additionally, actively identify custom visual indicators (like div-based progress bars and interactive lists) to furnish them with the appropriate semantic ARIA roles and state attributes (`aria-valuenow`, `aria-pressed`).
