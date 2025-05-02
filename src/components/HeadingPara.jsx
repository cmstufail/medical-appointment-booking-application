import React from 'react';

const HeadingPara = ({ heading, paragraph, center = true }) => {
    return (
        <div className={`${center ? 'text-center' : ''} mb-8`}>
            <h1 className="text-3xl font-bold max-w-2xl mx-auto">{heading}</h1>
            <p className="py-6 max-w-4xl mx-auto text-sm text-gray-600">{paragraph}
            </p>
        </div>
    );
};

export default HeadingPara;