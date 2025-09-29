import { faFacebookF, faInstagram, faXTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { faCartShopping, faMagnifyingGlass, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Header() {
  return (
    <>
      <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary py-3">
        <Container>
          <Navbar.Brand href="#home">
            <img style={{ height: "50px", width: "50px" }} src="https://cdn3.iconfinder.com/data/icons/restaurant-147/128/b-04-1024.png" alt="" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="me-auto">
            </Nav>
            <Nav>
              <Nav.Link href="#deets">
                <span className='socialmedialogos ' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faUser} /></span>
                <span className='socialmedialogos' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faCartShopping} /></span>
                <span className='socialmedialogos' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faMagnifyingGlass} /></span>
              </Nav.Link>
              <Nav.Link eventKey={2} href="#memes">
                <span className='socialmedialogos ' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faXTwitter} /></span>
                <span className='socialmedialogos' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faFacebookF} /></span>
                <span className='socialmedialogos' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faInstagram} /></span>
                <span className='socialmedialogos' style={{ cursor: "pointer" }}><FontAwesomeIcon icon={faYoutube} /></span>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>


    </>
  )
}

export default Header