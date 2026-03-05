## Jason Assignment Log Book App (Next.js)

### API design table

| Endpoint                    | Method | API Endpoint Description        | Body Request (JSON)                                                                                                                                           | Body Response (JSON example)                                                                                                                                                                          |
|-----------------------------|--------|---------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `/api/assignments`         | GET    | API to get list of assignments | _None_                                                                                                                                                        | `[{ "id": 1, "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "Create", "createdAt": "2026-03-05", "dueDate": "2026-03-10" }]`                                           |
| `/api/assignments`         | POST   | API to add new assignment      | `{ "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "Create", "dueDate": "2026-03-10" }`                                        | `{"id": 2, "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "Create", "createdAt": "2026-03-05", "dueDate": "2026-03-10" }`                                              |
| `/api/assignments/{id}`    | GET    | API to get assignment detail   | _None_                                                                                                                                                        | `{"id": 1, "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "On Process", "createdAt": "2026-03-05", "dueDate": "2026-03-10" }`                                          |
| `/api/assignments/{id}`    | PUT    | API to update assignment       | Any subset of: `{ "title": "Updated title", "description": "Updated description", "status": "Submitted", "dueDate": "2026-03-15" }`                           | `{"id": 1, "title": "Updated title", "description": "Updated description", "status": "Submitted", "createdAt": "2026-03-05", "dueDate": "2026-03-15" }`                                                |
| `/api/assignments/{id}`    | DELETE | API to delete assignment       | _None_                                                                                                                                                        | `{"id": 1, "title": "Math Homework", "description": "Chapter 5 exercises 1–10", "status": "Create", "createdAt": "2026-03-05", "dueDate": "2026-03-10" }`                                              |

### Data schema 

| Field       | Type    | Description                                      | Example                                |
|-------------|---------|--------------------------------------------------|----------------------------------------|
| `id`        | number  | Unique identifier of record                      | `1`                                    |
| `title`     | string  | Assignment title                                 | `"Math Homework"`                      |
| `description` | string | Assignment description                           | `"Chapter 5 exercises 1–10"`           |
| `status`    | string  | Status (`Create`, `On Process`, `Submitted`)     | `"On Process"`                         |
| `createdAt` | string  | Assignment date (auto from system on creation)   | `"2026-03-05"`                         |
| `dueDate`   | string  | Due date in `YYYY-MM-DD`                         | `"2026-03-10"`                         |

- Swagger UI is available at: `/docs`
- The generated OpenAPI JSON document is exposed at: `/api/swagger`

You can use the Swagger UI to test all endpoints with both **success** and **error** scenarios.
