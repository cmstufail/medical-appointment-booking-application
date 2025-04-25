import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';

const BookingPage = () => {
    const [appointments, setAppointments] = useState([])

    useEffect(() => {
        const storedBookings = Object.keys(localStorage)
            .filter(key => key.startsWith('booking_doctor_'))
            .map(key => JSON.parse(localStorage.getItem(key)))
        setAppointments(storedBookings)
    }, [])

    const handleCancelAppointment = (index) => {
        const appointmentToRemove = appointments[index]
        const updateAppointments = appointments.filter((_, i) => i !== index)
        setAppointments(updateAppointments)
        localStorage.removeItem(`booing_doctor_${appointmentToRemove.doctorName}`)
    }

    if (appointments.length === 0) {
        return (
            <div className={StyleSheet.noAppointments}>
                <h2>No appointments found</h2>
                <Link to='/' >Go to Home Page</Link>
            </div>
        )
    }

    const chartData = appointments.map(appt => ({ name: appt.doctorName, fee: appt.fee }))

    return (
        <div className={Styles.bookingsPage}>
            <h2>Your booking</h2>
            <div className={Styles.appointmentsList}>
                {appointments.map((appointment, index) => (
                    <div key={index} className={styles.appointmentCard}>
                        <h3>{appointment.doctorName}</h3>
                        <p>Fee: {appointment.fee} Taka</p>
                        <p>Education Qualification: {appointment.education}</p>
                        <p>Speciality: {appointment.speciality}</p>
                        <button onClick={() => handleCancelAppointment(index)}>Cancel</button>
                    </div>
                ))}
            </div>

            <h3>Visualization of appointment fees</h3>
            {chartData.length > 0 && (
                <BarChart width={500} height={300} data={chartData}>
                    <CartesianGrid strokeDasharray='3 3' />
                    <XAxis dataKey={name} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey='fee' fill='#8884d8' />
                </BarChart>
            )}
            {
                chartData.length === 0 && <p>There is no appointment data that can be shown in the chart.</p>
            }
        </div>
    );
};

export default BookingPage;