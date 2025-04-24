import React from 'react';
import { Link } from 'react-router';
import { FaDeleteLeft } from "react-icons/fa6";


const PhoneCard = ({phone,deletable,handleDelete}) => {
    // console.log(phone);
    const{name,image,description,id}=phone || {};
    return (
        <div className="card bg-base-100 shadow-sm">
  <figure>
    <img
      src={image}
      alt="Phone" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{name}</h2>
    <p>{description}</p>
    <div className="card-actions justify-end">
      <Link to={`/phoneDetails/${id}`}>
      
      <button className="relative inline-block px-4 py-2 font-medium group cursor-pointer">
    <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:-translate-x-0 group-hover:-translate-y-0"></span>
    <span className="absolute inset-0 w-full h-full bg-white border-2 border-black group-hover:bg-black"></span>
    <span className="relative text-black group-hover:text-white">View More</span>
</button>
      
      </Link>
    </div>
  </div>

      {deletable && <div onClick={()=>handleDelete(id)} className='absolute -top-2 -right-2'><FaDeleteLeft className='hover:red cursor-pointer' size={40}/>
        </div>}

</div>
    );
};

export default PhoneCard;