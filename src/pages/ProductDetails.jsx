import React from 'react'
import { Link } from 'react-router-dom'

function ProductDetails({ product }) {

    if (!product) return <p className='error'>product not found</p>

    return (
        <div className='product-details'>
            <Link to="/products">Back</Link>
            <h1>{product.title}</h1>
            <img src={product.thumbnail} alt={product.title} />
            <p>{product.description}</p>
            <p>Price: ${product.price}</p>
            <p>Brand: {product.brand}</p>
            <p>Category: {product.category}</p>
            <p>Rating: {product.rating}</p>
            <p>Stock: {product.stock}</p>
        </div>
    )
}

export default ProductDetails
