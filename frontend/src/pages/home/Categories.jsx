import React from 'react'

import category1 from '../../assets/category-1.jpg'
import category2 from '../../assets/category-2.jpg'
import category3 from '../../assets/category-3.jpg'
import category4 from '../../assets/category-4.jpg'
import { Link } from 'react-router-dom'

  const Categories = () => {
    const categories = [
      {name: 'Accesories', path: 'accesories', image: category1},
      {name: 'Dress Collection', path: 'dress', image: category2},
      {name: 'Jewllery', path: 'jewllery', image: category3},
      {name: 'Cosmetics', path: 'Cosmetics', image: category4},
    ]
    return (
      <>
      <div className='product__grid'>
        {
          categories.map((cat) => (
            <Link to={`/categories/${category1.path}`} className='categories__card'>
              <img src={cat.image} alt={cat.name} />
              <h4>{cat.name}</h4>
            </Link>
            

          ))
        }
      </div>
      </>
  )
   
  
}
export default Categories