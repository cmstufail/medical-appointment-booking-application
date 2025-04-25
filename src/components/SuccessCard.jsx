import React from 'react';
import CountUp from 'react-countup';

const SuccessCard = ({ icon, number, title }) => {
    return (
        <div> {/* className={styles.successCard} */}
            <div>{icon}</div> {/* className={styles.icon} */}
            <div> {/* className={styles.number} */}
                <CountUp end={number} duration={3} /> +
            </div>
            <p>{title}</p> {/* className={styles.number} */}
            <h1>Success Card</h1>
        </div>
    );
};

export default SuccessCard;