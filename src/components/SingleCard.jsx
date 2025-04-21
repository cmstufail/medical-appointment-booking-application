import React from 'react';
import bannerImg from '../assets/banner-img-1.png'

const DoctorsContainer = ({ doctors }) => {



    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content text-center">
                    <div className=" flex flex-col gap-1">
                        <h1 className="text-2xl font-bold max-w-md mx-auto"> Our Best Doctors</h1>
                        <p className="py-6 max-w-2xl mx-auto text-sm">
                            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                        </p>

                        {/* cards */}
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 '>
                            {/* card-1 */}
                            <div className="card bg-base-100 w-96 shadow-sm">
                                <figure className="px-10 pt-10">
                                    <img
                                        src={bannerImg}
                                        alt="card image"
                                        className="rounded-xl" />
                                </figure>

                                <div className="flex gap-4 justify-left my-2 ml-10">
                                    <button className="btn btn-active h-8 rounded-full text-[#09982F] text-xs" >Available</button>
                                    <button className="btn btn-active h-8 rounded-full text-[#176AE5]">5+ Years Experience</button>
                                </div>

                                <div className="flex flex-col text-left">
                                    <h2 className="ml-6 text-lg font-bold">Dr. Cameron Williamson</h2>
                                    <p className='opacity-70 text-sm ml-6'>MBBS, MD - General Medicine, DNB</p>
                                    <div className='flex items-center opacity-70 ml-6 mt-4 mb-1'>
                                        <span className='text-xl font-semibold'>&reg;</span>
                                        <span> Reg No: BD 12451254</span>
                                    </div>
                                    <div className="card-actions">
                                        <button className="btn btn-outline rounded-full text-[#176AE5] w-xs mx-auto mb-8">View Details</button>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default DoctorsContainer;