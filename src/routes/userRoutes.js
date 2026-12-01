const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
router.post("/", userController.create); // POST /api/users
router.get("/", userController.list); // GET /api/users
router.get("/:id", userController.detail); // GET /api/users/:id
router.get("/:id/tasks", userController.tasks);// GET /api/users/:id/tasks
module.exports = router;