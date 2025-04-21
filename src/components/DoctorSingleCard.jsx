import React from 'react';

const DoctorSingleCard = ({ doctor }) => {

    const { name, image, education, regNo } = doctor || {}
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

        <div className="car bg-base-300 rounded-lg shadow-sm mx-auto border">
            <div className=' rounded-lg p-8 h-[355px]'>
            <figure className='overflow-hidden'>
                <img
                    src={image}
                    alt='card image'
                    className="max-w-full object-cover rounded-lg bg-blue-600"
                />
            </figure>
            </div>

            <div className="flex gap-4 justify-start">
                <button className="btn btn-active h-8 rounded-full text-[#09982F] text-xs">Available</button>
                <button className="btn btn-active h-8 rounded-full text-[#176AE5]">5+ Years Experience</button>
            </div>

            <div className="flex flex-col text-left p-6">
                <h2 className="text-lg font-bold">{name}</h2>
                <p className='opacity-70 text-sm'>{education}</p>
                <div className='flex items-center opacity-70 mt-2 mb-1'>
                    <span className='text-xl font-semibold'>&reg;</span>
                    <span className='ml-1'>Reg No: {regNo}</span>
                </div>
                <div className="card-actions justify-end mt-4">
                    <button className="btn btn-outline rounded-full text-[#176AE5] w-full">View Details</button>
                </div>
            </div>
        </div>

    );
};

export default DoctorSingleCard;