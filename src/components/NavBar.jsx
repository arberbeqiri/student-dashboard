import React from 'react'
import { Link } from 'react-router-dom'

function NavBar() {
    return (

        <nav className="navbar">
            <div>
                <h2>my shop</h2>
                <Link to="/">Home</Link>
                <Link to="/products" >Products</Link>
            </div>
        </nav>
    )
}

export default NavBar
