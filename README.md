## Jason Assignment Log Book App (Next.js)

This project is a simple **Jason Assignment Log Book App REST API** built with the Next.js App Router.  
It supports listing, creating, viewing, updating, and deleting assignments and exposes interactive **Swagger API documentation**.

### Getting started

Run the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser to see the home page, and `http://localhost:3000/docs` to open the Swagger UI.

### API design table

| Endpoint                    | Method | API Endpoint Description        | Body Request (JSON)                                                                                                                                           | Body Response (JSON example)                                                                                                                                                                          |
|-----------------------------|--------|---------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `/api/assignments`         | GET    | API to get list of assignments | _None_                                                                                                                                                        | `[{ "id": 1, "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "Create", "createdAt": "2026-03-05", "dueDate": "2026-03-10" }]`                                           |
| `/api/assignments`         | POST   | API to add new assignment      | `{ "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "Create", "dueDate": "2026-03-10" }`                                        | `{"id": 2, "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "Create", "createdAt": "2026-03-05", "dueDate": "2026-03-10" }`                                              |
| `/api/assignments/{id}`    | GET    | API to get assignment detail   | _None_                                                                                                                                                        | `{"id": 1, "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "On Process", "createdAt": "2026-03-05", "dueDate": "2026-03-10" }`                                          |
| `/api/assignments/{id}`    | PUT    | API to update assignment       | Any subset of: `{ "title": "Updated title", "description": "Updated description", "status": "Submitted", "dueDate": "2026-03-15" }`                           | `{"id": 1, "title": "Updated title", "description": "Updated description", "status": "Submitted", "createdAt": "2026-03-05", "dueDate": "2026-03-15" }`                                                |
| `/api/assignments/{id}`    | DELETE | API to delete assignment       | _None_                                                                                                                                                        | `{"id": 1, "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "Create", "createdAt": "2026-03-05", "dueDate": "2026-03-10" }`                                              |

### Data schema (Assignment)

| Field       | Type    | Description                                      | Example                                |
|-------------|---------|--------------------------------------------------|----------------------------------------|
| `id`        | number  | Unique identifier of record                      | `1`                                    |
| `title`     | string  | Assignment title                                 | `"Math Homework"`                      |
| `description` | string | Assignment description                           | `"Chapter 5 exercises 1–10"`           |
| `status`    | string  | Status (`Create`, `On Process`, `Submitted`)     | `"On Process"`                         |
| `createdAt` | string  | Assignment date (auto from system on creation)   | `"2026-03-05"`                         |
| `dueDate`   | string  | Due date in `YYYY-MM-DD`                         | `"2026-03-10"`                         |

### Testing scenarios (success and error)

| Endpoint                 | Method | Success scenario (input → expected)                                                                                                                                     | Error scenario (input → expected)                                                                                                                                              |
|--------------------------|--------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `/api/assignments`      | GET    | Call with no body → **200 OK** and array of assignments.                                                                                                                                                       | _N/A (no request body or id to validate)._                                                                                                                                    |
| `/api/assignments`      | POST   | Body: `{ "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "Create", "dueDate": "2026-03-10" }` → **201 Created** with created assignment JSON (including `id` and `createdAt`). | Body missing a field, e.g. `{ "title": "Math Homework" }` or status not in `["Create","On Process","Submitted"]` → **400 Bad Request** with `{ "error": "..." }`.             |
| `/api/assignments/{id}` | GET    | Create an assignment first, then call `/api/assignments/1` → **200 OK** with that assignment JSON.                                                                                                            | Call `/api/assignments/abc` or `/api/assignments/999` (non‑existing id) → **400 Bad Request** (invalid id) or **404 Not Found** with `{ "error": "Assignment not found" }`.  |
| `/api/assignments/{id}` | PUT    | After creating an assignment, call `/api/assignments/1` with body `{ "status": "Submitted" }` → **200 OK** and updated assignment JSON.                                                                      | Call `/api/assignments/999` with any body → **404 Not Found** with `{ "error": "Assignment not found" }`.                                                                    |
| `/api/assignments/{id}` | DELETE | After creating an assignment, call `/api/assignments/1` → **200 OK** with deleted assignment JSON, and it disappears from subsequent `GET /api/assignments`.                                                | Call `/api/assignments/999` (id that does not exist) → **404 Not Found** with `{ "error": "Assignment not found" }`.                                                          |

### Swagger / API documentation

- Swagger UI is available at: `/docs`
- The generated OpenAPI JSON document is exposed at: `/api/swagger`

You can use the Swagger UI to test all endpoints with both **success** and **error** scenarios.
