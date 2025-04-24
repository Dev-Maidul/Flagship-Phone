import React from 'react';
import Navbar from '../Components/Navbar';
import { useRouteError } from 'react-router';
import { Link } from 'react-router-dom';  // Add this import
import Button from '../Components/UI/Button';

const Error = () => {
    const error = useRouteError();
    return (
        <div>
            <Navbar />
            <h1>{error?.status}</h1>
            <h1>{error?.error?.message}</h1>
            <Link to='/'>
                <Button label='Back to Home' />
            </Link>
        </div>
    );
};

export default Error;
