import User from "../modals/User.js"


// Middleware to check if a user is authorized or not

export const authUser= async(req,res,next)=>{
const {userId}=req.auth()
if(!userId){
   res.json({success:false,message:"Not Authorized"})
}else{
    const user=await User.findById(userId)
    req.user =user
    next()
}
}