import { createContext, useState } from "react"
import foodItems from "../Fooditems";

export const dataContext = createContext()

const UserContext = ({children}) => {
    let [input, setInput] = useState("");
    let [cate,setCate] = useState(foodItems);
    let [showCart, setShowCart] = useState(false);

    let data = {
        input, setInput,
        cate, setCate,
        showCart, setShowCart,
    }

  return (
    <div>
        <dataContext.Provider value={data}>
            {children}
        </dataContext.Provider>
    </div>
  )
}

export default UserContext
