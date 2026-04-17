## Interactive Todo Card — HNG Stage 1

A highly interactive, accessible, and state-driven Todo Card component built with vanilla HTML, CSS, and JavaScript.

This is not a full todo app — it’s a single, deeply engineered component that demonstrates real-world UI behavior, state management, and accessibility practices.


## Live Demo

👉 [View Live Demo](https://hng-stage-0-todo-card.vercel.app/)


## Project Goal

The goal of this stage was to evolve a static UI into a **dynamic, interactive, and accessible component** that behaves like a real product feature.


## Features

### Editable Content

* Inline edit mode with:

  * Title
  * Description
  * Priority
  * Due date
* Save updates the UI instantly
* Cancel restores previous state (snapshot system)


### Status Management

* Supports:

  * `Pending`
  * `In Progress`
  * `Done`
* Fully synchronized:

  * Checkbox ↔ Status dropdown ↔ UI state
* Marking as *Done*:

  * Stops time updates
  * Shows `"Completed"`


### Priority Indicator

* Dynamic visual indicator using:

  * Left border accent
  * Badge color changes
* Priority levels:

  * 🔴 High
  * 🟠 Medium
  * 🟢 Low


### Expand / Collapse Description

* Automatically collapses long text
* Toggle button:

  * `"Show more"` / `"Show less"`
* Fully accessible:

  * `aria-expanded`
  * `aria-controls`


### Smart Time Handling

* Live time updates every 30 seconds
* Displays:

  * `Due in X days`
  * `Due in X hours`
  * `Due in X minutes`
  * `Overdue by X time`
* Visual states:

  * Overdue (red)
  * Due soon (orange)
  * Completed (green)


### Overdue Indicator

* Automatic detection
* Visible alert banner when overdue
* Clean UI feedback for urgency


### Accessibility First

* Semantic HTML structure
* Proper labeling for all inputs
* Keyboard navigation supported
* Focus management:

  * Focus trap in edit mode
  * Returns focus on close
* Live region updates (`aria-live="polite"`)


### Responsive Design

* Works across:

  * Mobile (320px)
  * Tablet (768px)
  * Desktop (1024px+)
* Handles:

  * Long titles
  * Long descriptions
  * Wrapping tags


## Architecture & Approach

Instead of scattering logic, the component is built around a central state object:

```js
let state = {
  title,
  description,
  priority,
  status,
  dueDate
};
```

### Key Concepts Used

* **Single source of truth** → UI always reflects `state`
* **Pure render function** → updates UI from state
* **Controlled updates** via:

  * `applyStatus()`
  * `render()`
  * `updateTime()`


### Smart Decisions

* Snapshot system for canceling edits
* Centralized status logic (avoids inconsistent UI)
* Timer lifecycle management (stops when done)
* Conditional rendering (expand/collapse only when needed)


## Tech Stack

* HTML5
* CSS3 (custom properties, responsive layout)
* Vanilla JavaScript (no frameworks)


## Project Structure

```
.
├── index.html
├── style.css
├── script.js
└── README.md
```


## How to Run Locally

```bash
git clone https://github.com/Champagne2412/hng-stage-0-todo-card
cd hng-stage-0-todo-card
open index.html
```


## Test Coverage (HNG Requirements)

✔ All required `data-testid` attributes implemented
✔ Status synchronization works correctly
✔ Edit mode fully functional
✔ Expand/collapse accessible
✔ Time updates dynamically
✔ No layout breaking across screen sizes


## Known Improvements (Future Work)

* Add localStorage persistence
* Add animations for state transitions
* Convert into reusable component (React/Vue)
* Multi-card support (full app)


## Author

Built by **Champagne Codes**  
🔗 https://github.com/Champagne2412 — a frontend developer focused on building clean, interactive, and user-friendly interfaces.


## Final Note

This project focuses on depth over breadth — instead of building many features poorly, it demonstrates how a single component can be built with production-level thinking

