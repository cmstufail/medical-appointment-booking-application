import React from 'react';
import { Link } from 'react-router';
import ErrorImg from '../assets/errorImg.jpg'

const ErrorPage = () => {
    return (
        <div className='flex flex-col items-center my-12 bg-base-200'>
            <div className='w-96 rounded-xl shadow-md'>
                <img src={ErrorImg} className='rounded-xl' alt="" />
            </div>
            <h2 className='text-4xl font-bold my-5 text-red-400'>404 - Page Not Found</h2>
            <p className='text-gray-500 mb-2'>Oops! The page you're looking for doesn't exist.</p>
            <Link>
                <button className='btn btn-primary'>Go Back Home</button>
            </Link>
        </div>

    );
};

export default ErrorPage;