document.addEventListener("DOMContentLoaded", () => {
  const checkbox = document.querySelector(
    '[data-testid="test-todo-complete-toggle"]',
  );
  const title = document.querySelector('[data-testid="test-todo-title"]');
  const status = document.querySelector('[data-testid="test-todo-status"]');

  const dueDateSet = document.querySelector(
    '[data-testid="test-todo-due-date"]',
  );
  const timeLeft = document.querySelector(
    '[data-testid="test-todo-time-remaining"]',
  );
  const dueDate = new Date(dueDateSet.getAttribute("datetime"));

  const editBtn = document.querySelector(
    '[data-testid="test-todo-edit-button"]',
  );
  const deleteBtn = document.querySelector(
    '[data-testid="test-todo-delete-button"]',
  );

  // UI update
  function updateUI() {
    if (checkbox.checked) {
      title.classList.add("done");
      status.textContent = "Done";
      status.classList.add("done");
    } else {
      title.classList.remove("done");
      status.textContent = "Pending";
      status.classList.remove("done");
    }
  }

  // Time calculation
  function updateTimeLeft() {
    const now = new Date();
    const diff = dueDate - now;

    const minutes = Math.floor(diff / (1000 * 60));
    const hrs = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (diff <= 0) {
      timeLeft.textContent = "Overdue!";
    } else if (days === 1) {
      timeLeft.textContent = `Due tomorrow`;
    } else if (days > 0) {
      timeLeft.textContent = `Due in ${days} day(s)`;
    } else if (hrs > 0) {
      timeLeft.textContent = `Due in ${hrs} hour(s)`;
    } else {
      timeLeft.textContent = `Due in ${minutes} minute(s)`;
    }
  }

  // Checkbox elements
  checkbox.addEventListener("change", updateUI);
  updateUI();

  updateTimeLeft();
  setInterval(updateTimeLeft, 60000);

  // Button actions
  editBtn.addEventListener("click", () => {
    console.log("edit clicked");
  });

  deleteBtn.addEventListener("click", () => {
    alert("Delete clicked");
  });
});
