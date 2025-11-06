import mongoose from "mongoose";

const propertySchema = mongoose.Schema({
    agency: { type: String, ref: "Agency", required: true },
    title: { type: String, ref: "Agency", required: true },
    description: { type: String, ref: "Agency", required: true },
    city: { type: String, ref: "Agency", required: true },
    country: { type: String, ref: "Agency", required: true },
    address: { type: String, ref: "Agency", required: true },
    area: { type: Number, ref: "Agency", required: true },
    propertyType: { type: String, ref: "Agency", required: true },
    price: {
        rent: { type: Number },
        sale: { type: Number }
    },
    facilities: {
        bedrooms: { type: Number, required: true },
        bathrooms: { type: Number, required: true },
        garages: { type: Number, required: true },
    },
    amenities: { type: Array, required: true },
    images: { type: String },
    isAvailable: { type: Boolean, default: true }

}, { timestamps: true })


const Property = mongoose.model("Property", propertySchema)

export default Property;