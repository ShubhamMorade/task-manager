<<<<<<< HEAD
# Task Manager

A simple full-stack task manager. Django REST API on the backend, a basic React app on the frontend.

## Stack

- Backend: Python, Django, Django REST Framework, SQLite
- Frontend: React (create-react-app)

## Project structure

```
task-manager/
  backend/      Django project + tasks app
  frontend/     React app
```

## Backend setup

1. Move into the backend folder and create a virtual environment:

   ```
   cd backend
   python -m venv venv
   source venv/bin/activate      # on Windows: venv\Scripts\activate
   ```

2. Install dependencies:

   ```
   pip install -r requirements.txt
   ```

3. Run migrations:

   ```
   python manage.py migrate
   ```

4. Seed the database with sample tasks (creates 6 tasks across all three statuses):

   ```
   python manage.py seed_tasks
   ```

5. Start the dev server:

   ```
   python manage.py runserver
   ```

   The API will be available at `http://localhost:8000/api/tasks/`.

### API endpoints

| Method | Endpoint                          | Description                          |
|--------|------------------------------------|---------------------------------------|
| GET    | `/api/tasks/`                      | List all tasks                        |
| GET    | `/api/tasks/?status=pending`       | List tasks filtered by status         |
| POST   | `/api/tasks/`                      | Create a new task                     |
| PATCH  | `/api/tasks/<id>/`                 | Update a task (e.g. its status)       |

Valid status values: `pending`, `in_progress`, `done`. Any other value passed to the `status` query param returns a `400` with an error message.

## Frontend setup

1. Move into the frontend folder and install dependencies:

   ```
   cd frontend
   npm install
   ```

2. Start the dev server:

   ```
   npm start
   ```

   The app runs at `http://localhost:3000` and talks to the API at `http://localhost:8000` (hardcoded in `src/api.js`, no env config needed).

Make sure the Django server is running first, otherwise the task list and form won't have anything to talk to.

## Assumptions / decisions

- Used plain DRF `APIView` classes instead of generics/viewsets, just to keep the request/response flow easy to follow and to make the validation logic for the `status` query param explicit.
- Status values are stored lowercase (`pending`, `in_progress`, `done`) to match the model's choices, and the frontend dropdowns use the same values.
- No authentication, as per the out-of-scope section. `REST_FRAMEWORK.DEFAULT_PERMISSION_CLASSES` is left empty so endpoints are open.
- Styling is intentionally minimal (no CSS framework) — just enough to make the form, filter and list usable.
- The seed command (`seed_tasks`) skips inserting data if tasks already exist, so it's safe to run more than once.
- SQLite's `db.sqlite3` is not committed to the repo; it gets created the first time you run `migrate`.
=======
# task-manager
>>>>>>> 1dc490ab060f9dc019848dc0e78d117e69df103c
