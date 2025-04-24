import React, { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import BannerImage from "../assets/banner.png";
import Button from "../Components/UI/Button";
import { MdBookmarkAdd } from "react-icons/md";
import { IoCartSharp } from "react-icons/io5";
import { addFavorite, addToCart } from "../Components/Utilites/Index";
import { CartContext } from "../providers/Context";

const PhoneDetails = () => {
  const {setCart}=useContext(CartContext);
  const data = useLoaderData();
  const { id } = useParams();
  const singlePhone = data.find((phone) => phone.id === parseInt(id));
  const { name, image, brand, model, storage, camera_info, description } =
    singlePhone || {};
//   Local Storage Function
const handleFavorites=()=>{
    addFavorite(singlePhone);
}
const handleCart=()=>{
    addToCart(singlePhone);
}

  return (
    <div className="py-8">
      <img
        src={image}
        alt="Banner Image"
        className="w-full mx-auto md:max-w-4xl rounded-2xl"
      />
      <div className="flex justify-between items-center">
        <h1 className="font-thin text-3xl md:text-7xl">{name}</h1>
        <div className="flex gap-4">
          
          <Button onClick={handleCart} label={<IoCartSharp></IoCartSharp>}></Button>
          <Button onClick={handleFavorites} label={<MdBookmarkAdd></MdBookmarkAdd>}></Button>
        </div>
      </div>
      <div>
        <h1>Details: </h1>
        <strong>Brand: {brand}</strong>
        <h4>Model: {model}</h4>
        <h4> Storage: {storage}</h4>
        <h4>Camera Info: {camera_info}</h4>
        <h4>Details: {description}</h4>
      </div>
    </div>
  );
};

export default PhoneDetails;
