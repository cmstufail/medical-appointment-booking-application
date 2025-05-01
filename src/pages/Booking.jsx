import React from 'react';

const Booking = () => {
    return (
        <div className='flex flex-col items-center mt-12'>
            <h2 className='text-4xl font-semibold my-5'>You Have not Booked any appointment yet</h2>
            <p className='text-gray-500 mb-2'>Our platform connects with you verified, Experienced, doctors across various specialitites - all at your convenience</p>
            <button className='btn btn-primary'>Book an Appointment</button>
        </div>
    );
};

export default Booking;