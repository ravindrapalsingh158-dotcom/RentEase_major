import React, { useState } from 'react';
import { Home, BarChart2, Users, FileText, ShieldCheck, CalendarCheck, ArrowDown, Play, CheckCircle, Upload, DollarSign, Settings, Bell, Search, Heart, MessageCircle, Calendar, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('owners');

    const ownerSteps = [
        {
            step: 1,
            title: "Owner Dashboard",
            description: "Options like - Manage Properties, Billings and Statistics.",
            icon: <Upload className="w-6 h-6" />,
                features: ["Ease property management", "Smart bill management"],
                image: 'https://res.cloudinary.com/djthmz1x2/image/upload/v1751126466/Screenshot_2025-06-28-21-24-37-65_40deb401b9ffe8e1df2f1cc5ba480b12_lghpqe.jpg'
        },
        {
            step: 2,
            title: "Add Your Property",
            description: "Upload photos, add details, set rent price and amenities. Our smart form makes it easy to create compelling listings.",
            icon: <Upload className="w-6 h-6" />,
                features: ["Photo upload with auto-optimization", "Smart pricing suggestions", "Amenity checklist", "Location mapping"],
                image: 'https://res.cloudinary.com/djthmz1x2/image/upload/v1751126466/Screenshot_2025-06-28-21-25-05-25_40deb401b9ffe8e1df2f1cc5ba480b12_ozy0as.jpg'
        },
        {
            step: 3,
            title: "Your property is listed now",
            description: "This property details card will be visible to everyone",
            icon: <Users className="w-6 h-6" />,
            features: ["Application screening", "Background check integration", "In-app messaging", "Document verification"],
            image: 'https://res.cloudinary.com/djthmz1x2/image/upload/v1751126467/Screenshot_2025-06-28-21-26-20-71_40deb401b9ffe8e1df2f1cc5ba480b12_wij01w.jpg'
        },
        {
            step: 4,
            title: "Click on the 'Manage' button",
            description: "To add room details you have to click on manage button",
            icon: <DollarSign className="w-6 h-6" />,
            features: ["Automated rent collection", "Financial reporting", "Expense tracking", "Tax document generation"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751127336/manage_button_i3xz3p.jpg"
        },
        {
            step: 4,
            title: "Room Dashboard",
            description: "Click on add new room button to add your rooms to respective property",
            icon: <Settings className="w-6 h-6" />,
            features: ["User friendly UI"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751128433/click_on_add_new_room_ckdkfh.jpg"
            
        },
        {
            step: 5,
            title: "Add new room",
            description: "This is a multi step form which allows users to add full details of rooms in easier way.",
            icon: <Settings className="w-6 h-6" />,
            features: ["Multi steps form", "Easier to fill details"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751128639/add_new_room_step_1_i3ujfn.jpg"
            
        },
        {
            step: 6,
            title: "Manage multiple rooms easily.",
            description: "Our room dashboard allows user to manage and add multiple rooms at same page.",
            icon: <Settings className="w-6 h-6" />,
            features: ["Expandable", "Easier to handle"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751129081/multiple_rooms_hennom.jpg"
            
        },
        {
            step: 7,
            title: "Expand room card to see more options",
            description: "Our room card contains diffrent options. You will see the details you added while adding new room. Any user can see this room and this details.",
            icon: <Settings className="w-6 h-6" />,
            features: ["User friendly"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751130315/expand_room_ilyge1.jpg"
            
        },
        {
            step: 8,
            title: "Assign Tenant Option",
            description: "Click on this button to add your tenant into the room. The Assign Tenant option of our platform helps room owners to search and assign new tenant.",
            icon: <Settings className="w-6 h-6" />,
            features: ["Add tenant button"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751130314/assign_tenant_button_eqh6s0.jpg"
            
        },
         {
            step: 9,
            title: "Search Tenant",
            description: "By clicking on 'Assign Tenant' button you will see a pop-up of search box. You can search tenants on the basis of their username, gmail or phone number. When you click on 'Add' button, the room invitation will be sent to tenant in form of request.",
            icon: <Settings className="w-6 h-6" />,
            features: ["Easy Search", "Search by username", "Search by gmail", "Search by phone number"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751130315/search_tenant_ijjxwg.jpg"
            
        },
         {
            step: 10,
            title: "Your Tenant is finally in your room now",
            description: "See Details of tenants anytime and from anywhere.",
            icon: <Settings className="w-6 h-6" />,
            features: ["Easy handeling"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751132669/your_tenant_added_successfully_lfgqmp.jpg"
            
        },
         {
            step: 11,
            title: "Billing Details Section",
            description: "Add and see history of every bills under this section.",
            icon: <Settings className="w-6 h-6" />,
            features: ["Anytime and anywhere"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751132668/billing_details_section_pgwcvt.jpg"
            
        },
         {
            step: 12,
            title: "Upload New Bill",
            description: "By clicking on 'Upload Bill', you will see a pop-up of bill form. You can select date. The 'Bill 1' will be generated by default according to the details you added for your room. ",
            icon: <Settings className="w-6 h-6" />,
            features: ["Upload bill to tenant"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751132671/upload_bill_with_1_bill_and_date_lu4zof.jpg"
            
        },
         {
            step: 13,
            title: "Select Bill Type",
            description: "The 'Add Another Bill' option will allow you to select any of the option from this options, you can add multiple types of bills.",
            icon: <Settings className="w-6 h-6" />,
            features: ["Upload bill to tenant"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751132668/types_of_bills_rdtpd1.jpg"
            
        },
         {
            step: 14,
            title: "Add Electricity Bill",
            description: "To add bills like electricity, water, etc which include meter readings, you will get options to add that readings and also you can upload meter images also for transparancy between owner and tenant.",
            icon: <Settings className="w-6 h-6" />,
            features: ["Electricity Bill", "Can add meter readings", "Upload meter images", "Calculation is automated", "No need to calculate"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751132668/bill_2_Electricity_bill_ppgdpi.jpg"
            
        },{
            step: 15,
            title: "Bill Uploaded Successfully",
            description: "The 'Add Another Bill' option will allow you to select any of the option from this options, you can add multiple types of bills. There are some other features also, you should finally start using our platform now.",
            icon: <Settings className="w-6 h-6" />,
            features: ["Upload bill to tenant"],
            image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751134041/Bill_Uploaded_Successfully_gy9wrz.jpg"
            
        },
        
    ];

    const tenantSteps = [
        {
            step: 1,
            title: "Tenant Dashboard",
            description: "Your dashboard will consist of multiple options.",
            icon: <Search className="w-6 h-6" />,
            features: ["Online rent payments", "Maintenance requests", "Lease document access", "Payment history"]
            ,image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751139495/Tenant_Dashboard_cjtjbr.jpg"
        },
        {
            step: 2,
            title: "Search & Discover",
            description: "Find your perfect home with advanced filters, virtual tours, and detailed property information.",
            icon: <Search className="w-6 h-6" />,
            features: ["Advanced search filters", "Virtual property tours"]
            ,image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751139485/Search_Property_Dashboard_jlm8q9.jpg"
        },
        {
            step: 3,
            title: "See property details",
            description: "You can see details of property, by clicking on 'view' button you will able to see room details of that particular property.",
            icon: <MessageCircle className="w-6 h-6" />,
            features: ["Property details"]
            ,image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751139490/Properties_in_form_of_cards_htxr83.jpg"
        },
        {
            step: 4,
            title: "Check how many rooms are there in property",
            description: "Get detailed prooperty details.",
            icon: <MessageCircle className="w-6 h-6" />,
            features: ["Room details", "Amenities"]
            ,image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751139486/Inside_each_property_ywuany.jpg"
        },
        {
            step: 5,
            title: "Room details",
            description: "Get detailed room details.",
            icon: <MessageCircle className="w-6 h-6" />,
            features: ["Room details"]
            ,image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751139486/Room_Details_ftdsio.jpg"
        },
        {
            step: 6,
            title: "Secure Your Home",
            description: "'Get Phone Number' button will give you every details of the room and room owner. Contact the room owner either by message or phone number and schedule the visit. After final decision, ask owner to send invite request to their room.",
            icon: <CheckCircle className="w-6 h-6" />,
            features: ["Talk for room", "Get invite request"]
            ,image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751139484/Get_Phone_numbers_and_Other_details_bu76qc.jpg"
        },
        {
            step: 7,
            title: "Accept or Reject Room Invite Requests",
            description: "These are the requests that are sent by the owners to invite you in their room.",
            icon: <Calendar className="w-6 h-6" />,
            features: ["Invite requests"]
            ,image: ""
        },
        {
            step: 8,
            title: "My Rooms",
            description: "Congrats! You are now into your new house.",
            icon: <Calendar className="w-6 h-6" />,
            features: ["Manage multiple rooms"]
            ,image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751139493/Tenant_-_My_rooms_dashboard_mrwqqz.jpg"
        },
        {
            step: 9,
            title: "Options Inside Your Room",
            description: "See yours bills, alert notification, raise maintainance requests, etc.",
            icon: <Calendar className="w-6 h-6" />,
            features: ["Multiple options"]
            ,image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751139485/Inside_Each_Room_m8b70m.jpg"
        },
        {
            step: 10,
            title: "Expand Billing History Card",
            description: "See yours bills under this card.",
            icon: <Calendar className="w-6 h-6" />,
            features: ["Bills", "Transparancy"]
            ,image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751139483/billing_history_kvkyl4.jpg"
        },
        {
            step: 11,
            title: "Expand Particular Bill",
            description: "By expanding a bill by clicking down arrow button, you will able to see much more details of you bill and a option to pay bills.",
            icon: <Calendar className="w-6 h-6" />,
            features: ["Bills", "Transparancy"]
            ,image: "https://res.cloudinary.com/djthmz1x2/image/upload/v1751139495/transparent_bills_pay_option_b68sip.jpg"
        },
        {
            step: 12,
            title: "Pay Bill",
            description: "Pay bill using razorpay, a secure and trusted payment gateway option for online payments",
            icon: <Calendar className="w-6 h-6" />,
            features: ["Pay", "Secure", "Trusted"]
            ,image: ""
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-gray-200 via-white to-blue-50 relative overflow-hidden">
                {/* Geometric Grid Background */}
                <div className="absolute inset-0 opacity-50">
                    <div className="absolute inset-0 animate-pulse" style={{
                        backgroundImage: `
                            linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 2px),
                            linear-gradient(180deg, rgba(59,130,246,0.1) 1px, transparent 2px)
                        `,
                        backgroundSize: '60px 60px'
                    }}></div>
                    {/* <div className="absolute top-20 left-20 w-32 h-32 border-2 border-blue-200 rotate-45 animate-spin-slow"></div> */}
                    {/* <div className="absolute bottom-32 right-32 w-24 h-24 border border-purple-200 rotate-12"></div> */}
                </div>
                
                <div className="max-w-6xl mx-auto text-center relative z-10">
                    <div className="mb-8">
                        <span className="inline-block px-4 py-2 bg-gray-100 text-red-600 rounded-full text-xs sm:text-sm font-medium mb-6">
                            🏠 Welcome to the Future of Renting
                        </span>
                        <h1 className="text-5xl sm:text-4xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                            Considering<br />
                            <span className="bg-gradient-to-r from-blue-500 to-blue-800 bg-clip-text text-transparent">
                                Renting Your Room?
                            </span>
                        </h1>
                        <p className="text-md sm:text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                            List your property on your terms — no agents, no middlemen.
                            Or search for homes and manage everything easily.
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <button 
                            onClick={() => setActiveTab('owners')}
                            className={`px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                                activeTab === 'owners' 
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                                    : 'bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50'
                            }`}
                        >
                            I'm a Property Owner
                        </button>
                        <button 
                            onClick={() => setActiveTab('tenants')}
                            className={`px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                                activeTab === 'tenants' 
                                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-200' 
                                    : 'bg-white text-purple-600 border-2 border-purple-600 hover:bg-purple-50'
                            }`}
                        >
                            I'm Looking for a Home
                        </button>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="animate-bounce">
                        <ArrowDown className="w-6 h-6 text-gray-400 mx-auto" />
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    {/* Tab Headers */}
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">How It Works</h2>
                        <p className="text-xl text-gray-600 mb-8">Simple steps to get started on EasyRenting</p>
                        
                        <div className="flex justify-center mb-8">
                            <div className="bg-white p-2 rounded-xl shadow-lg">
                                <button 
                                    onClick={() => setActiveTab('owners')}
                                    className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                                        activeTab === 'owners' 
                                            ? 'bg-blue-500 text-white shadow-md' 
                                            : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                                >
                                    For Property Owners
                                </button>
                                <button 
                                    onClick={() => setActiveTab('tenants')}
                                    className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                                        activeTab === 'tenants' 
                                            ? 'bg-purple-500 text-white shadow-md' 
                                            : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                                >
                                    For Tenants
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Steps Content */}
                    <div className="space-y-32 ">
                        {(activeTab === 'owners' ? ownerSteps : tenantSteps).map((step, index) => (
                            <div 
                                key={step.step}
                                className={`flex flex-col ${
                                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                                } items-center gap-12`}
                            >
                                {/* Content */}
                                <div className="flex-1 space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className={`px-3 py-1 rounded-sm text-sm font-semibold ${
                                            activeTab === 'owners' ? 'bg-slate-200 text-blue-600' : 'bg-purple-100 text-purple-600'
                                        }`}>
                                            Step {step.step}
                                        </div>
                                        {/* <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                            activeTab === 'owners' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
                                        }`}>
                                            {step.icon}
                                        </div> */}
                                    </div>
                                    
                                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                                        {step.title}
                                    </h3>
                                    
                                    <p className="text-lg text-gray-600 leading-relaxed">
                                        {step.description}
                                    </p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {step.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <CheckCircle className={`w-5 h-5 ${
                                                    activeTab === 'owners' ? 'text-blue-500' : 'text-purple-500'
                                                }`} />
                                                <span className="text-gray-700">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* <button className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                                        activeTab === 'owners' 
                                            ? 'bg-blue-600 text-white hover:bg-blue-700' 
                                            : 'bg-purple-600 text-white hover:bg-purple-700'
                                    }`}>
                                        <Play className="w-4 h-4" />
                                        Watch Demo Video
                                    </button> */}
                                </div>

                                {/* Image or Screenshot */}
                                <div className="flex-1 max-w-lg w-full">
                                    <div className="relative rounded-2xl overflow-hidden bg flex items-center justify-center w-full h-68 sm:h-80 md:h-96 lg:h-[480px] xl:h-[540px]">
                                        {/* If step.image exists, show <img>, else fallback */}
                                        {step.image ? (
                                            <img
                                                src={step.image}
                                                alt={step.title + ' screenshot'}
                                                className="object-contain w-full h-full"
                                                loading="lazy"
                                                // style={{ background: '#111' }}
                                            />
                                        ) : (
                                            <div className={`w-full h-full flex items-center justify-center ${
                                                activeTab === 'owners' ? 'bg-gradient-to-br from-blue-50 to-blue-100' : 'bg-gradient-to-br from-purple-50 to-purple-100'
                                            }`}>
                                                <div className="text-center space-y-4">
                                                    <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
                                                        activeTab === 'owners' ? 'bg-blue-200 text-blue-600' : 'bg-purple-200 text-purple-600'
                                                    }`}>
                                                        {step.icon}
                                                    </div>
                                                    <p className="text-gray-700 font-medium">UI Screenshot</p>
                                                    <p className="text-sm text-gray-500 px-4">
                                                        Step {step.step} interface preview
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Overview */}
            {/* <section className="py-20 px-4 bg-white">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose EasyRenting?</h2>
                    <p className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto">
                        Our comprehensive platform brings together everything you need for seamless property management and rental experiences.
                    </p>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl">
                            <ShieldCheck className="text-blue-600 mb-4 mx-auto" size={48} />
                            <h3 className="text-xl font-semibold mb-3 text-gray-900">Secure & Trusted</h3>
                            <p className="text-gray-600">
                                Bank-level security, verified users, and secure payment processing ensure your safety and peace of mind.
                            </p>
                        </div>
                        
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl">
                            <Users className="text-purple-600 mb-4 mx-auto" size={48} />
                            <h3 className="text-xl font-semibold mb-3 text-gray-900">Community Driven</h3>
                            <p className="text-gray-600">
                                Join thousands of satisfied property owners and tenants who trust EasyRenting for their rental needs.
                            </p>
                        </div>
                        
                        <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl">
                            <CalendarCheck className="text-green-600 mb-4 mx-auto" size={48} />
                            <h3 className="text-xl font-semibold mb-3 text-gray-900">24/7 Support</h3>
                            <p className="text-gray-600">
                                Our dedicated support team is always here to help you with any questions or issues you may encounter.
                            </p>
                        </div>
                    </div>
                </div>
            </section> */}

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-blue-500 to-blue-700">
                <div className="max-w-4xl mx-auto text-center text-white">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Join thousands of users who have simplified their rental experience with EasyRenting.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={()=>navigate("/auth")}
                            className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-all transform hover:scale-105">
                                List Your Property Now
                        </button>
                        <button 
                            onClick={()=>navigate("/properties")}
                            className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105">
                                Find Your Dream Home
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                        <div>
                            <h3 className="text-2xl font-bold mb-4">EasyRenting</h3>
                            <p className="text-gray-400 mb-6">
                                Making property management simple, efficient, and stress-free for everyone.
                            </p>
                            <div className="flex space-x-4">
                                {/* Social media icons would go here */}
                            </div>
                        </div>
                        
                        {/* <div>
                            <h4 className="font-semibold mb-4 text-lg">Product</h4>
                            <ul className="space-y-3 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                            </ul>
                        </div> */}
                        
                        <div>
                            <h4 className="font-semibold mb-4 text-lg">Resources</h4>
                            <ul className="space-y-3 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h4 className="font-semibold mb-4 text-lg">Company</h4>
                            <ul className="space-y-3 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                            </ul>
                        </div>
                    </div>
                    
                    <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
                        <p>© 2025 EasyRenting. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;

