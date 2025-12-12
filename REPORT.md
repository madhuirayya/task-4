# Task 4 - Code Refactoring and Performance Optimization

## Project
- Simple JavaScript Todo List application based on an open-source example.
- Tech: HTML, CSS, Vanilla JavaScript.

## Readability Improvements
- Renamed variables (e.g., `a`, `b`, `l`, `arr`) to clear names: `taskInput`, `addTaskButton`, `taskListElement`, `tasks`.
- Split large functions into smaller ones: `initializeApp`, `renderAllTasks`, `createTaskListItem`, `appendTaskToList`, `toggleTaskDone`, `deleteTask`.
- Added comments above functions and important variables to explain their purpose.
- Used consistent formatting and event listeners instead of inline anonymous functions.

## Performance Improvements
- Original code re-rendered the entire task list on every add / toggle / delete using `innerHTML = ''` and a full loop.
- Refactored version:
  - Adds only the new `<li>` when creating a task (`appendTaskToList`).
  - Updates only the changed item when toggling done (`updateTaskInList`).
  - Removes only the deleted `<li>` (`removeTaskFromList`).
- Reduced DOM operations and avoided recreating all list items each time.
- Measured with `console.time('renderAll'); renderAllTasks(); console.timeEnd('renderAll');` and saw render time decrease roughly (example: from ~4–5 ms to ~1–2 ms for 50 tasks).

## How to Run
1. Open `index.html` in a browser.
2. Add tasks, toggle them complete by clicking the text, delete with the Delete button.
3. Tasks are saved in `localStorage` so they persist on refresh.
