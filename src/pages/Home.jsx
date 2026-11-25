import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="Home">
            <h1>Welcome to GitHub Explorer</h1>

            <p>Explore repositories and view their files.</p>
            <Link to="/reposetories">explore Repositories</Link>
        </div>
    )
}

export default Home