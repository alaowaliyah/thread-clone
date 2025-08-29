import React from "react";
import instagram from "../assets/instagram (2).png"



const Login = () => {
  return (
    <div className="flex items-center justify-center mr-30">
      <div className=" p-8 rounded-xl  w-96">
        <h1 className="text-sm font-bold mb-4 ml-9">Log in with your instagram account</h1>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username, phone or email"
            className="bg-gray-100 h-13 rounded-lg p-2 text-sm"
          />
          <input
            type="password"
            placeholder="Password"
            className="bg-gray-100 text-sm h-13 rounded-lg p-2"
          />
          <button
            type="submit"
            className="bg-black text-gray-400 text-xs rounded-lg h-11 p-2 hover:bg-gray-800"
          >
            Log In
          </button>
          <a className="text-xs text-gray-400 ml-30" href="">Forgot password?</a>
          <p className="text-gray-400 ml-40">or</p>

          <button
           className='flex h-15  w-70 border border-gray-300 pl-4 mt-4 ml-5 pt-2 cursor-pointer  gap-3 rounded-2xl'> <img className='h-9 w-9 mt-1  ' src={instagram} alt="" /> continue with Instagram</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
