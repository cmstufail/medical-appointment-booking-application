import React, { useEffect, useState } from 'react';
import DoctorSingleCard from './DoctorSingleCard';
import Button from './UI/Button';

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
                <p className="py-6 max-w-2xl mx-auto text-sm text-center text-gray-600">
                    Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8'>
                {
                    displayDoctors.map(doctor => <DoctorSingleCard key={doctor.id} doctor={doctor} />)
                }
            </div>
            <Button type='submit' onClick={() => {
                setShowAll(prev => !prev)
                if (showAll) window.scrollTo(0, 800)
            }} label={showAll ? 'Show Less' : 'View All Doctors'} />
        </div>
    );
};

export default DoctorsContainer;