import React from 'react'
import car from "../assets/car.jpeg"
import woman from "../assets/woman.jpg"
import love from "../assets/heart.png"
import comment from "../assets/comment.png"
import repeat from "../assets/repeat.png"
import send from "../assets/send.png"
import mee from "../assets/meeee.jpg"

const Home = () => {
  return (
    <div className='flex-row ml-120 mt-[-480px]'>
      <h1>Home</h1>
      <div className='h-300 w-140 ml-[-200px] bg-white rounded-2xl border border-gray-300 mt-5'>
        <div className='flex gap-3 mb-5 '>
          <img className='h-10 w-10 ml-4 mt-4 rounded-full cursor-pointer' src={mee} alt="" />
          <input className='outline-0 mt-3' type="text" placeholder='what new ?' />
          <div>
            <h1 className='h-8 w-16 mt-6 pl-4 pt-0.5 ml-50 cursor-pointer rounded-lg bg-white border border-gray-200'>Post</h1>

          </div>

        </div>
        <hr className='text-gray-300 w-full' />
        <div>
          <div className='flex cursor-pointer'>
            <img className='h-9 w-9 rounded-full ml-4 mt-3 cursor-pointer' src={car} alt="car" />
            <div>
              <p className='ml-3 mt-3 font-semibold'>Pooja-prajapat529 <span className='font-light'>8h</span> </p>
              <p className='ml-3' >Ram Ram Sa</p>
              
            </div>
            

          </div>
          
          <img className='h-100 w-60 ml-10 mt-5 rounded-2xl' src={woman} alt="" />
          <div className='flex ml-10 mt-5 gap-6 cursor-pointer'>
            <img className='h-5 w-5' src={love} alt=""  /> <span>31</span>
            <img className='h-6 w-6' src={comment} alt="" /> <span>2</span>
            <img className='h-5 w-5' src={repeat} alt="" />
            <img className='h-5 w-5' src={send} alt="" />

          </div>
            <hr className='text-gray-300' />
          <div className='flex'>
            <img className='h-9 w-9 rounded-full ml-4 mt-3' src={car} alt="car" />
            <div>
              <p className='ml-3 mt-3 font-semibold'>Pooja-prajapat529 <span className='font-light'>8h</span> </p>
              <p className='ml-3' >Ram Ram Sa</p>
            </div>
        
          </div>
          <img className='h-100 w-60 ml-10 mt-4 rounded-2xl' src={woman} alt="" />
          <div className='flex ml-10 mt-5 gap-6'>
            <img className='h-5 w-5' src={love} alt=""  /> <span>31</span>
            <img className='h-5 w-5' src={comment} alt="" /> <span>2</span>
            <img className='h-5 w-5' src={repeat} alt="" />
            <img className='h-5 w-5' src={send} alt="" />

          </div>
          

        </div>
          
      </div>
    </div>
  )
}

export default Home
