import React, { useState, useEffect } from 'react';
import {
  BadgeIndianRupee,
  History,
  HeartPulseIcon,
  Home,
  ChevronRight,
  Building,
  ChevronUp,
  ChevronDown,
  Loader2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../Utils/AxiosHelper';
import BillingDetailsTableForOwner from '../../components/Tables/BillingDetailsTableForOwner';
import BillingOfTenants from '../../components/Tables/BillingOfTenants';

const RoomCard = ({ room, onSelect }) => (
  <div
    onClick={() => onSelect(room)}
    className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-md transition-all duration-200"
  >
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-blue-100 rounded-lg">
          <Building className="text-blue-600 w-6 h-6" />
        </div>
        <div>
          <h3 className="font-semibold text-lg text-gray-900">Room {room.roomNumber}</h3>
          <p className="text-gray-500">{room.property_id.title}</p>
        </div>
      </div>
      <ChevronRight className="text-gray-400" />
    </div>
    <div className="mt-4 grid grid-cols-2 gap-4">
      <div className="text-sm">
        <p className="text-gray-500">Monthly Rent</p>
        <p className="font-semibold">₹{room.rentAmount}</p>
      </div>
      <div className="text-sm">
        <p className="text-gray-500">Street</p>
        <p className="font-semibold text-gray-600">{room.property_id.street}</p>
      </div>
    </div>
  </div>
);

const RoomDetails = ({ room, onBack }) => {
  const navigate = useNavigate();
  const [expandedBilling, setExpandedBilling] = useState(false);

  const handleBillingClick = () => {
    setExpandedBilling(!expandedBilling);
  };

  const menuItems = [
    {
      icon: <History size={24} />,
      title: 'Billing History',
      bgColor: 'bg-gradient-to-br from-pink-500 to-pink-700 ',
      description: 'View your payment history',
      expandable: true
    },
    // {
    //   icon: <BadgeIndianRupee size={24} />,
    //   title: 'Pay Bill',
    //   bgColor: 'bg-blue-500',
    //   description: 'Pay your monthly rent and bills',
    //   action: () => navigate('/TenantDashboard/PayBill')
    // },
    {
      icon: <HeartPulseIcon size={24} />,
      title: 'Maintenance Request',
      bgColor: 'bg-orange-500',
      description: 'Report issues or request maintenance',
      action: () => navigate('/TenantDashboard/Messages')
    }
  ];

  const handleItemClick = (item) => {
    if (item.title === 'Billing History') {
      handleBillingClick();
    } else if (item.action) {
      item.action();
    }
  };

    const [bills, setBills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [roomDetails, setRoomDetails] = useState(null);

    // Fetch room details for current tenant
    useEffect(() => {
        const fetchRoomDetails = async () => {
            try {
                const response = await api.get('/tenant/room-details');
                if (response.data?.statusCode >= 200) {
                    setRoomDetails(response.data.data);
                }
            } catch (error) {
                console.error('Error fetching room details:', error);
                setError('Unable to fetch your room details. Please try again later.');
            }
        };

       

        fetchRoomDetails();
    }, []);
     

    // Fetch bills once we have room details
    useEffect(() => {
        const fetchBills = async () => {
            if (!roomDetails) return;

            try {
                setLoading(true);
                const response = await api.get(
                    `/bills/fetch-bill/${roomDetails.propertyId}?roomId=${roomDetails.roomId}`
                );
                if (response.data?.statusCode >= 200) {
                    setBills(response.data.data);
                }
            } catch (error) {
                console.error('Error fetching bills:', error);
                setError('Unable to fetch your bills. Please try again later.');
                setBills([]);
            } finally {
                setLoading(false);
            }
        };

        fetchBills();
    }, [roomDetails]);

    if (error) {
        return (
            <div className="h-screen flex items-center justify-center">
                <div className="text-center">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    <p className="text-gray-600">{error}</p>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
                    <p className="text-gray-600">Loading your bills...</p>
                </div>
            </div>
        );
    }

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
      >
        <ChevronRight className="w-5 h-5 transform rotate-180 mr-1" />
        Back to Rooms
      </button>

      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-4 bg-blue-100 rounded-lg">
            <Building className="text-blue-600 w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Room {room.roomNumber}</h2>
            <p className="text-gray-600">{room.property_id.title}</p>
            <p className="text-xs text-gray-600">{room.property_id.street}, {room.property_id.city}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-500">Monthly Rent</p>
            <p className="font-semibold">₹{room.rentAmount}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Last Bill</p>
            <p className="font-semibold">{room.moveInDate || '-'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Last Payment</p>
            <p className="font-semibold">-</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`${item.bgColor} ${item.title === 'Billing History' && expandedBilling ? 'sm:col-span-2 lg:col-span-3' : ''} transform transition-all duration-300 rounded-xl shadow-lg overflow-hidden`}
          >
            <div 
              onClick={() => handleItemClick(item)}
              className="p-6 flex flex-col text-white cursor-pointer hover:opacity-90"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                  {item.icon}
                </div>
                {item.title === 'Billing History' && (
                  <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center backdrop-blur-sm">
                    {expandedBilling ? 
                      <ChevronUp className="w-5 h-5 text-gray-700" /> :
                      <ChevronDown className="w-5 h-5 text-gray-700" />
                    }
                  </div>
                )}
              </div>
              <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
              <p className="text-white/80 text-sm">{item.description}</p>
            </div>
            
            {item.title === 'Billing History' && expandedBilling && (
              <div className="bg-white p-6 border-t border-pink-400 animate-fadeIn">
                <BillingOfTenants bills={bills} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const MyRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        const response = await api.get('/tenant/room-details');
        const roomsData = Array.isArray(response.data.data.room)
          ? response.data.data.room
          : response.data.data.room
            ? [response.data.data.room]
            : [];
        setRooms(roomsData);
      } catch (err) {
        setError('Failed to fetch rooms');
        console.error('Error fetching rooms:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your rooms...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
          <p className="text-red-700">Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-full mx-auto">
        {!selectedRoom ? (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">My Rooms</h1>
              <p className="text-gray-600">Manage all your rented rooms in one place</p>
            </div>

            {rooms.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Home className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Rooms Found</h3>
                <p className="text-gray-600 mb-4">You haven't rented any rooms yet.</p>
                <button
                  onClick={() => navigate('TenantDashboard/Search')}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Search Properties
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.map((room) => (
                  <RoomCard
                    key={room._id || room.id}
                    room={room}
                    onSelect={setSelectedRoom}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <RoomDetails
            room={selectedRoom}
            onBack={() => setSelectedRoom(null)}
          />
        )}
      </div>
    </div>
  );
};

export default MyRooms;