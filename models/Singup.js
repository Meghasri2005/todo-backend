const mongoose=require("mongoose");

const signupSchema=mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true,
        },
        age:{
            type:Number,
            required:true,
            
        },
        email:{
            type:String,
            required:true,
            trim:true,
        },
        password:{
            type:String,
            required:true,
            trim:true,
        },
        
    }


)
module.exports=mongoose.model("Signup",signupSchema);
