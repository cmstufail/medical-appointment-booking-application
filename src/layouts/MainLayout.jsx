import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ToastContainer } from 'react-toastify';

const MainLayout = () => {
    return (
        <>
            <div className='bg-base-300'>
                <Navbar />
                <div className='min-h-[calc(100vh-305px)]'>
                    <div className='max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16 xl:px-24'>
                        <Outlet />
                    </div>
                </div>
                <Footer />
                <ToastContainer
                    position='top-right'
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick rtl={false}
                    pauseOnFocusLoss draggable pauseOnHover theme='light'

                />
            </div>
        </>
    );
};

export default MainLayout;