import React from "react";
import ZoomImage from "./ZoomImage";


function ZoomCard()
{
    return(
        <>
            <section>
                <div className="bg-gray-200 w-96  m-8 rounded-lg">
                    <div className=" ">
                        <ZoomImage/>
                    </div>
                    <div className="flex justify-between px-4 py-6">
                    <div >
                        <h1 className=" font-bold text-xl">Digital Hackzone</h1>
                        <p>5 Properties</p>
                    </div>
                    <div>
                        <button type="text" className="px-4 py-2 bg-emerald-500 rounded-full text-white hover:text-orange-500">></button>
                    </div>
                    </div>
            
                </div>
            </section>
        </>
    )
}

export default ZoomCard;