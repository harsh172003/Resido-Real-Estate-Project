import React from "react";
import Card from "./Cards/Card";
import Image from "/house1.jpg"

function Img()
{
    return(
        <>
        
            <div className="relative">
    <img
        src={Image}
        alt="House Image"
        className="w-full h-auto"
    />
    <div className="absolute top-0 left-0 right-0 bottom-0">
        {Card}
        <Card />
    </div>
    </div>
        </>
    )
}

export default Img;