
import { LuVegan } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { AddItem } from "../redux/cartSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";


const Cards = (props) => {
  let dispatch = useDispatch();

  return (
    <div className='bg-white w-80 h-110 p-5 rounded-2xl flex flex-col gap-5 border-purple-700 hover:border-2 '>
      <div className='h-60 w-70 overflow-hidden'>
        <img src={props.foodImg} alt="" 
        className='rounded-2xl'/>
      </div>
      <h1 className='text-3xl font-semibold'>{props.foodName}</h1>
      <div className='flex justify-between text-xl text-purple-700'>
        <p>Rs.{props.price}</p>
        <div className='flex items-center gap-2'>
            {props.type==="veg"?<LuVegan/>:<GiChickenOven className="text-3xl"/>}
            <span>{props.type}</span>
        </div>
      </div>
      <button className='w-full h-13 text-white cursor-pointer font-semibold text-2xl rounded-2xl bg-purple-700 hover:bg-purple-400'
      onClick={()=>{dispatch(AddItem({"id":props.id, "name":props.foodName, "price":props.price, "image":props.foodImg,"qty":1}));
      toast.success("Item added")}}>Add to cart</button>
    </div>
  ) 
}

export default Cards
