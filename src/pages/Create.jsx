import React from 'react'
import { Outlet } from "react-router-dom";
import woman from "../assets/user-avatar.png"

const Create = () => {
  return (
    <>
    <div>
      <h1 className='ml-150 mt-[-480px] font-semibold'>Activity</h1>
      <div className='h-150 w-150 bg-white border border-gray-300 rounded-2xl flex-row ml-90 mt-5 '>
        <div className='flex gap-3'>
          <div className='h-11 w-11 rounded-full border border-gray-200 ml-10 mt-5 bg-gray-100'>
            <img className='h-6 w-6 ml-2 mt-2' src={woman} alt="" />

          </div>
          <h1 className='mt-7 font-semibold'>psyc_hii</h1>
          <h1 className='mt-7 text-gray-300'>1w</h1>
        </div>
        <h1 className='ml-24 text-gray-200 mt-[-12px]'>Follow suggestion</h1>
        <div className='h-0.5 w-126 bg-gray-300 ml-24'></div>

        <div className='flex gap-3'>
          <div className='h-11 w-11 rounded-full border border-gray-200 ml-10 mt-5 bg-gray-100'>
            <img className='h-6 w-6 ml-2 mt-2' src={woman} alt="" />

          </div>
          <h1 className='mt-7 font-semibold'>fausaylahh</h1>
          <h1 className='mt-7 text-gray-300'>1w</h1>
        </div>
        <h1 className='ml-24 text-gray-200 mt-[-12px]'>Follow suggestion</h1>
        <div className='h-0.5 w-126 bg-gray-300 ml-24'></div>

        
        
      </div>
    </div>
    


    

    <Outlet/>
    </>
  )
}

export default Create
