import React from 'react';
import { Link } from 'react-router';

const DoctorSingleCard = ({ doctor }) => {

    const { name, image, education, regNo, id } = doctor || {}
    return (
        // <div>
        //     <div className="card bg-base-100 w-96 shadow-sm">
        //         <div className="hero-content text-center">
        //             <div className=" flex flex-col gap-1">
        //                 {/* cards */}
        //                 <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 '>
        //                     {/* card-1 */}
        //                     <div className="card bg-base-100 w-96 shadow-sm">
        //                         <fiqure className="px-10 pt-4 bg-blue-500">
        //                             <div className='bg-green-600'>
        //                             <img
        //                                 src={image}
        //                                 alt={name || "Doctor Image"}
        //                                 className="rounded-xl w-full h-auto" />
        //                             </div>
        //                         </fiqure>

        //                         <div className="flex gap-4 justify-left my-2 ml-10">
        //                             <button className="btn btn-active h-8 rounded-full text-[#09982F] text-xs" >Available</button>
        //                             <button className="btn btn-active h-8 rounded-full text-[#176AE5]">5+ Years Experience</button>
        //                         </div>

        //                         <div className="flex flex-col text-left">
        //                             <h2 className="ml-6 text-lg font-bold">{name}</h2>
        //                             <p className='opacity-70 text-sm ml-6'>{education}</p>
        //                             <div className='flex items-center opacity-70 ml-6 mt-4 mb-1'>
        //                                 <span className='text-xl font-semibold'>&reg;</span>
        //                                 <span> Reg No: {regNo}</span>
        //                             </div>
        //                             <div className="card-actions">
        //                                 <button className="btn btn-outline rounded-full text-[#176AE5] w-xs mx-auto mb-8">View Details</button>
        //                             </div>
        //                         </div>
        //                     </div>

        //                 </div>

        //             </div>

        //         </div>
        //     </div>
        // </div>

        <div className="card bg-base-300 rounded-lg shadow-sm mx-auto border md:w-[400px] lg:w-[430px]">
            <div className='w-70 mx-auto p-4'>
                <>
                    <img
                        src={image}
                        alt='card image'
                        className="w-full rounded-lg bg-red-600"
                    />
                </>
            </div>

            <div className="card-body grid grid-cols-2 -mt-5">
                <button className="btn btn-active h-8 rounded-full text-[#09982F] text-xs">Available</button>
                <button className="btn btn-active h-8 rounded-full text-[#176AE5]">5+ Years Experience</button>
            </div>

            <div className=" text-left p-6">
                <h2 className="card-title">{name}</h2>
                <p className='opacity-70 text-sm'>{education}</p>
                <div className='flex items-center opacity-70 mt-2 mb-1'>
                    <span className='text-xl font-semibold'>&reg;</span>
                    <span className='ml-1'>Reg No: {regNo}</span>
                </div>
                <div className="card-actions justify-center">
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