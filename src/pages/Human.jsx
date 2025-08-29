import React from 'react'
import { Outlet } from "react-router-dom"; 
import mee from "../assets/meeee.jpg"
import insta from "../assets/instagram (1).png"
 

const Human = () => {
  return (
    <>
     <div>
      <h1 className='ml-150 mt-[-480px] font-semibold'>Profile</h1>
      <div className='h-150 w-150 bg-white border border-gray-300 rounded-2xl flex-row ml-90 mt-5 '>
        <div className='flex gap-99 mt-7 ml-5'>
          <div>
            <h1 className='text-2xl font-bold '>Leeyah</h1>
            <h1>leey_ah21</h1>
          </div>
          
          <img className='h-20 w-20 rounded-full' src={mee} alt="" />
        </div>
        <div className='flex gap-113 mt-5'>
           <h1 className='text-gray-200 ml-5'>0 followers</h1>
           <img className='h-6 w-6' src={insta} alt="" />
        </div>
        <input className='h-9 w-145 bg-transparent border border-gray-200 rounded-lg pl-60 mt-5 ml-3' type="text" placeholder='Edit profile' />
        <div className='flex gap-25 ml-10 mt-3'>
          <h1 className='font-bold'>Threads</h1>
          <h1 className='text-gray-300'>Replies</h1>
          <h1 className='text-gray-300'>Media</h1>
          <h1 className='text-gray-300'>Repost</h1>
        </div>
        <hr className='text-gray-300 mt-3' />
        <input className='h-10 w-30 border border-gray-300 text-' type="text" placeholder='Start with thread' />
       
        

      </div>
    </div>

    <Outlet/>  
    </>
  )
}

export default Human
