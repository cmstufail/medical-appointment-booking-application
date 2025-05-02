import React from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../assets/logo.png'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa6";

const Footer = () => {
    return (
        <footer>
            <div className='px-8 md:px-12 lg:px-16 xl:px-24 py-20 bg-base-100'>
                <div className='flex flex-col gap-6 items-center justify-between'>
                    <div className='flex items-center gap-2 cursor-pointer'>
                        <img className='w-9' src={logo} alt="logo" />
                        <h3 className='text-3xl font-medium'>DockTalk</h3>
                    </div>
                    <ul className='hidde flex md:flex  gap-5 font-medium'>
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
                    <p className='border border-dashed border-gray-300 w-96'></p>
                    <div className='flex items-center gap-4'>
                        <nav>
                            <div className="grid grid-flow-col gap-4">
                                <Link to='https://x.com/cmstufail' target='_blank'>
                                    <FaTwitter size={24} className='text-[#1DA1F2]' />
                                </Link>
                                <Link to='https://www.facebook.com/tufail83/' target='_blank'>
                                    <FaFacebookF size={24} className='text-blue-900' />
                                </Link>
                                <Link to='https://www.linkedin.com/in/cmstufail/' target='_blank'>
                                    <FaLinkedinIn size={24} className='text-[#0077B5]' />
                                </Link>
                                <Link to='https://www.instagram.com/cmstufail/' target='_blank'>
                                    <FaInstagram size={24} className='' />
                                </Link>
                            </div>
                        </nav>
                    </div>
                </div>
            </div >
        </footer >
    );
};

export default Footer;