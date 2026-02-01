// importing the model
const Todo=require("../models/Todo");

const updateTodo=async(req,res)=>{
    try{
        const {id}=req.params;
        const {title,description}=req.body;

        const todo=await Todo.findByIdAndUpdate(
            {_id:id,userId:req.userId},
            {
                title,description,updatedAt:Date.now()
            },
            { new: true }
           
            
        )
         res.status(200).json({
                success:true,
                data:todo,
                message:"updated Successfully"
            })
    }
    catch(err)
    {
        console.error(err);
        res.status(500)
        .json({
            success:false,
            error:err.message,
            message:'Server Error'
        })

    }
}
module.exports={updateTodo};