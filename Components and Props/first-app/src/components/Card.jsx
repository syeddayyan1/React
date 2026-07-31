import React from 'react'

import "./Card.css"

const Card = (props) => {
  return (
<div>
          <div class="card-heading">
              <h1>Our Services</h1>
              <p>
                  We provide high-quality digital solutions to help your business
                  grow with modern technology, creative designs, and professional services.
              </p>
          </div>
          
  <div class="cards-container">

    <div class="card">
        <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500" alt="Web Development"/>
        <div class="card-content">
            <h2>Web Development</h2>
            <p>We build responsive and modern websites using the latest technologies for the best user experience.</p>
            <button>Read More</button>
        </div>
    </div>

    <div class="card">
        <img src="https://images.unsplash.com/photo-1559028012-481c04fa702d?w=500" alt="UI/UX Design"/>
        <div class="card-content">
            <h2>UI/UX Design</h2>
            <p>Create beautiful, user-friendly, and interactive designs that attract more visitors.</p>
            <button>Read More</button>
        </div>
    </div>

    <div class="card">
        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500" alt="Digital Marketing"/>
        <div class="card-content">
            <h2>Digital Marketing</h2>
            <p>Grow your business online with SEO, social media marketing, and advertising solutions.</p>
            <button>Read More</button>
        </div>
    </div>

    <div class="card">
        <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=500" alt="Customer Support"/>
        <div class="card-content">
            <h2>24/7 Support</h2>
            <p>Our support team is always available to solve your problems quickly and efficiently.</p>
            <button>Read More</button>
        </div>
    </div>

</div>

</div>
  )
}

export default Card
