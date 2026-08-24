import React from 'react'
import './Footer.css'
import youtube_icon from '../../assets/youtube_icon.png'
import twiter_icon from '../../assets/twitter_icon.png'
import instragram_icon from '../../assets/instagram_icon.png'
import facebook from '../../assets/facebook_icon.png'


function Footer() {
  return (
    <div className='footer'>
      <div className='footer-icons'>
        <img src={facebook} alt="" />
        <img src={instragram_icon} alt="" />
        <img src={twiter_icon} alt="" />
        <img src={youtube_icon} alt="" />
      </div>  
      <ul>
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li> Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Prefecerences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className='copyright-text'>© 1997-2026 Neftflix,Inc</p>
    </div>
  )
}

export default Footer
