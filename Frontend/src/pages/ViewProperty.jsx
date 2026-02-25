import React from 'react';
import { useParams } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { api } from '../Utils/AxiosHelper.js';
import RCardForTenants from '../components/Cards/Room-card/RCardForTenants.jsx';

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

const ViewProperty = () => {
    const { id } = useParams();
    const [rooms, setRooms] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchRooms = async () => {
            try {
                setIsLoading(true);
                const response = await api.get(`/rooms/${id}`);
                if (response.status >= 200 && response.status < 300) {
                    const responseData = response.data?.data || response.data;
                    if (Array.isArray(responseData)) {
                        setRooms(responseData);
                    } else if (responseData && typeof responseData === 'object') {
                        const dataArray = Object.values(responseData);
                        setRooms(dataArray);
                    } else {
                        throw new Error("Response data is not in expected format");
                    }
                } else {
                    throw new Error(`Server returned status ${response.status}`);
                }
            } catch (error) {
                console.error(error);
                setRooms([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRooms();
    }, [id]);

    // Derived property information
    const property_id = rooms.length > 0 ? rooms[0]?.property_id : "";
    const propertyTitle = rooms.length > 0 ? rooms[0]?.property_id?.title : "";
    const propertyCity = rooms.length > 0 ? rooms[0]?.property_id?.city : "";
    const propertyState = rooms.length > 0 ? rooms[0]?.property_id?.state : "";
    const amenities = rooms.length > 0 ? rooms[0]?.property_id?.amenities : "";
    const propertyIsAvailable = rooms.length > 0 ? rooms[0]?.property_id?.isAvailable : "";
    const propertyIsFullyRented = rooms.length > 0 ? rooms[0]?.property_id?.isFullyRentedF : "";

    // Amenities processing
    const amenitiesArray = Array.isArray(amenities)
        ? (typeof amenities[0] === "string" && amenities[0].includes(",")
            ? amenities[0].split(',').map(a => a.trim())
            : amenities)
        : [];

    // If loading, show skeleton
    if (isLoading) {
        return <ViewPropertySkeleton />;
    }

    return (
        <div className="min-h-screen overflow-x-hidden w-full mx-auto p-4 sm:p-6 lg:p-8">
            {rooms.length === 0 ? (
                <div className="py-4 sm:py-6">
                    <p className="text-gray-500 text-center text-lg">No rooms found for this property.</p>
                </div>
            ) : (
                <>
                    {/* Property Title */}
                    <div className="bg-transparent mb-4 sm:mb-6 lg:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between w-full px-2">
                        <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl font-sans mb-2 sm:mb-0 break-words">
                            {propertyTitle} - {propertyCity}, {propertyState}
                        </h1>
                    </div>

                    {/* Amenities */}
                    {amenitiesArray.length > 0 && (
                        <div className="mx-2 border-t-2 border-b-2 py-4 sm:py-6">
                            <h4 className="text-lg sm:text-xl font-medium text-gray-700 mb-2">Amenities</h4>
                            <div className="flex flex-wrap gap-2 max-h-40 sm:max-h-32 overflow-y-auto py-1">
                                {amenitiesArray.map((amenity, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base font-semibold bg-green-200 text-black rounded-lg whitespace-nowrap hover:bg-green-300 transition-colors"
                                        title={amenity}
                                    >
                                        {amenity.length > 15 ? `${amenity.substring(0, 15)}...` : amenity}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Rooms Title */}
                    {rooms.length > 0 && (
                        <h4 className="text-lg sm:text-xl font-medium text-gray-700 mt-4 sm:mt-6 mb-3 sm:mb-4 mx-2">Rooms</h4>
                    )}

                    {/* Rooms Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-6 px-2">
                        {rooms.map(room => (
                            <RCardForTenants
                                key={room._id}
                                property_id={property_id}
                                roomNumber={room.roomNumber}
                                roomType={room.roomType}
                                tenantType={room.tenantType}
                                floor={room.floor}
                                rentAmount={room.rentAmount}
                                maxOccupancy={room.maxOccupancy}
                                isFurnitured={room.isFurnitured}
                                hasAttachedBath={room.hasAttachedBath}
                                roomImages={room.roomImages}
                                description={room.description}
                                roomStatus={room.roomStatus}
                                tenantId={room.tenantId}
                                messages={room.messages}
                                documents={room.documents}
                                isAvailable={propertyIsAvailable}
                                isFullyRented={propertyIsFullyRented}
                                propertyTitle={propertyTitle}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default ViewProperty;