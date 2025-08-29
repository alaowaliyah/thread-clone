import React from 'react'
import thread from ".././assets/threads (1).png"
import home from "../assets/home.png"
import search from "../assets/search (2).png"
import plus from "../assets/plus-sign.png"
import love from "../assets/heart.png"
import user from "../assets/user-avatar.png"
import { Outlet, Link } from 'react-router-dom'
import insta from "../assets/instagram (1).png"
import { useLocation } from 'react-router-dom'


const Home = () => {
  const location = useLocation();

  const hideSectionNav = location.pathname.startsWith("/login");
  const hideSectionNotification = (location.pathname.startsWith("/notification") || location.pathname.startsWith("/create") || location.pathname.startsWith("/human"));
  return (
    <>
      {!hideSectionNav  && 
        <div className='flex'>
          <div >
            <div className='flex gap-100 mt-5 ml-6'>
              <img className='h-9 w-9 cursor-pointer' src={thread} alt="" />
              <h1 className='cursor-pointer font-semibold'></h1>
            </div>

            <div className='grid gap-8 mt-20 ml-5'>
              <div className='w-15 h-12 hover:bg-gray-100 items-center justify-center rounded'>
                <Link to="/"><img className='h-8 w-8 pl-3 pt-2 ' src={home} alt="" /></Link>
                
              </div>
            <div className='w-15 h-12 hover:bg-gray-100 items-center justify-center rounded'>
              <Link to="/search"><img className='h-9 w-9 pl-3 pt-2' src={search} alt="" /></Link>
            </div>
              
              <div className='w-15 h-12 hover:bg-gray-100 items-center justify-center rounded'>
                <Link to="/notification"><img className='h-7 w-8 pl-3 pt-2' src={plus} alt="" /></Link>
              </div>
              
              <div className='w-15 h-12 hover:bg-gray-100 items-center justify-center rounded'>
                <Link to="/create"><img className='h-9 w-10 pl-3 pt-2' src={love} alt="" /></Link>
              </div>
              
              <div className='w-15 h-12 hover:bg-gray-100 items-center justify-center rounded cursor-pointer'>
                <Link to="/human"><img className='h-9 w-10 pl-3 pt-2' src={user} alt="" /></Link>
              </div>
              



            </div>
            
          </div>
          
          {!hideSectionNotification && 
            <div className='h-60 w-75 bg-gray-100 mt-17 ml-100 text-center rounded-2xl'>
              <h1 className='font-bold text-1xl pt-6'>Login in or sign up for Threads</h1>
              <p className='w-60 ml-3 text-sm text-gray-400 pt-2 '>See what people are talking about join the conversation</p>
              <button className='flex h-15 w-60 bg-white pl-4 mt-4 ml-5 pt-2 cursor-pointer  gap-3 rounded-2xl'> <img className='h-5 w-5 mt-1  ' src={insta} alt="" /> continue with Instagram</button>
              <Link to="/login"><button className='text-xs text-gray-400 pt-5 cursor-pointer'>Log in with your username instead</button></Link>
            </div>
          }
        </div>
      }
        
        <Outlet/>
    </>
      
    
  )
}

export default Home




















