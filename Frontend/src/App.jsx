// import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
// import axios from 'axios';
import OwnerDashboard from './pages/Dashboard/OwnerDashboard';

import RoomDashboard from './pages/Dashboard/RoomDashboard';
import TenantDashboard from './pages/Dashboard/TenantDashboard';

import LandingPage from './pages/Dashboard/LandingPage'
import AuthPage from './pages/AuthPage';
import Profile from './pages/Owner/Profile';
import Settings from './pages/Owner/Settings';
import Statistics from './pages/Owner/Statistics';
import OwnerLayout from './Layouts/OwnerLayout';
import Billings from './pages/Owner/Billings';
import Help from './pages/Owner/Help';
import MainLayout from './Layouts/MainLayout';
import TenantLayout from './Layouts/TenantLayout';
import TenantProfile from './pages/Tenant/TenantProfile';
import SearchProperties from './pages/Tenant/SearchProperties';
import TenantStatistics from './pages/Tenant/TenantStatistics';
import TenantBillings from './pages/Tenant/TenantBillings';
import ViewProperty from './pages/ViewProperty';
import { UserContext } from './Context/UserContext';

import React, {useContext, useEffect, useState} from 'react';
import Messages from './pages/Tenant/Messages';
import RoomRequests from './pages/Tenant/RoomRequests';
import LandingPageLayout from './Layouts/LandingPageLayout';
import ViewPropertyLandingPage from './pages/LandingPage/ViewPropertyLandingPage';
import Properties from './pages/LandingPage/Properties';
import OwnerDetailsPage from './pages/Tenant/OwnerDetailsPage';
import { api } from './Utils/AxiosHelper';
import PropertyCardContainer from './components/Cards/Property-cards/PropertyCardContainer';
import MyRooms from './pages/Tenant/MyRooms';
import PayBill from './pages/Tenant/PayBill';
import EditProperty from './pages/Owner/EditProperty';


const App = () => {
  
  const {user, setUser} = useContext(UserContext)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate();

  useEffect(() => {
    const restoreSession = async () => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            try {
                // Attempt to refresh the token
                const response = await api.post("/users/refresh-token");
                if (response.data?.accessToken) {
                    localStorage.setItem("accessToken", response.data.accessToken);
                    localStorage.setItem("refreshToken", response.data.refreshToken);
                }
            } catch (error) {
                console.error("Session restoration failed:", error);
                localStorage.removeItem("user");
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
                setUser(null);
            }
        }
        setLoading(false); // Done loading user
    };

    restoreSession();
  }, []);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate("/");
      } else if (user.role === "owner") {
        navigate("/OwnerDashboard");
      } else if (user.role === "tenant") {
        navigate("/TenantDashboard");
      }
    }
  }, [loading, user?.role]);

  return (
    
    

    <Routes>
      <Route path='/auth' element={<AuthPage />} />

      <Route element={<LandingPageLayout />}>
        <Route path='/' element={<LandingPage />} />
        <Route element={<ViewPropertyLandingPage />} />
        <Route path='/properties' element={<Properties />} />
        <Route path='/properties/:id' element={<ViewProperty />} />

      </Route>


      <Route path='/OwnerDashboard' element={<OwnerLayout />}>
        <Route index element={<OwnerDashboard />} />
        <Route path='Profile' element={<Profile/>} />

        <Route path='Properties' element={<PropertyCardContainer />} />
        <Route path='Statistics' element={<Statistics />} />
        <Route path='Billings' element={<Billings />} />

        {/* <Route path='Settings' element={<Settings />} />
        <Route path='Help' element={<Help />} /> */}

        <Route path='edit-property/:id' element={<EditProperty />} />
        <Route path='rooms/:id' element={<RoomDashboard />} />
      </Route>

      <Route path='/TenantDashboard' element={<TenantLayout />}>
        <Route index element={<TenantDashboard />} />
        <Route path='Profile' element={<Profile />} />
        
        <Route path='MyRooms' element={<MyRooms />} />
        <Route path='PayBill/:id' element={<PayBill />} />
        <Route path='Search' element={<SearchProperties />} />
        <Route path='Statistics' element={<TenantStatistics />} />
        <Route path='Billings' element={<TenantBillings />} />
        {/* <Route path='Settings' element={<Settings />} />
        <Route path='Help' element={<Help />} /> */}
        <Route path='Messages' element={<Messages/>} />
        <Route path='Requests' element={<RoomRequests />} />
        <Route path='/TenantDashboard/OwnerDetails' element={<OwnerDetailsPage/>} />
        <Route path='/TenantDashboard/Search/:id' element={<ViewProperty />} />
      </Route>
    </Routes>
  );
};

export default App;