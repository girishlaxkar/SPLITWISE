import React from 'react'
import DashNav from '../DashNav/DashNav'
import { Link } from 'react-router-dom'
import FootPage from '../footerPage/FootPage'

function Contact() {
  return (
    <div>
        <DashNav color={"white"}/>
        <div className= ' mt-24 px-40 flex gap-30 items-end'>
            <div >
                <h1 className='text-[42px] font-bold'>Contact support</h1>
                <div className='text-2xl mt-8'>
                    <h3 className='font-bold'>✉️ Email</h3>
                    <Link className='text-green-800'>support@splitwise.com</Link>
                </div>
                <p className='mt-5'>We aim to reply to most support requests within 1 business day.</p>
            </div>
            <div>
                <h2 className='text-3xl font-bold'>❓ Frequently asked questions</h2>
                <Link className='text-2xl text-green-800'>https://feedback.splitwise.com</Link>
                <p className='mt-5'>Find answers to common questions about Splitwise.</p>
            </div>
        </div>
    </div>
  )
}

export default Contact