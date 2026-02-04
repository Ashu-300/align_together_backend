const express = require("express");
const {
  createTodo,
  getAllTodos,
  getTodoByID,
  updateTodo,
  updateTodoStatus,
  deleteTodo
} = require("../controller/todo.controller");

const { validateCreateTodo, validateUpdateTodo } = require("../middleware/todoValidation.middleware");
const { protect  } = require("../middleware/auth.middleware");

const todoRouter = express.Router();


todoRouter.use(protect);

todoRouter.post("/", validateCreateTodo, createTodo);
todoRouter.get("/", getAllTodos);
todoRouter.get("/:id", getTodoByID);
todoRouter.put("/:id", validateUpdateTodo, updateTodo);
todoRouter.patch("/:id/status", updateTodoStatus);
todoRouter.delete("/:id", deleteTodo);

module.exports = {todoRouter};