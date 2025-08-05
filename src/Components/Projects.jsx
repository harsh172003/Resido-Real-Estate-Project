import React, { useState } from 'react';
import Card1 from './Cards/Card1';


function Projects()
{
    return(
        <>
            <section className="h-48 w-full bg-blue-800">
            <div className="px-36 py-16 ">
                <h1 className="font-bold text-3xl text-white mb-2 ">All Projects</h1>
                <p className="text-blue-300 text-xl ">Discover Our Projects</p>
                </div>
            </section>
            
            <section className="bg-gray-200">
                <div className="px-20 py-10">
                    <div className="bg-white p-6 justify-between flex">
                    <div>
                            <select className="p-4 bg-gray-100 mr-6 rounded-lg">                            
                                <option>North America</option>
                                <option>India</option>
                            </select>

                            <select className="p-4 bg-gray-100 mr-6 rounded-lg">                            
                                <option>Maharashtra</option>
                                <option>Bihar</option>
                            </select>

                            <select className="p-4 bg-gray-100 mr-6 rounded-lg">                            
                                <option>Mumbai</option>
                                <option>Nandurbar</option>
                            </select>

                            <select className="p-4 bg-gray-100 mr-6 rounded-lg">                            
                                <option>House</option>
                                <option>Villa</option>
                                <option>Apartment</option>
                                <option>Land</option>
                            </select>
                            {/* country city state */}
                        </div>
                        <div>
                            <button type='
                            text' className='bg-orange-400 p-2 h-15 w-40 rounded-lg text-2xl text-white'>Search</button>
                        </div>
                    </div>

                    <div>

                    </div>

                

            <div>
            <h1 className="font-bold text-gray-500 text-xl p-4 mt-6">Found 1-15 of 17 Results</h1>
            <div className='flex'>
            <Card1/>
            <Card1/>
            <Card1/>            
            </div>
            <div className='flex'>
            <Card1/>
            <Card1/>
            <Card1/>            
            </div>
            </div>
        </div>
            </section>

        </>
    )
}
    
export default Projects;
