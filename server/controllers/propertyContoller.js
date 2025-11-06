import { v2 as cloudinary } from 'cloudinary'
import Agency from '../modals/Agency.js'
import Property from '../modals/Property.js'


// Create a new property [POST "/properties"]

export const createNewProperty = async (req, res) => {
    try {
        const { title, description, city, country, address, area, propertyType, priceRent, priceSale, bedrooms, bathrooms, garages, amenities } = req.body;
        const agency = await Agency.findOne({ owner: req.auth.userId })

        if (!agency) {
            return res.json({ success: false, message: "Agency not found" })
        }
        //Upload image to cloudinary
        const uploadImages = req.files.map(async (file) => {
            const response = await cloudinary.uploader.upload(file.path)
            return response.secure_url
        })

        //Waiting for uploads to complete
        const images = await Promise.all(uploadImages)

        await Property.create({
            agency: agency._id,
            title,
            description,
            city,
            country,
            address,
            area,
            propertyType,
            price: {
                rent: priceRent ? +priceRent : null,
                sale: priceSale ? +priceSale : null
            },
            facilities: {
                bedrooms: +bedrooms,
                bathrooms: +bathrooms,
                garages: +garages,
            },
            amenities: JSON.parse(amenities),
            images,
        });
        res.json({ success: true, message: "Property Created" })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
};

// get all property available properties [get  "/properties"]

export const getAllAvailableProperties = async (req, res) => {
    try {
        const properties = await Property.find({ isAvailable: true }).populate({
            path: "agency",
            populate: {
                path: "owner",
                select: "image email"
            },
        })
        res.json({success: true, properties})
    } catch (error) {
        res.json({success:false, message: error.message})
    }
}


// Get properties of the logged-in agency/owner [Get '/properties/owner']
export const getOwnerProperties = async (req ,res)=>{
    try {
       const agencyData = await Agency.findOne({ owner: req.auth.userId});
       const properties = await Property.find({
        agency: agencyData._id.toString(),
       }).populate("agency");

       res.json({success:true, properties})
    } catch (error) {
       res.json({success:false, message: error.message})  
    }
};

// toggle availability status of a property [POST '/properties/toggle-availability']

export const togglePropertyAvailability = async (req,res)=>{
    try {
        const {propertyId} = req.body
        const propertyData = await Property.findById(propertyId)
        propertyData.isAvailable = !propertyData.isAvailable
        await propertyData.save()

        res.json({success:true, message:"Status Updated"})
    } catch (error) {
      res.json({success: false, message:error.message})  
    }
}


