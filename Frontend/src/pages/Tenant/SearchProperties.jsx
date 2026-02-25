import React, { useState } from 'react';
import { Search, MapPin, Home, DollarSign, Filter, X } from 'lucide-react';
import AllPropCardContainer from '../../components/Cards/AllPropertiescards/AllPropCardContainer';

const SearchProperties = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        priceRange: 'all',
        propertyType: 'all',
        location: 'all'
    });

    const handleSearch = (e) => {
        e.preventDefault();
        // Implement search logic here
    };

    const handleFilterChange = (filterType, value) => {
        setFilters(prev => ({
            ...prev,
            [filterType]: value
        }));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
                {/* Search Header */}
                
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-800 mb-1">Find Your Perfect Home</h1>
                    <p className="text-gray-600">Discover properties that match your needs</p>
                </div>

                {/* Search Bar and Filters */}
                <div className="relative">
                    <form
                        onSubmit={handleSearch}
                        className="flex flex-row gap-2 items-center bg-white rounded-2xl shadow-lg px-2 py-2 border border-gray-100"
                    >
                        {/* Main Search Input with Icon and Filters Button inside */}
                        <div className="relative flex-1 flex items-center">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500 w-5 h-5" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by location, property name, or keyword..."
                                className="w-full pl-10 pr-3 py-2 bg-transparent rounded-xl text-gray-800 text-base focus:outline-none focus:ring-2 focus:ring-blue-200 border-none"
                                autoFocus
                            />
                            <button
                                type="button"
                                onClick={() => setShowFilters(!showFilters)}
                                className="ml-2 flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 hover:bg-blue-50 text-blue-600 font-semibold border border-blue-100 shadow-sm transition-all duration-200 whitespace-nowrap"
                                tabIndex={-1}
                            >
                                <Filter className="w-5 h-5" />
                                <span className="hidden xs:inline">Filters</span>
                            </button>
                        </div>
                    </form>

                    {/* Filters Panel */}
                    {showFilters && (
                        <div className="absolute left-0 right-0 mt-4 p-6 bg-white rounded-2xl shadow-2xl z-20 border border-gray-100 animate-slideDown">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
                                <button
                                    onClick={() => setShowFilters(false)}
                                    className="text-gray-500 hover:text-gray-700"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Price Range Filter */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                        <DollarSign className="w-4 h-4" />
                                        Price Range
                                    </label>
                                    <select
                                        value={filters.priceRange}
                                        onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                                        className="w-full p-2 rounded-lg border border-gray-200 focus:border-blue-500 outline-none"
                                    >
                                        <option value="all">All Prices</option>
                                        <option value="0-5000">₹0 - ₹5,000</option>
                                        <option value="5000-10000">₹5,000 - ₹10,000</option>
                                        <option value="10000-15000">₹10,000 - ₹15,000</option>
                                        <option value="15000+">₹15,000+</option>
                                    </select>
                                </div>

                                {/* Property Type Filter */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                        <Home className="w-4 h-4" />
                                        Property Type
                                    </label>
                                    <select
                                        value={filters.propertyType}
                                        onChange={(e) => handleFilterChange('propertyType', e.target.value)}
                                        className="w-full p-2 rounded-lg border border-gray-200 focus:border-blue-500 outline-none"
                                    >
                                        <option value="all">All Types</option>
                                        <option value="apartment">Apartment</option>
                                        <option value="house">House</option>
                                        <option value="room">Room</option>
                                        <option value="hostel">Hostel</option>
                                    </select>
                                </div>

                                {/* Location Filter */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                        <MapPin className="w-4 h-4" />
                                        Location
                                    </label>
                                    <select
                                        value={filters.location}
                                        onChange={(e) => handleFilterChange('location', e.target.value)}
                                        className="w-full p-2 rounded-lg border border-gray-200 focus:border-blue-500 outline-none"
                                    >
                                        <option value="all">All Locations</option>
                                        <option value="north">North Delhi</option>
                                        <option value="south">South Delhi</option>
                                        <option value="east">East Delhi</option>
                                        <option value="west">West Delhi</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Active Filters */}
                <div className="flex flex-wrap gap-2">
                    {Object.entries(filters).map(([key, value]) => 
                        value !== 'all' && (
                            <div
                                key={key}
                                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-1"
                            >
                                <span>{value}</span>
                                <button
                                    onClick={() => handleFilterChange(key, 'all')}
                                    className="hover:text-blue-900"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        )
                    )}
                </div>

                {/* Properties Grid */}
                <div className="mt-8">
                    <AllPropCardContainer />
                </div>
            </div>
        </div>
    );
};

export default SearchProperties;