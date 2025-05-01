import React, { useState } from 'react';
import bannerImg from '../assets/banner-img-1.png'
import Button from './UI/Button';

const Hero = ({ handleSearch }) => {
    const [searchText, setSearchText] = useState('')

    return (

        <div className="hero bg-base-300 bg-gradient-to-t from-gray-100 to-[#eeeeee] min-h-screen border-2 border-white rounded-3xl">
            <div className="hero-content text-center">
                <div className=" flex flex-col space-y-1">
                    <h1 className="text-3xl font-bold max-w-2xl mx-auto"> Dependable Care, Backed by Trusted Professionals.</h1>
                    <p className="py-6 max-w-2xl mx-auto text-sm text-gray-600">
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
                            type="text" placeholder='Search any doctor...' className='bg-white border border-gray-300 rounded-lg shadow-md w-2/3 h-13 px-4 py-6 mb-3 focus:outline-none focus:shadow-outline md:mr-2 md:mb-0' />
                        <Button type='submit' label='Search Now' />

                    </form>

                    {/* hero image */}
                    <div className='md:flex flex-cols-1 md:felx-cols-2 gap-6 md:w-9/12 mx-auto'>
                        <img src={bannerImg} alt="Banner Image" className='w-full mx-auto md:max-w-md' />
                        <img src={bannerImg} alt="Fliped Banner Image" className='w-full mx-auto md:max-w-md transform scale-x-[-1]' />
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Hero;