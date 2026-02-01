
const SignUp=require("../models/Singup");
const bcrypt=require("bcrypt")

const signup=async (req,res)=>{
        try{
            const {name,age,email,password}=req.body;

            //validing the data
            if(!name||!age||!email||!password)
            {
                return res.status(400).json({
                    success:false,
                    message:"All inputs are need to fill",
                })
            }
            //email should be verify
            if(!email.includes("@gmail.com"))
            {
                return res.status(400).json({
                    success:false,
                    message:"Mail is not valid",
                })
            }
            

            const existingUser=await SignUp.findOne({email})
            if(existingUser)
                {
                    return res.status(409).json({
                        success:false,
                        message:"you already signed up ,you need to login",
                    })
                }
                
            //becrypting
            const hashedPassword = await bcrypt.hash(password, 10);
            
            const user=await SignUp.create({
                name,
                email,
                age,
                password:hashedPassword,

            })
            
            return res.status(200).json({
                success:true,
                message:"your are successfully signin",
                data:user,
            })
            


        }
        catch(err)
        {
            return res.status(400).json({
                success:false,
                message:"error in the signup page ",
            })
        }
}
module.exports={signup};


