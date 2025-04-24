import React, { useEffect, useState } from "react";
import { getFavorites, removeFavorites } from "../Components/Utilites/Index";
import PhoneCard from "../Components/PhoneCard";
import Empty from "../Components/UI/Empty";

const Favorites = () => {
    const [displayPhone,setDisplayPhone]=useState([]);
    useEffect(()=>{
        const savedPhones=getFavorites();  // get saved phone from browser 
        setDisplayPhone(savedPhones); // store on state 
    },[])
    // Handle Delete Items
    const handleDelete=(id)=>{
        removeFavorites(id);
        setDisplayPhone(getFavorites());
    }
    if(displayPhone.length<1) return <Empty></Empty>
  return (
    <div className="py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-4">
        {displayPhone.map((phone) => (
          <PhoneCard key={phone.id} phone={phone} deletable={true} handleDelete={handleDelete}></PhoneCard>
        ))}
      </div>


    </div>
  );
};

export default Favorites;
