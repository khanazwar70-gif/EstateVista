import React, { useState, useEffect } from 'react';
import { propertyTypeService } from '../services/api';

function PropertyTypes() {
  const [propertyTypes, setPropertyTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Default icons for property types
  const defaultIcons = {
    'House': (
      <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
        <path
          d="M218.83,103.77l-80-75.48a1.14,1.14,0,0,1-.11-.11,16,16,0,0,0-21.53,0l-.11.11L37.17,103.77A16,16,0,0,0,32,115.55V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V160h32v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V115.55A16,16,0,0,0,218.83,103.77ZM208,208H160V160a16,16,0,0,0-16-16H112a16,16,0,0,0-16,16v48H48V115.55l.11-.1L128,40l79.9,75.43.11.1Z"
        ></path>
      </svg>
    ),
    'Apartment': (
      <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
        <path
          d="M128,24a104,104,0,0,0,0,208c21.51,0,44.1-6.48,60.43-17.33a8,8,0,0,0-8.86-13.33C166,210.38,146.21,216,128,216a88,88,0,1,1,88-88c0,26.45-10.88,32-20,32s-20-5.55-20-32V88a8,8,0,0,0-16,0v4.26a48,48,0,1,0,5.93,65.1c6,12,16.35,18.64,30.07,18.64,22.54,0,36-17.94,36-48A104.11,104.11,0,0,0,128,24Zm0,136a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"
        ></path>
      </svg>
    ),
    'Condo': (
      <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
        <path
          d="M240,208H224V96a16,16,0,0,0-16-16H144V32a16,16,0,0,0-24.88-13.32L39.12,72A16,16,0,0,0,32,85.34V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H144V96ZM48,85.34,128,32V208H48ZM112,112v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm-32,0v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm32,0v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Z"
        ></path>
      </svg>
    ),
    'Townhouse': (
      <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
        <path
          d="M218.83,103.77l-80-75.48a1.14,1.14,0,0,1-.11-.11,16,16,0,0,0-21.53,0l-.11.11L37.17,103.77A16,16,0,0,0,32,115.55V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V160h32v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V115.55A16,16,0,0,0,218.83,103.77ZM208,208H160V160a16,16,0,0,0-16-16H112a16,16,0,0,0-16,16v48H48V115.55l.11-.1L128,40l79.9,75.43.11.1Z"
        ></path>
      </svg>
    )
  };

  useEffect(() => {
    const fetchPropertyTypes = async () => {
      try {
        const response = await propertyTypeService.getAllPropertyTypes();
        setPropertyTypes(response.data.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch property types');
        setLoading(false);
        // Fallback to sample data if API fails
        setPropertyTypes([
          { _id: 1, name: 'Houses' },
          { _id: 2, name: 'Apartments' },
          { _id: 3, name: 'Condos' },
          { _id: 4, name: 'Townhouses' }
        ]);
      }
    };

    fetchPropertyTypes();
  }, []);

  if (loading) {
    return <div className="p-4">Loading property types...</div>;
  }

  if (error) {
    console.error(error);
  }

  // Helper function to get icon based on property type name
  const getIconForType = (typeName) => {
    // Try to match with default icons
    for (const [key, icon] of Object.entries(defaultIcons)) {
      if (typeName.toLowerCase().includes(key.toLowerCase())) {
        return icon;
      }
    }
    // Default to house icon if no match
    return defaultIcons['House'];
  };

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
      {propertyTypes.map(type => (
        <div key={type._id} className="flex flex-1 gap-3 rounded-lg border border-[#cde9df] bg-[#f8fcfa] p-4 items-center">
          <div className="text-[#0c1c17]" data-icon={type.name} data-size="24px" data-weight="regular">
            {type.icon || getIconForType(type.name)}
          </div>
          <h2 className="text-[#0c1c17] text-base font-bold leading-tight">{type.name}</h2>
        </div>
      ))}
    </div>
  );
}

export default PropertyTypes;