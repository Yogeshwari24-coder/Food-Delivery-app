import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { RemoveItem,IncrementQty,DecrementQty } from '../redux/cartSlice';
import { toast } from 'react-toastify';

const Cart_card = (props) => {

  let dispatch = useDispatch();

  return (
    <div className='flex flex-col items-center mt-5'>
     
      <div className='flex justify-between p-3 md:w-120 w-90 rounded-2xl shadow-xl'>
        <img src={props.image} alt="" className='md:w-40 w-30 md:h-25 h-20 rounded-2xl object-cover'/>
        <div className='flex flex-col items-center gap-4'>
          <h2 className='md:text-xl text-lg font-semibold'>{props.name}</h2>
          <div className='flex border-1 rounded-xl md:h-10 h-8 md:w-24 w-20 items-center justify-center border-purple-700 text-purple-700'>
            <p className='hover:bg-gray-200 cursor-pointer rounded-l-2xl w-full h-full flex justify-center items-center'
            onClick={()=>props.qty>1?dispatch(DecrementQty(props.id)):1}>-</p>
            <p className='hover:bg-gray-200 w-full h-full flex justify-center items-center'>{props.qty}</p>
            <p className='hover:bg-gray-200 cursor-pointer rounded-r-2xl w-full h-full flex justify-center items-center'
            onClick={()=>dispatch(IncrementQty(props.id))}>+</p>
          </div>
        </div>

        <div className='flex flex-col gap-5 items-end'>
          <p className='md:text-xl text-lg font-semibold text-purple-700'>Rs {props.price}/-</p>
          <RiDeleteBin6Line className='text-red-600 text-2xl cursor-pointer' 
          onClick={()=>{dispatch(RemoveItem(props.id));toast.success("Item removed!")}}/>
        </div>
        
      </div>
    </div>
  )
}

export default Cart_card
