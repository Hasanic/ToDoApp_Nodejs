import Task from "../model/Task.js";

// Create Task (POST)
export const createTask = async (req, res) => {
  try {
    const {
      taskName,
      taskDescription,
      dueDate,
      isCompleted,
      tags,
      completedOn,
    } = req.body;

    if (!taskName) {
      return res.status(400).json({
        message: "Task name is required",
        result: false,
        data: null,
      });
    }

    // Check if a task with the same name already exists
    const existingTask = await Task.findOne({ taskName });
    if (existingTask) {
      return res.status(400).json({
        message: "Task already exists",
        result: false,
        data: null,
      });
    }

    const taskData = {
      taskName,
      taskDescription: taskDescription || "",
      dueDate: dueDate ? new Date(dueDate) : new Date(),
      isCompleted: isCompleted || false,
      tags: tags || "",
      completedOn: completedOn ? new Date(completedOn) : (isCompleted ? new Date() : null),
    };

    const task = new Task(taskData);
    await task.save();

    // Get total count for pagination
    const totalTasks = await Task.countDocuments();
    const pageSize = 10;

    res.status(201).json({
      message: "Created Success full",
      page: 1,
      pages: 1,
      pageSize: pageSize,
      rows: totalTasks,
      result: true,
      data: [task],
    });
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({
      message: error.message || "Internal server error",
      result: false,
      data: null,
    });
  }
};

// Get All Tasks (GET)
export const getAllTaskList = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    const skip = (page - 1) * pageSize;

    const tasks = await Task.find().sort({ createdAt: -1 }).skip(skip).limit(pageSize);
    const totalTasks = await Task.countDocuments();
    const totalPages = Math.ceil(totalTasks / pageSize);

    res.status(200).json({
      message: "",
      page: page,
      pages: totalPages,
      pageSize: pageSize,
      rows: totalTasks,
      result: true,
      data: tasks,
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({
      message: error.message || "Internal server error",
      result: false,
      data: null,
    });
  }
};

// Filter Tasks (GET/POST)
export const filterTaskList = async (req, res) => {
  try {
    const { _id } = req.params;

    // If _id is provided in URL params, return that specific task (like getById)
    if (_id) {
      const task = await Task.findById(_id);
      
      if (!task) {
        return res.status(404).json({
          Message: "Task not found",
          Result: false,
          Data: null,
        });
      }

      return res.status(200).json({
        Message: "Task retrieved successfully",
        Result: true,
        Data: task,
      });
    }

    // Otherwise, continue with filter logic (only for POST requests with body)
    const { taskName, dueDate, isCompleted, tags } = req.body || {};

    const filter = {};

    if (taskName) {
      filter.taskName = { $regex: taskName, $options: "i" };
    }

    if (dueDate) {
      filter.dueDate = new Date(dueDate);
    }

    if (isCompleted !== undefined && isCompleted !== null) {
      filter.isCompleted = isCompleted;
    }

    if (tags) {
      filter.tags = { $regex: tags, $options: "i" };
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      Message: "Filter applied successfully",
      Result: true,
      Data: tasks,
    });
  } catch (error) {
    console.error("Error filtering tasks:", error);
    res.status(500).json({
      Message: error.message || "Internal server error",
      Result: false,
      Data: null,
    });
  }
};

// Update Task (PUT)
export const updateTask = async (req, res) => {
  try {
    const { _id } = req.params;
    const {
      taskName,
      taskDescription,
      dueDate,
      isCompleted,
      tags,
      completedOn,
    } = req.body;

    if (!_id) {
      return res.status(400).json({
        Message: "_id is required",
        Result: false,
        Data: null,
      });
    }

    const task = await Task.findById(_id);

    if (!task) {
      return res.status(404).json({
        Message: "Task not found",
        Result: false,
        Data: null,
      });
    }

    // Check if task is already completed - prevent updates
    if (task.isCompleted === true) {
      return res.status(400).json({
        Message: "Cannot update a task that is already completed",
        Result: false,
        Data: null,
      });
    }

    const updateData = {};

    if (taskName !== undefined) updateData.taskName = taskName;
    if (taskDescription !== undefined)
      updateData.taskDescription = taskDescription;
    if (dueDate !== undefined) updateData.dueDate = new Date(dueDate);
    if (isCompleted !== undefined) {
      updateData.isCompleted = isCompleted;
      if (isCompleted && !task.completedOn) {
        updateData.completedOn = new Date();
      } else if (!isCompleted) {
        updateData.completedOn = null;
      }
    }
    if (tags !== undefined) updateData.tags = tags;
    if (completedOn !== undefined && completedOn !== null)
      updateData.completedOn = new Date(completedOn);

    const updatedTask = await Task.findByIdAndUpdate(
      _id,
      updateData,
      { new: true }
    );

    res.status(200).json({
      Message: "Task updated successfully",
      Result: true,
      Data: updatedTask,
    });
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({
      Message: error.message || "Internal server error",
      Result: false,
      Data: null,
    });
  }
};

// Delete Task (DELETE)
export const deleteTask = async (req, res) => {
  try {
    const { _id } = req.params;

    if (!_id) {
      return res.status(400).json({
        Message: "_id is required",
        Result: false,
        Data: null,
      });
    }

    const task = await Task.findById(_id);

    if (!task) {
      return res.status(404).json({
        Message: "Task not found",
        Result: false,
        // Data: null,
      });
    }

    await Task.findByIdAndDelete(_id);

    res.status(200).json({
      Message: "Task deleted successfully",
      Result: true,
      // Data: null,
    });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({
      Message: error.message || "Internal server error",
      Result: false,
      Data: null,
    });
  }
};

