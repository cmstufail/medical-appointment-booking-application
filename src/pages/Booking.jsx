import React, { useEffect, useState } from 'react';
import { getDetails, removeDetails } from '../utilities';


const Booking = () => {
    const [bookedDoctors, setBookedDoctors] = useState([])
    const [hasBooked, setHasBooked] = useState(false)

    useEffect(() => {
        const storedDoctors = getDetails()
        if (storedDoctors && storedDoctors.length > 0) {
            setBookedDoctors(storedDoctors)
            setHasBooked(true)
        }
    }, [])




    const handleCancelBooking = (index) => {
        const updatedBookings = bookedDoctors.filter((_, i) => i !== index)
        setBookedDoctors(updatedBookings)
        removeDetails(index)
    }

    if (!hasBooked) {
        return (
            <div className='flex flex-col items-center mt-12'>
                <h2 className='text-4xl font-semibold my-5'>Yor Have not Booked any appointment yet</h2>
                <p className='text-gray-500 mb-2'>Our platform connects with you verified, Experienced, doctors across various specialitites - all at your convenience</p>
                <button className='btn btn-primary'
                    onClick={() => {
                        const stored = getDetails()
                        if (stored && stored.length > 0) {
                            setBookedDoctors(stored)
                            setHasBooked(true)
                        }
                    }}
                >
                    Book an Appointment

                </button>

            </div>
        )
    }

    return (
        <div className=' flex flex-col justify-center mt-12'>
            <h2 className='text-4xl font-semibold my-5'>Your Appointments</h2>
            {bookedDoctors.map((doctor, index) => (
                <div key={index} className='border p-4 rounded-md shadow-md my-3'>
                    <div className='flex justify-between'>
                        <h3>Doctor Name: {doctor.name || 'N/A'}</h3>
                        <p>Specialty: {doctor.specialty || 'N/A'}</p>
                        {/* Add more details as needed */}
                    </div>
                    <button
                        className='btn btn-error btn-sm w-full'
                        onClick={() => handleCancelBooking(index)}
                    >
                        Cancel Appointment
                    </button>
                </div>
            ))}
        </div>
    );
};

export default Booking;