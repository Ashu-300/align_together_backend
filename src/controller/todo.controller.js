const Todo = require("../model/todo.model");


const createTodo = async (req, res) => {
  try {
    const userID = req.user._id;
    const { title, description, dueDate } = req.body;

    const todoItem = await Todo.create({
      title,
      description,
      dueDate,
      userID,
    });

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      todo: todoItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create todo",
      error: error.message
    });
  }
};


const getAllTodos = async (req, res) => {
  try {
   
    const allTodos = await Todo.find({ userID: req.user._id });

    res.status(200).json({
      success: true,
      allTodos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
      error: error.message
    });
  }
};

const getTodoByID = async (req, res) => {
  try {
    const todoID = req.params.id;
    const todoItem = await Todo.findOne({
      _id: todoID,
      userID: req.user._id,
    });

    if (!todoItem) {
      return res.status(404).json({
        success: false,
        message: "Todo not found"
      });
    }

    res.status(200).json({
      success: true,
      todo: todoItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch user todo",
      error: error.message
    });
  }
};



const updateTodo = async (req, res) => {
  try {
    const todoItem = await Todo.findOneAndUpdate(
      { _id: req.params.id, userID: req.user._id },
      req.body,
      { new: true }
    );

    if (!todoItem) {
      return res.status(404).json({
        success: false,
        message: "Todo not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      todo: todoItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update todo",
      error: error.message
    });
  }
};


const updateTodoStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const todoItem = await Todo.findOneAndUpdate(
      { _id: req.params.id, userID: req.user._id },
      { status },
      { new: true }
    );

    if (!todoItem) {
      return res.status(404).json({
        success: false,
        message: "Todo not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo status updated",
      todo: todoItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update status",
      error: error.message
    });
  }
};


const deleteTodo = async (req, res) => {
  try {
    const todoItem = await Todo.findOneAndDelete({
      _id: req.params.id,
      userID: req.user._id,
    });

    if (!todoItem) {
      return res.status(404).json({
        success: false,
        message: "Todo not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete task",
      error: error.message
    });
  }
};




module.exports = {
  createTodo,
  getAllTodos,
  getTodoByID,
  updateTodo,
  updateTodoStatus,
  deleteTodo,
};
