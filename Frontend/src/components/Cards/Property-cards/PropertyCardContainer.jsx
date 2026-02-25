import React, { useState, useEffect } from 'react';
import PropertyCard from '../Property-cards/PropertyCard.jsx'
import PropertyModal from '../../Modals/PropertModal/PropertyModal.jsx';
import { api } from '../../../Utils/AxiosHelper.js';
// import LoadingSpinner from '../../Common/LoadingSpinner';  

const PropertyCardContainer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchProperties = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.get("/properties/fetch-properties");
        
        // Check for successful response and data format
        if (response.status >= 200 && response.status < 300) {
          // Handle different possible response formats
          const responseData = response.data?.data || response.data;
          
          if (Array.isArray(responseData)) {
            setProperties(responseData);
          } else if (responseData && typeof responseData === 'object') {
            // If the response is an object, try to extract an array
            const dataArray = Object.values(responseData);
            if (Array.isArray(dataArray)) {
              setProperties(dataArray);
            } else {
              throw new Error("Response data is not in expected format");
            }
          } else {
            throw new Error("No valid properties data received");
          }
        } else {
          throw new Error(`Server returned status ${response.status}`);
        }
      } catch (error) {
        setError("No Properties added!! Please create a new property");
        setProperties([]); // Reset properties to empty array
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperties();
  }, [refreshKey]);

  const handlePropertyAdded = () => {
    setIsModalOpen(false);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="px-6 py-8 sm:px-4 md:py-8 min-h-screen bg-gray-50">
      {/* Header section */}
      <div className="mb-6 flex justify-between items-center sm:items-center sm:mb-10">
        <h1 className=" text-base sm:text-2xl font-bold text-gray-800 ">Properties Dashboard</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center font-semibold bg-blue-700 hover:bg-blue-800 px-3 py-1 text-sm md:px-6 md:py-2 rounded-sm text-white transition-colors"
        >
          
          Add Property
        </button>
      </div>

      {/* Loading state */}
      {isLoading && (
        <div className="flex justify-center items-center h-64">
          <p>Loading..</p>
        </div>
      )}


      {/* Properties grid */}
      {!isLoading  && (
        <>
          {properties.length === 0 ? (
            <div className=" py-10">
              <p className="text-gray-500 text-base sm:text-lg">No properties found,</p>
              <p className="text-gray-500 text-base sm:text-lg"> Click on "Add property" button to add your first property.</p>
            </div>
          ) : (
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-28">
              {properties.map((property) => (
                <PropertyCard
                  key={property._id || property.id}
                  id={property._id || property.id}
                  title={property.title}
                  description={property.description}
                  street={property.street}
                  city={property.city}
                  state={property.state}
                  pincode={property.pincode}
                  landmark={property.landmark}
                  propertyType={property.propertyType}
                  rentAmount={property.rentAmount}
                  isAvailable={property.isAvailable}
                  isFullyRented={property.isFullyRented}
                  amenities={property.amenities}
                  isFurnitured={property.isFurnitured}
                  rentType={property.rentType}
                  propertyImages={property.propertyImages}
                  onDelete={() => setRefreshKey(prev => prev + 1)}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* Property Modal */}
      {isModalOpen && (
        <PropertyModal 
          Close={() => setIsModalOpen(false)}
          onSuccess={handlePropertyAdded}
        />
      )}
    </div>
  );
};

export default PropertyCardContainer;