import React from 'react';
import imageSrc from '/logo.png'


function Header()
{
    return(
        <>
        
        <section className='w-full truncate'>
            <div className="p-4 bg-blue-900 flex justify-between text-white">
                <div>
                    <select className='bg-transparent font-bold ml-20 cursor-pointer '>
                        <option className='bg-white text-black'>English</option>
                        <option className='bg-white text-black'>Tieng Viet</option>
                    </select>
                </div>

            <div className='flex'>
                <div className='bg-transparent mr-1'>
                    <a href="#" className='text-center  '>&#9829; Wishlist </a>
                </div>

                
                <select className='bg-transparent font-bold ml-20 cursor-pointer'>
                    <option className='bg-white text-black'>USD</option>
                    <option className='bg-white text-black'>VND</option>
                </select>
                </div>
            </div>
        </section>

        <section className='p-4 w-full bg-slate-100 flex justify-around sticky top-0 z-10'>
            <img src={imageSrc} alt='resido logo' className='w-40 h-14 ml-20 '></img>
            <div className='p-4 text-lg '>
                <a href='#' className='p-4 hover:text-green-300'>Home</a>

                <a href='#' className='p-4 hover:text-green-300 cursor-pointer'>Listings</a>
                <a href='#' className='p-4 hover:text-green-300'>Projects</a>
                <a href='#' className='p-4 hover:text-green-300'>Features</a>
                <a href='#' className='p-4 hover:text-green-300'>Pages</a>
                <a href="#" className='p-4 hover:text-green-300'>Sign Up</a>
            </div>

            <div className=' text-lg flex '>
                <a href="#" className='text-green-500 p-4  ' >✚ Add Property</a>
                
                <button type='text' className='bg-blue-950 text-white p-4 ml-2 rounded-lg text-center'>Sign Up</button>
            </div>
        </section>




        </>





    )
}

export default Header;