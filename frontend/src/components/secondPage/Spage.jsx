import React from "react";

function Spage({ color, text, info, src }) {
  return (
    <div
      className={`${color} h-full flex flex-col justify-end items-center gap-2 w-1/2`}
    >
      <h3 className="text-white text-[27px] font-bold">{text}</h3>
      <h5 className="text-white px-8 text-[18px] w-90 text-center leading-6">{info}</h5>
      <img className="h-[77%] mt-4" src={src} alt="" />
    </div>
  );
}

export default Spage;
