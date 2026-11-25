import { useState } from 'react'
import NavBar from './components/NavBar.jsx'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Reposetories from './pages/Reposetories.jsx'
import RepoDetails from './pages/RepoDetails.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <div className='container'>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reposetories" element={<Reposetories />} />
          <Route path="/reposetories/:username/:repoName" element={<RepoDetails />} />

        </Routes>
      </div>
    </>
  )
}

export default App
