import React from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
// import { toast } from 'react-toastify';
import { addToStordDB } from '../utilities/addToDB';

const DoctorDetailsPage = () => {
    const data = useLoaderData()
    const { id } = useParams()
    const doctorId = parseInt(id)
    const singleDoctor = data.find(doctor => doctor.id === doctorId)

    // new
    // const navigate = useNavigate()
    // new end

    const { name, image, education, specialities, workplace, regNo, fee, availability } = singleDoctor || {}


    // const saveDoctorDetailsToLocalStorage = (doctorData) => {
    //     console.log('Saving to Local Storage:', doctorData)
    //     localStorage.setItem('selectedDoctor', JSON.stringify(doctorData))
    // }

    // new
    const handleBookAppointmentClick = id => {
        // store with id
        // where to store
        // array or collection
        // if doctor already exist the show a alert
        // if doctor not exist then push in the collection or array
        // if (singleDoctor) {
        //     saveDoctorDetailsToLocalStorage(singleDoctor)
        //     toast.success(`Booking initiated for ${singleDoctor.name}!`)
        //     navigate('/booking', { state: { doctor: singleDoctor } })
        // }
        // else {
        //     toast.error('Could not initiate booking')
        // }
        addToStordDB(id)
    }



    return (

        <>
            <div className='rounded-md my-18'>
                <h1 className='text-4xl font-extrabold text-center py-2'>Doctor's Profile Details</h1>
                <p className='max-w-4xl mx-auto text-center'>Discover detailed profiles, including their expertise, qualifications, experience, and patient reviews, empowering you to make informed decisions about your well-being and connect with the right doctor for your specific needs.</p>
            </div>
            <div className='py-12'>
                <div className="card card-side bg-base-300 shadow-sm my-12 flex-col md:flex-row">
                    <img
                        src={image}
                        alt=''
                        className='w-full mx-auto md:w-auto max-h[300px] object-cover rounded-lg' />
                    <div className="card-body">
                        <h2 className="text-4xl font-extrabold">{name}</h2>
                        <p className='text-lg opacity-[60%] font-medium'>{education}</p>
                        <p className='text-lg opacity-[60%] font-medium my-6'>{specialities}</p>
                        <p className='font-bold text-[20px]'> <span className='text-lg opacity-[60%] font-medium'>Working at</span> <br /> {workplace}</p>
                        {/* dashed-border */}
                        <span className='border border-dashed opacity-[20%] mt-6'></span>
                        <p className='text-lg opacity-[60%] font-medium flex items-center gap-4'><span className='text-[26px]'>&reg;</span> Reg No: {regNo}</p>
                        {/* dashed-border */}
                        <span className='border border-dashed opacity-[20%] mb-6'></span>

                        <div className='text-md flex flex-col md:flex-row font-bold items-center gap-4'>Availability
                            <div className='flex flex-wrap space-x-4'>{availability.map((day, index) => (
                                <span key={index} className='bg-orange-100 text-orange-500 px-3 py-2 rounded-full border border-orange-200 text-sm cursor-pointer'>{day}</span>
                            ))}
                            </div>
                        </div>
                        <p className='text-lg font-bold text-blue-600 mt-4'><span className='text-black'>Consultation Fee:</span> Taka: {fee} <span className='text-black opacity-[50%]'>(incl. Vat)</span> Per consultation</p>
                    </div>

                </div>
            </div>
            <div className=' rounded-md'>
                <h1 className='text-4xl font-extrabold text-center py-2'>Book an Appointment</h1>
                <span className='flex border border-dashed opacity-[20%] mt-6'></span>
                <div className='flex justify-between items-center p-4'>
                    <p>Availability</p>
                    <p className='bg-green-600 rounded-full px-2 py-1'>Doctor Available Today</p>
                </div>
                <span className='flex border border-b opacity-[20%]'></span>

                <p className='flex items-center gap-2  rounded-full w-10/12 bg-orange-100 text-orange-500 mt-5 px-2'>
                    <span className='w-5 h-5  rounded-full border flex items-center justify-center'>!</span>
                    <span className='py-3'> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</span>
                </p>
                <button onClick={() => handleBookAppointmentClick(id)} className='btn btn-primary flex rounded-full w-11/12 mx-auto mt-5 py-6 text-lg'>Book Appointment Now</button>

            </div>



        </>

    );
};

export default DoctorDetailsPage;