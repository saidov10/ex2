import React from 'react'
import sitora from '../../assets/Frame 566.svg'
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
export default function UserItem(props) {
     const {e,Delete,openEdit} =props
    return (
    <div class="w-[260px] max-sm:w-[50%] bg-white rounded-xl p-4 shadow">
  
 
  <div class="relative bg-gray-100 rounded-xl p-5 flex justify-center">
    <img src={e.img} alt="dog food" class="w-[150px]" />
 
    
    <div class="absolute top-3 right-3 flex flex-col gap-2">
      <button class="w-9 h-9 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-100" onClick={Delete}>
       <DeleteIcon/>
      </button>
      <button class="w-9 h-9 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-100" onClick={openEdit}>
        <EditIcon/>
      </button>
      <button class="w-9 h-9 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-100">
       <RemoveRedEyeIcon/>
      </button>

    </div>
  </div>

 
  <h3 class="mt-4 text-sm font-medium">
    {e.name}
  </h3>

  <div class="flex   items-center gap-2 mt-2">
    <span class="text-[#DB4444] font-semibold">{e.price}</span>

    <div class="text-yellow-400 text-sm">
      <img src={sitora} alt="" />
    </div>

   
  </div>
</div>
  )
}
