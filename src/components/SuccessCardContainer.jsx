import React from 'react';
import CountUp from 'react-countup';
import DoctorImg from '../assets/success-doctor.png'
import ReviewsImg from '../assets/success-review.png'
import PatientsImg from '../assets/success-patients.png'
import StuffsImg from '../assets/success-staffs.png'
import SuccessCard from './SuccessCard';


const successData = [
    { icon: <img src={DoctorImg} alt="" />, number: 199, title: 'Total Doctors' },
    { icon: <img src={ReviewsImg} alt="" />, number: 467, title: 'Total Reviews' },
    { icon: <img src={PatientsImg} alt="" />, number: 1900, title: 'Total Patient' },
    { icon: <img src={StuffsImg} alt="" />, number: 300, title: 'Total Stuffs' },
]

const SuccessCardContainer = () => {
    return (
        <>
            <div className='py-24'>
                <h2 className='text-center text-3xl font-bold'>We Provide Best Medical Services</h2>
                <p className='py-2 mb-6 max-w-3xl mx-auto text-sm text-center text-gray-500'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience</p>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 max-w-7xl mx-auto'>
                    {successData.map((item, index) => (
                        <SuccessCard key={index} icon={item.icon} number={item.number} title={item.title} />
                    ))}
                </div>
            </div>
        </>
    );
};

export default SuccessCardContainer;