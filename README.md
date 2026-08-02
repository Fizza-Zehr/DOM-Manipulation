# 📝 Interactive To-Do List

A modern, responsive, and beginner-friendly To-Do List application built with **pure HTML5, CSS3, and Vanilla JavaScript**. It demonstrates core **DOM Manipulation** and **JavaScript event handling** — no frameworks, no libraries.

## ✨ Project Description

This app lets you add, complete, delete, filter, and persist tasks. Every interaction updates the interface instantly because the UI is always rendered from a single JavaScript array that acts as the **single source of truth**. Tasks are also saved to **Local Storage**, so they survive page refreshes.

## 🚀 Features

- ➕ **Add Task** — via the input field, the *Add* button, or by pressing **Enter** (empty tasks are blocked).
- ✅ **Complete Task** — a custom checkbox toggles a task between *active* and *completed*. Completed tasks get a line-through style and fade slightly.
- 🗑️ **Delete Task** — each task has a delete button that removes it from both the UI and the data array.
- 🔢 **Live Counter** — *"X Tasks Remaining"* updates instantly whenever a task is added, completed, or deleted.
- 🔍 **Filters** — **All**, **Active**, and **Completed** buttons filter what is displayed without deleting any data.
- 💾 **Local Storage** — tasks persist after refreshing the page (no libraries).
- 📱 **Responsive Design** — mobile-friendly glassmorphism UI with a dark gradient background.

## 🛠️ Technologies Used

| Technology         | Purpose                            |
|--------------------|------------------------------------|
| HTML5              | Semantic page structure            |
| CSS3               | Styling, layout, animations        |
| Vanilla JavaScript | DOM manipulation & app logic       |

> No Bootstrap, no Tailwind, no React, no jQuery, and no external JavaScript libraries.

## 📂 Folder Structure

```
Interactive-ToDo/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── screenshot.png (placeholder)
```

## ▶️ How to Run

1. Download or clone this project.
2. Open the project folder.
3. Double-click **`index.html`** (or right-click → *Open with* → your browser).
4. Start adding tasks! 🎉

No build tools or package managers are needed.

## 🧩 DOM Manipulation Techniques Used

- `document.querySelector()` — select elements from the page
- `document.createElement()` — create new task elements
- `appendChild()` — insert task elements into the list
- `remove()` — delete existing task items from the DOM
- `classList.add()` / `classList.remove()` / `classList.toggle()` — dynamic styling
- `addEventListener()` — handle clicks, changes, and form submissions
- `textContent` — safely set element text (the list is **never** built with an `innerHTML` string)

## 🔄 How DOM and Data Were Kept in Sync

The `tasks` array is the single source of truth for the whole app. Every user action — adding, deleting, or toggling a task — first updates the array and then calls `renderTasks()`, which rebuilds the entire list from the array. Because the DOM is never modified directly (only the array is), the UI and the data can never fall out of sync. The same array is also serialized to Local Storage, so the state survives page reloads. This simple **"render from data"** pattern is the foundation of many modern front-end frameworks.

## 🔮 Future Improvements

- Drag-and-drop reordering of tasks.
- Edit task text after creation.
- Due dates and reminders.
- Priority levels and categories.
- Search bar.
- Dark / light theme toggle.

## 👩‍💻 Author

**Fiza Zehra**

GitHub: [https://github.com/Fizza-Zehr](https://github.com/Fizza-Zehr)

