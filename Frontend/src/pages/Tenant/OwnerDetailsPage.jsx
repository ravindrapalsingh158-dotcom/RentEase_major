import { useGetOwnerDetails } from "../../Context/GetOwnerPhone";
import { User, Phone, Mail, Building2, Building ,Image, ChevronLeft, ChevronRight } from 'lucide-react';
import {useState} from "react";

const OwnerDetailsPage = () => {
    const { getOwnerDetails } = useGetOwnerDetails();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const handleNextImage = () => {
    if (getOwnerDetails?.roomImages?.length > 0) {
        setCurrentImageIndex((prev) => 
        prev === getOwnerDetails.roomImages.length - 1 ? 0 : prev + 1
        );
    }
    };

    const handlePrevImage = () => {
    if (getOwnerDetails?.roomImages?.length > 0) {
        setCurrentImageIndex((prev) => 
        prev === 0 ? getOwnerDetails.roomImages.length - 1 : prev - 1
        );
    }
    };
    return (
        <div className="min-h-screen bg-gray-50 p-8 overflow-x-hidden">
        <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Building2 className="mr-2 text-blue-600" />
            You Requested For Owner Contact Information
            </h2>

            {getOwnerDetails ? (
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-blue-100 p-3 rounded-full">
                    <User className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Owner Name</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.name}</p>
                </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-green-100 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-green-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Phone Number</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.phone}</p>
                </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Email Address</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.email}</p>
                </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Building2 className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Property Name</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.propertyTitle}</p>
                </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Building className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Room Number</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.roomNumber}</p>
                </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Building className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Room Type</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.roomType}</p>
                </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Building className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Tenant Type</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.tenantType}</p>
                </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Building className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Floor</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.floor}</p>
                </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Building className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Room Rent</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.rentAmount}</p>
                </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Building className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Max Allowed Members</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.maxOccupancy}</p>
                </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Building className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Furnitured</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.isFurnitured}</p>
                </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Building className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Bath Attached</p>
                    <p className="text-lg font-semibold text-gray-800">{getOwnerDetails.hasAttachedBath}</p>
                </div>
                </div>

                {/* Room Images Section */}
                <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-2">
                    <div className="bg-rose-100 p-3 rounded-full">
                    <Image className="h-6 w-6 text-rose-600" />
                    </div>
                    <p className="text-sm text-gray-500">Room Images</p>
                </div>
                
                <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden group">
                    {getOwnerDetails?.roomImages?.length > 0 ? (
                    <>
                        <img
                        src={getOwnerDetails.roomImages[currentImageIndex]}
                        alt={`Room image ${currentImageIndex + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/placeholder-room.jpg';
                        }}
                        />
                        
                        {getOwnerDetails.roomImages.length > 1 && (
                        <>
                            <button
                            onClick={handlePrevImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            >
                            <ChevronLeft className="h-6 w-6" />
                            </button>
                            <button
                            onClick={handleNextImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            >
                            <ChevronRight className="h-6 w-6" />
                            </button>
                        </>
                        )}
                        
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                        {currentImageIndex + 1} / {getOwnerDetails.roomImages.length}
                        </div>
                    </>
                    ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                        <p className="text-gray-400">No images available</p>
                    </div>
                    )}
                </div>

                {getOwnerDetails?.roomImages?.length > 1 && (
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-2">
                    {getOwnerDetails.roomImages.map((image, index) => (
                        <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`relative aspect-square rounded-lg overflow-hidden ${
                            index === currentImageIndex ? 'ring-2 ring-blue-500' : ''
                        }`}
                        >
                        <img
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/placeholder-room.jpg';
                            }}
                        />
                        </button>
                    ))}
                    </div>
                )}
                </div>

            </div>
            ) : (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-500 text-lg">No owner details available yet.</p>
                <p className="text-sm text-gray-400 mt-2">
                Click "Get Phone Number" on a property card to view owner&apos;s contact information.
                </p>
            </div>
            )}
        </div>
        </div>
    );
};

export default OwnerDetailsPage;