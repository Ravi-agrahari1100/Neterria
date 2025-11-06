import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dummyProperties } from '../assets/data';
import { useAuth, useUser } from '@clerk/clerk-react';
import axios from 'axios';
import toast from 'react-hot-toast';

// ✅ Set base URL for API
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

// Create Context
const AppContext = createContext();

// Context Provider
export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [searchedCities, setSearchedCities] = useState([]);
  const [showAgencyReg, setShowAgencyReg] = useState(false);
  const [isOwner, setIsOwner] = useState(false);

  const { user } = useUser();
  const { getToken } = useAuth();

  // ✅ Load dummy properties (can be replaced with real API later)
  const getProperties = () => {
    setProperties(dummyProperties);
  };

  // ✅ Fetch logged-in user info from backend
  const getUser = async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const { data } = await axios.get('/api/user', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setIsOwner(data.role === 'agencyOwner');
        setSearchedCities(data.recentSearchedCities || []);
      } else {
        // retry after short delay if backend not ready
        setTimeout(getUser, 5000);
      }
    } catch (error) {
      console.error('User fetch error:', error);
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  // ✅ Get user info when Clerk user is available
  useEffect(() => {
    if (user) getUser();
  }, [user]);

  // ✅ Load properties once on mount
  useEffect(() => {
    getProperties();
  }, []);

  // ✅ Shared context values
  const value = {
    navigate,
    properties,
    currency,
    user,
    showAgencyReg,
    setShowAgencyReg,
    isOwner,
    setIsOwner,
    searchedCities,
    setSearchedCities,
    axios,
    getToken,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// ✅ Custom Hook for easy use
export const useAppContext = () => useContext(AppContext);
