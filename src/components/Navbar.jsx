import React from 'react';
import logo from '../assets/logo.png'
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    return (
        // <div className='flex items-center justify-between text-sm py-4 mb-5 mx-auto px-8 md:px-12 lg:px-16 xl:px-24'>
        //     <div className='flex items-center gap-2 cursor-pointer'>
        //         <img className='w-9' src={logo} alt="logo" />
        //         <h3 className='text-3xl font-medium'>DockTalk</h3>
        //     </div>
        //     <ul className='hidde md:flex  gap-5 font-medium'>
        //         <NavLink to='/'>
        //             <li className='py-1'>Home</li>
        //             <hr className='border-none outline-noe h-0.5 bg-gray-400 m-auto hidden' />
        //         </NavLink>
        //         <NavLink to='/booking'>
        //             <li className='py-1'>Booking</li>
        //             <hr className='border-none outline-noe h-0.5 bg-gray-400 m-auto hidden' />
        //         </NavLink>
        //         <NavLink to='/appointmentList'>
        //             <li className='py-1'>AppointmentList</li>
        //             <hr className='border-none outline-noe h-0.5 bg-gray-400 m-auto hidden' />
        //         </NavLink>
        //         <NavLink to='/blogs'>
        //             <li className='py-1'>Blogs</li>
        //             <hr className='border-none outline-noe h-0.5 bg-gray-400 m-auto hidden' />
        //         </NavLink>
        //         <NavLink to='contact'>
        //             <li className='py-1'>Contact</li>
        //             <hr className='border-none outline-noe h-0.5 bg-gray-400 m-auto hidden' />
        //         </NavLink>
        //     </ul>
        //     <div className='flex items-center gap-4'>
        //         <button className='bg-primary text-white px-8 py-3 rounded-full hidden md:block cursor-pointer font-medium'>Emergency</button>
        //     </div>
        // </div>
        <div className="navbar p-0 bg-base-100 shadow-sm px-8 md:px-12 lg:px-16 xl:px-24">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="cursor-pointer mr-2 lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                       <NavLink to='/'>
                        <li className='py-1'>Home</li>
                        <hr className='border-none outline-none h-0.5 bg-gray-400 w-[28%] hidden' />
                        </NavLink>
                        <NavLink to='/booking'>
                        <li className='py-1'>Booking</li>
                        <hr className='border-none w-[28%] outline-none h-0.5 bg-gray-400 hidden' />
                        </NavLink>
                        <NavLink to='/blogs'>
                        <li className='py-1'>Blogs</li>
                        <hr className='border-none outline-none h-0.5 bg-gray-400 w-[28%] hidden' />
                        </NavLink>
                        <NavLink to='/contact'>
                        <li className='py-1'>Contact</li>
                        <hr className='border-none outline-none h-0.5 bg-gray-400 w-[28%] hidden' />
                        </NavLink>
                    </ul>
                </div>
                <Link to='/' className="font-bold text-xl">DockTalk</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-5 text-lg">
                    
                        <NavLink to='/'>
                        <li className='py-1'>Home</li>
                        <hr className='border-none outline-none h-0.5 bg-gray-400 m-auto hidden' />
                        </NavLink>
                        <NavLink to='/booking'>
                        <li className='py-1'>Booking</li>
                        <hr className='border-none outline-none h-0.5 bg-gray-400 m-auto hidden' />
                        </NavLink>
                        <NavLink to='/blogs'>
                        <li className='py-1'>Blogs</li>
                        <hr className='border-none outline-none h-0.5 bg-gray-400 m-auto hidden' />
                        </NavLink>
                        <NavLink to='/contact'>
                        <li className='py-1'>Contact</li>
                        <hr className='border-none outline-none h-0.5 bg-gray-400 m-auto hidden' />
                        </NavLink>
                    
                  
                </ul>
            </div>
            <div className="navbar-end hidden lg:flex">
                <Link className="btn btn-primary rounded-full">Emergency</Link>
            </div>
        </div>
    );
};

export default Navbar;