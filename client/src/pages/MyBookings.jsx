import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { assets, dummyBookingsData } from '../assets/data'

const MyBookings = () => {
  const [bookings, setBookings] = useState([]) // ✅ Initialize as empty array
  const { currency, user } = useAppContext()

  const getUserBooking = () => {
    // You can filter user-specific bookings here if user info is available
    setBookings(dummyBookingsData)
  }

  useEffect(() => {
    if (user) {
      getUserBooking()
    }
  }, [user])

  return (
    <div className='max-padd-container bg-gradient-to-r from-[#fffbee] to-white py-16 pt-28'>
      {bookings.length > 0 ? (
        bookings.map((booking) => (
          <div
            key={booking._id}
            className='bg-white ring-1 ring-slate-900/5 p-2 pr-4 mt-3 rounded-lg'
          >
            {/* Property List */}
            <div className='flexStart gap-3 mb-3'>
              <img
                src={booking.property.images[0]}
                alt='propertyImg'
                className='h-14 w-26 object-cover rounded-lg'
              />
              <div>
                <h5 className='h5 capitalize line-clamp-1'>
                  {booking.property.title}
                </h5>
                <div className='flex gap-4'>
                  <div className='flex items-center gap-x-2'>
                    <h5 className='medium-1'>Guests:</h5>
                    <p>{booking.guests}</p>
                  </div>
                  <div className='flex items-center gap-x-2'>
                    <h5 className='medium-1'>Total:</h5>
                    <p className='text-gray-400 text-sm'>
                      {currency}
                      {booking.totalPrice}
                    </p>
                  </div>
                </div>
                <p className='text-black/50 flex items-center gap-1 mt-0.5'>
                  <img src={assets.pin} alt='location' width={13} />
                  {booking.property.address}
                </p>
              </div>
            </div>

            {/* Booking Summary */}
            <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 border-t border-gray-300 pt-3'>
              <div className='flex gap-4 flex-wrap'>
                <div className='flex items-center gap-x-2'>
                  <h5 className='medium-1'>Booking ID:</h5>
                  <p className='text-gray-400 text-xs break-all'>
                    {booking._id}
                  </p>
                </div>
                <div className='flex items-center gap-x-2'>
                  <h5 className='medium-1'>Check-In:</h5>
                  <p className='text-gray-400 text-xs'>
                    {new Date(booking.checkInDate).toDateString()}
                  </p>
                </div>
                <div className='flex items-center gap-x-2'>
                  <h5 className='medium-1'>Check-Out:</h5>
                  <p className='text-gray-400 text-xs'>
                    {new Date(booking.checkOutDate).toDateString()}
                  </p>
                </div>
              </div>

              {/* Payment Status */}
              <div className='flex gap-3 items-center'>
                <div className='flex items-center gap-x-2'>
                  <h5 className='medium-1'>Payment:</h5>
                  <div className='flex items-center gap-1'>
                    <span
                      className={`min-w-2.5 h-2.5 rounded-full ${
                        booking.isPaid ? 'bg-green-500' : 'bg-yellow-400'
                      }`}
                    />
                    <p className='text-black'>
                      {booking.isPaid ? 'Paid' : 'Unpaid'}
                    </p>
                  </div>
                </div>
                {!booking.isPaid && (
                  <button className='btn-secondary !py-1 !text-xs rounded-sm'>
                    Pay Now
                  </button>
                )}
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className='text-center text-gray-500 mt-10'>
          No bookings found.
        </p>
      )}
    </div>
  )
}

export default MyBookings
