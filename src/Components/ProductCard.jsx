import React from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../features/cartSlice'

function ProductCard({ product }) {

    const dispatch = useDispatch()

    return (
        <div className="card">

            <img src={product.image} alt={product.title} />

            <h3>{product.title}</h3>

            <p>${product.price}</p>

            <p>{product.category}</p>

            <button onClick={() => dispatch(addToCart(product))}>
                Add to Cart
            </button>

        </div>
    )
}

export default ProductCard