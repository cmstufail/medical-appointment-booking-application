import React, { useEffect, useState } from 'react';
import { getDetails, removeDetails } from '../utilities';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router';
import BookingChart from './BookingChart';
import HeadingPara from '../components/HeadingPara';

const Booking = () => {
    const [bookedDoctors, setBookedDoctors] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const storedDoctors = getDetails();
        if (storedDoctors && storedDoctors.length > 0) {
            setBookedDoctors(storedDoctors);
        }
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleCancelBooking = (id) => {
        removeDetails(id);
        setBookedDoctors(prev => prev.filter(doctor => doctor.id !== id));
        toast.error("Appointment Canceled");
    };

    const hasBooked = bookedDoctors.length > 0;

    return (
        <>
            <BookingChart bookedDoctors={bookedDoctors} />
            <div className='flex flex-col items-center pt-16'>
                <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
                {hasBooked ? (
                    <>
                        <HeadingPara
                            heading="My Today Appointments"
                            paragraph="Our platform connects you with verified, experienced doctors across various specialties – all at your convenience."
                        />
                        <div className='w-full'>
                            {bookedDoctors.map((doctor) => (
                                <div key={doctor.id} className='bg-white p-4 rounded-md shadow-md my-3 mx-auto'>
                                    <div className='flex justify-between items-center'>
                                        <div className='w-full'>
                                            <h3 className='font-semibold text-lg mt-4'>Doctor Name: {doctor.name || 'N/A'}</h3>
                                            <div className='flex justify-between mb-8'>
                                                <p className='text-sm text-gray-600'>{doctor.education} - {doctor.specialities}</p>
                                                <p className='text-sm text-gray-600'>Appointment Fee{doctor.fee} Taka + vat</p>
                                            </div>
                                            <button
                                                className='btn btn-outline btn-secondary w-full rounded-full my-2'
                                                onClick={() => handleCancelBooking(doctor.id, doctor.name)}
                                            >
                                                Cancel Appointment
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <>
                        <HeadingPara
                            heading="You have not booked any appointment yet"
                            paragraph="Our platform connects you with verified, experienced doctors across various specialties – all at your convenience."
                        />
                        <button className='btn btn-primary' onClick={() => navigate('/')}>
                            Book an Appointment
                        </button>
                    </>
                )}
            </div>
        </>
    );
};

export default Booking;
