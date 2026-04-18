import React from 'react'
import str from '../../assets/DropDown.svg'
import iphone from '../../assets/hero_endframe__cvklg0xk3w6e_large 2.svg'
import right from '../../assets/icons arrow-right.png'
import today from '../../assets/Frame 727.svg'
import today2 from '../../assets/Frame 727 (1).svg'
import today3 from '../../assets/Frame 729.svg'
import today4 from '../../assets/Frame 729 (1).svg'
import jostik from '../../assets/g92-2-500x500 1.svg'
import klav from '../../assets/Frame 612.svg'
import comp from '../../assets/Category-Computer.png'
import AppleIcon from '@mui/icons-material/Apple';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Category from '../category/category'
import Userlist from '../userList/userlist'
let api="https://6994558bfade7a9ec0f51124.mockapi.io/students"
export default function Content() {
    const products=[
        {
            id:"1",
            img:jostik,
            name:"HAVIT HV-G92 Gamepad",
            price:"120",
        },
        {
            id:"1",
            img:klav,
            name:"AK-900 Wired Keyboard",
            price:"960",
        },
        {
            id:"1",
            img:jostik,
            name:"HAVIT HV-G92 Gamepad",
            price:"120",
        },
        {
            id:"1",
            img:jostik,
            name:"HAVIT HV-G92 Gamepad",
            price:"120",
        }
    ]
  return (
    <>
    <div className="box1 mt-5 flex items-center max-sm:flex-col max-sm:gap-[20px]   justify-center gap-[5%]">
        <div className="left w-[20%]  flex  flex-col max-sm:flex-row   ml-[50px] max-sm:ml-0  max-sm:flex max-sm:items-center max-sm:flex-wrap max-sm:gap-3 max-sm:w-[90%] max-sm:m-auto max-sm:mt-[20px] ">
        <p className='flex items-center gap-10 text-[16px] max-sm:text-[14px] max-sm:gap-5 py-[12px] px-[8px] max-sm:bg-[#F5F5F5]  rounded-[4px] '>Woman’s Fashion <img src={str} alt="" /></p>
        <p className='flex items-center gap-10 text-[16px] max-sm:text-[14px] max-sm:gap-5 py-[12px] px-[8px] max-sm:bg-[#F5F5F5]  rounded-[4px] '>Men’s Fashion   <img src={str} alt="" /></p>
        <p className='flex items-center gap-10 text-[16px] max-sm:text-[14px] max-sm:gap-5 py-[12px] px-[8px] max-sm:bg-[#F5F5F5]  rounded-[4px] '>Electronics</p>
        <p className='flex items-center gap-10 text-[16px] max-sm:text-[14px] max-sm:gap-5 py-[12px] px-[8px] max-sm:bg-[#F5F5F5]  rounded-[4px] '>Home & Lifestyle</p>
        <p className='flex items-center gap-10 text-[16px] max-sm:text-[14px] max-sm:gap-5 py-[12px] px-[8px] max-sm:bg-[#F5F5F5]  rounded-[4px] '>Medicine</p>
        <p className='flex items-center gap-10 text-[16px] max-sm:text-[14px] max-sm:gap-5 py-[12px] px-[8px] max-sm:bg-[#F5F5F5]  rounded-[4px] '>Sports & Outdoor</p>
        <p className='flex items-center gap-10 text-[16px] max-sm:text-[14px] max-sm:gap-5 py-[12px] px-[8px] max-sm:bg-[#F5F5F5]  rounded-[4px] '>Baby’s & Toys</p>
        <p className='flex items-center gap-10 text-[16px] max-sm:text-[14px] max-sm:gap-5 py-[12px] px-[8px] max-sm:bg-[#F5F5F5]  rounded-[4px] '>Groceries & Pets</p>
        <p className='flex items-center gap-10 text-[16px] max-sm:text-[14px] max-sm:gap-5 py-[12px] px-[8px] max-sm:bg-[#F5F5F5]  rounded-[4px] '>Health & Beauty</p>
        </div>
        <div className="right w-[60%] max-sm:w-[100%] max-sm:gap-5 m-auto max-sm:flex-col flex items-center py-[50px] px-[20px] bg-black  ">
         <div className="left flex items-start flex-col gap-[20px] text-white max-sm:w-[90%] w-[45%]">
         <h1 className='text-[16px]'><AppleIcon sx={{fontSize:"50px"}}  />  iPhone 14 Series</h1>
         <h1 className='text-[48px] font-semibold'>Up to 10% off Voucher</h1>
         <h1 className='text-[16px] font-medium flex items-center gap-2 '><span className='border-b border-white'>Shop Now</span> <img src={right} alt="" /></h1>
         </div>
         <div className="right w-[45%] max-sm:w-[90%] ">
        <img src={iphone} className='' alt="" />
         </div>
        </div>
    </div>
    <div className="box2 px-[60px] max-sm:px-0 mt-10">
    <img src={today} alt=""  className='max-sm:hidden' />
    <img src={today2} alt=""  className='lg:hidden w-[90%] m-auto' />
    </div>


           
    <div className="box3 flex items-center max-sm:flex-wrap   justify-between max-sm:px-[10px] px-[60px] mt-10">
       {products.map((e)=>(
        <Card  sx={{ width: { 
    xs: '48%',
    sm: '70%',
    md: '60%',
    lg: '20%',},padding:"0px 20px" ,}}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image={e.img}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {e.name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.error' }}>
        <h1 className='flex gap-3 text-[#DB4444]'>${e.price}<span className=' text-gray-700  line-through'>${e.price-20}</span></h1>
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
       ))}
    </div>
     <Button variant="contained" sx={{bgcolor:"#DB4444",margin:"50px 45%",width:"15%"}} disableElevation>
      Disable elevation
    </Button>
     <div className="box2 px-[60px] max-sm:px-0 mt-10">
    <img src={today3} alt=""  className='max-sm:hidden' />
    <img src={today4} alt=""  className='lg:hidden w-[90%] m-auto' />
    </div>
    <div className="box4 flex items-center justify-between px-[60px] max-sm:gap-5 mt-20 max-sm:px-[10px]">
        <Category img={comp} h1={"Computers"} />
        <Category img={comp} h1={"Computers"} />
        <Category img={comp} h1={"Computers"} />
        <Category img={comp} h1={"Computers"} />
        <Category img={comp} h1={"Computers"} />
        <Category img={comp} h1={"Computers"} />
    </div>
      <div className="box2 px-[60px] max-sm:px-0 mt-20">
    <img src={today} alt=""  className='max-sm:hidden' />
    <img src={today2} alt=""  className='lg:hidden w-[90%] m-auto' />
    </div>


           
    <div className="box3  flex items-center max-sm:flex-wrap   justify-between max-sm:px-[10px] px-[60px] mt-20">
       {products.map((e)=>(
        <Card  sx={{ width: { 
    xs: '48%',
    sm: '70%',
    md: '60%',
    lg: '20%',},padding:"0px 20px" ,}}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image={e.img}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {e.name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.error' }}>
        <h1 className='flex gap-3 text-[#DB4444]'>${e.price}<span className=' text-gray-700  line-through'>${e.price-20}</span></h1>
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
       ))}
    </div>
       <div className="box2 px-[60px] max-sm:px-0 mt-20">
    <img src={today} alt=""  className='max-sm:hidden' />
    <img src={today2} alt=""  className='lg:hidden w-[90%] m-auto' />
    </div>

         
    <Userlist/>
 
    </>
  )
}
