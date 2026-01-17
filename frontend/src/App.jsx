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
import About from "./components/about/about";
import Job from "./components/Job/Job";
import UserProtectWrapper from "./components/userProtected/UserProtectWrapper";
import Contact from "./components/Contact/Contact";
import ApartmentRent from "./components/ApartmentRent/ApartmentRent";
import CalculatorHome from "./components/Calculator/CalculatorHome";
import Calculator from "./components/calculator/calculator";
import DashBoard2 from "./components/dashboard/DashBoard2";
import Account from "./components/Account/Account";

function App() {
  const location = useLocation();
  const path =
    location.pathname == "/login" ||
    location.pathname == "/signUp" ||
    location.pathname == "/dashboard" ||
    location.pathname == "/calculator" ||
    location.pathname == "/about" ||
    location.pathname == "/jobs" ||
    location.pathname == "/contact" ||
    location.pathname == "/calculator/rent"||
    location.pathname == "/setting/account";
  return (
    <div className="h-full w-screen">
      {/* first page */}
      {location.pathname != "/dashboard" &&
        location.pathname != "/calculator" &&
        location.pathname != "/about" &&
        location.pathname != "/contact" &&
        location.pathname != "/setting/account" &&
        location.pathname != "/calculator/rent" && <Navbar />}
      <Routes>
        {/* <Route path="/" element={<Login />} /> */}
        <Route path="/login" element={<Login />} />
        <Route
          path="/signUp"
          element={
            <h1>
              <SignUp />
            </h1>
          }
        />
        <Route
          path="/contact"
          element={
            <UserProtectWrapper>
              <Contact />
            </UserProtectWrapper>
          }
        />
        <Route
          path="/dashboard"
          element={
            <UserProtectWrapper>
              <DashBoard/>
            </UserProtectWrapper>
          }
        />
        <Route
          path="/calculator"
          element={
            <UserProtectWrapper>
              <Calculator />
            </UserProtectWrapper>
          }
        >
          <Route index element={<CalculatorHome />} />
          <Route path="rent" element={<ApartmentRent />} />
        </Route>
        <Route
          path="/about"
          element={
            <UserProtectWrapper>
              <About />
            </UserProtectWrapper>
          }
        />
        <Route
          path="/jobs"
          element={
            <UserProtectWrapper>
              <Job />
            </UserProtectWrapper>
          }
        />
      <Route
          path="/setting/account"
          element={
            <UserProtectWrapper>
              <Account/>
            </UserProtectWrapper>
          }
        />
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
        </div>
      )}

      {/* forth page */}

      {!path && <Fpage />}

      {/* fifth page */}
      {!path && <Fipage />}

      {/* sixth page */}
      {!path && <SixPage />}

      {/* footer page */}

      {location.pathname != "/dashboard" &&
        location.pathname != "/calculator" &&
        location.pathname != "/setting/account" &&
        location.pathname != "/calculator/rent" && <FootPage />}
    </div>
  );
}

export default App;
