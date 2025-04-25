import React, { useState } from 'react';
import Hero from '../components/Hero';
import { useLoaderData } from 'react-router';
import DoctorsContainer from '../components/DoctorsContainer';


const Home = () => {
    // data
    const data = useLoaderData()
    const [doctors, setDoctors] = useState(data)

    const handleSearch = (e, text) => {
        e.preventDefault()
        if (text === '') return setDoctors(data)

        const searchedDoctors = data.filter(doctor => {
            const lowerCaseName = doctor?.name?.toLowerCase()
            const lowerCaseText = text.toLowerCase()
            if (!lowerCaseName || !lowerCaseText) {
                return false
            }
            const namePartsMatch = lowerCaseName.split(' ').some(word => word.includes(lowerCaseText))

            const fullNameMatch = lowerCaseName.includes(lowerCaseText)

            return namePartsMatch || fullNameMatch
        })
        console.log(searchedDoctors)
        setDoctors(searchedDoctors)
    }
    return (
        <>
            <Hero handleSearch={handleSearch} />
            <DoctorsContainer doctors={doctors} />
        </>
    );
};

export default Home;