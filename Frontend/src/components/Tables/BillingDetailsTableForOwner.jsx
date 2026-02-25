import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Gauge, Camera, IndianRupee, Trash2, Edit } from 'lucide-react';
import { toast } from 'react-toastify';
import DeleteBillModal from '../Modals/DeleteBillModal/DeleteBillModal';

const BillingDetailsTableForOwner = ({ bills }) => {
  const [expandedBill, setExpandedBill] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);


  const requiresMeterReading = (billType) => {
    return ['Electricity Bill', 'Water Bill', 'Gas Bill'].includes(billType);
  };

  if (!bills || bills.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="text-gray-400 mb-2">
          <IndianRupee className="w-12 h-12" />
        </div>
        <p className="text-gray-500 text-lg">No billing data available</p>
      </div>
    );
  }

  const handleViewPhoto = (url) => {
    if (!url) {
      toast.error('No photo available');
      return;
    }
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-4">
      {bills.map((bill) => (
        <div
          key={bill._id}
          className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <div
            className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => setExpandedBill(expandedBill === bill._id ? null : bill._id)}
          >
            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              
                <div>
                  <p className="text-lg font-medium text-gray-900">
                    {new Date(bill.billDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                  <p className="text-sm text-gray-500">
                    {bill.bills.length} {bill.bills.length === 1 ? 'bill' : 'bills'}
                  </p>
                </div>  
              
                <div className="absolute top-0 right-5 flex gap-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      // handleEdit();
                    }}
                    className="p-2 bg-white/90 hover:bg-white rounded-full text-blue-600 hover:text-blue-700 transition-colors"
                    title="Edit property"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
        
                  <button 
                    onClick={() => 
                      setIsDeleteModalOpen(true)
                    }
                     disabled={isDeleting}
                     className={`p-2 bg-white/90 hover:bg-red-200 rounded-full `}
                    title="Delete Bill"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

              
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-end">
                  <p className="text-sm text-gray-500">Total Amount</p>
                  <p className="text-lg font-semibold text-gray-900">
                    ₹{bill.bills.reduce((sum, b) => sum + parseFloat(b.amount), 0).toFixed(2)}
                  </p>
                </div>
                {expandedBill === bill._id ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </div>
            </div>
          </div>

          {expandedBill === bill._id && (
            <div className="border-t border-gray-100">
              <div className="divide-y divide-gray-100">
                {bill.bills.map((subBill, index) => (
                  <div key={index} className="p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          requiresMeterReading(subBill.billType) 
                            ? 'bg-blue-100' 
                            : 'bg-gray-100'
                        }`}>
                          <Gauge className={`w-5 h-5 ${
                            requiresMeterReading(subBill.billType)
                              ? 'text-blue-600'
                              : 'text-gray-600'
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{subBill.billType}</p>
                          <p className="text-sm text-gray-500">Amount: ₹{parseFloat(subBill.amount).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>

                    {requiresMeterReading(subBill.billType) && subBill.meterReading && (
                      <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                          <div className="flex flex-col">
                            <span className="text-sm text-gray-500">Current Reading</span>
                            <span className="font-medium text-gray-900">{subBill.meterReading.current}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm text-gray-500">Previous Reading</span>
                            <span className="font-medium text-gray-900">{subBill.meterReading.previous}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm text-gray-500">Units Consumed</span>
                            <span className="font-medium text-gray-900">{subBill.meterReading.unitsConsumed}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm text-gray-500">Rate per Unit</span>
                            <span className="font-medium text-gray-900">₹{subBill.meterReading.ratePerUnit}</span>
                          </div>
                        </div>

                        {(subBill.meterPhotos?.current || subBill.meterPhotos?.previous) && (
                          <div className="flex flex-wrap gap-4 pt-4">
                            {subBill.meterPhotos.current && (
                              <button
                                onClick={() => handleViewPhoto(subBill.meterPhotos.current.url)}
                                className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                              >
                                <Camera className="w-4 h-4" />
                                View Current Meter Photo
                              </button>
                            )}
                            {subBill.meterPhotos.previous && (
                              <button
                                onClick={() => handleViewPhoto(subBill.meterPhotos.previous.url)}
                                className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                              >
                                <Camera className="w-4 h-4" />
                                View Previous Meter Photo
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {isDeleteModalOpen && <DeleteBillModal onClose={()=> setIsDeleteModalOpen(false)} id={bill._id} /> }
            </div>
          )}
        </div>
      ))}

    </div>
  );
};

export default BillingDetailsTableForOwner;