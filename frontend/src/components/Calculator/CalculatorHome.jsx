import React, { Fragment } from "react";
import DashNav from "../DashNav/DashNav";
import { Link } from "react-router-dom";
import ApartmentRent from "../ApartmentRent/ApartmentRent";

function CalculatorHome() {
  const items = [
    {
      src: "/calHome.png",
      text: (
        <>
          How should you <br />{" "}
          <span className="font-semibold">split the rent</span> <br />
          in a new apartment?
        </>
      ),
    },
    {
      src: "/calHome2.png",
      text: (
        <>
          Should you get <br />{" "}
          <span className="font-semibold">renters insurance</span> ?
        </>
      ),
    },
  ];
  const item2 = [
    {
      h4: "Buying or selling used furniture?",
      src: "/sofa.png",
      text: (
        <>
          set a price with our <br />{" "}
          <span className="text-[16px] font-semibold">
            Furniture Caluculator
          </span>
        </>
      ),
    },
    {
      h4: "Staying over at a friend's place?",
      src: "sleeper.png",
      text: (
        <>
          Couch-surf fairly with our <br />{" "}
          <span className="text-[16px] font-semibold">Guest Caluculator</span>
        </>
      ),
    },
    {
      h4: "Loud neighbors? Can't sleep at night?",
      src: "/speaker.png",
      text: (
        <>
          Find out the cost with out <br />{" "}
          <span className="text-[16px] font-semibold">Noise Caluculator</span>
        </>
      ),
    },
    {
      h4: "Going on a trip with friends?",
      src: "/trip.png",
      text: (
        <>
          Share travel costs with our <br />{" "}
          <span className="text-[16px] font-semibold">Travel Caluculator</span>
        </>
      ),
    },
  ];

  return (
    <div className="w-screen h-screen text-center">
      <div className="mx-[17%]">
        <div className="mt-5 mb-6">
          <h2 className="text-4xl font-semibold mb-1">Fairness calculator</h2>
          <h5 className="text-[18px] text-gray-400">
            Wondering what's fair? Let us help:
          </h5>
        </div>

        <div className="flex items-center gap-8  h-[30%] w-full">
          {items.map((e, key) => (
            <Link to={key == 0 ? "rent" : "renters"}>
              <div
                className=" hover:bg-gray-300 flex items-center gap-4 h-[90%] border border-gray-300 bg-gray-200 p-8 rounded-xl"
                key={key}
              >
                <img className="h-[10%] w-[38%]" src={e.src} alt="" />
                <h3 className="text-2xl w-55 text-center ">{e.text}</h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex gap-2 justify-center h-[40%] text-center w-full mt-8">
          {item2.map((e) => (
            <div className="border h-full pt-1 pb-1.5 w-47 border-gray-400 rounded-xl group cursor-pointer ">
              <h4>{e.h4}</h4>
              <div className="border border-gray-300 ml-3.5 w-[85%] h-0"></div>
              <img className="h-38" src={e.src} alt="" />
              <h5 className="group-hover:underline">{e.text}</h5>
            </div>
          ))}
        </div>
        <h5 className="mt-8">
          Have a different sharing problem that needs solving?
          <Link to={"/contact"} className="text-[16px] text-blue-400">
            Ask Splitwise!
          </Link>{" "}
        </h5>
      </div>
    </div>
  );
}

export default CalculatorHome;
