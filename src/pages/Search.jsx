import React from 'react'

const Search = () => {
  return (
    <div className='flex-row ml-120 mt-[-480px]'>
        <h1>Search</h1>
        <div className='h-140 w-140 ml-[-200px] bg-white rounded-2xl border border-gray-300 mt-5'>
          <form className='  mr-4 h-10 px-1.5 '>
            <input className=' border border-gray-400 mt-5 rounded-2xl outline-0   ml-10  h-11 w-[90%] pl-5' type="text" placeholder='search' />
          </form>
          
        </div>


    </div>
  )
}

export default Search
