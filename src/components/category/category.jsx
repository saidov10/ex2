import React from 'react'

export default function Category(props) {
 
  return (
    <div className='max-sm:w-[45%] w-[170px] border-[#0000004D] border rounded-[4px] flex items-center justify-center flex-col gap-[20px] p-[20px]'>
      <img src={props.img} alt="" />
      <h1>{props.h1}</h1>
    </div>
  )
}
