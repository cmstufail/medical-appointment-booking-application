import React from 'react';

const Button = ({ label, type, onClick }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className="relative items-center justify-start block px-5 py-3 overflow-hidden font-medium transition-all bg-[#3b25c1] rounded-full hover:bg-white group">
            <span className="absolute inset-0 border-0 group-hover:border-[25px] ease-linear duration-100 transition-all border-white rounded-full"></span>
            <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-blue-600">{label}</span>
        </button>
    );
};

export default Button;



