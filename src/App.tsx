import { useEffect, useState } from 'react'
import './App.css'
import ProductCard from './components/ProductCard'

function App() {
  const [ products, setProducts ] = useState([]) 

  useEffect( () => {
    // amikor betölt az oldal
    fetch('https://fakestoreapi.com/products/') // adatok lekérése a végpontról
    .then(res => res.json() )            // JSON-ra alakítás
    .then(json => setProducts(json) )    // 'products' állapotba elmentjük a termékeket

  } )

  return (
    <>
      <h1>Termékek</h1>
      {products.map( ( product, index  ) => {
        return <ProductCard 
                key={index}
                neve={product.title} 
                ara={product.price} 
                ertekeles={product.rating.rate} 
                kepLink={product.image} />
      } )}
    </>
  )
}

export default App
