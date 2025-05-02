import React from 'react';
import { useLoaderData } from 'react-router';
import HeadingPara from '../components/HeadingPara';

const Blogs = () => {
    const blog = useLoaderData()
    return (
        <div className='my-16'>
            <HeadingPara
                heading="Blogs"
                paragraph="Let's explore some basic concept that will make you a good developer"
            />
            {blog.map(({ id, question, answer }) => (
                <article key={id} className='bg-base-100 my-4 py-10 px-6 rounded-md'>
                    <h3 className='font-bold text-lg pb-5'>{question}</h3>
                    <p className='border border-dashed text-gray-300' />
                    <p className='text-gray-700 py-3'><span className='font-bold'>Answer:</span> <br /> {answer}</p>
                    <p className='border border-dashed text-gray-300' />
                </article>
            ))}
        </div>
    );
};

export default Blogs;