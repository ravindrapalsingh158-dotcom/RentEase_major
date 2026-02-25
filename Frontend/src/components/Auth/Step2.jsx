import React, { useState } from "react";
import { toast } from "react-toastify";

const Step2 = ({ formData, setFormData, onNext, onBack }) => {
  const [username, setUsername] = useState(formData.username || "");
  const [fullName, setFullName] = useState(formData.fullName || "");

  const validateFullName = (name) => {
    const nameRegex = /^[a-zA-Z ]+$/; // Only letters and spaces allowed
    const minLength = 6; // Minimum number of letters required
    return nameRegex.test(name) && name.replace(/\s+/g, '').length >= minLength;
  };

  const isUsernameUnique = async (username) => {
    // Simulate an API call to check username uniqueness
    const existingUsernames = ["user1", "user2", "user3"]; // Example data
    return !existingUsernames.includes(username);
  };

  const handleNext = async () => {
    if (!username.trim() && !fullName.trim()) {
      toast.error("All fields are required.");
      return;
    }

    let hasError = false;

    if (!username.trim()) {
      toast.error("Username is required.");
      hasError = true;
    } else if (!(await isUsernameUnique(username))) {
      toast.error("Username is already taken. Please choose another.");
      hasError = true;
    }

    if (!fullName.trim()) {
      toast.error("Full name is required.");
      hasError = true;
    } else if (!validateFullName(fullName)) {
      toast.error("Full name must contain at least 6 letters and can only include letters and spaces.");
      hasError = true;
    }

    if (hasError) return;

    setFormData({ ...formData, username, fullName }); // Update formData
    onNext({ username, fullName }); // Pass data to the next step
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Step 2: Personal Information</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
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

export default Step2;