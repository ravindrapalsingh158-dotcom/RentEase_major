import { Building2, Plus, Loader2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import RCard from '../../components/Cards/Room-card/RCard.jsx';
import AddRoomModal from '../../components/Modals/RoomModal/RoomModal.jsx';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../Utils/AxiosHelper.js';

const RoomDashboard = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [isModelOpen, setIsModelOpen] = useState(false);
    const [rooms, setRooms] = useState([]);
    const [loading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        const fetchRooms = async () => {
            setIsLoading(true);
            setError(null);
            try {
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

    // const filteredRooms = rooms.filter(room => {
    //     const matchesSearch = room.roomNumber.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
    //                         room.tenantType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    //                         room.roomStatus.toLowerCase().includes(searchTerm.toLowerCase());
        
    //     const matchesStatus = filterStatus === 'all' || room.roomStatus.toLowerCase() === filterStatus.toLowerCase();
        
    //     return matchesSearch && matchesStatus;
    // });

    // const stats = {
    //     total: rooms.length,
    //     occupied: rooms.filter(room => room.roomStatus === 'Occupied').length,
    //     vacant: rooms.filter(room => room.roomStatus === 'Vacant').length,
    //     maintenance: rooms.filter(room => room.roomStatus === 'Maintenance').length
    // };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-screen">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                <p className="mt-2 text-gray-600">Loading rooms...</p>
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gray-50 overflow-x-hidden">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 pb-24">
                {/* Header Section */}
                <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Rooms Dashboard</h1>
                        <p className="text-gray-600">Manage and monitor all your property rooms</p>
                    </div>
                    <button 
                        onClick={() => setIsModelOpen(true)}
                        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white transition-all transform hover:scale-105"
                    >
                        <Plus className="w-5 h-5" />
                        Add new room
                    </button>
                </div>

                {/* Stats Section */}
                {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Total Rooms</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                            </div>
                            <div className="p-3 bg-blue-100 rounded-lg">
                                <Building2 className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Occupied</p>
                                <p className="text-2xl font-bold text-green-600">{stats.occupied}</p>
                            </div>
                            <div className="p-3 bg-green-100 rounded-lg">
                                <Building2 className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Vacant</p>
                                <p className="text-2xl font-bold text-yellow-600">{stats.vacant}</p>
                            </div>
                            <div className="p-3 bg-yellow-100 rounded-lg">
                                <Building2 className="w-6 h-6 text-yellow-600" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Maintenance</p>
                                <p className="text-2xl font-bold text-red-600">{stats.maintenance}</p>
                            </div>
                            <div className="p-3 bg-red-100 rounded-lg">
                                <Building2 className="w-6 h-6 text-red-600" />
                            </div>
                        </div>
                    </div>
                </div> */}

                {/* Filters Section */}
                {/* <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder="Search rooms..."
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <select
                        className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="all">All Status</option>
                        <option value="occupied">Occupied</option>
                        <option value="vacant">Vacant</option>
                        <option value="maintenance">Maintenance</option>
                    </select>
                </div> */}

                {/* {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
                        {error}
                    </div>
                )} */}

                <div className="space-y-4 mb-20">
                    {rooms.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
                            <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 text-lg">No rooms found</p>
                            <p className="text-gray-400">You have to add your room now</p>
                        </div>
                    ) : (
                        rooms.map(room => (
                            <RCard
                                key={room._id}
                                roomId={room._id}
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
                                propertyId={id}
                            />
                        ))
                    )}
                </div>
                
                {isModelOpen && (
                    <AddRoomModal 
                        Close={() => setIsModelOpen(false)} 
                        propertyId={id}
                        onRoomAdded={(newRoom) => setRooms([...rooms, newRoom])}
                    />
                )}
            </div>
        </div>
    );
};

export default RoomDashboard;