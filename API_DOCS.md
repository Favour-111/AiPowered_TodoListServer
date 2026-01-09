# Sample API Endpoints and Payloads

## Authentication

### Signup

- Endpoint: `POST /api/auth/signup`
- Request:

```
{
  "full_name": "Jane Doe",
  "email": "jane@example.com",
  "password": "password123"
}
```

- Response:

```
{
  "user": {
    "id": 1,
    "full_name": "Jane Doe",
    "email": "jane@example.com"
  },
  "token": "<jwt_token>"
}
```

### Login

- Endpoint: `POST /api/auth/login`
- Request:

```
{
  "email": "jane@example.com",
  "password": "password123"
}
```

- Response:

```
{
  "user": {
    "id": 1,
    "full_name": "Jane Doe",
    "email": "jane@example.com"
  },
  "token": "<jwt_token>"
}
```

## Lists

### Create List

- Endpoint: `POST /api/lists`
- Headers: `Authorization: Bearer <jwt_token>`
- Request:

```
{
  "list_name": "Work",
  "color": "#FF5733"
}
```

- Response:

```
{
  "id": 1,
  "list_name": "Work",
  "color": "#FF5733",
  "user_id": 1,
  "created_at": "2025-12-26T12:00:00.000Z"
}
```

### Get All Lists

- Endpoint: `GET /api/lists`
- Headers: `Authorization: Bearer <jwt_token>`
- Response: Array of lists

## Tasks

### Add Task

- Endpoint: `POST /api/tasks`
- Headers: `Authorization: Bearer <jwt_token>`
- Request:

```
{
  "title": "Finish report",
  "description": "Complete the annual report",
  "list_id": 1,
  "due_date": "2025-12-31T23:59:59.000Z",
  "tags": ["work", "urgent"],
  "subtasks": ["Draft", "Review", "Submit"]
}
```

- Response:

```
{
  "id": 1,
  "title": "Finish report",
  "description": "Complete the annual report",
  "list_id": 1,
  "due_date": "2025-12-31T23:59:59.000Z",
  "tags": ["work", "urgent"],
  "subtasks": ["Draft", "Review", "Submit"],
  "completed": false,
  "created_at": "2025-12-26T12:00:00.000Z",
  "updated_at": "2025-12-26T12:00:00.000Z"
}
```

### Mark Task as Completed

- Endpoint: `PATCH /api/tasks/1/complete`
- Headers: `Authorization: Bearer <jwt_token>`
- Request:

```
{
  "completed": true
}
```

- Response:

```
{
  "id": 1,
  "completed": true,
  ...
}
```

---

For all protected routes, use the `Authorization: Bearer <jwt_token>` header.
