import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { useParams } from 'react-router-dom';
import PropertyImages from '../components/PropertyImages';
import { assets } from '../assets/data';

const PropertyDetails = () => {
    const { currency,properties } = useAppContext();
    const [property, setProperty] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        if (properties && properties.length > 0) {
            const foundProperty = properties.find((item) => item._id === id);
            if (foundProperty) setProperty(foundProperty);
        }
    }, [id, properties]);

    if (!property) {
        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-gray-500 text-lg">Loading property details...</p>
            </div>
        );
    }

    return (
        <div className="bg-gradient-to-r from-[#fffbee] to-white py-16 pt-28">
            <div className="max-padd-container">
                {/* Property Images */}
                <PropertyImages property={property} />

                {/* Container */}
                <div className="flex flex-col xl:flex-row gap-8 mt-6">
                    {/* Left Section */}
                    <div className="p-4 flex-2 rounded-xl border border-slate-900/10 bg-white shadow-sm">
                        {/* Address */}
                        <p className="text-black/60 flex items-center gap-x-2">
                            <img src={assets.pin} alt="Location" width={19} />
                            <span>{property.address}</span>
                        </p>

                        {/* Title & Price */}
                        <div className="flex justify-between flex-col sm:flex-row sm:items-end mt-3">
                            <h3 className="text-2xl font-semibold">{property.title}</h3>
                            <div className="text-lg font-semibold text-secondary">
                                {currency}{property.price.sale} | {currency}{property.price.rent}/night
                            </div>
                        </div>

                        {/* Type & Rating */}
                        <div className="flex justify-between items-start my-2">
                            <h4 className="text-lg font-medium text-secondary">
                                {property.propertyType}
                            </h4>

                            <div className="flex items-center gap-1 text-secondary">
                                <h4 className="text-black font-semibold text-lg">5.0</h4>
                                {[...Array(5)].map((_, i) => (
                                    <img key={i} src={assets.star} alt="Star" width={18} />
                                ))}
                            </div>
                        </div>

                        {/* Facilities */}
                        <div className="flex gap-x-4 mt-4 text-black/60 font-medium">
                            <p className="flex items-center gap-x-2 border-r border-gray-400 pr-4">
                                <img src={assets.bed} alt="bed" width={19} />
                                {property.facilities.bedrooms}
                            </p>
                            <p className="flex items-center gap-x-2 border-r border-gray-400 pr-4">
                                <img src={assets.bath} alt="bath" width={19} />
                                {property.facilities.bathrooms}
                            </p>
                            <p className="flex items-center gap-x-2 border-r border-gray-400 pr-4">
                                <img src={assets.car} alt="car" width={19} />
                                {property.facilities.garages}
                            </p>
                            <p className="flex items-center gap-x-2">
                                <img src={assets.ruler} alt="area" width={19} />
                                400 sqft
                            </p>
                        </div>

                        {/* Description */}
                        <div className="mt-6">
                            <h4 className="text-lg font-semibold mb-1">Property Details</h4>
                            <p className="text-black/60">{property.description}</p>
                        </div>

                        {/* Amenities */}
                        <h4 className="text-lg font-semibold mt-6 mb-2">Amenities</h4>
                        <div className="flex flex-wrap gap-2">
                            {property.amenities.map((amenity, index) => (
                                <div
                                    key={index}
                                    className="px-3 py-1 rounded-lg bg-secondary/10 ring-1 ring-slate-900/10 text-sm"
                                >
                                    {amenity}
                                </div>
                            ))}
                        </div>

                        {/* Booking Form */}
                        <form className="text-gray-500 bg-secondary/10 rounded-lg px-6 py-4 flex flex-col lg:flex-row gap-4 max-w-md lg:max-w-full ring-1 ring-slate-900/5 mt-10  shadow-sm">
                            {/* Check In */}
                            <div className="flex flex-col w-full">
                                <div className="flex items-center gap-2">
                                    <img src={assets.calendar} alt="calendar" width={20} />
                                    <label htmlFor="checkInDate">Check In</label>
                                </div>
                                <input
                                    type="date"
                                    id="checkInDate"
                                    className="rounded bg-secondary/10 border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
                                />
                            </div>

                            {/* Check Out */}
                            <div className="flex flex-col w-full">
                                <div className="flex items-center gap-2">
                                    <img src={assets.calendar} alt="calendar" width={20} />
                                    <label htmlFor="checkOutDate">Check Out</label>
                                </div>
                                <input
                                    type="date"
                                    id="checkOutDate"
                                    className="rounded bg-secondary/10 border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
                                />
                            </div>

                            {/* Guests */}
                            <div className="flex flex-col w-full">
                                <div className="flex items-center gap-2">
                                    <img src={assets.user} alt="user" width={20} />
                                    <label htmlFor="guests">Guests</label>
                                </div>
                                <input
                                    id="guests"
                                    type="number"
                                    min={1}
                                    max={5}
                                    placeholder="0"
                                    className="rounded bg-secondary/10 border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex items-center justify-center gap-2 rounded-md btn-dark min-w-44"
                            >
                                <img
                                    src={assets.search}
                                    alt="search"
                                    width={20}
                                    className="invert"
                                />
                                <span>Search</span>
                            </button>
                        </form>
                    </div>
                    {/* Right side */}
                    <div className='flex-1 max-w-sm'>
                        <div className='p-6 rounded-xl border border-slate-900/10'>
                            <h4 className='h4 mb-3'>Contact Agent</h4>
                            <form className='flex flex-col gap-4' >
                                <input type="text" placeholder='Your Name' className='p-2 py-1 border border-gray-300 rounded-md text-sm' required />
                                <input type="email" placeholder='Your Email' className='p-2 py-1 border border-gray-300 rounded-md text-sm' required />
                                <textarea rows={4} placeholder='Your Message' className='p-2 py-1 border border-gray-300 rounded-md text-sm' required />
                                <button type="submit" className="btn-secondary rounded-lg py-1.5">Send Message</button>
                            </form>
                            <h4 className='h4 mb-3 mt-8'>For Buying Contact</h4>
                            <div className='text-sm w-80 divide-y divide-gray-500/30 border border-gray-500/30 rounded'>
                                <div className='flex items-start justify-between p-3'>
                                    <div>
                                        <div className='flex items-center space-x-2'>
                                            <h5 className='h5'>{property.agency.name}</h5>
                                            <p className='bg-green-500/20 px-2 py-0.5 rounded-full text-xs text-green-600 border border-green-500/30'>Agency</p>
                                        </div>
                                        <p className='text-black/50'>Agency Office</p>
                                    </div>
                                    <img src={property.agency.owner.image} alt=""  className='h-10 w-10 rounded-full'/>
                                </div>
                                <div className='flexStart gap-2 p-1.5'>
                                    <div className='bg-green-500/20 p-1 rounded-full border border-green-500/30'>
                                        <img src={assets.phone} alt="" width={14} />
                                    </div>
                                    <p className='text-black/50'>{property.agency.contact}</p>
                                </div>
                                <div className='flexStart gap-2 p-1.5'>
                                    <div className='bg-green-500/20 p-1 rounded-full border border-green-500/30'>
                                        <img src={assets.phone} alt="" width={14} />
                                    </div>
                                    <p className='text-black/50'>{property.agency.email}</p>
                                </div>
                                <div className='flex items-center divide-x divide-gray-500/30'>
                                    <button className='flex items-center justify-center gap-2 w-1/2 py-3 cursor-pointer'>
                                        <img src={assets.mail} alt="" width={19} />
                                        Send Email
                                    </button>
                                    <button className='flex items-center justify-center gap-2 w-1/2 py-3 cursor-pointer'>
                                        <img src={assets.phone} alt="" width={19} />
                                        Call Now
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;
