import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/data'
import { useAppContext } from '../context/AppContext'

const Item = ({ property }) => {
  const {currency}=useAppContext()
  return (
    <div>
      <Link
        to={`/listing/${property._id}`}
        className="block rounded-lg bg-white shadow-sm ring-1 ring-slate-900/5 hover:shadow-md transition"
      >
        {/* Image */}
        <div className="relative">
          <img
            src={property.images[0]}
            alt={property.title}
            className="h-[13rem] w-full object-cover rounded-t-lg"
          />
        </div>

        {/* Info */}
        <div className="p-3">
          <div className="flex justify-between items-center mb-1">
            <h5 className="font-semibold text-lg">{property.propertyType}</h5>
            <div className="text-secondary font-semibold">
              {currency}{property.price.sale} | {currency}{property.price.rent}.00
              <span className="text-xs">/night</span>
            </div>
          </div>

          <h4 className="font-bold text-base line-clamp-1 mb-2">
            {property.title}
          </h4>

          {/* Facilities */}
          <div className="flex items-center flex-wrap gap-4 text-sm text-gray-700">
            <div className="flex items-center gap-1">
              <img src={assets.bed} alt="bed" width={20} />
              <span>{property.facilities.bedrooms}</span>
            </div>

            <div className="flex items-center gap-1">
              <img src={assets.bath} alt="bath" width={20} />
              <span>{property.facilities.bathrooms}</span>
            </div>

            <div className="flex items-center gap-1">
              <img src={assets.car} alt="garage" width={20} />
              <span>{property.facilities.garages}</span>
            </div>

            <div className="flex items-center gap-1">
              <img src={assets.ruler} alt="area" width={20} />
              <span>{property.area} sqft</span>
            </div>
          </div>
          <p className='pt-2 mb-4 line-clamp-2 text-secondary '>{property.description}</p>
        </div>
      </Link>
    </div>
  )
}

export default Item
