import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import ProductCard from '../shop/ProductCard'
import products from "../../data/products.json"

const CategoryPage = () => {

  const {categoryName} = useParams();
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() =>{
    const filtered = products.filtered((product) => product.category === categoryName.toLocaleLowerCase());

    setFilteredProducts(filtered);
  }, [categoryName])
  useEffect(() => {
    window.scrollTo(0, 0)
  })


  return(
    <>
    <section className='section__container bg-primary-light'>
      <h2 className='section__header capitalize'>{categoryName}</h2>
      <p className='section__subheader'>Browse a diverse range of categories, from chic dresses
        to versatile accessories. Elevate your style today!
      </p>
      </section>
      
      {/*products card*/}

      <div className='section__container'>
        <ProductCard products={filteredProducts}/>
      </div>
      
      
      </>
  )
  }





export default CategoryPage