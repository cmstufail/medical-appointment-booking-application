import React from 'react';
import Navbar from '../components/Navbar';

const ErrorLayout = ({ children }) => {
    return (
        <div className='bg-base-200'>
            <Navbar />
            <main className='min-h-[calc(100vh-206px)] mt-32'>{children}</main>
        </div>
    );
};

export default ErrorLayout;