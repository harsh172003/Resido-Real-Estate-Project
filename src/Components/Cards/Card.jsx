import React from "react";

function Card()
{
    return (
        <>
        <section className="bg-white  w-1/3 m-20 rounded-lg">
            <h1 className="p-4 font-bold text-4xl">Find Accessible Homes To Rent</h1>
            <div>
            <div className="p-4">
            <input type="text" placeholder="📍 Search For Location" className="p-4 w-full bg-neutral-100 rounded-lg"/>        
            </div>

            <div className="px-4 pb-4 flex">
                <div>
                    <p className="font-bold">Min Price</p>
                    <select className="p-4 w-56 rounded-lg bg-neutral-100">
                        <option>1000</option>
                        <option>5000</option>
                        <option>10000</option>
                        <option>12000</option>
                    </select>
                </div>

                <div className="ml-5">
                    <p className="font-bold">Max Price</p>
                        <select className="p-4 w-56 rounded-lg bg-neutral-100">
                            <option>1000</option>
                            <option>5000</option>
                            <option>10000</option>
                            <option>12000</option>
                        </select>
                </div>
            </div>

            <div className="px-4 pb-4 flex">
                <div>
                    <p className="font-bold">Property Type</p>
                    <select className="p-4 w-56 rounded-lg bg-neutral-100">
                        <option>Apartment</option>
                        <option>Villa</option>
                        <option>Land</option>
                        <option>Commercial Property</option>
                        <option>Student Hostels</option>
                        <option>Offices</option>
                    </select>
                </div>

                <div className="ml-5">
                    <p className="font-bold">Bed Rooms</p>
                        <select className="p-4 w-56 rounded-lg bg-neutral-100">
                            <option>1</option>
                            <option>2</option>
                            <option>3</option>
                            <option>4</option>
                            <option>5</option>
                        </select>
                </div>
            </div>
            <div className="px-4 pb-4">
                <p className="font-bold ">Property Location</p>
                <select className="p-4 w-full rounded-lg pb-4 bg-neutral-100">
                    <option>Pune</option>
                    <option>Mumbai</option>
                    <option>Bangalore</option>
                    <option>Hyderabad</option>
                    <option>Delhi</option>
                </select>
                <div className="pt-4">
                <button type="text" className="rounded-lg bg-orange-400 p-4 w-full  text-2xl text-white ">Search Result</button>
                </div>
            </div>
        </div>
        
            


        
        </section>
        </>
    )
}

export default Card;