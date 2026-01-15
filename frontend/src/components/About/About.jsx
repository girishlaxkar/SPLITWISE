import React from "react";
import Navbar from "../landingPage/Navbar";
import DashNav from "../DashNav/DashNav";
import AboutCard from "../AboutCard/AboutCard";
import { team } from "../teams";

function About() {
    
  return (
    <div className="mt-7 w-screen">
      <DashNav h2Height={"2xl"} height={"[80%]"} imgWidh="12" color={"white"} />
      <div className="flex w-full gap-33 items-center justify-center pt-10">
        <div className="info w-[27%] leading-5">
          <h1 className="text-[42px] pb-15 tracking-wider font-bold">What is Splitwise?</h1>
          <p className="">
            Splitwise is a Providence, RI-based company that makes it easy to
            split bills with friends and family. We organize all your shared
            expenses and IOUs in one place, so that everyone can see who they
            owe. Whether you are sharing a ski vacation, splitting rent with
            roommates, or paying someone back for lunch, Splitwise makes life
            easier. We store your data in the cloud so that you can access it
            anywhere: on iPhone, Android, or on your computer.
          </p>
          <h4 className="font-medium text-[16px]">We focus on fairness</h4>
          <p>
            Most people want to be fair to each other, but sometimes they
            forget, or can’t decide on what fair is. In addition to helping
            people honor their debts, we provide mediation advice about fairness
            issues through our “fairness calculators.” These calculators turn
            our crowdsourced data into a neutral fairness opinion about your
            personal situation.
          </p>
        </div>
        <div>
          <img src="/aboutlog.svg" alt="" />
        </div>
      </div>
      <h1 className="mx-72 pt-4 text-4xl font-bold">Meet Team</h1>
      <div className="card flex gap-10 justify-center flex-wrap mx-47 mt-20">
        {
            team.map((e)=>(
                <AboutCard name = {e.name} post ={e.post} info = {e.info}  src = {e.src}/>
            ))
        }
      </div>
    </div>
  );
}

export default About;
