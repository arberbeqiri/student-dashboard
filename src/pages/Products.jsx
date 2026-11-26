import React, { useEffect } from 'react'
import ProductCard from '../components/ProductCard'

function Products({ setSelectedProduct }) {


    const [search, setSearch] = React.useState('')
    const [error, setError] = React.useState(null)
    const [products, setProducts] = React.useState([])

    const getProducts = () => {
        fetch(`https://dummyjson.com/products/search?q=${search}`)
            .then((res) => {
                if ((!res.ok)) {
                    throw new Error('products are not loading')
                }
                return res.json()
            }).then((data) => setProducts(data.products))
            .catch((err) => setError(err.message))
    }
    useEffect(() => {
        getProducts()
    }, [])


    return (
        <div>
            <h1>find products</h1>
            <div className='search'>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search product"
                />
                <button onClick={getProducts}>Search</button>

            </div>
            {error && <p className='error'>{error}</p>}
            <div className='product-grid'>
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} setSelectedProduct={setSelectedProduct} />
                ))}
            </div>
        </div>
    )

}

export default Products
