import React, { useEffect } from 'react'
import RepoCard from '../components/RepoCard'

function Reposetories() {


    const [username, setUsername] = React.useState('arberbeqiri')
    const [error, setError] = React.useState(null)
    const [repos, setRepos] = React.useState([])

    const getRepos = () => {
        fetch(`https://api.github.com/users/${username}/repos?per_page=30`)
            .then((res) => {
                if ((!res.ok)) {
                    throw new Error('github is not working')
                }
                return res.json()
            }).then((data) => setRepos(data))
    }
    useEffect(() => {
        getRepos()
    }, [])


    return (
        <div>
            <h1>find repos</h1>
            <div className='search'>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                />
                <button onClick={getRepos}>Search</button>

            </div>
            <div className='repo-grid'>
                {repos.map((repo) => (
                    <RepoCard key={repo.id} repo={repo} />
                ))}
            </div>
        </div>
    )

}

export default Reposetories