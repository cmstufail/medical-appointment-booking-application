import React from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className={Styles.errorPage}>
            <h2>404 - পাতাটি পাওয়া যায়নি</h2>
            <p>দুঃখিত, আপনি যে পৃষ্ঠাটি খঁজছেন সেটি খুঁজে পাওয়া যায়নি।</p>
            <Link to='/' >হোমপেজে ফিরে যান</Link>
            Error Page
        </div>
    );
};

export default ErrorPage;