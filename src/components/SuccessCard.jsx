import React from 'react';
import CountUp from 'react-countup';

const SuccessCard = ({ icon, number, title }) => {
    return (
        <div className='card bg-base-100 w-60 md:w-72 mx-auto shadow-sm h-auto'>
            <div className='card-body flex flex-col items-center'>
                <div className='w-10'>{icon}</div>
                <div className='text-2xl font-bold'>
                    <CountUp end={number} duration={3} /> +
                </div>
                <p>{title}</p>
            </div>
        </div>
    );
};

export default SuccessCard;