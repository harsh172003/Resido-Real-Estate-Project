
import React from 'react';


function Form() {
return (
    <> 
<div class=" w-3/5  m-auto p-10 shadow-md rounded-md border-2 mb-40 mt-40">
<h2 class="text-2xl font-bold mb-6 text-center">Register</h2>
<form>
    <div className='flex'>
    <input type="text" id="first_name" name="first_name" class='w-1/2 p-4 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 m-2'  placeholder="Enter your first name" />
    
    <input type="text" id="last_name" name="last_name" class="w-1/2 p-4 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 m-2 " placeholder="Enter your last name" />
    </div>
    <div className='flex'>
    <input type="email" id="email" name="email" class="w-1/2 p-4 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 m-2" placeholder="Enter your email" />
    
    
    <input type="text" id="username" name="username" class="w-1/2 p-4 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 m-2" placeholder="Enter your username" />
    </div>
    
    <div className='flex'>
    <input type="password" id="password" name="password" class="w-1/2 p-4 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 m-2" placeholder="Enter your password" />
    
    
    <input type="password" id="confirm_password" name="confirm_password" class="w-1/2 p-4 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 m-2 " placeholder="Confirm your password" />
    </div>
    
    <div className='flex'>
    <input type="text" id="first_name" name="first_name" class='w-1/2 p-4 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 m-2    '  placeholder="Phone" />
    </div>

    <button type="submit" class="w-full bg-green-400 border border-green-300 text-white p-4 rounded-md transition duration-300 ease-in-out hover:bg-green-300 hover:border-green-400 focus:outline-none focus:bg-green-400 focus:border-green-400 m-2">Register</button>
</form>
</div>





    </>
);
}






export default Form;
