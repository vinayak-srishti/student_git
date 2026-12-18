const express=require("express")
const router=express.Router()

const {createUser}=require("../controller/userController.js")

router.post("/users",createUser)

module.exports=router
