import React from 'react';
import CountUp from 'react-countup';
import DoctorImg from '../assets/success-doctor.png'
import ReviewsImg from '../assets/success-review.png'
import PatientsImg from '../assets/success-patients.png'
import StuffsImg from '../assets/success-staffs.png'
import SuccessCard from './SuccessCard';
import HeadingPara from './HeadingPara';


const successData = [
    { icon: <img src={DoctorImg} alt="" />, number: 199, title: 'Total Doctors' },
    { icon: <img src={ReviewsImg} alt="" />, number: 467, title: 'Total Reviews' },
    { icon: <img src={PatientsImg} alt="" />, number: 1900, title: 'Total Patient' },
    { icon: <img src={StuffsImg} alt="" />, number: 300, title: 'Total Stuffs' },
]

const SuccessCardContainer = () => {
    return (

        <div className='py-24 w-11/12 max-w-7xl mx-auto'>
            <HeadingPara
                heading="We Provide Best Medical Services"
                paragraph="Our platform connects you with verified, experienced doctors across various specialties — all at your convenience"
            />
            <div className='bg-base-300 rounded-xl'>
                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center -mt-7'>
                    {successData.map((item, index) => (
                        <SuccessCard key={index} icon={item.icon} number={item.number} title={item.title}
                        />
                    ))}
                </div>
            </div>
        </div>

    );
};

export default SuccessCardContainer;