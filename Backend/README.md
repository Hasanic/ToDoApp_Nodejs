# ToDo App

A simple ToDo application built with Node.js, Express.js, and MongoDB.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory with the following:
```
PORT=7000
MONGO_URL=mongodb://localhost:27017/todoapp
```

3. Make sure MongoDB is running on your system.

4. Start the server:
```bash
npm start
```

## API Endpoints

### Create Task (POST)
- **URL**: `/api/task`
- **Method**: POST
- **Body**:
```json
{
  "taskName": "string",
  "taskDescription": "string",
  "dueDate": "2025-12-23T16:59:59.404Z",
  "createdOn": "2025-12-23T16:59:59.404Z",
  "isCompleted": true,
  "tags": "string",
  "completedOn": "2025-12-23T16:59:59.404Z"
}
```

### Get All Tasks (GET)
- **URL**: `/api/task/getAllTaskList`
- **Method**: GET

### Filter Tasks (POST)
- **URL**: `/api/task/filterTaskList`
- **Method**: POST
- **Body**:
```json
{
  "taskName": "string",
  "dueDate": "2025-12-23T17:13:05.643Z",
  "isCompleted": true,
  "tags": "string"
}
```

### Update Task (PUT)
- **URL**: `/api/task/updateTask`
- **Method**: PUT
- **Body**:
```json
{
  "itemId": 0,
  "taskName": "string",
  "taskDescription": "string",
  "dueDate": "2025-12-23T17:15:13.886Z",
  "createdOn": "2025-12-23T17:15:13.886Z",
  "isCompleted": true,
  "tags": "string",
  "completedOn": "2025-12-23T17:15:13.886Z"
}
```

### Delete Task (DELETE)
- **URL**: `/api/task/deleteTask/:itemId`
- **Method**: DELETE
- **Params**: `itemId` (number)

## Project Structure

```
todo-app/
├── Server.js          # Entry point
├── App.js             # Express app configuration
├── package.json       # Dependencies
├── model/
│   └── Task.js        # Task Mongoose model
├── controller/
│   └── tasks.js       # Task business logic
└── routes/
    └── tasksRoute.js  # Task routes
```

