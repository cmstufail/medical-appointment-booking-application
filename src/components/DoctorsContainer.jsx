import React, { useEffect, useState } from 'react';
import DoctorSingleCard from './DoctorSingleCard';

const DoctorsContainer = ({ doctors }) => {
    const [displayDoctors, SetDisplayDoctors] = useState([])
    const [showAll, setShowAll] = useState(false)

    useEffect(() => {
        if (showAll) {
            SetDisplayDoctors(doctors)
        }
        else {
            SetDisplayDoctors(doctors.slice(0, 6))
        }

    }, [doctors, showAll])
    return (
        <div className='py-12'>
            <div>
                <h1 className="text-3xl font-bold max-w-md mx-auto text-center"> Our Best Doctors</h1>
                <p className="py-6 max-w-2xl mx-auto text-sm text-center">
                    Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8'>
                {
                    displayDoctors.map(doctor => <DoctorSingleCard key={doctor.id} doctor={doctor} />)
                }
            </div>
            <button onClick={() => {
                setShowAll(prev => !prev)
                if (showAll) window.scrollTo(0, 350)
            }} className="relative inline-block text-lg group cursor-pointer">
                <span className="relative z-10 block px-5 py-3 overflow-hidden font-medium leading-tight text-gray-800 transition-colors duration-300 ease-out border-2 border-gray-900 rounded-lg group-hover:text-white">
                    <span className="absolute inset-0 w-full h-full px-5 py-3 rounded-lg bg-gray-50"></span>
                    <span className="absolute left-0 w-48 h-48 -ml-2 transition-all duration-300 origin-top-right -rotate-90 -translate-x-full translate-y-12 bg-gray-900 group-hover:-rotate-180 ease"></span>
                    <span className="relative">{showAll ? 'Show Less' : 'Show All'}</span>
                </span>
                <span className="absolute bottom-0 right-0 w-full h-12 -mb-1 -mr-1 transition-all duration-200 ease-linear bg-gray-900 rounded-lg group-hover:mb-0 group-hover:mr-0" data-rounded="rounded-lg"></span>
            </button>
        </div>
    );
};

export default DoctorsContainer;