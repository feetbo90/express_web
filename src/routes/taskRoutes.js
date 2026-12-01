const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
router.post("/", taskController.create); // POST /api/tasks
router.get("/", taskController.list); // GET /api/tasks?userId=
router.get("/:id", taskController.detail); // GET /api/tasks/:id
router.patch("/:id", taskController.update); // PATCH /api/tasks/:id
router.delete("/:id", taskController.remove); // DELETE /api/tasks/:id
module.exports = router;