import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dummyProperties} from '../assets/data';
import { useUser } from '@clerk/clerk-react';

// Create Context
const AppContext = createContext();

// Context Provider
export const AppContextProvider = ({ children }) => {

  const currency=import.meta.env.VITE_CURRENCY
  const navigate = useNavigate();
  const {user}=useUser();
  const [properties, setProperties] = useState([]);
  const [showAgencyReg,setShowAgencyReg]=useState(false)
  const [isOwner, setIsOwner] = useState(true)

  // Load dummy properties
  const getProperties = () => {
    setProperties(dummyProperties);
  };

  useEffect(() => {
    getProperties();
  }, []);

  const value = {
    navigate,
    properties,
    currency,
    user,
    showAgencyReg,
    setShowAgencyReg,
    isOwner,
    setIsOwner,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Custom Hook for easier access
export const useAppContext = () => useContext(AppContext);
