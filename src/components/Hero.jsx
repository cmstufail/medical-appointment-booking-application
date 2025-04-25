import React, { useState } from 'react';
import bannerImg from '../assets/banner-img-1.png'

const Hero = ({ handleSearch }) => {
    const [searchText, setSearchText] = useState('')

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content text-center">
                <div className=" flex flex-col gap-1">
                    <h1 className="text-2xl font-bold max-w-md mx-auto"> Dependable Care, Backed by Trusted Professionals.</h1>
                    <p className="py-6 max-w-2xl mx-auto text-sm">
                        Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                    </p>

                    <form onSubmit={(e) => {
                        handleSearch(e, searchText)
                        // reset input state
                        setSearchText('')
                    }} className='flex flex-col md:flex-row justify-center items-center mb-4 md:px-24'>
                        <input
                            value={searchText}
                            onChange={e => setSearchText(e.target.value)}
                            type="text" placeholder='Search any doctor...' className='bg-white border border-gray-300 rounded-lg shadow-md w-2/3 h-10 px-4 py-6 mb-3 focus:outline-none focus:shadow-outline md:mr-2 md:mb-0' />
                        <button type='submit'
                            className="relative inline-block text-lg group cursor-pointer">
                            <span className="relative z-10 block px-5 py-3 overflow-hidden font-medium leading-tight text-gray-800 transition-colors duration-300 ease-out border-2 border-gray-900 rounded-lg group-hover:text-white">
                                <span className="absolute inset-0 w-full h-full px-5 py-3 rounded-lg bg-gray-50"></span>
                                <span className="absolute left-0 w-48 h-48 -ml-2 transition-all duration-300 origin-top-right -rotate-90 -translate-x-full translate-y-12 bg-gray-900 group-hover:-rotate-180 ease"></span>
                                <span className="relative">Search Now</span>
                            </span>
                            <span className="absolute bottom-0 right-0 w-full h-12 -mb-1 -mr-1 transition-all duration-200 ease-linear bg-gray-900 rounded-lg group-hover:mb-0 group-hover:mr-0" data-rounded="rounded-lg"></span>
                        </button>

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