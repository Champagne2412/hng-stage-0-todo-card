document.addEventListener("DOMContentLoaded", () => {
  // states
  const LONG_THRESHOLD = 120;

  let state = {
    title: "Complete stage 0 Hng task",
    description:
      "Continue the project, style it using vanilla CSS and add the functionalities using JavaScript",
    priority: "High",
    status: "Pending",
    dueDate: new Date("2026-04-16T18:00:00Z"),
  };
  let snapshot = null;
  let expanded = false;
  let editOpen = false;
  let timerID = null;

  //  variables
  const card = document.querySelector('[data-testid="test-todo-card"]');
  const checkbox = document.querySelector(
    '[data-testid="test-todo-complete-toggle"]',
  );
  const titleEl = document.querySelector('[data-testid="test-todo-title"]');
  const descEl = document.querySelector(
    '[data-testid="test-todo-description"]',
  );
  const prioBadge = document.querySelector(
    '[data-testid="test-todo-priority"]',
  );
  const statusBadge = document.querySelector(
    '[data-testid="test-todo-status"]',
  );
  const statusSelect = document.querySelector(
    '[data-testid="test-todo-status-control"]',
  );
  const dueDateEl = document.querySelector(
    '[data-testid="test-todo-due-date"]',
  );
  const timeRemEl = document.getElementById("time-remaining-el");
  const overdueEl = document.querySelector(
    '[data-testid="test-todo-overdue-indicator"]',
  );
  const collapsible = document.querySelector(
    '[data-testid="test-todo-collapsible-section"]',
  );
  const expandBtn = document.querySelector(
    '[data-testid="test-todo-expand-toggle"]',
  );
  const editBtn = document.getElementById("edit-btn");
  const editForm = document.querySelector(
    '[data-testid="test-todo-edit-form"]',
  );
  const saveBtn = document.getElementById("save-btn");
  const cancelBtn = document.getElementById("cancel-btn");
  const editTitleIn = document.querySelector(
    '[data-testid="test-todo-edit-title-input"]',
  );
  const editDescIn = document.querySelector(
    '[data-testid="test-todo-edit-description-input"]',
  );
  const editPriIn = document.querySelector(
    '[data-testid="test-todo-edit-priority-select"]',
  );
  const editDateIn = document.querySelector(
    '[data-testid="test-todo-edit-due-date-input"]',
  );
  const deleteBtn = document.querySelector(
    '[data-testid="test-todo-delete-button"]',
  );

  // functions
  function toInputDate(d) {
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  function formatDueLabel(d) {
    return (
      "Due " +
      d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    );
  }

  function calcTime(due) {
    const diff = due.getTime() - Date.now();
    const abs = Math.abs(diff);
    const mins = Math.floor(abs / 60000);
    const hrs = Math.floor(abs / 3600000);
    const days = Math.floor(abs / 86400000);

    if (diff < 0) {
      if (mins < 60)
        return {
          text: `Overdue by ${mins} minute${mins !== 1 ? "s" : ""}`,
          cls: "t-overdue",
          overdue: true,
        };
      if (hrs < 24)
        return {
          text: `Overdue by ${hrs} hour${hrs !== 1 ? "s" : ""}`,
          cls: "t-overdue",
          overdue: true,
        };
      return {
        text: `Overdue by ${days} day${days !== 1 ? "s" : ""}`,
        cls: "t-overdue",
        overdue: true,
      };
    }
    if (mins < 1) return { text: "Due now!", cls: "t-overdue", overdue: false };
    if (mins < 60)
      return {
        text: `Due in ${mins} minute${mins !== 1 ? "s" : ""}`,
        cls: "t-soon",
        overdue: false,
      };
    if (hrs < 24)
      return {
        text: `Due in ${hrs} hour${hrs !== 1 ? "s" : ""}`,
        cls: "t-soon",
        overdue: false,
      };
    if (days === 1) return { text: "Due tomorrow", cls: "", overdue: false };
    return { text: `Due in ${days} days`, cls: "", overdue: false };
  }

  function trapFocus(e) {
    if (!editOpen || e.key !== "Tab") return;
    const els = Array.from(
      editForm.querySelectorAll("input,textarea,select,button"),
    ).filter((el) => !el.disabled);
    const first = els[0],
      last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function render() {
    // title
    titleEl.textContent = state.title;

    // description & callapse
    descEl.textContent = state.description;
    const long = state.description.length > LONG_THRESHOLD;
    if (long) {
      expandBtn.classList.add("show");
      collapsible.classList.toggle("collapsed", !expanded);
      collapsible.classList.toggle("expanded", expanded);
    } else {
      expandBtn.classList.remove("show");
      collapsible.classList.remove("collapsed");
      collapsible.classList.add("expanded");
    }
    expandBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
    expandBtn.textContent = expanded ? "↑ Show less" : "↓ Show more";
    expandBtn.setAttribute(
      "aria-label",
      expanded ? "Collapse description" : "Show full description",
    );

    // priority
    card.classList.remove("pri-high", "pri-medium", "pri-low");
    card.classList.add("pri-" + state.priority.toLowerCase());
    prioBadge.textContent = state.priority;
    prioBadge.setAttribute("aria-label", "Priority: " + state.priority);

    // due date display
    dueDateEl.textContent = formatDueLabel(state.dueDate);
    dueDateEl.setAttribute("datetime", state.dueDate.toISOString());

    // time
    updateTime();
  }

  function updateTime() {
    if (state.status === "Done") return;
    const { text, cls, overdue } = calcTime(state.dueDate);
    timeRemEl.textContent = text;
    timeRemEl.className = cls;
    overdueEl.classList.toggle("visible", overdue);
  }

  function startTimer() {
    clearInterval(timerID);
    timerID = setInterval(updateTime, 30000);
  }

  function applyStatus(s, syncDropdown = true) {
    state.status = s;

    card.classList.remove("st-done", "st-progress");
    if (s === "Done") card.classList.add("st-done");
    else if (s === "In Progress") card.classList.add("st-progress");

    statusBadge.textContent = s;
    statusBadge.setAttribute("aria-label", "Status: " + s);
    if (syncDropdown) statusSelect.value = s;
    checkbox.checked = s === "Done";

    if (s === "Done") {
      clearInterval(timerID);
      timeRemEl.textContent = "Completed";
      timeRemEl.className = "t-done";
      overdueEl.classList.remove("visible");
    } else {
      updateTime();
      startTimer();
    }
  }

  // edits
  function openEdit() {
    snapshot = { ...state, dueDate: new Date(state.dueDate) };
    editTitleIn.value = state.title;
    editDescIn.value = state.description;
    editPriIn.value = state.priority;
    editDateIn.value = toInputDate(state.dueDate);
    editForm.classList.add("open");
    editBtn.setAttribute("aria-expanded", "true");
    editOpen = true;
    document.addEventListener("keydown", trapFocus);
    editTitleIn.focus();
  }

  function closeEdit(restore) {
    if (restore && snapshot) {
      state = { ...snapshot, dueDate: new Date(snapshot.dueDate) };
      render();
      applyStatus(state.status, true);
    }
    editForm.classList.remove("open");
    editBtn.setAttribute("aria-expanded", "false");
    editOpen = false;
    document.removeEventListener("keydown", trapFocus);
    editBtn.focus();
  }

  function saveEdit() {
    const raw = editDateIn.value;
    state.title = editTitleIn.value.trim() || state.title;
    state.description = editDescIn.value.trim() || state.description;
    state.priority = editPriIn.value;
    state.dueDate = raw ? new Date(raw + "T18:00:00Z") : state.dueDate;
    expanded = false;
    closeEdit(false);
    render();
    applyStatus(state.status, true);
  }

//  events
  checkbox.addEventListener("change", () => {
    applyStatus(checkbox.checked ? "Done" : "Pending");
  });

  statusSelect.addEventListener("change", () => {
    applyStatus(statusSelect.value);
  });

  expandBtn.addEventListener("click", () => {
    expanded = !expanded;
    const long = state.description.length > LONG_THRESHOLD;
    if (long) {
      collapsible.classList.toggle("collapsed", !expanded);
      collapsible.classList.toggle("expanded", expanded);
    }
    expandBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
    expandBtn.textContent = expanded ? "↑ Show less" : "↓ Show more";
    expandBtn.setAttribute(
      "aria-label",
      expanded ? "Collapse description" : "Show full description",
    );
  });

  editBtn.addEventListener("click", openEdit);
  saveBtn.addEventListener("click", saveEdit);
  cancelBtn.addEventListener("click", () => closeEdit(true));
  deleteBtn.addEventListener("click", () => alert("Delete clicked"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && editOpen) closeEdit(true);
  });

  render();
  applyStatus(state.status, true);
  startTimer();
});
