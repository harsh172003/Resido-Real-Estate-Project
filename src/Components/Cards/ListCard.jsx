import React from "react";
import Rating from "../Rating";
import h1 from "/h1.jpg";
function ListCard() {
return (
    <>
    <div className="rounded-lg w-2/4 m-8 bg-gray-200 ">
        <div>
          <div className="bg-auto ">
            <img src={h1} className="rounded-lg"></img>
          </div>

          <div className=" w-full h-max flex justify-between">
            <div className="p-4">
              <a href="#" className="font-bold hover:text-orange-500">
                4113 Holiday Drive
              </a>
              <Rating rating={4} />
              <p className="bg-indigo-200 text-indigo mt-2 w-max px-4 py-1 rounded-lg border-green border-2 rounded-2xl">
                Rent
              </p>
            </div>
            <div>
              <div className="flex justify-right">
                <h1 className="text-orange-500 text-2xl font-bold m-4">
                  $1400000
                </h1>
              </div>
            </div>
          </div>
          </div>
          <div className="flex justify-end  ">
            <p className="m-3">1 Bed</p>
            <p className="m-3">2 Bath</p>
            <p className="m-3">112 m</p>
          </div>
        
          <div className="justify-between flex p-4 border-t-2 border-black-400 ">
            <a href="#" className="text-gray-500" >&#x1F4CD; Hampton</a>
            <button type="text" className="bg-green-400 px-4 py-2 rounded-lg ">View</button>
          </div>
        

        
      </div>
</>
    );
}

export default ListCard;
