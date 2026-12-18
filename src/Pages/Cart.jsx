import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import {
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart
} from '../features/cartSlice'

function Cart() {

    const dispatch = useDispatch()

    const cartItems = useSelector(state => state.cart.cartItems)

    const [search, setSearch] = useState('')

    const filteredItems = cartItems.filter(item =>
        item.title.toLowerCase().includes(search.toLowerCase())
    )

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    )

    return (
        <div className="container">

            <h1>My Shopping Cart</h1>
            <p>Manage your selected products here.</p>

            <br />

            {cartItems.length > 0 && (
                <input
                    type="text"
                    placeholder="Search cart products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            )}

            {cartItems.length === 0 ? (

                <div className="empty-cart">
                    <div className="empty-icon">🛒</div>
                    <h2>Your Cart is Empty!</h2>
                    <p>Looks like you haven't added anything yet.</p>
                    <a href="/">Continue Shopping</a>
                </div>

            ) : (

                <div className="cart-layout">

                    <div className="cart-products">

                        {filteredItems.length === 0 && (
                            <h3>No matching products found</h3>
                        )}

                        {filteredItems.map(item => (

                            <div className="cart-item" key={item.id}>

                                <img src={item.image} alt={item.title} />

                                <div className="cart-info">

                                    <h3>{item.title}</h3>

                                    <p>${item.price}</p>

                                    <div className="quantity">
                                        <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>

                                        <span>{item.quantity}</span>

                                        <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() => dispatch(removeFromCart(item.id))}
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="summary">

                        <h2>Order Summary</h2>

                        <p>Products: {cartItems.length}</p>

                        <h3>Total: ${total.toFixed(2)}</h3>

                        <button onClick={() => dispatch(clearCart())}>
                            Clear All
                        </button>

                    </div>

                </div>

            )}

        </div>
    )
}

export default Cart