import React from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import FeatureProperties from '../components/FeatureProperties'
import Faq from '../components/Faq'
import Cta from '../components/Cta'
import Testimonial from '../components/Testimonial'


const Home = () => {
  return (
    <div className='bg-gradient-to-r from-[#fffbee] to-white'>
     <Hero />
      <About/>
      <FeatureProperties/>
      <Faq/>
      <Cta/>
      <Testimonial/>
     
    </div>
  )
}

export default Home