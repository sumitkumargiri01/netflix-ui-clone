import React from 'react'
import './Home.css'
import hero_banner from '/hero_banner.jpg'
import hero_title from '../../../assets/hero_title.png'
import Navbar from '../../Navbar/Navbar.jsx'
import play_icon from '../../../assets/play_icon.png'
import info_icon from '../../../assets/info_icon.png'
import Titlecards from '../../TitleCards/Titlecards.jsx'
import Footer from '../../Footer/Footer.jsx'

const Home = () => {
  return (
    <div className='home'>
      <Navbar/>
      <div className="hero">
        <img src={hero_banner} alt="" className='banner-img'/>
        <div className="hero_caption">
          <img src={hero_title} alt="" className='caption-img'/>
          <p>Discovering his ties ro a Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio ut reprehenderit itaque perspiciatis ab suscipit, dolor cumque blanditiis in beatae eum accusamus libero inventore commodi, vitae voluptatibus iure impedit ipsum repudiandae cupiditate cum at.</p>
          <div className="hero-btns">
            <button className='btn'><img src={play_icon} alt="" />Play</button>
            <button className='btn dark-btn'><img src={info_icon} alt="" />More Info</button>
          </div>
          <Titlecards/>
        </div>
      </div>
              <div className="more-cards">
                <Titlecards title={"Blockbuster Movies"}/>
                <Titlecards title={"Only on Netflix"}/>
                <Titlecards title={"Upcomming"}/>
                <Titlecards title={"Top pics for you"}/>
              </div>
        <Footer/>
    </div>
  )
}

export default Home
