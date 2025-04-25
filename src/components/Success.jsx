import React from 'react';
import { FaCalendarAlt, FaCheckCircle, FaHeartbeat, FaUserMd } from 'react-icons/fa';
import SuccessCard from './SuccessCard';


const successData = [
    { icon: <FaCheckCircle />, number: 1000, title: 'Appointment Successful' },
    { icon: <FaUserMd />, number: 500, title: 'Experienced Doctor' },
    { icon: <FaCalendarAlt />, number: 365, title: 'All day service' },
    { icon: <FaHeartbeat />, number: 99, title: 'Patient satisfied' }
]

const Success = () => {
    return (
        <div> {/* className={styles.blogs} */}
            <h2>Why choose us</h2>
            <p>We are commited to providing you with the best healthcare.</p>
            <di>
                {successData.map((item, index) => (
                    <SuccessCard key={index} icon={item.icon} number={item.number} title={item.title} />
                ))}
            </di>
        </div>
    );
};

export default Success;