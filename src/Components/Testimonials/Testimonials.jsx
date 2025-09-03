import React, { useState } from 'react'
import './Testimonials.css'

import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {
  const testimonials = [
    {
  img: user_2,
  name: "Abhishek Nishad",
  place: "Edusity, USA",
  text: "My journey at Edusity has been nothing short of amazing. The supportive culture and hands-on learning opportunities have helped me unlock my true potential."
},
    {
  img: user_1,
  name: "Manisha Yadav",
  place: "Edusity, USA",
  text: "Edusity gave me the confidence to chase my dreams. The mentors here are truly inspiring, and the learning environment makes growth feel natural and exciting."
},

{
  img: user_3,
  name: "Anjali Yadav",
  place: "Edusity, USA",
  text: "What I love most about Edusity is the balance of knowledge and practical exposure. It has shaped me both personally and professionally in the best way possible."
},
{
  img: user_4,
  name: "Aman Sharma",
  place: "Edusity, USA",
  text: "Edusity is more than just a place to study, it’s a place to grow. The encouragement, innovative teaching methods, and friendships I’ve built here are priceless."
}

  ]

  const [index, setIndex] = useState(0) // start from first 2

  const nextSlide = () => {
    if (index + 2 < testimonials.length) {
      setIndex(index + 2)
    }
  }

  const prevSlide = () => {
    if (index - 2 >= 0) {
      setIndex(index - 2)
    }
  }

  return (
    <div className='Testimonials'>
      <img src={back_icon} alt="back" className='back-btn' onClick={prevSlide} />
      <img src={next_icon} alt="next" className='next-btn' onClick={nextSlide} />
      <div className="slider">
        <ul>
          {testimonials.slice(index, index + 2).map((t, i) => (
            <li key={i}>
              <div className="slide">
                <div className="user-info">
                  <img src={t.img} alt={t.name} />
                  <div>
                    <h3>{t.name}</h3>
                    <span>{t.place}</span>
                  </div>
                </div>
                <p>{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Testimonials
