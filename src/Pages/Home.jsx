import React, { useState } from "react";

import Hero from "../Components/Hero";
import Phonecontainer from "../Components/Phonecontainer";
import { useLoaderData } from "react-router";
const Home = () => {
  const data = useLoaderData();
  // Handle Search Functionality
  const [phones,setPhones]=useState(data);
  const handleSearch = (e, text) => {
    e.preventDefault();
  if(text==='') return setPhones(data);
    const searchedPhone = data.filter((phone) => {
      return (
        phone.name.toLowerCase().split(' ').includes(text.toLowerCase()) ||
        phone.brand.toLowerCase().split(' ').includes(text.toLowerCase())
      );
    });
  
    setPhones(searchedPhone);
  };
  return (
    <div className="py-8">
      <Hero handleSearch={handleSearch}></Hero>
      <Phonecontainer phones={phones}></Phonecontainer>
    </div>
  );
};

export default Home;
