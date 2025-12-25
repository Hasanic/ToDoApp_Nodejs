import * as tasksController from "../controller/tasks.js";

export default function (app) {
  // Create Task
  app.route("/api/task").post(tasksController.createTask);

  // Get All Tasks
  app.route("/api/task/getAllTaskList").get(tasksController.getAllTaskList);

  // Filter Tasks (with ID parameter for getById functionality - supports GET and POST)
  app.route("/api/task/filterTaskList/:_id")
    .get(tasksController.filterTaskList)
    .post(tasksController.filterTaskList);
  
  // Filter Tasks (without ID for filtering)
  app.route("/api/task/filterTaskList").post(tasksController.filterTaskList);

  // Update Task
  app.route("/api/task/updateTask/:_id").put(tasksController.updateTask);

  // Delete Task
  app.route("/api/task/deleteTask/:_id").delete(tasksController.deleteTask);
}

