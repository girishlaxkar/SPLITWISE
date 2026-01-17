import React from 'react'
import DashNav from '../DashNav/DashNav'
import { Outlet } from 'react-router-dom'
import CalFooter from './CalFooter.jsx'

function Calculator() {
  return (
    <div className='h-screen w-screen'>
        <DashNav color={"teal-400"}/>
        <div className='flex flex-col h-[86.8%] justify-between mt-10'>
        <Outlet/>
        <CalFooter/>
        </div>
    </div>
  )
}

export default Calculator