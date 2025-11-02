import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { assets, cities } from "../assets/data";

const AgencyReg = () => {
  const { setShowAgencyReg } = useAppContext();

  // ✅ local show/hide control
  const [showForm, setShowForm] = useState(false);

  // Open form automatically when component renders first time
  useEffect(() => {
    setShowForm(true);
  }, []);

  // Form data states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = { name, email, contact, address, city };
    console.log("✅ Agency Registered:", formData);
    setShowForm(false); // close on submit
  };

  // ✅ if showForm is false, nothing renders
  if (!showForm) return null;

  return (
    <div
      onClick={() => setShowForm(false)} // click outside closes
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-fadeIn"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="flexCenter bg-white rounded-xl max-w-4xl w-full max-md:mx-4 relative overflow-hidden animate-scaleIn"
      >
        {/* Left Side Image */}
        <img
          src={assets.createPrp}
          alt="Create Property"
          className="w-1/2 rounded-l-xl hidden md:block object-cover"
        />

        {/* Right Side Form */}
        <div className="flex flex-col md:w-1/2 p-8 md:p-10 ">
          {/* ✅ Close Button */}
          <img
            src={assets.close}
            alt="Close"
            onClick={() => setShowForm(false)}
            className="absolute top-4 right-4 h-6 w-6 p-1 cursor-pointer bg-secondary/50 rounded-full shadow-md "
          />

          <h3 className="h3 mb-6">Register Agency</h3>

          {/* Input Fields */}
          <div className="flex gap-2 xl:gap-3">
            <div className="w-full">
              <label htmlFor="name" className="block text-sm font-medium mb-1">
                Agency Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type here..."
                className="regular-1 border bg-secondary/10 border-slate-900/10 rounded-lg w-full px-3 py-1.5 mt-1 outline-none"
                required
              />
            </div>

            <div className="w-full">
              <label htmlFor="contact" className="medium-1">
                Contact
              </label>
              <input
                id="contact"
                type="tel"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Enter contact number"
                className="regular-1 border bg-secondary/10 border-slate-900/10 rounded-lg w-full px-3 py-1.5 mt-1 outline-none"
                required
              />
            </div>
          </div>

          <div className="w-full mt-4">
            <label htmlFor="email" className="medium-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="regular-1 border bg-secondary/10 border-slate-900/10 rounded-lg w-full px-3 py-1.5 mt-1 outline-none"
              required
            />
          </div>

          <div className="w-full mt-4">
            <label htmlFor="address" className="medium-1">
              Address
            </label>
            <input
              id="address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your address"
              className="regular-1 border bg-secondary/10 border-slate-900/10 rounded-lg w-full px-3 py-1.5 mt-1 outline-none"
              required
            />
          </div>

          <div className="w-full mt-4 max-w-60 mr-auto">
            <label htmlFor="city" className="medium-1">
              City
            </label>
            <select
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="regular-1 border bg-secondary/10 border-slate-900/10 rounded-lg w-full px-3 py-2.5 mt-1 outline-none"
              required
            >
              <option value="">Select City</option>
              {cities.map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityName}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-dark py-2 rounded-lg w-32 mt-6">
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default AgencyReg;
