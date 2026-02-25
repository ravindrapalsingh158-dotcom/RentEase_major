import React, {useContext} from 'react';
import { Outlet } from 'react-router-dom';
import HeaderLandingPage from '../components/Nav/HeaderLandingPage';
import { UserContext } from '../Context/UserContext';
import Header from '../components/Nav/Header';



const LandingPageLayout = () => {
    const {user, setUser} = useContext(UserContext)

    return (
        <div className="min-h-screen w-full flex flex-col cursor-pointer">

            {!user && (
                <header className="sticky w-full top-0 z-50 bg-white/70 ">
                    <HeaderLandingPage />
                </header>
            )}

            {user && <Header/>}
            <div >
                <Outlet />
            </div>
        </div>
    );
};

export default LandingPageLayout;