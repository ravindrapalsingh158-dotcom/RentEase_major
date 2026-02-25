import { BadgeIndianRupee, DatabaseZapIcon, HeartPulseIcon, History, Home, LucideArrowBigRight, LucideSearch, UserPlus } from 'lucide-react'
import React, {useContext} from 'react'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { api } from '../../Utils/AxiosHelper'
import { UserContext } from '../../Context/UserContext'

const TenantDashboard = () => {
  const navigate = useNavigate()
  const {user} = useContext(UserContext)
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchRoomDetails = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await api.get('/tenant/room-details', {
          credentials: 'include',
        })
        if (!response.ok) throw new Error('Failed to fetch room details')
        setRooms(response.data.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchRoomDetails()
  }, [])

  const menuItems = [
    { icon: <Home size={24} />, title: 'My Rooms', path: '/TenantDashboard/MyRooms', bgColor: 'bg-gradient-to-br from-blue-500 to-blue-700', description: 'Manage all your rented rooms' },
     { icon: <LucideSearch size={24} />, title: 'Search Properties', path: '/TenantDashboard/Search', bgColor: 'bg-gradient-to-br from-indigo-500 to-indigo-700', description: 'Find new properties to rent' },
    { icon: <DatabaseZapIcon size={24} />, title: 'Recently Viewed Property', path: '/TenantDashboard/OwnerDetails', bgColor: 'bg-yellow-500', description: 'View property owner information' },
    { icon: <UserPlus size={24} />, title: 'Requests', path: '/TenantDashboard/Requests', bgColor: 'bg-green-500', description: 'View property owner information' },
   
  ]

  return (
    <div className='p-6 min-h-screen bg-gray-50'>
      <div className='max-w-full mx-auto'>
        <div className='mb-8'>
          <h1 className='font-bold text-3xl md:text-4xl tracking-tighter sm:tracking-tight text-gray-900 mb-2'>
            Welcome, {user?.fullName}🙋‍♂️
          </h1>
          <p className='text-gray-600'>Manage your rental experience with ease</p>
        </div>

        {/* Quick Stats */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-gray-500 text-sm mb-1">Total Rooms Rented</h3>
            <p className="text-2xl font-semibold">{rooms.length || 0}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-gray-500 text-sm mb-1">Active Maintenance Requests</h3>
            <p className="text-2xl font-semibold">2</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-gray-500 text-sm mb-1">Pending Bills</h3>
            <p className="text-2xl font-semibold">1</p>
          </div>
        </div> */}

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {menuItems.map((item, index) => (
            <div
              key={index}
              onClick={() => navigate(item.path)}
              className={`${item.bgColor} hover:scale-105 transform transition-all duration-200 rounded-xl shadow-lg overflow-hidden cursor-pointer group`}
            >
              <div className='p-6 flex flex-col h-full text-white'>
                <div className='flex items-center justify-between mb-4'>
                  <div className='p-3 bg-white/20 rounded-lg backdrop-blur-sm'>
                    {item.icon}
                  </div>
                  <div className='w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <h2 className='text-xl font-semibold mb-2'>{item.title}</h2>
                <p className='text-white/80 text-sm'>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity Section */}
      {/* <div className="mt-12 bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="bg-green-100 p-2 rounded-full mr-4">
              <BadgeIndianRupee className="text-green-600" size={18} />
            </div>
            <div>
              <p className="font-medium">Payment Received</p>
              <p className="text-sm text-gray-500">Your payment for June rent has been processed</p>
              <p className="text-xs text-gray-400 mt-1">2 days ago</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="bg-blue-100 p-2 rounded-full mr-4">
              <HeartPulseIcon className="text-blue-600" size={18} />
            </div>
            <div>
              <p className="font-medium">Maintenance Update</p>
              <p className="text-sm text-gray-500">Your plumbing issue has been assigned to a technician</p>
              <p className="text-xs text-gray-400 mt-1">1 week ago</p>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  )
}

export default TenantDashboard