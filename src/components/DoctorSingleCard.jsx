import React from 'react';
import { Link } from 'react-router';


// import { addToStordDB } from '../utilities/addToDB';

const DoctorSingleCard = ({ doctor }) => {

    const { name, image, education, regNo, id } = doctor || {}



    // const handleAddToAppointment = () => {
    //     const added = addToStordDB(id, name);
    //     if (added) {
    //         toast.success(`${name} added your appointment list`);
    //     }
    // };



    return (

        <div className="card bg-base-200 shadow-sm">
            <div className='w-48 mx-auto pt-3 -mb-5'>
                <figure>
                    <img
                        src={image}
                        alt='card image'
                        className=" rounded-lg"
                    />
                </figure>
            </div>

            <div className="card-body grid grid-cols-2 ">
                <button className="btn btn-active h-9 rounded-full text-[#09982F] text-xs">Available</button>
                <button className="btn btn-active h-9 rounded-full text-[#176AE5]">5+ Years Experience</button>
            </div>

            <div className=" text-left ml-6">
                <h2 className="card-title">{name}</h2>
                <p className='opacity-70 text-sm'>{education}</p>
                <div className='flex items-center opacity-70 mt-2 mb-1'>
                    <span className='text-xl font-semibold'>&reg;</span>
                    <span className='ml-1'>Reg No: {regNo}</span>
                </div>
                <div className="card-actions justify-center py-4">
                    <Link to={`/doctor-details/${id}`}>
                        <button className="rounded-full w-64 px-3.5 py-2 m-1 overflow-hidden relative group cursor-pointer border-2 font-medium border-indigo-600 text-indigo-600">
                            <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-indigo-600 top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                            <span className="relative text-indigo-600 transition duration-300 group-hover:text-white ease">View Details</span>
                        </button>
                    </Link>
                </div>
            </div>
        </div>

    );
};

export default DoctorSingleCard;