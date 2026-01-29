const SignUp=require("../models/Singup")
const bcrypt=require("bcrypt")


exports.login=async(req,res)=>{
    try{
     
         const {email,password}=req.body;
            //validation
        if(!email||!password)
        {
            return res.status(400).json({
                success:false,
                message:"enter all details"
            })
        }

    //validation of email 
    const user=await SignUp.findOne({email});

    if(!user)
    {
        return res.status(400).json({
            success:false,
            message:"you need to signUp",
        })
    }

    const matchpassword=await bcrypt.compare(password,user.password);

    if(!matchpassword)
    {
        return res.status(400).json({
            success:false,
            message:"password is incorrect",
        })
    }

    return res.status(200).json({
        success:true,
        message:"successfully logined",
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
        }

    })
    }
    catch(error)
    {
        console.log(error)
        return res.status(500).json({
            success:false,
            message:" some invalidations",
        })
    }
}