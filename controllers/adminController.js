const Admin = require('../models/adminModel')

const jwt = require("jsonwebtoken")

exports.registerUser = async(req, res)=>{
    console.log("inside register user");
    console.log(req.body);
    const{name,email,password}=req.body;
    try{

const existingUser =await Admin.findOne({email})

if(existingUser){
    res.status(401).json({message:"User already Exist With this Email"})
}
else{
   
    const newUser =new Admin({name,email,password})
    await newUser.save();
    res.status(201).json(newUser)
}
    }
catch(err){
    res.status(500).json({message:'Error registering the user',error:err.message})
}
   
};

exports.loginUser=async(req,res)=>{
    console.log("Inside Login User");
    const{email,password}=req.body;
    try{
       const existingUser =await Admin.findOne({email})
if(existingUser){
  if (existingUser.password=== password){
   
    const token = jwt.sign({email:existingUser.email,role:existingUser.role},process.env.jwtKey)
    console.log(token);
     
    res.status(200).json({ message: "Login successful",user: existingUser,token }); 
  }


else{
  res.status(404).json({ message: "Incorrect Password" });
    
}
}
else{
    res.status(401).json({message:"user not found with this email"})
}
    }
    catch(err){
        res.status(500).json({message:'Error in Logging in',error:err.message})
    }
}