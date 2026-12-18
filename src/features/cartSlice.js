import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchProducts = createAsyncThunk(
    'cart/fetchProducts',
    async () => {
        const response = await axios.get(
            'https://fakestoreapi.com/products'
        )
        return response.data
    }
)

const cartSlice = createSlice({
    name: 'cart',

    initialState: {
        products: [],
        cartItems: [],
        loading: false,
        error: null
    },

    reducers: {

        addToCart: (state, action) => {
            const exist = state.cartItems.find(
                item => item.id === action.payload.id
            )

            if (!exist) {
                state.cartItems.push({
                    ...action.payload,
                    quantity: 1
                })
            }
        },

        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter(
                item => item.id !== action.payload
            )
        },

        increaseQuantity: (state, action) => {
            const item = state.cartItems.find(
                item => item.id === action.payload
            )

            if (item) item.quantity++
        },

        decreaseQuantity: (state, action) => {
            const item = state.cartItems.find(
                item => item.id === action.payload
            )

            if (item && item.quantity > 1) {
                item.quantity--
            }
        },

        clearCart: (state) => {
            state.cartItems = []
        }

    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false
                state.products = action.payload
            })

            .addCase(fetchProducts.rejected, (state) => {
                state.loading = false
                state.error = 'Failed to fetch products'
            })
    }
})

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart
} = cartSlice.actions

export default cartSlice.reducer