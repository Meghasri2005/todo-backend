//importing the model
const Todo=require("../models/Todo");

//defining route handler

const DeleteTodo=async(req,res)=>{
    try{
        const {id}=req.params;

        await Todo.findByIdAndDelete(id);

        res.json({
            success:true,
            message:"Todo Deleted",
        })
    }
    catch(err){
        console.error(err);
        res.status(500)
        .json({
            success:false,
            error:err.message,
            message:"Server Error",
        })
    }
}
module.exports={DeleteTodo}