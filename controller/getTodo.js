// importing the model
const Todo=require("../models/Todo");



// get the data by the id

const getTodo=async(req,res)=>{
    try{
        //extract todo basics of id
        const userId=req.userId;
        const todo=await Todo.find({userId:userId});
        
        //data forgiven id not found
        if(!todo){
            return res.status(404).json({
                success:false,
                message:"No Data found with Given ID"
            })
        }
        //data for given id FOUND
        res.status(200).json({
            success:true,
            data:todo,
            message:`Todo ${userId} data successfully fetched`,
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
module.exports={getTodo};