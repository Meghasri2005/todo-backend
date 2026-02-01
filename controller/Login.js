const SignUp = require("../models/Singup");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Enter all details",
      });
    }

    const user = await SignUp.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "You need to signup",
      });
    }

    const matchpassword = await bcrypt.compare(password, user.password);
    if (!matchpassword) {
      return res.status(400).json({
        success: false,
        message: "Password is incorrect",
      });
    }

    // 🔐 CREATE JWT
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    console.log(token);
    return res.status(200).json({
      success: true,
      message: "Successfully logged in",
      token, // 🔥 SEND TOKEN
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports={login};
