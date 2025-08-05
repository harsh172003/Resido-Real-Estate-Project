import React from "react";
import Header from "./Header";
import Img from "./Img";
import ListCard from "./Cards/ListCard";
import ZoomCard from "./Cards/ZoomCard";
import b2 from "/banner2.jpg";
import ContinueCard from "./Cards/ContinueCard";
import Contact from "./Footer";
import img from "/bookmark.png"
function Features()
{
    return(
        <>
        
        
        <section className=" p-20 bg-gray-100 h-max tracking-wide">
                <div className="text-center">
                    <h1 className="font-bold text-3xl m-2">Explore Good Places</h1>
                    <p className="text-lg">At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores</p>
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
        
        <div className="mt-6 text-center ">
            <button type="text" className="text-lg text-green-600 bg-green-200 rounded-lg border-2 border-green-400 w-max px-8 py-4">Browse More Properties</button>
        </div>
        
</section>


<section className=" p-20 bg-gray-100 h-max tracking-wide">
                <div className="text-center">
                    <h1 className="font-bold text-3xl m-2">Find By Locations</h1>
                    <p className="text-lg">At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores</p>
                </div>

                {/* Series Of Houses */}
        <div className="justify-center">
            <div className="flex  ">
                <ZoomCard/>
                <ZoomCard/>
                <ZoomCard/>
            </div>
            <div className="flex">
            <ZoomCard/>
            <ZoomCard/>
            <ZoomCard/>
            </div>
            <div className="flex">
            <ZoomCard/>
            <ZoomCard/>
            <ZoomCard/>
            </div>
        </div>
        
        <div className="mt-6 text-center ">
            <button type="text" className=" tracking-wide text-lg text-green-600 bg-green-200 rounded-lg border-2 border-green-400 w-max px-8 py-4">Browse More Properties</button>
        </div>
</section>

<section className=" p-20 bg-gray-100 h-max text-center">
                <div className="text-center tracking-wide">
                    <h1 className="font-bold text-3xl m-2 font-muli">How It Works?</h1>
                    <p className="text-lg">At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores</p>
                </div>
                
                <div className="flex">
                    <div className="p-6 flex-col flex tracking-wide items-center justify-center  w-96 m-8 ">
                        <div className=" bg-green-100 border-green-300 border-2 w-min  p-6 transform rotate-45 rounded-2xl  ">
                        <img className="size-6" src={img} />
                        </div>
                        <h1 className="font-bold text-xl my-2">Evaluate Property</h1> 
                        <p className="text-sm">There are many variations of passages of Lorem Ipsum available, but the majority have Ipsum available.</p>
                        
                    </div>
                    
                    <div className="p-6 flex-col flex tracking-wide items-center justify-center  w-96 m-8 ">
                        <div className=" bg-orange-100 border-orange-300 border-2 w-min  p-6 transform rotate-45 rounded-2xl  ">
                        <p className="text-xl">H</p>
                        </div>
                        <h1 className="font-bold text-xl my-2">Meet Your Agent</h1> 
                        <p className="text-sm">There are many variations of passages of Lorem Ipsum available, but the majority have Ipsum available.</p>
                        
                    </div>

                    <div className="p-6 flex-col flex tracking-wide text-center items-center   justify-center  w-96 m-8 ">
                        <div className=" bg-sky-100 border-sky-300 border-2 w-min  p-6 transform rotate-45 rounded-2xl  ">
                        <p className="text-xl ">H</p>
                        </div>
                        <h1 className="font-bold text-xl my-2">Close The Deal</h1> 
                        <p className="text-sm">There are many variations of passages of Lorem Ipsum available, but the majority have Ipsum available.</p>
                        
                    </div>
                </div>
                
</section>




<section>
    <div className="relative">
        <img src={b2} alt="Your Image" className="w-full h-96 bg-center object-cover truncate brightness-75 " />
        <div className="absolute top-0 left-0 right-0 bottom-0 flex justify-center py-20 tracking-wide ">
        <div className="flex-col align-middle">
            <div className="text-center">
                <h1 className=" font-bold text-3xl text-white ">Search Perfect Place In Your City</h1>
                <p className="my-2 text-base text-white ">We post regulary most powerful articles for help and support.</p>
                <button type="text" className="bg-white px-6 py-4 rounded-lg text-black   hover:bg-blue-950 hover:text-orange-500 my-6">Explore More Property</button>
            </div>
        </div>
        </div>
    </div>
</section>

<section className=" p-20 bg-gray-100 h-max tracking-wide">
                <div className="text-center mb-8">
                    <h1 className="font-bold text-3xl m-2">News By Resido,3</h1>
                    <p className="text-lg">At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores</p>
                </div>

                {/* Series Of Houses */}
        <div className="flex justify-center">
            <div className="flex  ">
                <ContinueCard/>
                <ContinueCard/>
                <ContinueCard/>
            </div>
            
        </div>
        
        
</section>
        <Contact/>
        </>
    )
}

export default Features;