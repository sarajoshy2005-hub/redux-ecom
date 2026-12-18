import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../features/cartSlice'
import ProductCard from '../Components/ProductCard'

function Home() {

    const dispatch = useDispatch()

    const { products, loading, error } = useSelector(
        state => state.cart
    )

    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    const categories = [
        'All',
        ...new Set(products.map(item => item.category))
    ]

    const filteredProducts = products.filter(item =>
        item.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === 'All' || item.category === category)
    )

    return (
        <div className="container">

            <h1>Discover Our Products</h1>
            <p>Find the best products for your everyday needs.</p>

            <br />

            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="categories">
                {categories.map(item => (
                    <button
                        key={item}
                        className={category === item ? 'active' : ''}
                        onClick={() => setCategory(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>

            {loading && <h3>Loading products...</h3>}

            {error && <h3>{error}</h3>}

            {!loading && !error && filteredProducts.length === 0 && (
                <h3>No products found</h3>
            )}

            <div className="products">
                {filteredProducts.map(item => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>

        </div>
    )
}

export default Home