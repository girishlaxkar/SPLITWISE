import React from "react";
import { Link } from "react-router-dom";
import { team } from "../teams";

function Job() {
  const jobs = [
    {
      job: "Software Engineer, Backend",
      location: "Providence/New York/Los Angeles/Remote. Mid-level and above",
    },
    {
      job: "Server Engineering Manager, Pro Growth",
      location: "Providence/New York/Los Angeles/Remote",
    },
    {
      job: "Customer Support",
      location: "Providence/Los Angeles/Remote",
    },
    {
      job: "Data Scientist",
      location: "Providence/New York/Los Angeles/Remote",
    },
  ];

  return (
    <div className="w-screen">
      <nav className="bg-teal-400 w-screen h-60 text-white">
        <div className=" pt-5 flex items-center justify-center gap-3">
          <img src="jobLogo.svg" alt="" />
          <h1 className="text-9xl font-bold">Hey You.</h1>
        </div>
        <h5 className="text-[28px] pt-6 text-center">
          Yes,<span className="font-semibold">you</span>. Want to come work for
          splitwise?
        </h5>
      </nav>
      <div className="mid flex justify-center gap-14 mt-12">
        <div className="flex flex-col gap-4 w-145">
          <h1 className="text-4xl font-semibold">
            Help Splitwise strengthen millions of relationships
          </h1>
          <p className="text-gray-800">
            Splitwise’s mission is to remove the stress, awkwardness, and
            confusion that money places on our most important relationships.
            We’ve built the world’s most popular mobile apps for managing
            interpersonal finances, and we help millions of people stay on the
            same page about money every month. We’re on a journey to do even
            more for our customers, and are passionate about building a
            world-class product and solving important social problems through
            technology and design.
          </p>
          <p className="text-gray-800">
            For many years, we were a small tech company headquartered in
            Providence, RI — but we now have remote employees in a wide variety
            of locations across the US. We are continuing to grow our team
            significantly, both in-person and fully remote (currently only for
            US-based employees). We offer competitive compensation, great
            benefits, and equity in Splitwise, as well as the opportunity to
            work with our wonderful team.
          </p>
          <p className="text-gray-800">
            Interested? Let us know at{" "}
            <Link className="text-blue-500">jobs@splitwise.com.</Link>
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-xl font-bold ml-6">OPENS JOBS AT SPLITWISE</h2>
          <div className="max-w-2xl mx-auto p-6">
            {jobs.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-lg p-4 mb-4 hover:shadow-lg transition"
              >
                <h2 className="text-lg font-semibold text-gray-800">
                  <Link className="text-blue-500 hover:underline">
                    {item.job}
                  </Link>
                </h2>
                <h5 className="text-sm text-gray-600 mt-1">{item.location}</h5>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ backgroundImage: "url('/jobImg.png')" }} className="img bg-cover w-screen bg-center h-[50vh] pt-20">
        <div className="w-[25%] ml-[55%] text-left ">
          <h1 className="text-4xl w-[69%] mb-2">
            Made with 😀️ in Providence, RI
          </h1>
          <h4 className="">Our office is at the heart of the city’s tech scene.</h4>
        </div>
      </div>
      <div className="w-screen mb-5 bg-gray-700 text-center px-84 text-white ">
        <h1 className="mb-5">Join a growing team</h1>
        <div className="flex flex-wrap justify-center items-center gap-20">
            {
                team.map((e)=>(
                    <div className="flex flex-col items-center justify-center w-3=40" >
                        <img className="h-24 w-28" src={e.src} alt="" />
                        <h4 className="font-semibold">{e.name}</h4>
                        <h4 className="text-[15px] tracking-tight">{e.post}</h4>
                    </div>
                ))
            }
        </div>
      </div>
    </div>
  );
}

export default Job;
