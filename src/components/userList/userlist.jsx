import React, { useEffect, useState } from 'react'
let api="https://6994558bfade7a9ec0f51124.mockapi.io/students"
import axios from "axios"
import UserItem from '../userItem/userItem'
import AddModal from '../addModal/addModal'
import EditModal from '../editModal/editModal'
import InfoModal from '../infoModal/InfoModal'
export default function Userlist() {
    const [users,setUsers]=useState([])
    const [open,setOpen]=useState(false)
    const [openInfo,setOpenInfo]=useState(false)
    const [img,setImg]=useState("")
    const [name,setName]=useState("")
    const [price,setPrice]=useState("")
    const [openEdit,setOpenEdit]=useState(false)
    const [imgEdit,setImgEdit]=useState("")
    const [nameEdit,setNameEdit]=useState("")
    const [idx,setIdx]=useState(null)
    const [priceEdit,setPriceEdit]=useState("")
    const [user,setUser]=useState({})
    async function get() {
        try {
            let {data}=await axios.get(api)
            setUsers(data)
        } catch (error) {
            console.error(error);
        }
    }

    const handleDelete=async(id)=>{
        try {
            await axios.delete(api+"/"+id)
            get()
        } catch (error) {
            console.error(error);
            
        }

    }
 

   const handleOpenEdit = (e) => {
  setOpenEdit(true)
  setImgEdit(e.img)
  setNameEdit(e.name)
  setPriceEdit(e.price)
  setIdx(e.id)
}

    const save=async()=>{
        try {
            await axios.post(api,{img:img,name:name,price:price})
            get()
            setOpen(false)
             setImg("")
            setName("")
            setPrice("")
        } catch (error) {
            console.error(error);
            
        }
    }

    const saveEdit=async()=>{
        try {
            await axios.put(api+"/"+idx,{img:imgEdit,name:nameEdit,price:priceEdit})
            get()
            setOpenEdit(false)
        } catch (error) {
            console.error(error);
            
        }
    }

    useEffect(()=>{
        get()
    },[])
  return (
    <>
    <button className='border mx-2' onClick={()=>setOpen(true)}>add</button>
    <div className='flex items-center px-[60px] justify-between flex-wrap mt-20 gap-[20px_0px] max-sm:px-[20px]'>
        
      {users.map((e)=>(
        <UserItem
        e={e}
        key={e.id}
        Delete={()=>handleDelete(e.id)}
        openEdit={()=>handleOpenEdit(e)}
        />
      )).slice(0,8)}
    </div>


    <InfoModal
     open={openInfo}
    />

    <AddModal
     open={open}
     setOpen={setOpen}
     setImg={setImg}
     setName={setName}
     setPrice={setPrice}
     img={img}
     name={name}
     price={price}
     save={save}
    />
    <EditModal
    open={openEdit}
     setOpen={setOpenEdit}
     setImg={setImgEdit}
     setName={setNameEdit}
     setPrice={setPriceEdit}
     img={imgEdit}
     name={nameEdit}
     price={priceEdit}
    saveEdit={saveEdit}
    />

    </>
  )
}
