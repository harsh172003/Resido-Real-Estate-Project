import React from "react";

import ListCard from "./Cards/ListCard.jsx";


function Listing()
{
    return(
        <>
            
            <section >
            <div className="bg-blue-900 px-60 py-20">
                <div className="bg-white  rounded flex justify-between p-4">

                {/* Radio Button Part */}
                <div className="py-2">
                    <ul className="flex font-bold">
                        <li className="flex m-2">
                            <input type="radio" value='sale' id="cp-sale" className="checkbox-custom" name="type" />

                            <label for='cp-sale' className='checkbox-custom-label flex ml-2'>
                                Sale
                            </label>
                        </li>

                        <li className="flex m-2">
                            <input type="radio" value='sale' id="cp-sale" className="checkbox-custom" name="type" />

                            <label for='cp-sale' className='checkbox-custom-label flex ml-2'>
                                Rent
                            </label>
                        </li>
                    </ul>
                    </div>

                {/* Search For Location and Button Part */}
                <div >
                    <input type="text" placeholder="📍 Search For Location" className="p-4 w-80  " />
                
                    <button type="text" className="bg-blue-950 text-white p-4 w-36 mx-2 rounded text-lg">Search</button>
                </div>
            </div>
            </div>
            
            </section>
            {/* Now we are providing here listing items */}

            <section className=" p-20 bg-gray-100 h-max">
                <div className="flex justify-between ">
                    
                    <h1 className="font-bold text-gray-500 text-xl p-4">Found 1-15 of 17 Results</h1>
                    <div>
                    <select placeholder="Sort By" className="p-4 w-60 ">
                        <option>Oldest</option>
                        <option>Newest</option>
                        <option>Low to High</option>
                        <option>High to Low</option>
                        <option>Name A-Z</option>
                        <option>Name Z-A</option>
                    </select>
                    <button type="text"className="p-4 bg-white ml-4 hover:bg-green-200 ">☰</button>
                    <button type="text"className="p-4 bg-white ml-2 hover:bg-green-200">☰</button>
                    </div>
                </div>

                {/* Series Of Houses */}
        <div>
            <div className="flex  ">
                <ListCard/>
                <ListCard/>
                <ListCard/>
            </div>
            <div className="flex">
                <ListCard/>
                <ListCard/>
                <ListCard/>
            </div>
            <div className="flex">
                <ListCard/>
                <ListCard/>
                <ListCard/>
            </div>
        </div>

            
            

            
            </section>
            
        </>
    )
};

export default Listing;