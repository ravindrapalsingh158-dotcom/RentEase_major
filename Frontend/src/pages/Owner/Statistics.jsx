import React from 'react';
import { FaHome, FaUsers, FaBed, FaExclamationCircle, FaMoneyBillWave, FaPlusCircle, FaChartLine, FaArrowUp, FaArrowDown } from 'react-icons/fa';

const StatCard = ({ icon: Icon, title, value, change, color, percentageChange }) => (
    <div className={`bg-white shadow-lg rounded-2xl p-6 border-l-4 ${color} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
        <div className="flex justify-between items-start">
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-lg ${color.replace('border-', 'bg-').replace('500', '100')}`}>
                        <Icon className={`${color.replace('border-', 'text-')} text-2xl`} />
                    </div>
                    <h2 className="text-lg font-semibold text-gray-700">{title}</h2>
                </div>
                <div>
                    <p className="text-3xl font-bold text-gray-800">{value}</p>
                    {percentageChange && (
                        <div className="flex items-center mt-2 text-sm">
                            {percentageChange > 0 ? (
                                <FaArrowUp className="text-green-500 mr-1" />
                            ) : (
                                <FaArrowDown className="text-red-500 mr-1" />
                            )}
                            <span className={percentageChange > 0 ? "text-green-500" : "text-red-500"}>
                                {Math.abs(percentageChange)}% from last month
                            </span>
                        </div>
                    )}
                </div>
            </div>
            {change && (
                <div className={`px-3 py-1 rounded-full text-sm ${
                    change === 'increase' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}>
                    {change === 'increase' ? '+2.5%' : '-1.5%'}
                </div>
            )}
        </div>
    </div>
);

const Statistics = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto mb-10">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800 mb-2">Statistics Overview</h1>
                        <p className="text-gray-600">Track your property metrics and performance</p>
                    </div>
                    <div className="flex items-center space-x-2 text-blue-600">
                        <FaChartLine className="text-2xl" />
                        <span className="text-sm font-medium">Last updated: Today</span>
                    </div>
                </div>

                {/* Stats Summary Bar */}
                <div className="bg-white p-4 rounded-xl shadow-sm mb-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                            <p className="text-sm text-gray-500">Total Revenue</p>
                            <p className="text-2xl font-bold text-gray-800">₹52,000</p>
                            <p className="text-xs text-green-500">↑ 12% vs last month</p>
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-gray-500">Active Properties</p>
                            <p className="text-2xl font-bold text-gray-800">15</p>
                            <p className="text-xs text-green-500">↑ 8% vs last month</p>
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-gray-500">Occupancy Rate</p>
                            <p className="text-2xl font-bold text-gray-800">85%</p>
                            <p className="text-xs text-green-500">↑ 5% vs last month</p>
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-gray-500">New Tenants</p>
                            <p className="text-2xl font-bold text-gray-800">8</p>
                            <p className="text-xs text-red-500">↓ 2% vs last month</p>
                        </div>
                    </div>
                </div>

                {/* Main Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <StatCard
                        icon={FaHome}
                        title="Total Properties"
                        value="10"
                        color="border-blue-500"
                        percentageChange={8}
                    />
                    <StatCard
                        icon={FaUsers}
                        title="Active Users"
                        value="45"
                        color="border-green-500"
                        percentageChange={12}
                    />
                    <StatCard
                        icon={FaBed}
                        title="Rooms Booked"
                        value="30"
                        color="border-yellow-500"
                        percentageChange={-3}
                    />
                    <StatCard
                        icon={FaExclamationCircle}
                        title="Pending Requests"
                        value="7"
                        color="border-red-500"
                        percentageChange={15}
                    />
                    <StatCard
                        icon={FaMoneyBillWave}
                        title="Monthly Revenue"
                        value="₹12,000"
                        color="border-purple-500"
                        percentageChange={22}
                    />
                    <StatCard
                        icon={FaPlusCircle}
                        title="New Listings"
                        value="30"
                        color="border-indigo-500"
                        percentageChange={5}
                    />
                </div>

                {/* Quick Stats Footer */}
                <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Insights</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex items-center space-x-4">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <div>
                                <p className="text-sm text-gray-600">Most Active Property</p>
                                <p className="font-medium text-gray-800">Green Valley Apartments</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <div>
                                <p className="text-sm text-gray-600">Best Performing Month</p>
                                <p className="font-medium text-gray-800">April 2025</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <div>
                                <p className="text-sm text-gray-600">Average Occupancy</p>
                                <p className="font-medium text-gray-800">85% (↑5%)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Statistics;