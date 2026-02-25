import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react';
import React, { useContext } from 'react';
import TenantDetailsTable from '../../Tables/TenantDetailsTable';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../../Context/UserContext';
import { useGetOwnerDetails } from '../../../Context/GetOwnerPhone';
import { toast } from 'react-toastify';

const RCardForTenants = ({
    property_id,
    roomNumber,
    roomType,
    tenantType,
    floor,
    rentAmount,
    maxOccupancy,
    isFurnitured,
    hasAttachedBath,
    roomImages,
    description,
    roomStatus,
    tenantId,
    messages,
    documents,
    bills,
    onAddBill,
    isAvailable,
    isFullyRented,
    propertyTitle
}) => {
  const { user, setUser } = useContext(UserContext);
  const {setGetOwnerDetails} = useGetOwnerDetails();

  const navigate = useNavigate();

  const handleSendMessage = () => {
    if (!user) navigate('/auth');
    // console.log(user)
  };

  const handleGetPhoneNumber = () => {
    console.log("clicked")
  if (!user) {
    navigate('/auth');
    return;
  }
  if (!property_id || !property_id.owner) {
    toast.error("Owner details not available!");
    return;
  }
  const ownerData = {
    ownerId: property_id.owner._id,
    name: property_id.owner.fullName,
    phone: property_id.owner.phoneNumber,
    email: property_id.owner.email,
    propertyTitle: propertyTitle,
    roomNumber: roomNumber,
    roomType,
    tenantType,
    floor,
    rentAmount,
    maxOccupancy,
    isFurnitured,
    hasAttachedBath,
    roomImages,
  };

  setGetOwnerDetails(ownerData);
  toast.success("Owner number saved to your dashboard!");
  navigate('/TenantDashboard/OwnerDetails'); // <-- Add this line
};

  return (
    <div className={`min-h-full w-full rounded-sm shadow-md bg-gray-50 cursor-pointer`}>
      <div className='bg-white border flex items-center justify-between py-3 px-4'>
        <div className='flex items-center justify-center'>
          <span className=''>RN-</span>
          <span className='h-full font-semibold'>{roomNumber}</span>
        </div>
        
      </div>

      <div className='h-62 sm:h-64 lg:h-72 bg-gray-100 overflow-hidden'>
        {roomImages?.length > 0 ? (
          <img
            src={roomImages[0]}
            alt={roomNumber}
            className="w-full h-full object-center"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/placeholder-room.jpg';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <span>No Image Available</span>
          </div>
        )}
      </div>

      <div className="bg-white px-2 sm:px-10 mt-6 mx-2 rounded-sm">
        <h2 className='text-sm tracking-normal font-semibold'>Description:</h2>
        <p className='text-gray-700 text-xs mb-2 sm:tracking-widest sm:mb-2 sm:py-1 sm:text-xs'>{description}</p>
      </div>

      <div className='w-full grid grid-cols-2 mx-2 rounded-sm'>
        <div className="bg-white px-2 sm:px-10 py-2">
          <div className='text-gray-700 sm:tracking-widest space-y-2'>
            <p className='text-sm font-semibold'>Room Number: {roomNumber}</p>
            <p className='text-sm font-semibold'>Tenant Type: {tenantType}</p>
            <p className='text-sm font-semibold'>Max Occupants: {maxOccupancy}</p>
          </div>
        </div>

        <div className="bg-white px-2 sm:px-10 py-2">
          <div className='text-gray-700 sm:tracking-widest space-y-2'>
            <p className='text-sm font-semibold'>Room Type: {roomType}</p>
            <p className='text-sm font-semibold'>Floor: {floor}</p>
            <p className='text-sm font-semibold'>Bathroom: {hasAttachedBath}</p>
            <p className='text-sm font-semibold'>Furniture Status: {isFurnitured}</p>
          </div>
        </div>
      </div>

      <div className='flex items-center justify-between px-10 py-6'>
        <div className="flex gap-2">
          <span className={`px-2 text-sm sm:px-2 sm:py-1 sm:text-base sm:rounded-full ${isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {isAvailable ? 'Available' : 'Not Available'}
          </span>

          {isFullyRented && (
            <span className="px-2 text-sm sm:px-2 sm:py-1 sm:text-base sm:rounded-full">
              Fully Rented
            </span>
          )}
        </div>

        <div className='flex items-center justify-center bg-green-100 text-green-800 sm:px-2 sm:py-1 sm:rounded-sm sm:shadow-sm px-2'>
          Rs. <span className='font-semibold sm:pl-1 sm:text-lg'>{rentAmount}</span>/Month
        </div>
      </div>

      <div className='w-full flex justify-between sm:justify-end sm:gap-2 px-2 sm:px-10 sm:py-2 mb-2'>
        <button
          onClick={handleSendMessage}
          className='font-semibold bg-blue-600 text-white hover:bg-blue-700 px-2 py-1 rounded-lg shadow-sm'>
          Send Message
        </button>
        <button
          onClick={handleGetPhoneNumber}
          className='font-semibold bg-blue-600 text-white hover:bg-blue-700 px-2 py-1 rounded-lg shadow-sm'>
          Get Phone Number
        </button>
      </div>
    </div>
  );
};

export default RCardForTenants;
