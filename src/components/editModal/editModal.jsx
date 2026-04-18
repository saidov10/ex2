import React from 'react'

export default function AddModal(props) {
    const {open,setOpen,setImg,setName,setPrice,img,name,price,saveEdit}=props
  return (
    <dialog open={open} onClose={()=>setOpen(false)} className='top-600'>
        <input className='border mx-2' type="text" value={img}   onChange={(e)=>setImg(e.target.value)} placeholder='Img'/>
        <input className='border mx-2' type="text" value={name}  onChange={(e)=>setName(e.target.value)} placeholder='Name'/>
        <input className='border mx-2' type="text" value={price} onChange={(e)=>setPrice(e.target.value)}  placeholder='Price'/>
        <button className='border px-2' onClick={saveEdit}> save</button>
        <button className='border px-2' onClick={()=>setOpen(false)}> close</button>
    </dialog>
  )
}
