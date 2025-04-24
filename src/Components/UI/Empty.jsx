import React from 'react';
import Button from './Button';
import { Link } from 'react-router';

const Empty = () => {
    return (
        <div className='py-8 text-center'>
            <h1 className='font-bold text-7xl py-4'>No favorite Items added</h1>
            <Link to='/'>
            <Button label='Browse Phones'></Button></Link>
        </div>
    );
};

export default Empty;