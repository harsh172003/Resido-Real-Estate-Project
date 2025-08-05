import React from "react";
import Header from "./Header";

function HomeL2()
{
    return(
        <>
            <Header/>
            <section>
                <div className="bg-blue-900 h-96 text-center pt-40">
                    <h1 className="text-white text-2xl mb-4 font-serif">Find accessible homes to rent</h1>
                    <h1 className="text-white text-6xl font-bold font-mono">Find Your Perfect Place</h1>


                    <div className="bg-blue-900 px-60 py-20">
                <div className="bg-white  rounded flex justify-between p-4">

                {/* Radio Button Part */}
                <div className="py-2">
                    <ul className="flex font-bold">
                        <li className="flex m-2">
                            <input type="radio" value='sale' id="cp-sale" className="checkbox-custom" name="type" />

                            <label htmlFor='cp-sale' className='checkbox-custom-label flex ml-2'>
                                Sale
                            </label>
                        </li>

                        <li className="flex m-2">
                            <input type="radio" value='sale' id="cp-sale" className="checkbox-custom" name="type" />

                            <label htmlFor='cp-sale' className='checkbox-custom-label flex ml-2'>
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
                    <div className="mt-4 font">
                        <h1 className="font-bold text-4xl font-serif">Harshal</h1>
                        
                    </div>  
                </div>
                
            </section>


            
                
        

        
        </>
    )

}

export default HomeL2;