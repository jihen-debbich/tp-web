document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "jihen_tp_tasks_v1";

  const defaultTasks = [
    { id: 1, text: "Réveil & café matinal", time: "07:30", completed: true },
    { id: 2, text: "Cours Modélisation Décisionnelle (DW/ETL)", time: "09:00", completed: false },
    { id: 3, text: "Atelier Problem Solving — Hive Club ESEN", time: "14:00", completed: false },
    { id: 4, text: "Déployer le TP Programmation Web sur GitHub Pages", time: "18:30", completed: false }
  ];

  let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultTasks;
  let currentFilter = "all";

  const form = document.getElementById("todo-form");
  const taskInput = document.getElementById("task-input");
  const taskTime = document.getElementById("task-time");
  const inputError = document.getElementById("input-error");
  const taskList = document.getElementById("task-list");
  const remainingCount = document.getElementById("remaining-count");
  const filterChips = document.querySelectorAll(".filter-chip");

  const saveTasks = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  };

  const updateCounter = () => {
    const remaining = tasks.filter((t) => !t.completed).length;
    remainingCount.textContent = `${remaining} tâche${remaining > 1 ? "s" : ""} restante${remaining > 1 ? "s" : ""}`;
  };

  const renderTasks = () => {
    taskList.innerHTML = "";
    const filtered = tasks.filter((task) => {
      if (currentFilter === "active") return !task.completed;
      if (currentFilter === "completed") return task.completed;
      return true;
    });

    if (filtered.length === 0) {
      const li = document.createElement("li");
      li.className = "empty-state";
      li.textContent = "Aucune tâche dans cette catégorie.";
      taskList.appendChild(li);
      updateCounter();
      return;
    }

    let firstActiveMarked = false;

    filtered.forEach((task) => {
      const li = document.createElement("li");
      li.className = "task-item";
      if (task.completed) {
        li.classList.add("completed");
      } else if (!firstActiveMarked) {
        li.classList.add("active-highlight");
        firstActiveMarked = true;
      }

      const mainDiv = document.createElement("div");
      mainDiv.className = "task-main";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-check";
      checkbox.checked = task.completed;
      checkbox.setAttribute("aria-label", `Marquer "${task.text}" comme terminée`);
      checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked;
        saveTasks();
        renderTasks();
      });

      const infoDiv = document.createElement("div");
      infoDiv.className = "task-info";

      const titleSpan = document.createElement("span");
      titleSpan.className = "task-title";
      titleSpan.textContent = task.text;

      const timeSpan = document.createElement("span");
      timeSpan.className = "task-time";
      timeSpan.textContent = task.time || "Journée";

      infoDiv.appendChild(titleSpan);
      infoDiv.appendChild(timeSpan);
      mainDiv.appendChild(checkbox);
      mainDiv.appendChild(infoDiv);

      const actionsDiv = document.createElement("div");
      actionsDiv.className = "task-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "action-btn";
      editBtn.textContent = "Éditer";
      editBtn.addEventListener("click", () => {
        const updated = prompt("Modifier la tâche :", task.text);
        if (updated !== null && updated.trim() !== "") {
          task.text = updated.trim();
          saveTasks();
          renderTasks();
        }
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "action-btn";
      delBtn.textContent = "Suppr.";
      delBtn.addEventListener("click", () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        saveTasks();
        renderTasks();
      });

      actionsDiv.appendChild(editBtn);
      actionsDiv.appendChild(delBtn);

      li.appendChild(mainDiv);
      li.appendChild(actionsDiv);
      taskList.appendChild(li);
    });

    updateCounter();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) {
      inputError.textContent = "Veuillez saisir le libellé d'une tâche avant d'ajouter.";
      return;
    }
    inputError.textContent = "";
    tasks.push({
      id: Date.now(),
      text,
      time: taskTime.value || "09:00",
      completed: false
    });
    taskInput.value = "";
    saveTasks();
    renderTasks();
  });

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentFilter = chip.dataset.filter;
      renderTasks();
    });
  });

  renderTasks();
});
