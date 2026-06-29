# User Management Dashboard

A simple React + Vite application demonstrating CRUD operations against JSONPlaceholder (`/users`).

## Features
- View users in a table (ID, First Name, Last Name, Email, Department)
- Search, filter, and sort
- Pagination with selectable page sizes (10,25,50,100)
- Add, Edit, Delete users (simulated via JSONPlaceholder)
- Client-side validation and error handling
- Responsive UI

## Assumptions
- `firstName` and `lastName` are derived by splitting the `name` field from the API on the first space.
- `department` is assigned a placeholder value during initial mapping (IT, Engineering, Sales, HR).
- JSONPlaceholder simulates POST/PUT/DELETE but does not persist data; local state is updated to reflect changes.

## Local Setup
Requirements: Node.js 18+, npm

Install and run:

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Notes & Improvements
- Add unit tests and E2E tests
- Improve accessibility and keyboard navigation
- Add server-side persistence and auth for production

