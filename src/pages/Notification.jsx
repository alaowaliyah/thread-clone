import React from 'react'
import { Outlet } from "react-router-dom";
import copy from "../assets/copy-document.png"
import more from "../assets/more (2).png"
import car from "../assets/car.jpeg"
import image from "../assets/image.png"
import gif from "../assets/gif.png"
import happy from "../assets/happy.png"
import poll from "../assets/poll.png"
import location from "../assets/location.png"
import display from "../assets/display.png"
import mee from "../assets/meeee.jpg"

const Notification = () => {
  

  
  return (
    <>
      <div>
        <div className='h-70 w-160 bg-white border border-gray-300 rounded-2xl flex-row ml-100 mt-[-340px]'>
          <div className='flex gap-50 pt-5 pl-4'>
            <h1 className='text-lg cursor-pointer'>Cancel</h1>
            <h1 className='font-bold'>New thread</h1>
            <div className='flex gap-3 cursor-pointer '>
            <img className='h-6 w-6' src={copy} alt="" />
            <img className='h-6 w-6' src={more} alt="" />
            </div>

            
          </div>
          <div className='h-0.5 w-50% bg-gray-300 mt-5'></div>
          <img className='h-10 w-10 rounded-full ml-5 mt-5' src={mee} alt="" />
          <div className='flex ml-18 mt-[-43px]'>
            <h1>lee_yah21</h1>
            <h1 className='text-gray-400 pl-2'>Add a topic</h1>

          </div>
          <input className='ml-18 mt-[-20px] outline-0' type="text" placeholder='What new ?' />
          <div className='h-9 w-0.5 bg-gray-300 ml-10 mt-3 '> </div>
          <div className='flex gap-4 ml-18 mt-[-28px]  '>
            <img className='h-5 w-5 cursor-pointer' src={image} alt="" />
            <img className='h-5 w-5 cursor-pointer' src={gif} alt="" />
            <img className='h-5 w-5 cursor-pointer' src={happy} alt="" />
            <img className='h-5 w-5 cursor-pointer' src={poll} alt="" />
            <img className='h-9 w-9 mt-[-7px] cursor-pointer' src={location} alt="" />
          </div>

          <div className='flex'>
            <img className='h-5 w-5 rounded-full ml-8 mt-4' src={mee} alt="" />
            <h1 className='text-gray-300 ml-5 mt-3'>Add to thread</h1>
          </div>

          <div className='flex'>
            <h1 className='text-gray-300 ml-7 mt-5 cursor-pointer'>Your followers can reply & quote</h1>
            <div className='ml-10'>
              <h1 className='h-8 w-17 rounded-lg bg-white outline-0 ml-60 mr-3 mt-5 pl-4 pt-1 text-gray-400 cursor-pointer border border-gray-100' >Post</h1>
            </div>
            
          </div>
          
          

         
          
          



          

        </div>
      </div>
        
    
        <Outlet/>
        
    </>

    
  )
}

export default Notification
