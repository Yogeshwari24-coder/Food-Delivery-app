import {React,useContext, useEffect} from 'react'
import { MdFastfood } from "react-icons/md";
import { MdOutlineSearch } from "react-icons/md";
import { FaShoppingBag } from "react-icons/fa";
import UserContext, { dataContext } from '../context/UserContext';
import foodItems from '../Fooditems';
import { useSelector } from 'react-redux';

const Nav = () => {

  let {input, setInput,cate,setCate,showCart,setShowCart} = useContext(dataContext)

  useEffect(()=>{
   let newlist = foodItems.filter((item)=>item.foodCategory.includes(input)||item.foodName.toLowerCase().includes(input)||item.foodName.toUpperCase().includes(input))
   setCate(newlist)
  },[input])

  let items = useSelector(state=>state.cart)
 
  

  return (
    <div className='h-20 w-full md:px-10 px-5 flex justify-between items-center'>
      <div className='h-14 w-14 text-purple-700 rounded-xl shadow-xl bg-white flex justify-center items-center'>
        <MdFastfood className='h-8 w-8'/>
      </div>
      <form onSubmit={(e)=>e.preventDefault()}
        className='md:w-200 w-55 h-12 px-3 mx-3 text-purple-700 rounded-2xl shadow-xl flex items-center gap-5 bg-white'>
        <MdOutlineSearch className='w-6 h-6' />
        <input onChange={(e)=>setInput(e.target.value)}  value={input}
         type="text" placeholder='search your food....' className='w-full outline-none text-xl'  />
      </form>
      <div className='h-14 w-14 text-purple-700 rounded-xl shadow-xl relative bg-white cursor-pointer flex justify-center items-center'
      onClick={()=>{setShowCart(true)}}>
        <span className='absolute top-1 right-1 font-semibold text-[18px]'>{items.length}</span>
        <FaShoppingBag className='h-8 w-8 text-purple-700'/>
      </div>
    </div>
  )
}

export default Nav
