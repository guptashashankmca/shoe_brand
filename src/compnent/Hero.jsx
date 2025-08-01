import React from 'react'

const Hero = () => {
  return (
    <main className='hero container'>
    <div className='hero-content'>
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUT SHOES. YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.</p>
        <div className='hero-btn'>
            <button>Shop Now</button>
            <button className='secondary-btn'>Category</button>
        </div>
        <div className='shopping'><p>Also Available On</p></div>
    </div>
    <div className='brand-icon'>
        <img src="./public/images/amazon.png" alt='amazon-png'></img>
        <img src='./public/images/flipkart.png' alt='flipkart-png'></img>
    </div>
    <div className='hero-image'>
        <img src='./public/images/hero-image.png' alt='shoe-image'></img>
    </div>
    </main>
  )
}

export default Hero