import React from 'react';
import DoctorSingleCard from './DoctorSingleCard';

const DoctorsContainer = ({ doctors }) => {
    return (
        <div className='py-12 max-w-9/12 mx-auto bg-gray-300 px-16 rounded-lg'>
            <h1 className="text-2xl font-bold max-w-md mx-auto text-center"> Our Best Doctors</h1>
            <p className="py-6 max-w-2xl mx-auto text-sm text-center">
                Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
            </p>
            <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    doctors.map(doctor => <DoctorSingleCard key={doctor.id} doctor={doctor} />)
                }
            </div>
        </div>
    );
};

export default DoctorsContainer;