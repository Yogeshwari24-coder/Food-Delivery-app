import React, { useContext, useState } from 'react'
import Nav from '../components/nav'
import { Categories } from '../Categories'
import Cards from '../components/Cards'
import foodItems from '../Fooditems'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import Cart_card from '../components/Cart_card'
import { useSelector } from 'react-redux'
import {toast} from 'react-toastify'


const Home = () => {

  let {cate, setCate, input, showCart, setShowCart} = useContext(dataContext);
    
  function filterCategory(category){
    if(category==="All"){
      setCate(foodItems)
    }else{
        let newFoodItems = foodItems.filter((item)=>(item.foodCategory===category))
        setCate(newFoodItems)
    }
  }

   let items = useSelector(state=>state.cart)

  let subtotal = items.reduce((total,item)=>total+item.qty*item.price,0)
  let deliveryFee = 20;
  let taxes = subtotal*0.5/100;
  let total = Math.floor(subtotal + deliveryFee + taxes);
  

  return (
    <div className='bg-gray-300 h-full w-full'>
      <Nav/>
      {!input?<div className='flex flex-wrap gap-6 p-5 mt-10 text-purple-500 font-semibold justify-center w-full text-2xl'>
        {Categories.map(function(items,idx){
          return <div key={idx} className='flex flex-col items-center justify-center hover:cursor-pointer w-20 h-20 md:w-30 md:h-30'
           onClick={()=>filterCategory(items.name)}>
            <div className='w-20 h-20 md:h-30 md:w-30 rounded-full'><img src={items.icon} alt=""
            className='w-20 h-20 md:h-30 md:w-30 rounded-full' /></div>
            <div>{items.name}</div>
          </div>
        })}
      </div>:null}
      
      <div className='w-full p-5 pt-10  flex flex-wrap gap-5 justify-center'>
        {cate.length>1?cate.map(function(itm){
            return <Cards key={itm.id} id={itm.id} foodImg={itm.foodImage} foodName={itm.foodName} price={itm.price} type={itm.foodType}/>
        }):<div className='text-center text-2xl font-semibold text-purple-700'>No Dish Found</div>}
        
      </div>

      <div className={`lg:w-1/3 overflow-y-auto no-scrollbar px-5 py-5 w-full h-screen fixed top-0 right-0 bg-white transition-all duration-500 ${showCart?"translate-x-0":"translate-x-full"}`}>
        <header className='text-3xl font-semibold flex justify-between items-center text-purple-700'>
          <span>Order items</span>
          <RxCross2 className="cursor-pointer"
          onClick={()=>{setShowCart(false)}}/>
        </header>
        
        {items.map(function(item){
          return <Cart_card key={item.id} id={item.id} image={item.image} name={item.name} price={item.price} qty={item.qty}/>
        })}
        
        {items.length>0?        <>
        <div className='w-full border-t-2 py-5 border-gray-400 mt-12'>
          <div className='flex justify-between'>
            <span>Subtotal</span>
            <span>Rs {subtotal}/-</span>
          </div>
          <div className='flex justify-between'>
            <span>Delivery Fee</span>
            <span>Rs {deliveryFee}/-</span>
          </div>
          <div className='flex justify-between'>
            <span>Tax</span>
            <span>Rs {taxes}/-</span>
          </div>
          <div className='flex justify-between mt-5 py-3 border-t-2 border-gray-400 text-xl'>
            <span>Total</span>
            <span>Rs {total}/-</span>
          </div>
          <button className='w-full h-13 text-white cursor-pointer font-semibold text-2xl rounded-2xl bg-purple-700 hover:bg-purple-400'
          onClick={()=>toast.success("Order Placed...")}>Place Order</button>
        </div></>:<div className='text-center text-2xl text-purple-800 font-semibold mt-10'>Empty Cart</div>}

      </div>
    </div>
    
  )
}

export default Home
