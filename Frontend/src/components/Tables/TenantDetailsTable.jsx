import React, { useState } from 'react';
import AssignTenantModal from '../Modals/AssignTenantModal/AssignTenantModal';
import { UserPlus, Mail, Phone, UserCheck, AlertCircle } from 'lucide-react';

const TenantDetailsTable = ({roomId, tenantId }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleModalClose = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <button
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                onClick={() => setIsModalOpen(true)}
            >
                <UserPlus className="w-4 h-4" />
                Assign Tenant
            </button>

            {tenantId ? (
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <UserCheck className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">{tenantId.fullName}</h3>
                                <p className="text-sm text-gray-500">Current Tenant</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
                        <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                            <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-sm font-medium text-gray-600">Email</p>
                                <p className="text-sm text-gray-900">{tenantId.email}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                            <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-sm font-medium text-gray-600">Phone</p>
                                <p className="text-sm text-gray-900">{tenantId.phoneNumber}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                            <svg 
                                className="w-5 h-5 text-gray-400 mt-0.5"
                                viewBox="0 0 24 24" 
                                fill="none" 
                                stroke="currentColor" 
                                strokeWidth="2"
                            >
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <path d="M22 6l-10 7L2 6" />
                            </svg>
                            <div>
                                <p className="text-sm font-medium text-gray-600">Aadhaar</p>
                                <p className="text-sm text-gray-900">{tenantId.aadharCardNumber}</p>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 text-center">
                    <div className="mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                        <AlertCircle className="w-6 h-6 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Tenant Assigned</h3>
                    <p className="text-gray-500">Click the 'Assign Tenant' button to add a tenant to this room.</p>
                </div>
            )}

            {isModalOpen && <AssignTenantModal roomId={roomId} Close={handleModalClose} />}
        </div>
    );
};

export default TenantDetailsTable;