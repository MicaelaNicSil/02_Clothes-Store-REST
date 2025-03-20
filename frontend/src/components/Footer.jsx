import React from 'react'

import instImg1 from "../assets/instagram-1.jpg"
import instImg2 from "../assets/instagram-2.jpg"
import instImg3 from "../assets/instagram-3.jpg"
import instImg4 from "../assets/instagram-4.jpg"
import instImg5 from "../assets/instagram-5.jpg"
import instImg6 from "../assets/instagram-6.jpg"


const Footer = () => {
  return (
    <>
    <footer className='section__container footer__container'>
        <div className='footer__col'>
            <h4>COMPANY</h4>
                <a href="/">Home</a>
                <a href="/">About Us</a>
                <a href="/">Work With Us</a>
                <a href="/">Our Blogs</a>
                <a href="/">Terms & Conditions</a>
           
        </div>
        <div className='footer__col'>
            <h4>USEFUL LINK</h4>
                <a href="/">Help</a>
                <a href="/">Track your order</a>
                <a href="/">Men</a>
                <a href="/">Women</a>
                <a href="/">Dresses</a>
           
        </div>
        <div className='footer__col'>
            <h4>INSTAGRAM</h4>
            <div className='instagram__grid'>
              <img src={instImg1} alt="" />
              <img src={instImg2} alt="" />
              <img src={instImg3} alt="" />
              <img src={instImg4} alt="" />
              <img src={instImg5} alt="" />
              <img src={instImg6} alt="" /></div>
           
        </div>
       
    </footer>
    <div className='footer__bar'>
        Copyright 2025 by Micaela. All rights reserved.
    </div>
    </>
   
  )
}

export default Footer