import React, { useState } from "react";
import { toast } from "react-toastify";

const Step4 = ({ formData, setFormData, onNext, onBack }) => {
  const [aadharCardNumber, setAadharCardNumber] = useState(formData.aadharCardNumber || "");
  const [address, setAddress] = useState(formData.address || "");

  const validateAadharNumber = (number) => {
    const aadharRegex = /^\d{12}$/; // Aadhar number must be 12 digits
    return aadharRegex.test(number);
  };

  const handleNext = () => {
    if (!aadharCardNumber.trim() && !address.trim()) {
      toast.error("All fields are required.");
      return;
    }

    let hasError = false;

    if (!aadharCardNumber.trim()) {
      toast.error("Aadhar number is required.");
      hasError = true;
    } else if (!validateAadharNumber(aadharCardNumber)) {
      toast.error("Aadhar number must be a valid 12-digit number.");
      hasError = true;
    }

    if (!address.trim()) {
      toast.error("Address is required.");
      hasError = true;
    }

    if (hasError) return;

    setFormData({ ...formData, aadharCardNumber, address }); // Update formData
    onNext({ aadharCardNumber, address }); // Pass data to the next step
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Step 4: Document Details</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Aadhar Number
          </label>
          <input
            type="text"
            value={aadharCardNumber}
            onChange={(e) => setAadharCardNumber(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
      </form>

      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Step4;