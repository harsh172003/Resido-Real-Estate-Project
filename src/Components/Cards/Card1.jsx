import React from "react";
import h1 from '/h1.jpg'
function Card1()
{
    return(
        <>
            <section>
                <div className="bg-white w-min m-6 rounded-lg">
                    <div className="w-96 ">
                        <img src={h1} className="h-90 "/>
                    </div>
                    <div className="p-6 pb-16 leading-7 ">
                        <a href="#" className="hover:text-orange-500 font-bold text-xl">Harshal Joshi</a>
                        <p className="">Placeat omnis dignissimos blanditiis rem aut molestias. Et rerum quam dicta. Dolorum omnis autem nisi optio et. Laboriosam</p>
                    </div>

                <div className="justify-between flex p-4 border-t-2 border-black-200 ">
                    <a href="#" className="text-gray-500" >&#x1F4CD; Hampton</a>
                    <p>0 Properties</p>
                </div>
                    
                </div>
            </section>
        </>
    )
}

export default Card1;