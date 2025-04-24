import React, { useEffect, useState } from 'react';
import PhoneCard from './PhoneCard';
import Button from './UI/Button';

const Phonecontainer = ({phones}) => {
    // console.log(phones);
    const [displayPhone,setDisplayPhone]=useState([]);
    const [showAll,setShowAll]=useState(false);

    useEffect(()=>{
        if(showAll)
        {
            setDisplayPhone(phones);
        }
        else{
            setDisplayPhone(phones.slice(0,6));
        }
    },[phones,showAll]);

    return (
        <div className='py-8'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-4'>
                {
                    displayPhone.map((phone)=> <PhoneCard key={phone.id} phone={phone}></PhoneCard>)
                }
            </div>

<Button onClick={()=> {
                setShowAll(prev=>!prev);
                if(showAll) window.scrollTo(0,400);
            }} type='submit' label={showAll? 'Show Less':"Show All"}></Button>
            
        </div>
    );
};

export default Phonecontainer;