import React from "react";

function AboutCard({ src , name, post, info }) {
  return (
      <div className="w-1/4 h-85 rounded-xl border overflow-visible border-gray-400 px-6 mt-4">
        <img
          className="rounded-full border-white border-4 mx-auto -mt-12 w-25 h-22"
          src={src}
          alt=""
        />
        <div className="mt-2 flex flex-col gap-3">
          <h2 className=" text-2xl font-semibold">{name}</h2>
          <h3 className="font-semibold">{post}</h3>
          <p className="leading-4.5 text-[15px]">
            {info}
          </p>
        </div>
      </div>
  );
}

export default AboutCard;
