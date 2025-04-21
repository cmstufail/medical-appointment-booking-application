import React from 'react';
import bannerImg from '../assets/banner-img-1.png'

const Hero = () => {
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content text-center">
                <div className=" flex flex-col gap-1">
                    <h1 className="text-2xl font-bold max-w-md mx-auto"> Dependable Care, Backed by Trusted Professionals.</h1>
                    <p className="py-6 max-w-2xl mx-auto text-sm">
                        Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                    </p>

                    <form className='flex flex-col md:flex-row justify-center items-center mb-4 md:px-24'>
                        <input type="text" placeholder='Search any doctor...' className='bg-white border border-gray-300 rounded shadow-md w-2/3 h-10 px-4 mb-3 focus:outline-none focus:shadow-outline md:mr-2 md:mb-0' />
                        <button className="btn btn-primary">Search Now</button>
                    </form>

                    {/* hero image */}
                    <div className='md:flex flex-cols-1 md:felx-cols-2 gap-6 mg:w-9/12 mx-auto'>
                    <img src={bannerImg} alt="Banner Image" className='w-full mx-auto md:max-w-md' />
                    <img src={bannerImg} alt="Fliped Banner Image" className='w-full mx-auto md:max-w-md transform scale-x-[-1]' />
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Hero;