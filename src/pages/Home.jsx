import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="home">
            <h1>Welcome to My Shop</h1>

            <p>Explore products and view their details.</p>
            <Link to="/products">explore Products</Link>
        </div>
    )
}

export default Home
