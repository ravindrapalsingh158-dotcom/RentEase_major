import { ChevronDown, ChevronUp, Users, Home, DollarSign, MessageSquare, FileText, Activity } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import TenantDetailsTable from '../../Tables/TenantDetailsTable';
import BillingDetailsTableForOwner from '../../Tables/BillingDetailsTableForOwner.jsx';
import UploadBillsModal from '../../Modals/UploadBillsModal/UploadBillsModal';
import { api } from '../../../Utils/AxiosHelper.js';

const RCard = ({ 
  roomId,
  propertyId,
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
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isBillModalOpen, setIsBillModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Tenant Details');
  const [bills, setBills] = useState([]);

  const furnitureStatus = String(isFurnitured) ? "Yes" : "No"
  const bathroomStatus = String(hasAttachedBath) ? "Yes" : "No"
  

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const response = await api.get(`/bills/fetch-bill/${propertyId}?roomId=${roomId}`);
        if (response.data.statusCode >= 200) {
          setBills(response.data.data);
        }
      } catch (error) {
        console.error(error);
        setBills([]);
      }
    };

    fetchBills();
  }, [propertyId, roomId]);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'occupied':
        return 'bg-green-100 text-green-800';
      case 'vacant':
        return 'bg-yellow-100 text-yellow-800';
      case 'maintenance':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const tabs = [
    { id: 'Tenant Details', icon: <Users className="w-4 h-4" /> },
    { id: 'Billing Details', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'Documents', icon: <FileText className="w-4 h-4" /> },
    { id: 'Messages', icon: <MessageSquare className="w-4 h-4" /> },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Tenant Details':
        return <TenantDetailsTable roomId={roomId} tenantId={tenantId} />;

      case 'Billing Details':
        return (
          <div className="space-y-6">
            <button 
              onClick={() => setIsBillModalOpen(true)}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <DollarSign className="w-4 h-4" />
              Upload Bill
            </button>

            <div className="bg-white rounded-lg shadow-sm border border-gray-100">
              <BillingDetailsTableForOwner bills={bills} />
            </div>
          </div>
        );
      
      case 'Messages':
        return (
          <div className="space-y-6 ">
            <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              <MessageSquare className="w-4 h-4" />
              Send Message
            </button>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 overflow-visible">
              {messages && messages.length > 0 ? (
                <div className="space-y-4">
                  {messages.map((msg, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-gray-700">{msg}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No messages from tenant.</p>
              )}
            </div>
          </div>
        );
      
      case 'Documents':
        return (
          <div className="space-y-6">
            <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              <FileText className="w-4 h-4" />
              Upload Documents
            </button>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 overflow-visible">
              {documents && documents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {documents.map((doc, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
                      <span className="text-gray-700">{doc.name}</span>
                      <a 
                        href={doc.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 underline"
                      >
                        View
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No documents uploaded.</p>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-x-hidden mb-4">
      {/* Room Header */}
      <div 
        className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-center">
          <div className="flex items-center gap-3">
            <Home className="w-5 h-5 text-gray-400" />
            <span className="text-lg font-semibold text-gray-900">Room {roomNumber}</span>
          </div>
          
          <div className="text-gray-600">{tenantType}</div>
          
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-gray-400" />
            <span className="font-medium">₹{rentAmount}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />
            <span>{maxOccupancy}</span>
          </div>
          
          <div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(roomStatus)}`}>
              {roomStatus}
            </span>
          </div>
          
          <div className="flex justify-end">
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-gray-200">
          {/* Room Details */}
          <div className="p-6 bg-white">
            <div className="w-full grid grid-rows-2-2 gap-4 text-sm text-gray-600">
              <span>• Type: {roomType}</span>
              <span>• Floor: {floor}</span>
              <span>• Furnished: {furnitureStatus}</span> 
              <span>• Attached Bath: {bathroomStatus}</span>
            </div>
            {description && (
              <p className="mt-3 text-gray-600">{description}</p>
            )}
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-200">
            <div className="flex overflow-x-auto ">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.icon}
                  {tab.id}
                </button>
              ))}
            </div>

            <div className="p-6 overflow-visible">
              {renderTabContent()}
            </div>
          </div>
        </div>
      )}

      {isBillModalOpen && (
        <UploadBillsModal 
          propertyId={propertyId} 
          roomId={roomId}  
          rentAmount={rentAmount} 
          tenantId={tenantId} 
          Close={() => setIsBillModalOpen(false)}
        />
      )}
    </div>
  );
};

export default RCard;