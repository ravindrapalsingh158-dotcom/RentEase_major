import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BadgeIndianRupee, Calendar, CreditCard, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { api } from '../../Utils/AxiosHelper';
import { UserContext } from '../../Context/UserContext';
import { toast } from 'react-toastify';

const PayBill = () => {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const [loading, setLoading] = useState(true);
    const [roomDetails, setRoomDetails] = useState(null);
    const [amount, setAmount] = useState(0);
    const [paymentProcessing, setPaymentProcessing] = useState(false);
    const [bills, setBills] = useState([]);
    const [error, setError] = useState(null);
    const [razorpayLoaded, setRazorpayLoaded] = useState(false);

    const { id } = useParams();
    
    // Load Razorpay script once
    useEffect(() => {
        const loadRazorpay = async () => {
            try {
                await initializeRazorpay();
                setRazorpayLoaded(true);
            } catch (err) {
                console.error('Failed to load Razorpay:', err);
                setError('Payment system unavailable. Please try again later.');
            }
        };

        loadRazorpay();
    }, []);

    // Fetch room details for current tenant
    useEffect(() => {
        const fetchRoomDetails = async () => {
            try {
                setLoading(true);
                const response = await api.get('/tenant/room-details');
                if (response.data?.statusCode >= 200) {
                    setRoomDetails(response.data.data);
                    fetchBills(response.data.data);
                }
            } catch (err) {
                console.error('Error fetching room details:', err);
                setError('Unable to fetch your room details. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        if (razorpayLoaded) {
            fetchRoomDetails();
        }
    }, [razorpayLoaded]);

    const fetchBills = async (roomData) => {
        if (!roomData?.propertyId || !roomData?.roomId) {
            setError('Invalid room data');
            return;
        }

        try {
            const response = await api.get(
                `/bills/fetch-bill/${roomData.propertyId}?roomId=${roomData.roomId}`
            );
            
            if (response.data?.statusCode >= 200) {
                const billsData = response.data.data || [];
                setBills(billsData);
                
                // Calculate total amount
                if (billsData.length > 0 && Array.isArray(billsData[0]?.bills)) {
                     const totalBillAmount = response.data.data[0].bills.reduce((sum, bill) => {
                        return sum + (typeof bill.amount === 'number' ? bill.amount : 0);
                    }, 0);
                    
                    setAmount(String(totalBillAmount));
                }

                
            }
        } catch (err) {
            console.error('Error fetching bills:', err);
            setError('Unable to fetch your bills. Please try again later.');
        }
    };

    const initializeRazorpay = () => {
        return new Promise((resolve) => {
            if (window.Razorpay) {
                resolve(true);
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.async = true;
            script.onload = () => {
                if (window.Razorpay) {
                    resolve(true);
                } else {
                    resolve(false);
                }
            };
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async (e) => {
        e.preventDefault();
        
        if (!amount || amount <= 0) {
            toast.error('Please enter a valid amount greater than 0');
            return;
        }

        if (!roomDetails?.roomId) {
            toast.error('Room information missing');
            return;
        }

        try {
            setPaymentProcessing(true);

            // Create order
            const orderResponse = await api.post(
                '/bills/create-order',
                {
                    amount: Math.round(amount), // Ensure whole number
                    roomId: roomDetails.roomId
                },
                { timeout: 60000 } // 15 second timeout
            );

            console.log(orderResponse)
            if (!orderResponse.data) {
                throw new Error('Invalid order response');
            }
            const { id, currency } = orderResponse.data.order;

            const options = {
                key: "rzp_test_2icIz0F4ZW3UG1",
                amount: Math.round(amount * 100), // Convert to paise
                currency: currency || 'INR',
                name: "EasyRenting",
                description: "Room Rent Payment",
                order_id: id,
                prefill: {
                    name: user?.fullName || '',
                    email: user?.email || '',
                    contact: user?.phoneNumber || ''
                },
                notes: {
                    roomId: roomDetails.roomId
                },
                theme: {
                    color: "#2563eb"
                },
                handler: async function (response) {
                    try {
                        const paymentPayload = {
                            paymentId: response.razorpay_payment_id,
                            orderId: response.razorpay_order_id,
                            signature: response.razorpay_signature,
                            roomId: roomDetails.roomId,
                            amount: amount,
                            tenantId: user?._id 
                        };

                        console.log("Payment verification payload:", paymentPayload); // Optional debugging

                        await api.post('/bills/verify-payment', paymentPayload);

                        toast.success('Payment successful!');
                        navigate('/TenantDashboard/MyRooms');
                    } catch (error) {
                        console.error('Verification error:', error);
                        toast.error('Payment verification failed. Please contact support.');
                    }
                },
                modal: {
                    ondismiss: () => {
                        toast.info('Payment window closed');
                    }
                }
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
        } catch (error) {
            console.error('Payment error:', error);
            toast.error(error.response?.data?.message || 
                       error.message || 
                       'Payment initialization failed');
        } finally {
            setPaymentProcessing(false);
        }
    };

    // Render loading state
    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
                    <p className="text-gray-600">Loading payment information...</p>
                </div>
            </div>
        );
    }

    // Render error state
    if (error) {
        return (
            <div className="h-screen flex items-center justify-center">
                <div className="text-center">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    <p className="text-gray-600">{error}</p>
                    <button 
                        onClick={() => window.location.reload()}
                        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    // Main render
    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            {id && <h1 className="text-center text-gray-500 mb-4">Bill ID: {id}</h1>}
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Pay Room Rent</h1>
                    <p className="mt-2 text-gray-600">Secure payment powered by Razorpay</p>
                </div>

                {/* Room Details Card */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-blue-100 rounded-lg">
                            <BadgeIndianRupee className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900">Room Payment Details</h2>
                            <p className="text-gray-500">
                                {roomDetails?.room?.roomNumber 
                                    ? `Room ${roomDetails.room.roomNumber}`
                                    : 'Room Details'}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <p className="text-sm text-gray-500">Monthly Rent</p>
                            <p className="text-xl font-semibold text-gray-900">
                                {bills[0]?.bills?.find(b => b.billType === "Rent Bill") 
                                    ? `₹${bills[0].bills.find(b => b.billType === "Rent Bill").amount}` 
                                    : 'Not available'}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Property</p>
                            <p className="text-xl font-semibold text-gray-900">
                                {roomDetails?.property_id?.title || 'Not available'}
                            </p>
                        </div>
                    </div>
                    
                    {/* Bill details */}
                    {bills[0]?.bills?.length > 0 && (
                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Bill Details</h3>
                            <div className="space-y-4">
                                {bills[0].bills.map((bill, index) => (
                                    <div key={bill._id || index} className="flex justify-between items-center">
                                        <span className="text-gray-600">{bill.billType}</span>
                                        <span className="font-medium">₹{bill.amount}</span>
                                    </div>
                                ))}
                                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                                    <span className="font-medium text-gray-900">Total Amount</span>
                                    <span className="font-bold text-gray-900">₹{amount}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Payment Form */}
                <form onSubmit={handlePayment} className="bg-white rounded-xl shadow-sm p-6">
                    <div className="mb-6">
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                            Amount to Pay
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-gray-500">₹</span>
                            </div>
                            <input
                                type="number"
                                id="amount"
                                value={amount}
                                onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                                className="block w-full pl-8 pr-12 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter amount"
                                required
                                min="1"
                                disabled={paymentProcessing}
                            />
                        </div>
                        
                        {/* Due date */}
                        {bills[0]?.dueDate && (
                            <div className="mt-2 text-sm text-gray-600 flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                <span>Due by: {new Date(bills[0].dueDate).toLocaleDateString('en-IN')}</span>
                            </div>
                        )}
                    </div>

                    <div className="space-y-4 mb-6">
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <span>100% Secure Payments</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                            <CreditCard className="w-5 h-5 text-blue-500" />
                            <span>Multiple Payment Options Available</span>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={!amount || paymentProcessing || amount <= 0}
                        className={`w-full py-3 px-4 rounded-lg text-white font-medium flex items-center justify-center gap-2 ${
                            !amount || paymentProcessing || amount <= 0
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                    >
                        {paymentProcessing ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Processing...
                            </>
                        ) : (
                            <>
                                <BadgeIndianRupee className="w-5 h-5" />
                                Pay ₹{amount}
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PayBill;