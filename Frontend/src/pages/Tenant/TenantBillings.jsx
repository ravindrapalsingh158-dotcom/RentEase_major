import React, { useState, useEffect } from 'react';
import { Receipt, AlertCircle, Loader2 } from 'lucide-react';
import BillingDetailsTableForOwner from '../../components/Tables/BillingDetailsTableForOwner.jsx';
import { api } from '../../Utils/AxiosHelper.js';

const TenantBillings = () => {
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
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-indigo-100 rounded-lg">
                            <Receipt className="w-6 h-6 text-indigo-600" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900">Billing History</h1>
                    </div>
                    <p className="text-gray-600">Track and manage your monthly bills</p>
                </div>

                {/* Bills Section */}
                <div className="space-y-6">
                    <BillingDetailsTableForOwner bills={bills} />
                </div>
            </div>
        </div>
    );
};

export default TenantBillings;