const express = require("express");
const router = express.Router();

// controllers
const { createTodo } = require("../controller/createTodo");
const { getTodo } = require("../controller/getTodo");
const { updateTodo } = require("../controller/updateTodo");
const { DeleteTodo } = require("../controller/DeleteTodo");
const { signup } = require("../controller/Signup");
const { login } = require("../controller/Login");

// middleware
const { Auth } = require("../middleware/Auth");

// routes
router.post("/signup", signup);
router.post("/login", login);

router.post("/createTodo", Auth, createTodo);
router.get("/getTodo", Auth, getTodo);
router.put("/updateTodo/:id", Auth, updateTodo);
router.delete("/DeleteTodo/:id", Auth, DeleteTodo);

module.exports = router;
