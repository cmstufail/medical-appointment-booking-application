import React, { useEffect, useState } from 'react';
import { Navigate, useLoaderData, useNavigate, useParams } from 'react-router';

const DoctorDetailsPage = () => {
    const data = useLoaderData()
    const { id } = useParams()
    const singleDoctor = data.find(doctor => doctor.id === parseInt(id))


    const { name, image, education, specialities, designation, workplace, regNo, fee, availability } = singleDoctor || {}



    return (

        <div className='py-18'>
            <div className='bg-white'>
                <h1 className='text-4xl font-extrabold text-center py-2'>Doctor's Profile Details</h1>
                <p className='max-w-4xl mx-auto text-center'>Discover detailed profiles, including their expertise, qualifications, experience, and patient reviews, empowering you to make informed decisions about your well-being and connect with the right doctor for your specific needs.</p>
            </div>

            <div className="card card-side bg-base-300 shadow-sm my-12 flex-col md:flex-row">
                <figure className='md:max-w-md'>
                    <img
                        src={image} className='w-48 md:w-full' />
                </figure>
                <div className="card-body">
                    <h2 className="text-4xl font-extrabold">{name}</h2>
                    <p className='text-lg opacity-[60%] font-medium'>{education}</p>
                    <p className='text-lg opacity-[60%] font-medium my-6'>{specialities}</p>
                    <p className='font-bold text-[20px]'> <span className='text-lg opacity-[60%] font-medium'>Working at</span> <br /> {workplace}</p>
                    {/* dashed-border */}
                    <span className='border border-dashed opacity-[20%] mt-6'></span>
                    <p className='text-lg opacity-[60%] font-medium flex items-center gap-4'><span className='text-[26px]'>&reg;</span> Reg No: {regNo}</p>
                    {/* dashed-border */}
                    <span className='border border-dashed opacity-[20%] mb-6'></span>

                    <div className='text-md flex flex-col md:flex-row font-bold items-center gap-4'>Availability
                        <div className='flex flex-wrap space-x-4'>{availability.map((day, index) => (
                            <span key={index} className='bg-orange-100 text-orange-500 px-3 py-2 rounded-full border border-orange-200 text-sm'>{day}</span>
                        ))}
                        </div>
                        </div>
                    <p className='text-lg font-bold text-blue-600 mt-4'><span className='text-black'>Consultation Fee:</span> Taka: {fee} <span className='text-black opacity-[50%]'>(incl. Vat)</span> Per consultation</p>
                </div>
            </div>

        </div>


    );
};

export default DoctorDetailsPage;