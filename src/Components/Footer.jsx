import React from "react";
import imageSrc from "/logo-light.png";
function Contact()
{
    return(
        <>
            <div>
<section className=' bg-orange-500 p-10  w-full '>
    <div className='flex justify-between'>
        <div className='ml-16  '>
            <h1 className='font-bold text-2xl '>Want To Become A Real Estate Agent?</h1>
            <p>We'll help you to grow your career and growth.</p>
        </div>
        
    <div>
        <button type='text' className='w-48 p-6  bg-black  text-white text-center  rounded-3xl border-black color-black '>Sign Up</button>
    </div>
</div>
</section>

<section className='bg-blue-950 pl-16 pt-32 pb-20 flex truncate'>
    <div className='text-blue-600 ml-8 p-2 leading-10 text-l'>
        <img src={imageSrc} alt='Resido Logo' className='w-40 h-10'    />
        <p>Collins Street West, Victoria 8007, Australia.</p>
        <p>+1 246-345-0695</p>
        <p>info@example.com</p>
    </div>


    <div>
        <p className='font-bold text-white ml-8 p-2 text-xl'>About</p>
        <ul className='text-blue-600 ml-8 p-2 leading-10 text-l'>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Terms & Conditions</li>
        </ul>
    </div>

    <div>
        <p className='font-bold text-white ml-8 p-2 text-xl'>More Information</p>
        <ul className='text-blue-600 ml-8 p-2 leading-10 text-l'>
            <li>All Properties</li>
            <li>Houses for sale</li>
            <li>Houses for rent</li>
        </ul>
    </div>

    <div>
        <p className='font-bold text-white ml-8 p-2 text-xl'>News</p>
        <ul className='text-blue-600 ml-8 p-2 leading-10 text-l'>
            <li>Latest News</li>
            <li>House architecture</li>
            <li>House design</li>
            <li>Building Material</li>
        </ul>
    </div>

    <div className='ml-20'>

        <p className='font-bold text-white p-2 text-xl mb-10'>Download Apps</p>
    <div className='border-solid border-2 border-slate-500 text-white pl-8 pt-3 pr-24 pb-3  mb-8'>
    <a href="#" className=' text-lg '>Google Play</a>
    <p>Get It Now</p>
    </div>

    <div className='border-solid border-2 border-slate-500 text-white pl-8 pt-3 pr-24 pb-3  mb-16'>
    <a href="#" className=' text-lg '>App Store</a>
    <p>Now It Available</p>
    </div>

    <p className='font-bold text-white  p-2 text-xl mb-5'>Subscribe</p>
    <input type='text' placeholder='Enter Your Mail' className='p-5 rounded-lg' />
    <button type='text' className='ml-2 p-5   bg-black  text-white text-center  rounded-lg border-black color-black '>Subscribe</button>
    
    


    </div>

    
</section>
</div>

        </>
    )
}

export default Contact;