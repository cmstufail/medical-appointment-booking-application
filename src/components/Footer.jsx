import React from 'react';
import { NavLink } from 'react-router';
import logo from '../assets/logo.png'

const Footer = () => {
    return (
        <footer>
            <div className='mx-auto px-8 md:px-12 lg:px-16 xl:px-24'>
                <NavLink to='/'>Site Name</NavLink>
                <div className='flex items-center justify-between text-sm py-4 mb-5'>
                    <div className='flex items-center gap-2 cursor-pointer'>
                        <img className='w-10' src={logo} alt="logo" />
                        <h3 className='text-3xl font-medium'>DockTalk</h3>
                    </div>
                    <ul className='hidde md:flex  gap-5 font-medium'>
                        <NavLink to='/'>
                            <li className='py-1'>Home</li>
                            <hr className='border-none outline-noe h-0.5 bg-gray-400 m-auto hidden' />
                        </NavLink>
                        <NavLink to='/booking'>
                            <li className='py-1'>Booking</li>
                            <hr className='border-none outline-noe h-0.5 bg-gray-400 m-auto hidden' />
                        </NavLink>
                        <NavLink to='/blogs'>
                            <li className='py-1'>Blogs</li>
                            <hr className='border-none outline-noe h-0.5 bg-gray-400 m-auto hidden' />
                        </NavLink>
                        <NavLink to='contact'>
                            <li className='py-1'>Contact</li>
                            <hr className='border-none outline-noe h-0.5 bg-gray-400 m-auto hidden' />
                        </NavLink>
                    </ul>
                    <div className='flex items-center gap-4'>
                        <button className='bg-primary text-white px-8 py-3 rounded-full hidden md:block cursor-pointer font-medium'>Emergency</button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;