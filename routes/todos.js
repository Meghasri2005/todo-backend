const express=require('express');
const router=express.Router();

//import controller
const {createTodo}=require("../controller/createTodo")
const {getTodo,getTodoById}=require("../controller/getTodo")
const {updateTodo}=require("../controller/updateTodo")
const {DeleteTodo}=require("../controller/DeleteTodo")
const {signup}=require("../controller/Signup")
const {login}=require("../controller/Login")

//define api routes
router.post("/createTodo",createTodo)
router.get("/getTodos",getTodo)
router.get("/getTodos/:id",getTodoById)
router.put("/updateTodo/:id",updateTodo)
router.delete("/DeleteTodo/:id",DeleteTodo)
router.post("/signup",signup)
router.post("/login",login)

//export
module.exports=router;