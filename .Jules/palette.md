## 2026-05-23 - Accessible Custom Radio Buttons
**Learning:** Custom UI elements like interactive quiz options (designed to look like radio buttons) are not automatically announced to screen readers as standard radio buttons or part of a group, which can confuse users navigating via assistive tech.
**Action:** Always add semantic roles (`role="radiogroup"` and `role="radio"`) along with state attributes (`aria-checked`) and programmatic focus states (`focus-visible`) to custom selection lists.
