import React from 'react';
import Hero from '../components/Hero';
import { useLoaderData } from 'react-router';
import DoctorsContainer from '../components/DoctorsContainer';


const Home = () => {
    // data
    const data = useLoaderData()
    console.log(data)
    return (
        <>
        <Hero/>
        <DoctorsContainer doctors={data} />
        </>
    );
};

export default Home;