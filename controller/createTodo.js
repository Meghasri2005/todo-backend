// importing the model
const Todo=require("../models/Todo");

//define route handle

exports.createTodo=async(req,res)=>{
    try{
        //extract title and description from request body
        const {title,description}=req.body;

        //create a new todo objecct in DB
        const response=await Todo.create({title,description})
        //send a json response with a success flag
        res.status(200).json(
            {
                success:true,
                data:response,
                massage:"Entry Created Successfully"
            }
        )
    }
    catch(err){
        console.error(err);
        res.status(500)
        .json({
            succes:false,
            data:"internal server error",
            message:err.message,
        })
    }
}