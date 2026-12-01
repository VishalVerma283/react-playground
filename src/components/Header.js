import {LOGO_IMG_URL} from "../utils/constants";
import { useState, useContext} from "react";
import { Link, NavLink } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

// Header
const Header = () => {

    const  [btnNameReact, setBtnNameReact] = useState("Login"); 

    const handleLogin = () => {
        btnNameReact === "Login" ? setBtnNameReact("Logout") : setBtnNameReact("Login")
    }

    const onlineStatus = useOnlineStatus();

    const {loggedInUser} = useContext(UserContext);
    
    // console.log(loggedInUser)

    // Selector For Cart
    const cartItems = useSelector((store) => store.cart.items);
    console.log(cartItems);

    return (
        <header className="header">
            <div className="container">

                <Link to="/" className="logo">
                    LOGO
                    {/* <img src={LOGO_IMG_URL} /> */}
                </Link>

                <nav className="navigation">
                    <ul>
                        <li>
                            <NavLink to="/">Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/about">About</NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact">Contact</NavLink>
                        </li>
                        <li>
                            <NavLink to="/grocery">Grocery</NavLink>
                        </li>
                        <li>
                            {loggedInUser}
                        </li>
                    </ul>
                </nav>
                <div className="statusDot" title={onlineStatus ? "Online" : "Offline"}>
                    {onlineStatus ? <div className="greenDot dot"></div> : <div className="redDot dot"></div>}
                </div>

                <div className="flex">
                    <Link to="/cart">
                        <div className="relative py-2 mr-10">
                            <div className="t-0 absolute left-3 bottom-5">
                                <p className="flex h-2 w-2 font-bold items-center justify-center rounded-full bg-white p-3 text-xs text-orange-600 leading-10">
                                    {cartItems.length}
                                </p>
                            </div>
                           <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="white"
                                className="mt-2 h-6 w-6"
                                >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                                />
                            </svg>
                        </div>
                    </Link>

                <button onClick={handleLogin} className="loginBtn">{btnNameReact}</button>
                </div>

            </div>
        </header>
    )
}

export default Header;
