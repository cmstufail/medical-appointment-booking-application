import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';
import { addDetail } from '../utilities';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const DoctorDetailsPage = () => {
    const data = useLoaderData();
    const { id } = useParams();
    const doctorId = parseInt(id);
    const singleDoctor = data.find(doctor => doctor.id === doctorId);
    const navigate = useNavigate();

    if (!singleDoctor) {
        return (
            <div className="text-center mt-12 text-xl text-red-500">
                Doctor not found. Please go back and try again.
            </div>
        );
    }

    const {
        name,
        image,
        education,
        specialities,
        workplace,
        regNo,
        fee,
        availability,
    } = singleDoctor;

    const handleBookNowClick = () => {
        const success = addDetail(singleDoctor);
        if (success) {
            toast.success(`Appoinment sheduled for ${name} successfully`);
            setTimeout(() => {
                navigate('/booking');
            }, 4000);
        } else {
            // toast.error(`${name} Appointment already schedule for today.`);
            toast.error("Appointment already schedule for today");
        }
    };



    return (
        <>
            <div className="rounded-md my-10 bg-base-100 py-8">
                <h1 className="text-4xl font-extrabold text-center py-3">Doctor's Profile Details</h1>
                <p className="max-w-7/11 mx-auto text-center text-gray-600">
                    Health is not just about what you're eating it's also about what yor're thinking, saying and doing. A peaceful mind leads to a healthy body
                </p>
            </div>

            <div className="bg-base-100 rounded-md">
                <div className="card card-side bg-base-100 shadow-sm my-12 flex-col md:flex-row p-4">
                    <img
                        src={image}
                        alt={name}
                        className="w-full md:w-1/3 object-cover rounded-lg"
                    />
                    <div className="card-body">
                        <h2 className="text-4xl font-extrabold">{name}</h2>
                        <p className="text-lg text-gray-600">{education}</p>
                        <p className="text-lg text-gray-600 my-6">{specialities}</p>
                        <p className="font-bold text-lg">
                            <span className="text-gray-600 font-medium">Working at</span> <br /> {workplace}
                        </p>

                        <hr className="my-4 border-dashed border-gray-300" />

                        <p className="text-lg text-gray-600 flex items-center gap-2">
                            <span className="text-xl">&reg;</span> Reg No: {regNo}
                        </p>

                        <hr className="my-4 border-dashed border-gray-300" />

                        <div className="text-md font-bold mb-4">
                            Availability:
                            <div className="flex flex-wrap gap-2 mt-2">
                                {availability?.map((day, index) => (
                                    <span
                                        key={index}
                                        className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm"
                                    >
                                        {day}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <p className="text-lg font-bold text-blue-600 mt-4">
                            <span className="text-black">Consultation Fee:</span> Taka {fee}{' '}
                            <span className="text-black opacity-60">(incl. VAT)</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="rounded-md mb-12 bg-base-100 w-full mx-auto py-6">
                <h1 className="font-bold py-2 pl-4">Book an Appointment</h1>

                <div className="flex justify-between items-center px-4 py-2">
                    <p className="text-md font-medium">Availability</p>
                    <p className="bg-green-600 text-white rounded-full px-3 py-1 text-sm">Doctor Available Today</p>
                </div>
                <p className="flex items-start gap-3 w-11/12 mx-auto mt-5 bg-orange-100 text-orange-600 px-4 py-3 rounded-md">
                    <span className="w-6 h-6 flex items-center justify-center border border-orange-600 rounded-full font-bold">!</span>
                    Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding.
                </p>
                <button
                    onClick={handleBookNowClick}
                    className="btn btn-primary w-11/12 mx-auto flex mt-5 py-4 text-lg rounded-full"
                >
                    Book Appointment Now
                </button>
            </div>

            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </>
    );
};

export default DoctorDetailsPage;
