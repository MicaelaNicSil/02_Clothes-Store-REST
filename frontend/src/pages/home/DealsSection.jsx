import React from 'react'
import dealsImg from "../../assets/deals.png"
const DealsSection = () => {
  return (
    <section className='section__container deals__container'>
        <div className='deals__image'>
            <img src={dealsImg} alt="" />
        </div>

        <div className='deals__content'>
          <h5>Get up to 20% Discount</h5>
          <h4>Deals of This Month</h4>
          <p>Our women's Fashion Deals of the Month are here to make your style dreams a 
            reality without breaking the bnk. Discover a curated collection of exquisite
            clothing, accesories, and footwear, all handpicked to elevate your wardobe.
          </p>
          <div className='deals__countdown flex-wrap'>
            <div className='deals__countdown flex-warp'>
              <div className='deals__countdown__card'>
                <h4>14</h4>
                <p>Days</p>
              </div>
              <div className='deals__countdown__card'>
                <h4>28</h4>
                <p>Hours</p>
              </div>
              <div className='deals__countdown__card'>
                <h4>15</h4>
                <p>Mins</p>
              </div>
              <div className='deals__countdown__card'>
                <h4>05</h4>
                <p>Secs</p>
              </div>
            </div>
          </div>
        </div>

    </section>
  )
}
export default DealsSection