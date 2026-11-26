import { useState } from 'react'
import NavBar from './components/NavBar.jsx'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductDetails from './pages/ProductDetails.jsx'

function App() {

  const [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <>

      <div className='container'>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products setSelectedProduct={setSelectedProduct} />} />
          <Route path="/product-details" element={<ProductDetails product={selectedProduct} />} />

        </Routes>
      </div>
    </>
  )
}

export default App
