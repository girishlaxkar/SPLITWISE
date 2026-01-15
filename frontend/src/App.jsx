import React from "react";
import Navbar from "./components/landingPage/Navbar";
import Middle from "./components/landingPage/Middle";
import Spage from "./components/secondPage/Spage";
import Fpage from "./components/forthPage/Fpage";
import Fipage from "./components/fifthpage/Fipage";
import SixPage from "./components/sixthPage/SixPage";
import FootPage from "./components/footerPage/FootPage";
import { Route, Routes, useLocation } from "react-router-dom";
import Login from "./components/login/Login";
import SignUp from "./components/signUp/SignUp";
import DashBoard from "./components/dashboard/DashBoard";
import Calculator from "./components/calculator/calculator";
import About from "./components/about/about";
import Job from "./components/Job/Job";

function App() {
  const location = useLocation();
  const path = location.pathname == "/login" || location.pathname == "/signUp" ||location.pathname == "/dashboard" || location.pathname == "/calculator" ||location.pathname=="/about" ||location.pathname == "/jobs";
  return (
    <div className="h-full w-screen">
      {/* first page */}
      {location.pathname != "/dashboard" && location.pathname != "/calculator" && location.pathname!="/about" && <Navbar />}
      <Routes>
        {/* <Route path="/" element={<Login />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/signUp" element={<h1><SignUp/></h1>} />
        <Route path="/dashboard" element={<DashBoard/>}/>
        <Route path="/calculator" element={<Calculator/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/jobs" element={<Job/>} />
      </Routes>

      {!path && <Middle />}

      {/* second page */}

      {!path && (
        <div className="w-screen h-[90vh] flex ">
          <Spage
            color={"bg-gray-600"}
            text={"Track balances"}
            src={"/track.png"}
            info={"Keep track of shared expenses vbalances, and who owes who."}
          />
          <Spage
            color={"bg-teal-600"}
            text={"Organize expenses"}
            src={"/organise.png"}
            info={
              "Split expenses with any group: trips, housemates, friends, and family."
            }
          />
        </div>
      )}


      {/* third page */}

      {!path && (
        <div className="w-screen h-[80vh] flex ">
          <Spage
            color={"bg-orange-600"}
            text={"Add expenses easily"}
            src={"/expenses.png"}
            info={"Quickly add expenses on the go before you forget who paid."}
          />
          <Spage
            color={"bg-gray-600"}
            text={"Pay friend back"}
            src={"/pay.png"}
            info={
              "Settle up with a friend and record any cash or online payment."
            }
          />
        </div>)}

      {/* forth page */}

      {!path && <Fpage />}

      {/* fifth page */}
      {!path && <Fipage />}

      {/* sixth page */}
      {!path && <SixPage />}

      {/* footer page */}

      {location.pathname != "/dashboard" && location.pathname != "/calculator"  &&   <FootPage />}

    </div>
  );
}

export default App;


