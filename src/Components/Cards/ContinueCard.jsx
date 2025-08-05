import React from "react";
import h1 from "/h1.jpg";

function ContinueCard()
{
    const currentDate = new Date().toLocaleDateString();
    return(
        <>
            <section className="flex flex-col justify-center  m-4 w-min rounded-lg shadow-lg">
            <div className="m-2">
                    <img src={h1}/>
            </div>
                <div className="size-96 h-max  pl-4 leading-8 mb-6">                   
                    <h1 className="mb-2">{currentDate}</h1>
                    <a href="#" className="font-bold hover:text-orange-500 text-lg ">Average U.S. Rental Price Hits A Two-Year High</a>
                    <p className="mb-6">Hic optio officiis quaerat consequuntur quas deleniti quaerat. Nihil rerum et culpa dolore. Unde harum magni in tenetur et eum. Ut aut explicabo perspiciatis consequatur at veniam beatae.</p>
                    <a href="#" className="text-orange-500 text-xl font-serif italic ">Continue ➝</a>
                </div>
            </section>
        </>
    )
}



export default ContinueCard;