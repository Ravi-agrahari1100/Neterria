import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import { dummyProperties, assets } from '../../assets/data'

const ListProperty = () => {
  const { user, currency } = useAppContext()
  const [properties, setProperties] = useState([])

  // Fetch owner properties (dummy for now)
  const getProperties = async () => {
    setProperties(dummyProperties)
  }

  useEffect(() => {
    if (user) {
      getProperties()
    }
  }, [user])

  return (
    <div className="md:px-8 py-6 xl:py-8 m-1 sm:m-3 h-[97vh] overflow-y-scroll lg:w-11/12 bg-white shadow rounded-xl">
      {/* Header */}
      <div className="flex justify-between flex-wrap gap-2 sm:grid grid-cols-[2fr_2fr_1fr_1fr] lg:grid-cols-[0.5fr_2fr_2fr_1fr_1fr] px-6 py-3 bg-secondary border-b border-slate-900/15 rounded-t-xl">
        <h5 className="h5 hidden lg:block">#</h5>
        <h5 className="h5">Property</h5>
        <h5 className="h5">Address</h5>
        <h5 className="h5">Price</h5>
        <h5 className="h5">Available</h5>
      </div>

      {/* Property Rows */}
      <div>
        {properties.length > 0 ? (
          properties.map((property, index) => (
            <div
              key={index}
              className="flex justify-between items-center flex-wrap gap-2 sm:grid grid-cols-[2fr_2fr_1fr_1fr] lg:grid-cols-[0.5fr_2fr_2fr_1fr_1fr] px-6 py-3 bg-secondary/5 text-gray-700 font-medium border-b border-slate-900/15"
            >
              {/* Index */}
              <div className="hidden lg:block">{index + 1}</div>

              {/* Property Image + Name */}
              <div className="flex items-center gap-x-2 max-w-64">
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={property.images?.[0] || assets.placeholder}
                    alt={property.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                </div>
                <div className="line-clamp-2">{property.title}</div>
              </div>

              {/* Address */}
              <div className="truncate">{property.address || 'N/A'}</div>

              {/* Price */}
              <div>
                {currency}
                {property.priceSale || property.priceRent || "38000"}
              </div>

              {/* Availability */}
              <div >
                  <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
                    <input type="checkbox" className='sr-only peer' defaultChecked={property.isAvailable}/>
                    <div className='w-10 h-6 bg-slate-300 rounded-full peer peer-checked:bg-secondary transition-colors duration-200 '/>
                    <span className='absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-4'/>
                  </label>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-gray-400 font-medium">
            No properties found.
          </div>
        )}
      </div>
    </div>
  )
}

export default ListProperty
