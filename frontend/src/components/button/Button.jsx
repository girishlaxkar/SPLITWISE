import React from 'react'

function Button({tag,color,text="black"}) {
  return (
    <button className={`cursor-pointer px-7 py-3 text-[22px] font-semibold text-${text} rounded-md bg-${color}`}>{tag}</button>
  )
}

export default Button