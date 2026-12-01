import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../utils/cartSlice";
import ItemList from "./ItemList";
import { useDispatch } from "react-redux";

const Cart = () => {

    const cartItems = useSelector((store) => store.cart.items)

    const dispatch = useDispatch();

    const handleClearCart = () => {
        dispatch(clearCart());
    }

    return(
        <div className="text-center pt-5 pb-8">
            <h1 className="text-xl font-bold text-gray-900 mb-8">
               Cart
            </h1>



            <div className="text-left md:w-1/2 lg:w-1/2 mx-auto">
            
                {cartItems.length > 0 && <button className="table gap-2 px-5 py-2.5 mb-6 
                bg-red-500 text-white text-sm font-semibold rounded-lg
                shadow-sm cursor-pointer ml-auto" onClick={handleClearCart}>
                Clear Cart
            </button>}

               
                <div className="bg-white border border-gray-200 overflow-hidden shadow-sm mb-1">
                    <ItemList items={cartItems}/>
                     {cartItems.length === 0 && <p className="text-center pb-4">Your bag is empty—ready to find something you love?</p>}
                </div>
            </div>
        </div>
    )
}

export default Cart;