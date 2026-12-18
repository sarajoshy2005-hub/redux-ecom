import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Navbar() {

    const cartItems = useSelector(state => state.cart.cartItems)

    return (
        <nav>
            <h2>ShopNow</h2>

            <div>
                <Link to="/">Home</Link>
                <Link to="/cart">Cart ({cartItems.length})</Link>
            </div>
        </nav>
    )
}

export default Navbar