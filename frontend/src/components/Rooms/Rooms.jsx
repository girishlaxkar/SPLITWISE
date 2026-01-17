import React, { useState } from "react";

function Rooms({ roomCount }) {
  const [roomName, setRoomName] = useState("Room#");
  const [roomInfo, setRoomInfo] = useState(
  Array.from({ length: roomCount }, (_, i) => ({
    roomName: `Room#${i + 1}`,
    roomSize: "Normal",
    windowSize: "Normal",
    closetSize: "Normal",
    otherFactors: []
  }))
);
  const sizeOptions = [
    { label: "Tiny", value: 50 },
    { label: "Small", value: 65 },
    { label: "A bit small", value: 80 },
    { label: "Normal", value: 100 },
    { label: "Generous", value: 125 },
    { label: "Large", value: 160 },
    { label: "Enormous", value: 200 },
  ];
  const category = [
    { label: "None" },
    { label: "Normal" },
    { label: "Awesome" },
  ];

  const factors = [
    { factor: "Room shared by two people" },
    { factor: "Private full bath" },
    { factor: "Private half-bath" },
    { factor: "Bad sound isolation" },
    { factor: "Awkward room layout" },
    { factor: "No door" },
  ];
  const handleWindowSize = (e,i)=>{
    setRoomInfo(prev=>{
      const update= [...prev];
      update[i].windowSize = e.target.value;
      console.log(roomInfo);
      return update;
    })
  }
  const handleRoomSize = (e,i)=>{
    setRoomInfo(prev=>{
      const update= [...prev];
      update[i].roomSize = e.target.value;
      console.log(roomInfo);
      return update;
    })
  }
  const handleRoomName = (e,i)=>{
    const updateRoom =[...roomInfo];
    updateRoom[i].roomName = e.target.value;
    setRoomInfo([...updateRoom]);
    console.log(roomInfo);    
  }
  const handleClosetSize = (e,i)=>{
    setRoomInfo(prev=>{
      const update= [...prev];
      update[i].closetSize = e.target.value;
      console.log(roomInfo);
      return update;
    })
  }
  const handleOtherFactors = (e,i) =>{
    const update = [...roomInfo];
    const isChecked = e.target.checked;
    update[i] = {...update[i], otherFactors:isChecked ?[...update[i].otherFactors,e.target.value]:[...update[i].otherFactors.filter(item=>item !=e.target.value )]};
    setRoomInfo([...update]);    
    console.log(roomInfo);
  }
  return (
    <div className="mx-40 mt-6 flex flex-wrap justify-center gap-3 ">
      {Array.from({ length: roomCount }).map((_, i) => (
        <div className="bg-gray-100 p-3 rounded border border-gray-300" key={i}>

          {/* room name */}
          <label className="font-semibold text-[18px]" htmlFor="roomName">
            Room name:{" "}
          </label>
          <input
          onChange={(e)=>handleRoomName(e,i)}
            className="border text-[18px] border-gray-400 bg-white w-35"
            type="text"
            value={roomInfo[i]?.roomName||""}
            name="roomName"
            id="roomName"
          />

            {/* room size */}
          <div className="flex mt-2 gap-9">
            <div className="">
              <h2 className="font-semibold text-gray-400">
                HOW BIG IS THIS ROOM?
              </h2>
              {sizeOptions.map((e, j) => (
                <div key={j} className="flex w-50 items-center justify-between">
                  <div>
                    <input
                      type="radio"
                      name={`size-${i}`} // 👈 unique per room
                      id={`size-${i}-${e.label}`} // 👈 unique ID
                      value={e.label}
                      defaultChecked={e.label === "Normal"}
                      onChange={(e)=>handleRoomSize(e,i)}
                    />
                    <label htmlFor={`size-${i}-${e.label}`}>{e.label}</label>
                  </div>
                  <label
                    className="bg-black px-5 py-2 m-2 text-white"
                    htmlFor={`size-${i}-${e.label}`}
                  >
                    {e.value}
                  </label>
                </div>
              ))}
            </div>
            
            {/* windows */}
            
            <div>
              <div>
                <h2 className="font-semibold text-gray-400">WINDOWS:</h2>
                {category.map((e, j) => (
                  <div key={j}>
                    <input
                    value={e.label}
                    onChange={(e)=>handleWindowSize(e,i)}
                      type="radio"
                      name={`window-${i}`}
                      defaultChecked={e.label === "Normal"}
                      id={`size-${i}-${e.label}`}
                    />
                    <label htmlFor={`size-${i}-${e.label}`}>{e.label}</label>
                  </div>
                ))}
              </div>
              {/* closet */}
              <div>
                <h2 className="font-semibold text-gray-400 mt-4">CLOSET:</h2>
                {category.map((e, j) => (
                  <div key={j}>
                    <input
                      type="radio"
                      name={`closet-${i}`}
                      id={`size-${i}-${e.label}`}
                      value={e.label}
                      defaultChecked={e.label === "Normal"}
                      onChange={(e)=>handleClosetSize(e,i)}
                    />
                    <label htmlFor={`size-${i}-${e.label}`}>{e.label}</label>
                  </div>
                ))}
              </div>
              {/* other factors */}
              <div>
                <h2 className="font-semibold text-gray-400 mt-4">
                  OTHER FACTORS:
                </h2>
                {factors.map((e, j) => (
                  <div key={j}>
                    <input 
                    onChange={(e)=>handleOtherFactors(e,i)} 
                    value={e.factor} 
                    type="checkbox" 
                    name="factors" 
                    checked={roomInfo[i].otherFactors.includes(e.factor)}
                    id={e.factor} />
                    <label htmlFor={e.factor}>{e.factor}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Rooms;
