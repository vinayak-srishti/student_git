const userModel=require("../Models/userModel.js")

const createUser=async(req,res)=>{
    try{
        const {username,password}=req.body
        const user=await userModel.create({username,password})
        res.status(201).json({message:"User created successfully",user})
    }catch(error){
        res.status(500).json({message:"Error creating user",error:error.message})
    }
}

module.exports={createUser}