import React from 'react'
import logo from '../../assets/Group 1116606595.svg'
import SearchIcon from '@mui/icons-material/Search';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import MenuIcon from '@mui/icons-material/Menu';
export default function Header() {
  return (
    <div className=' flex justify-between max-sm:px-[10px] px-[60px] items-center py-[10px] border-b border-[#0000001A] '>
        <div className='max-sm:hidden'><img src={logo} alt="" /></div>
         <div className='hidden max-sm:flex items-center gap-5'>
            <MenuIcon/>
              <h1 className='text-[24px] font-bold'>Exclusive</h1>
         </div>
        <div className='flex items-center gap-5 max-sm:hidden'>
            <p className='text-[16px] text-[#000000]'>Home</p>
            <p className='text-[16px] text-[#000000]'>Contact</p>
            <p className='text-[16px] text-[#000000]'>About</p>
            <p className='text-[16px] text-[#000000]'>Sign Up</p>
           
        </div>
        <div className='flex items-center gap-3'> 
            <fieldset className='max-sm:hidden bg-[#F5F5F5] py-[7px] px-[12px] rounded-[4px] flex items-center gap-2'>
                <input type="text" placeholder='What are you looking for?'  />
                <SearchIcon/>
            </fieldset>
            <FavoriteBorderIcon className='max-sm:hidden' />
            <ShoppingCartIcon/>
            <PersonIcon/>
        </div>
    </div>
  )
}
