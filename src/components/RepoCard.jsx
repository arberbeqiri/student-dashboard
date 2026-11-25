import React from 'react'

function RepoCard({ repo }) {
    return (
        <div className='repo-card'>
            <h2>{repo.name}</h2>
        </div>
    )
}

export default RepoCard