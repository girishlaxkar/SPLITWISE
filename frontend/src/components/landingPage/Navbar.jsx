import React, { Fragment } from 'react'
import { Link, Route, Router } from 'react-router-dom'
import Login from '../login/Login'

function Navbar() {
  return (
    <div className='flex  justify-between px-37 py-6'>
        <div className='flex items-center gap-2'>
        <img className='h-13 w-12' src="/logo.png" alt="" />
        <h2 className='text-xl font-bold'>Splitwise</h2>
        </div>
        <div className='flex gap-3'>
          <Link to={"/login"}><button className='text-teal-400 font-medium cursor-pointer'>Log in</button ></Link>
          <Link to={"/signUp"}><button className='bg-teal-400 text-white px-5 rounded-md font-medium cursor-pointer hover:scale-y-95 origin-bottom'>Sign up</button></Link>
        </div>
    </div>
  )
}

export default Navbar