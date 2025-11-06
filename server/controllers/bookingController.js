// server/controllers/bookingController.js

import Booking from "../modals/Booking.js"
import Property from "../modals/Property.js"
import Agency from '../modals/Agency.js'

export const checkBookingAvailability = async (req, res) => {
  try {
    // Example logic — you can edit this as needed
    const { propertyId, startDate, endDate } = req.body;

    if (!propertyId || !startDate || !endDate) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // TODO: Add your actual DB logic here

    res.status(200).json({ available: true, message: "Property is available" });
  } catch (error) {
    res.status(500).json({ message: "Error checking availability", error });
  }
};


// To Check Property Availability [POST: /check-availability]
export const bookingCheckAvailability = async (req, res) => {
  try {
    const { property, checkInDate, checkOutDate } = req.body
    const isAvailable = await checkAvailability({ property, checkInDate, checkOutDate })

    res.json({success:true, isAvailable })
  } catch (error) {
   res.json({success:false, message:error.message})
  }
}

// Create a new Booking [POST: /book]
export const bookingCreate = async (req, res) => {
  try {
    const { property, checkInDate, checkOutDate, guests } = req.body
    const user = req.user_id

    const isAvailable = await checkAvailability({ checkInDate, checkOutDate, property })
    if (!isAvailable) {
      return res.json({ success: false, message: "Property is not available" })
    }

    // Get total price from property
    const propertyData = await Property.findById(property).populate("agency")
    let totalPrice = propertyData.pricePerNight

    // Calculate total price based on nights
    const checkIn = new Date(checkInDate)
    const checkOut = new Date(checkOutDate)
    const timeDiff = checkOut.getTime() - checkIn.getTime()
    const nights = Math.ceil(timeDiff / (1000 * 3600 * 24))

    totalPrice = propertyData.pricePerNight * nights

    // Create new booking entry
    const booking = await Booking.create({
      property,
      user,
      agency: propertyData.agency._id,
      checkInDate,
      checkOutDate,
      guests: +guests,
      totalPrice,
    })

    res.status(201).json({ success: true, message: "Booking created successfully", booking })
  } catch (error) {
    console.log(error.message)
    res.status(500).json({ success: false, message: "Server Error" })
  }
}

// Get Bookings of Current User (GET /user)
export const getUserBookings = async (req, res) => {
  try {
    const user = req.user_id
    const bookings = await Booking.find({ user })
      .populate("property agency")
      .sort({ createdAt: -1 })

    res.json({ success: true, bookings })
  } catch (error) {
    res.json({ success: false, message: "Failed to get Booking" })
  }
}

// Get Bookings from Agency (GET /agency)
export const getAgencyBookings = async (req, res) => {
  try {
    const user = req.user_id
    const agency = await Agency.findOne({ owner: req.auth.userId })
    if (!agency) {
      return res.json({ success: false, message: "No Agency found" })
    }

    const bookings = await Booking.find({ agency: agency._id })
      .populate("property agency user")
      .sort({ createdAt: -1 })

    const totalBookings = bookings.length
    const totalRevenue = bookings.reduce(
      (acc, b) => acc + (b.isPaid ? b.totalPrice : 0),
      0
    )

    res.json({
      success: true,
      dashboardData: { totalBookings, totalRevenue, bookings },
    })
  } catch (error) {
    res.json({ success: false, message: "Failed to get Agency Bookings" })
  }
}



