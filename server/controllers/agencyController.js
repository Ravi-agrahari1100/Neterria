// Register a new agency for the logged-in user [POST "/agency"]

import Agency from "../modals/Agency.js";

export const agencyReg = async (req,res)=>{
    try {
        const {name,email,address, contact, city }= req.body
        const owner = req.user._id

        // Check if user already has an agency registered
        const agency = await Agency.findOne({owner})
        if(agency){
            return res.json({success: false, message:"Agency already registered"})
        }

        await Agency.create({name, email, contact,city,address, owner})
        await User.findByIdAndUpdate({role:"agencyOwner"})

        res.json({success:true, message:"Agency Registered Successfully"})
    } catch (error) {
        res.json({success:false, message:error.message})
    }
}
