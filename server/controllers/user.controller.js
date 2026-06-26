const userModel = require("../models/user.model");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");


const userRegisterController = async (req,res) =>{

    try {
        
        const {name,email,password,phone,role } = req.body;
        if(!name || !email || !password || !role){
            return res.status(400).json({
                message:"All Fields are required"
            })
        }

        const existingUser = await userModel.findOne({email});
        if(existingUser){
            return res.status(400).json({
                message:"user Already Existed"
            })
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = await userModel.create({
            name, email, password: hashedPassword, phone, role
        });

        const userResponse = newUser.toObject();
        delete userResponse.password;
    
        return res.status(201).json({
            success: true,
            message: "User Created Successfully",
            user: userResponse
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}


const userLoginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate request body
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password are required",
      });
    }

    // Find user
    const existingUser = await userModel
      .findOne({ email })
      .select("+password"); // Remove this line if password is not select:false

    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, existingUser.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      {
        id: existingUser._id,
        role: existingUser.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.cookie("token", token, {
        httpOnly: true,
        secure: false, // true in production with HTTPS
        sameSite: "lax", // "none" if frontend & backend are on different domains
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });


    // Remove password from response
    const userResponse = existingUser.toObject();
    delete userResponse.password;

    return res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      user: userResponse,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};



module.exports = {userRegisterController,userLoginController}

