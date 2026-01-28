## task-manager-assessment

A lightweight Task Manager built with React and React-Bootstrap. Allows creating tasks with optional workloads, viewing them in a table, and editing existing tasks. Tasks are persisted to the browser's localStorage.

## Features
- Add tasks with name, description, dates, requester, assignee, status, and multiple workloads.
- Edit tasks inline via modal.
- Tasks persisted in localStorage.
- Responsive UI using Bootstrap.

## Quick start

1. Install dependencies:
```bash
npm install
```

2. Start the dev server:
```bash
npm start
```

3. Open http://localhost:3000

## Project structure (key files)
- [`src/App.js`](src/App.js) - App entry and layout
- [`src/components/task-grid.js`](src/components/task-grid.js) - Task list + edit modal trigger
- [`src/components/add-task-modal.js`](src/components/add-task-modal.js) - Create task modal
- [`src/components/edit-task-modal.js`](src/components/edit-task-modal.js) - Edit task modal
- [`package.json`](package.json) - project metadata and scripts

## Data persistence
Tasks are read from and written to `localStorage` under the key `tasks`. No server required.

## Notes
- Built with React and React-Bootstrap. See [`package.json`](package.json) for versions and scripts.
- To reset stored tasks, clear the browser's localStorage for