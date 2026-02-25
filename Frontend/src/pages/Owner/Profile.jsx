import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../../Context/UserContext.jsx';
import { api } from '../../Utils/AxiosHelper.js';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    aadharCardNumber: '',
    address: '',
    role: ''
  });

  // Fetch user on mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get('/users/get-current-user');
        if (res.status === 200) {
          const data = res.data?.data || res.data;
        //   console.log(res)
          setUser(data);
          setFormData(data);
        }
      } catch (err) {
        toast.error("Failed to load user");
      }
    };

    fetchUser();
  }, [setUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const res = await api.put('/users/update-account-details', formData);
      if (res.status === 200) {
        setUser(res.data?.data || formData);
        setIsEditing(false);
        toast.success("Profile updated");
      }
    } catch (err) {
      toast.error("Failed to update profile");
    }
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  const handleLogout = async () => {
    try {
      await api.post('/users/logout');
      setUser(null);
      localStorage.removeItem('authToken');
      navigate('/');
      toast.success("Logged out");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-6 shadow rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Profile</h2>
        {isEditing ? (
          <div className="space-x-2">
            <button onClick={handleSave} className="bg-green-500 text-white px-3 py-1 rounded">Save</button>
            <button onClick={handleCancel} className="bg-gray-500 text-white px-3 py-1 rounded">Cancel</button>
          </div>
        ) : (
          <div className="space-x-2">
            <button onClick={() => setIsEditing(true)} className="bg-blue-500 text-white px-3 py-1 rounded">Edit</button>
            <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <Field label="Full Name" name="fullName" value={formData.fullName} isEditing={isEditing} onChange={handleChange} />
        <Field label="Email" name="email" value={formData.email} isEditing={isEditing} onChange={handleChange} />
        <Field label="Phone Number" name="phoneNumber" value={formData.phoneNumber} isEditing={isEditing} onChange={handleChange} />
        <Field label="Aadhar Number" name="aadharCardNumber" value={formData.aadharCardNumber} isEditing={isEditing} onChange={handleChange} />
        <Field label="Address" name="address" value={formData.address} isEditing={isEditing} onChange={handleChange} textarea />
        <Field label="Role" name="role" value={formData.role} isEditing={false} />
      </div>
    </div>
  );
};

// Reusable Field Component
const Field = ({ label, name, value, isEditing, onChange, textarea }) => (
  <div>
    <label className="text-sm font-medium text-gray-600">{label}</label>
    {isEditing ? (
      textarea ? (
        <textarea
          name={name}
          value={value || ''}
          onChange={onChange}
          rows={3}
          className="w-full mt-1 p-2 border rounded"
        />
      ) : (
        <input
          type="text"
          name={name}
          value={value || ''}
          onChange={onChange}
          className="w-full mt-1 p-2 border rounded"
        />
      )
    ) : (
      <p className="mt-1 p-2 bg-gray-100 rounded">{value || '-'}</p>
    )}
  </div>
);

export default Profile;
