import React, {useContext, useState } from 'react'
import PropertyCardContainer from '../../components/Cards/Property-cards/PropertyCardContainer.jsx'
import { UserContext } from '../../Context/UserContext.jsx'
import { Building2, GitBranchPlus, IndianRupee } from 'lucide-react'
import { useNavigate } from 'react-router-dom'



const OwnerDashboard = () => {
  const {user, setUser} = useContext(UserContext)
  const navigate = useNavigate();

  const menuItems = [
    {icon: <Building2 size={24} /> , title: 'Properties', path: '/OwnerDashboard/Properties', bgColor: 'bg-gradient-to-br from-orange-500 to-orange-700'},
    {icon: <IndianRupee size={24} /> , title: 'Billings', path: '/OwnerDashboard/Billings', bgColor: 'bg-gradient-to-br from-emerald-500 to-emerald-700'},
    {icon: <GitBranchPlus size={24} /> , title: 'Statistics', path: '/OwnerDashboard/Statistics', bgColor: 'bg-gradient-to-br from-sky-500 to-sky-700'}
  ]

  return (
      
    <>  
      <div className='px-6 py-4 min-h-screen bg-gray-50'>
        <div className='mb-8'>
          <h1 className='text-xl font-bold mb-1 md:text-3xl tracking-tighter sm:tracking-tight text-gray-900'>Welcome, {user?.fullName}🙋‍♂️</h1>
          <p className='text-gray-600 text-xs leading-3 sm:text-sm sm:leading-tight '>Manage your rental experience with ease</p>
        </div>

        <div className=' grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {
            menuItems.map((item, index) => (
                
              <div
                key={index}
                onClick={()=>navigate(item.path)}
                className={`${item.bgColor} hover:scale-105 transform transition-all duration-200 rounded-xl shadow-lg overflow-hidden cursor-pointer group`}
              >
                <div className='text-white p-6 h-full flex flex-col'>
                  <div className='flex items-center justify-between mb-4'>
                    <div className='bg-white/20 p-3 rounded-lg backdrop-blur-sm '>{item.icon}</div>

                    <div className='w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity'>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      {/* <LucideArrowBigRight /> */}
                    </div>
                  </div>
                  <h2 className='text-xl font-semibold mb-2'>{item.title}</h2>
                  <p className='text-white/80 text-sm'>
                     {`Manage your ${item.title.toLowerCase()} efficiently`}
                   </p>
                </div>
              </div>
            ))
          }
          {/* <div className='bg-red-500 h-24 w-full rounded-lg px-4 py-2'>
              <Building2 size={42} color='white' />
              <h1 className=' text-white text-xl font-semibold'>Properties</h1>
          </div> */}
        </div>
        {/* <PropertyCardContainer /> */}
      </div>
      

    </>
  )
}

export default OwnerDashboard


