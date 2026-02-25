import React, { useState } from 'react';
import { api } from '../../../Utils/AxiosHelper.js';
import { toast } from 'react-toastify';
import { X, PlusCircle, Trash2, Receipt, Calendar, DollarSign, Upload, Camera, Calculator } from 'lucide-react';


const UploadBillsModal = ({ Close, propertyId, roomId, rentAmount, tenantId}) => {
  const [bills, setBills] = useState([{ 
    propertyId,
    roomId,
    tenantId,
    billType: 'Rent Bill', 
    amount: rentAmount,
    meterReading: {
      current: '',
      previous: '',
      unitsConsumed: 0,
      ratePerUnit: ''
    },
    meterPhotos: {
      current: null,
      previous: null
    }
  }]);
  const [billDate, setBillDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const billOptions = [
    'Rent Bill',
    'Electricity Bill',
    'Water Bill',
    'Gas Bill',
    'Maintenance Bill',
    'Internet and Cable Bill',
    'Security Bill',
    'Property Tax',
    'Parking Fee',
    'Other',
  ];

  const handleAddBill = () => {
    setBills([...bills, { 
      billType: '', 
      amount: '',
      meterReading: {
        current: '',
        previous: '',
        unitsConsumed: 0,
        ratePerUnit: ''
      },
      meterPhotos: {
        current: null,
        previous: null
      }
    }]);
  };

  const requiresMeterReading = (billType) => {
    return ['Electricity Bill', 'Water Bill', 'Gas Bill'].includes(billType);
  };

  const handleBillChange = (index, field, value, subfield = null) => {
    const updatedBills = [...bills];
    if (field === 'billType') {
      updatedBills[index][field] = value;
      // Reset meter readings when changing bill type
      if (!requiresMeterReading(value)) {
        updatedBills[index].meterReading = {
          current: '',
          previous: '',
          unitsConsumed: 0,
          ratePerUnit: ''
        };
      }
    } else if (field === 'meterReading') {
      updatedBills[index].meterReading[subfield] = value;
      // Calculate units consumed
      if (subfield === 'current' || subfield === 'previous') {
        const current = subfield === 'current' ? value : updatedBills[index].meterReading.current;
        const previous = subfield === 'previous' ? value : updatedBills[index].meterReading.previous;
        if (current && previous) {
          const unitsConsumed = parseFloat(current) - parseFloat(previous);
          updatedBills[index].meterReading.unitsConsumed = unitsConsumed;
          // Calculate amount if rate is available
          if (updatedBills[index].meterReading.ratePerUnit) {
            updatedBills[index].amount = (unitsConsumed * parseFloat(updatedBills[index].meterReading.ratePerUnit)).toFixed(2);
          }
        }
      }
      if (subfield === 'ratePerUnit') {
        if (updatedBills[index].meterReading.unitsConsumed) {
          updatedBills[index].amount = (updatedBills[index].meterReading.unitsConsumed * parseFloat(value)).toFixed(2);
        }
      }
    } else if (field === 'meterPhotos') {
      updatedBills[index].meterPhotos[subfield] = value;
    } else {
      updatedBills[index][field] = value;
    }
    setBills(updatedBills);
  };    const handlePhotoUpload = async (index, type, file) => {
    if (!file) return;

    const formData = new FormData();
    formData.append('meterPhoto', file);

    try {
      const response = await api.post('/bills/upload/meter-photo', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      handleBillChange(index, 'meterPhotos', response.data.data, type);
      toast.success(`${type} meter photo uploaded successfully`);
    } catch (error) {
      console.error('Error uploading photo:', error);
      toast.error('Failed to upload photo');
    }
  };

  const handleRemoveBill = (index) => {
    if (bills.length === 1) {
      toast.warning("You can't remove all bills");
      return;
    }
    const updatedBills = bills.filter((_, i) => i !== index);
    setBills(updatedBills);
  };

  const handleSubmit = async () => {
    if (!billDate) {
      toast.error('Please select a bill date');
      return;
    }

    const invalidBills = bills.filter(bill => {
      if (!bill.billType || !bill.amount) return true;
      if (requiresMeterReading(bill.billType)) {
        const { current, previous, ratePerUnit } = bill.meterReading;
        if (!current || !previous || !ratePerUnit) return true;
      }
      return false;
    });

    if (invalidBills.length > 0) {
      toast.error('Please fill in all required details');
      return;
    }

    if (!tenantId) {
      toast.error('Please add tenant first');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await api.post(`/bills/add-bill`, {
        propertyId,
        roomId,
        billDate,
        bills,
        tenantId
      });
      toast.success('Bills uploaded successfully');
      Close();
    } catch (error) {
      console.error('Error uploading bills:', error);
      toast.error(error.response?.data?.message || 'Failed to upload bills. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-xl shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Receipt className="w-5 h-5 text-blue-600" />
            </div>
            <h1 className="text-xl font-semibold text-gray-900">Upload Bills</h1>
          </div>
          <button
            onClick={Close}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Bill Date */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">Bill Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={billDate}
                onChange={(e) => setBillDate(e.target.value)}
              />
            </div>
          </div>

          {/* Bills List */}
          <div className="space-y-4">
            {bills.map((bill, index) => (
              <div key={index} className="p-6 bg-gray-50 rounded-xl space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Bill {index + 1}</h3>
                  <button
                    onClick={() => handleRemoveBill(index)}
                    className="p-2 text-red-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Bill Type</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      value={bill.billType}
                      onChange={(e) => handleBillChange(index, 'billType', e.target.value)}
                    >
                      <option value="" disabled>Select Bill Type</option>
                      {billOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  {requiresMeterReading(bill.billType) && (
                    <>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Current Reading</label>
                            <input
                              type="number"
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              value={bill.meterReading.current}
                              onChange={(e) => handleBillChange(index, 'meterReading', e.target.value, 'current')}
                              placeholder="Current reading"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Previous Reading</label>
                            <input
                              type="number"
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              value={bill.meterReading.previous}
                              onChange={(e) => handleBillChange(index, 'meterReading', e.target.value, 'previous')}
                              placeholder="Previous reading"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Units Consumed</label>
                            <div className="relative">
                              <Calculator className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="number"
                                className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-lg"
                                value={bill.meterReading.unitsConsumed}
                                readOnly
                                placeholder="Auto-calculated"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Rate per Unit</label>
                            <div className="relative">
                              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="number"
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={bill.meterReading.ratePerUnit}
                                onChange={(e) => handleBillChange(index, 'meterReading', e.target.value, 'ratePerUnit')}
                                placeholder="Enter rate"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Current Meter Photo</label>
                            <div className="flex items-center gap-2">
                              <label className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                                <Camera className="w-4 h-4 text-gray-400" />
                                <span className="text-sm text-gray-600">Upload</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => handlePhotoUpload(index, 'current', e.target.files[0])}
                                />
                              </label>
                              {bill.meterPhotos.current && (
                                <a
                                  href={bill.meterPhotos.current}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:text-blue-700 text-sm"
                                >
                                  View Photo
                                </a>
                              )}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Previous Meter Photo</label>
                            <div className="flex items-center gap-2">
                              <label className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                                <Camera className="w-4 h-4 text-gray-400" />
                                <span className="text-sm text-gray-600">Upload</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => handlePhotoUpload(index, 'previous', e.target.files[0])}
                                />
                              </label>
                              {bill.meterPhotos.previous && (
                                <a
                                  href={bill.meterPhotos.previous}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:text-blue-700 text-sm"
                                >
                                  View Photo
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Amount</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="number"
                        className={`w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg ${
                          requiresMeterReading(bill.billType) ? 'bg-gray-100' : ''
                        } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                        placeholder="Enter amount"
                        value={bill.amount}
                        onChange={(e) => handleBillChange(index, 'amount', e.target.value)}
                        readOnly={requiresMeterReading(bill.billType)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={handleAddBill}
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              <PlusCircle className="w-4 h-4" />
              Add Another Bill
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100 bg-gray-50 rounded-b-xl">
          <button
            onClick={Close}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg transition-colors
              ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Uploading...
              </>
            ) : (
              <>
                <Receipt className="w-4 h-4" />
                Upload Bills
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadBillsModal;