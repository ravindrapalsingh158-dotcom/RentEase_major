import React, { useState, useEffect } from 'react';
import { api } from '../../../Utils/AxiosHelper.js';
import PostPropertyCard from './PostPropertyCard.jsx';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const ViewPropertySkeleton = () => {
    return (
        <div className="min-h-screen overflow-x-hidden w-full mx-auto p-4 sm:p-6 lg:p-8">
            {/* Property Title Skeleton */}
            <div className="bg-transparent mb-4 sm:mb-6 lg:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between w-full px-2">
                <div className="w-full">
                    <Skeleton height={40} width="80%" />
                </div>
            </div>

            {/* Amenities Skeleton */}
            <div className="mx-2 border-t-2 border-b-2 py-4 sm:py-6">
                <Skeleton height={20} width="20%" />
                <div className="flex flex-wrap gap-2 max-h-40 sm:max-h-32 overflow-y-auto py-1">
                    {[...Array(5)].map((_, index) => (
                        <Skeleton key={index} height={30} width={100} borderRadius={8} />
                    ))}
                </div>
            </div>

            {/* Rooms Title Skeleton */}
            <div className="mt-4 sm:mt-6 mb-3 sm:mb-4 mx-2">
                <Skeleton height={20} width="15%" />
            </div>

            {/* Rooms Grid Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 px-2">
                {[...Array(3)].map((_, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <Skeleton height={200} />
                        <div className="p-4">
                            <Skeleton height={20} width="60%" />
                            <Skeleton height={15} width="40%" />
                            <div className="mt-2 space-y-2">
                                <Skeleton height={15} width="70%" />
                                <Skeleton height={15} width="50%" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const AllPropCardContainer = ({ limit }) => {
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const propertiesToShow = limit ? properties.slice(0, limit) : properties;

  useEffect(() => {
    const fetchProperties = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.get("/properties/fetch-all-properties");
        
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
  }, []);

   if (isLoading) {
        return <ViewPropertySkeleton />;
    }

  return (
    <div className=" md:px-4 md:py-8 lg:px-8 min-h-screen bg-gray-50">     


      {/* Properties grid */}
        {properties.length === 0 ? (
            
          <div className="text-center py-10">
              {/* {setIsLoading(true)} */}
              <p className="text-gray-500 text-lg">Unable to load properties, Refresh the page again.</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-6">
            {/* {setIsLoading(false)} */}
            {propertiesToShow.map((property) => (
              <PostPropertyCard
                key={property._id || property.id}
                id={property._id || property.id}
                owner={property.owner.username}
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
                />
            ))}
            </div>
        )}
    </div>
  );
};

export default AllPropCardContainer;