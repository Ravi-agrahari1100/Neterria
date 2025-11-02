import React, { useState } from 'react'
import { assets } from '../../assets/data'

const AddProperty = () => {
  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  })

  const [inputs, setInputs] = useState({
    title: '',
    description: '',
    city: '',
    country: '',
    address: '',
    area: '',
    propertyType: '',
    priceRent: '',
    priceSale: '',
    bedrooms: '',
    bathrooms: '',
    garages: '',
    amenities: {
      Parking: false,
      Wifi: false,
      Backyard: false,
      Terrace: false,
    },
  })

  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate upload delay
    setTimeout(() => {
      console.log("Property Data:", inputs)
      console.log("Images:", images)
      setLoading(false)
      alert("Property added successfully!")
    }, 1500)
  }

  return (
    <div className="md:px-8 py-6 xl:py-8 m-1.5 sm:m-3 h-[97vh] overflow-y-scroll lg:w-11/12 bg-white shadow rounded-xl">
      <form onSubmit={handleSubmit} className="flex flex-col gap-y-3.5 px-2 text-sm xl:max-w-3xl">

        {/* Property Name */}
        <div className="w-full">
          <h5 className="h5">Property Name</h5>
          <input
            onChange={(e) => setInputs({ ...inputs, title: e.target.value })}
            value={inputs.title}
            type="text"
            placeholder="Type here..."
            className="px-3 py-1.5 ring-1 ring-slate-500/10 rounded-lg bg-secondary/5 mt-1 w-full"
          />
        </div>

        {/* Description */}
        <div className="w-full">
          <h5 className="h5">Property Description</h5>
          <textarea
            onChange={(e) => setInputs({ ...inputs, description: e.target.value })}
            value={inputs.description}
            rows={5}
            placeholder="Type here..."
            className="px-3 py-1.5 ring-1 ring-slate-500/10 rounded-lg bg-secondary/5 mt-1 w-full"
          />
        </div>

        {/* City, Country, Type */}
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1">
            <h5 className="h5">City</h5>
            <input
              onChange={(e) => setInputs({ ...inputs, city: e.target.value })}
              value={inputs.city}
              type="text"
              placeholder="City"
              className="px-3 py-1.5 ring-1 ring-slate-500/10 rounded-lg bg-secondary/5 mt-1 w-full"
            />
          </div>

          <div className="flex-1">
            <h5 className="h5">Country</h5>
            <input
              onChange={(e) => setInputs({ ...inputs, country: e.target.value })}
              value={inputs.country}
              type="text"
              placeholder="Country"
              className="px-3 py-1.5 ring-1 ring-slate-500/10 rounded-lg bg-secondary/5 mt-1 w-full"
            />
          </div>

          <div className="flex-1">
            <h5 className="h5">Property Type</h5>
            <select
              onChange={(e) => setInputs({ ...inputs, propertyType: e.target.value })}
              value={inputs.propertyType}
              className="w-full px-3 py-2 ring-1 ring-slate-500/10 rounded-lg bg-secondary/5 mt-1"
            >
              <option value="">Select Type</option>
              <option value="House">House</option>
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Townhouse">Townhouse</option>
              <option value="Commercial">Commercial</option>
              <option value="Land Plot">Land Plot</option>
            </select>
          </div>
        </div>

        {/* Address & Area */}
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1">
            <h5 className="h5">Address</h5>
            <input
              onChange={(e) => setInputs({ ...inputs, address: e.target.value })}
              value={inputs.address}
              type="text"
              placeholder="Address"
              className="px-3 py-1.5 ring-1 ring-slate-500/10 rounded-lg bg-secondary/5 mt-1 w-full"
            />
          </div>

          <div className="w-32">
            <h5 className="h5">Area (sq ft)</h5>
            <input
              onChange={(e) => setInputs({ ...inputs, area: e.target.value })}
              value={inputs.area}
              type="number"
              placeholder="1000"
              className="px-3 py-1.5 ring-1 ring-slate-500/10 rounded-lg bg-secondary/5 mt-1 w-full"
            />
          </div>
        </div>

        {/* Prices and Rooms */}
        <div className="flex gap-4 flex-wrap">
          {[
            { label: 'Rent Price (/night)', key: 'priceRent', placeholder: '99', min: 99 },
            { label: 'Sale Price', key: 'priceSale', placeholder: '9999', min: 9999 },
            { label: 'Bedrooms', key: 'bedrooms', placeholder: '1', min: 1 },
            { label: 'Bathrooms', key: 'bathrooms', placeholder: '1', min: 1 },
            { label: 'Garages', key: 'garages', placeholder: '1', min: 1 },
          ].map(({ label, key, placeholder, min }) => (
            <div key={key}>
              <h5 className="h5">{label}</h5>
              <input
                onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}
                value={inputs[key]}
                type="number"
                placeholder={placeholder}
                min={min}
                className="px-3 py-1.5 ring-1 ring-slate-900/10 rounded-lg bg-secondary/5 mt-1 w-24"
              />
            </div>
          ))}
        </div>

        {/* Amenities */}
        <div>
          <h5 className="h5">Amenities</h5>
          <div className="flex gap-3 flex-wrap mt-1">
            {Object.keys(inputs.amenities).map((amenity, index) => (
              <div key={index} className="flex gap-1 items-center">
                <input
                  id={`amenity-${index}`}
                  type="checkbox"
                  checked={inputs.amenities[amenity]}
                  onChange={() =>
                    setInputs({
                      ...inputs,
                      amenities: {
                        ...inputs.amenities,
                        [amenity]: !inputs.amenities[amenity],
                      },
                    })
                  }
                />
                <label htmlFor={`amenity-${index}`}>{amenity}</label>
              </div>
            ))}
          </div>
        </div>

        {/* Images Upload */}
        <div className="flex gap-2 mt-2 flex-wrap">
          {Object.keys(images).map((key) => (
            <label
              key={key}
              htmlFor={`propertyImage${key}`}
              className="ring-1 ring-slate-900/10 overflow-hidden rounded-lg cursor-pointer"
            >
              <input
                onChange={(e) =>
                  setImages({ ...images, [key]: e.target.files[0] })
                }
                type="file"
                accept="image/*"
                id={`propertyImage${key}`}
                hidden
              />
              <div className="h-20 w-28 bg-secondary/5 flex justify-center items-center">
                <img
                  src={
                    images[key]
                      ? URL.createObjectURL(images[key])
                      : assets.uploadIcon
                  }
                  alt="Upload"
                  className="h-full w-full object-cover"
                />
              </div>
            </label>
          ))}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="btn-secondary text-black font-semibold mt-3 py-2 max-w-36 sm:w-full rounded-xl "
        >
          {loading ? 'Adding...' : 'Add Property'}
        </button>
      </form>
    </div>
  )
}

export default AddProperty
