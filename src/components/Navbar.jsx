import React from 'react';
import logo from '../assets/logo.png'
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div style={{display: 'flex', justifyContent: 'between',}}>
            {/* <img src="../assets/logo.png" alt="" /> */}
            <div style={{display: 'flex', gap: '4px'}}>
            <img className='w-' src={logo} alt="logo" />
            <h3>DockTalk</h3>
            </div>
            <ul>
                <NavLink>
                    <li>Home</li>
                    <hr />
                </NavLink>
                <NavLink>
                    <li>Booking</li>
                    <hr />
                </NavLink>
                <NavLink>
                    <li>Blogs</li>
                    <hr />
                </NavLink>
                <NavLink>
                    <li>Contact</li>
                    <hr />
                </NavLink>
            </ul>
            <div>
                <button>Emergency</button>
            </div>
        </div>
    );
};

export default Navbar;