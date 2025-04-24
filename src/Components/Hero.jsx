import React, { useState } from 'react';
import BannerImage from "../assets/banner.png";
import Button from './UI/Button';

const Hero = ({ handleSearch }) => {
    const [searchText, setSearchText] = useState('');

    return (
        <div>
            <img
                src={BannerImage}
                alt="Banner Image"
                className="w-full mx-auto md:max-w-xl"
            />
            <div>
                <h1 className="font-thin text-3xl md:text-7xl text-center">Browse, Search, View, Buy</h1>
                <p className="text-center text-gray-400">Best place to Browse, Search, View details, Buy or purchase Phones of the current time - FlagshipOff</p>

                <form onSubmit={(e) => {
                    handleSearch(e, searchText);
                    setSearchText(''); // Clear the input after search
                }} className="flex flex-col md:flex-row items-center justify-center gap-3 mt-2">
                    <input
                        value={searchText} // Controlled input
                        onChange={e => setSearchText(e.target.value)} // Update searchText state
                        type="text" 
                        placeholder="Search Phone by Name" 
                        className="p-4 w-2/3 border border-gray-700 rounded focus:outline-none focus:shadow-outline md:mr-2 md:mb-0 mb-2"
                    />
                   <Button type='submit' label='Search'></Button>
                </form>
            </div>
        </div>
    );
};

export default Hero;
