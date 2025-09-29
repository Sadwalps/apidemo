import { faFacebookF, faInstagram, faXTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

function Footer() {
  return (
    <>
      <div className='container-fluid pt-5 pb-4'>
        <div className="row">
          <div className="col-lg-2 col-md-4 col-sm-6 col-12 d-flex flex-">
            <ul style={{ listStyleType: "none" }}>
              <li className='footerheading'>Info</li>
              <li className='footercontents'>Track Your Order</li>
              <li className='footercontents'>Our Blog</li>
              <li className='footercontents'>Privacy policy</li>
              <li className='footercontents'>Shipping</li>
              <li className='footercontents'>Contact Us</li>
              <li className='footercontents'>Help</li>
              <li className='footercontents'>Community</li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 col-12 d-flex flex-">
            <ul style={{ listStyleType: "none" }}>
              <li className='footerheading'>About</li>
              <li className='footercontents'>History</li>
              <li className='footercontents'>Our Team</li>
              <li className='footercontents'>Services</li>
              <li className='footercontents'>Company</li>
              <li className='footercontents'>Manufacture</li>
              <li className='footercontents'>Wholesale</li>
              <li className='footercontents'>Retail</li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 col-12 d-flex flex-">
            <ul style={{ listStyleType: "none" }}>
              <li className='footerheading'>Special Recipes</li>
              <li className='footercontents'>Track Your Order</li>
              <li className='footercontents'>Our Blog</li>
              <li className='footercontents'>Privacy policy</li>
              <li className='footercontents'>Shipping</li>
              <li className='footercontents'>Contact Us</li>
              <li className='footercontents'>Help</li>
              <li className='footercontents'>Community</li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 col-12 d-flex flex-">
            <ul style={{ listStyleType: "none" }}>
              <li className='footerheading'>Popular</li>
              <li className='footercontents'>Prices Drop</li>
              <li className='footercontents'>New Recipes</li>
              <li className='footercontents'>Best Sales</li>
              <li className='footercontents'>Stores</li>
              <li className='footercontents'>Login</li>
              <li className='footercontents'>Cart</li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 col-12 d-flex flex-">
            <ul style={{ listStyleType: "none" }}>
              <li className='footerheading'>For More</li>
              <li className='footercontents'>Delivery</li>
              <li className='footercontents'>About Us</li>
              <li className='footercontents'>Recipes</li>
              <li className='footercontents'>Contact Us</li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 col-12 d-flex flex-">
            <ul style={{ listStyleType: "none" }}>
              <li className='footerheading ms-2'>Get In Touch</li>
              <li className='footercontents mt-2'>
                <span className='socialmedialogos ' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faXTwitter} /></span>
                <span className='socialmedialogos' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faFacebookF} /></span>
                <span className='socialmedialogos' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faInstagram} /></span>
                <span className='socialmedialogos' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faYoutube} /></span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer