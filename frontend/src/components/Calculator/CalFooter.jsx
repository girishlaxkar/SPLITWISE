import React from 'react'
import { Link } from 'react-router-dom'

function CalFooter() {
  return (
        <footer className="flex justify-center items-start gap-24 bg-gray-700 text-white mt-16 pb-7 pt-4">
            <div className="text-center">
                <h2 className="text-[26px] mb-3">Made with ☻ in Providence, RI, USA</h2>
                <h5>Copyright © 2026 Splitwise, Inc. All rights reserved.</h5>
            </div>
            <div className="flex gap-2 items-center mt-2 ">
                <Link className="hover:underline decoration-dotted" to={"/about"}>About</Link>
                <div className="w-0 h-3 border border-white"></div>
                <Link className="hover:underline decoration-dotted" to={"/jobs"}>Jobs</Link>
                <div className="w-0 h-3 border border-white"></div>
                <Link className="hover:underline decoration-dotted" to={"/calculators"}>Calculators</Link>
                <div className="w-0 h-3 border border-white"></div>
                <Link className="hover:underline decoration-dotted" to={"/blog"}>Blog</Link>
                <div className="w-0 h-3 border border-white"></div>
                <Link className="hover:underline decoration-dotted" to={"/terms"}>Terms</Link>
                <div className="w-0 h-3 border border-white"></div>
                <Link className="hover:underline decoration-dotted" to={"/press"}>Press</Link>
                <div className="w-0 h-3 border border-white"></div>
                <Link className="hover:underline decoration-dotted" to={"/API"}>api</Link>
                <div className="w-0 h-3 border border-white"></div>
                <Link className="hover:underline decoration-dotted" to={"/contact"}>Contact us</Link>
                
            </div>
        </footer>
  )
}

export default CalFooter