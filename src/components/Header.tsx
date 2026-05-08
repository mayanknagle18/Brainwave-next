"use client";
import Link from 'next/link';
import { Container } from 'react-bootstrap';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar'; 
const Header = () => {
  return (
    <header className="bw_header">
      <Navbar expand="lg" className="bw_navbar">
        <Container fluid className="bw_container_fluid">
          <div className="bw_navbar_wrapper">
            <Navbar.Brand href="#home" className="bw_navbar_brand">Brainwave</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" className="bw_navbar_toggler"/>
            <Navbar.Collapse id="basic-navbar-nav" className="bw_navbar_collapse">
              <Nav className="bw_navbar_nav">
                <div className="bw_nav_item"> 
                  <Link href="/" className="bw_nav_link">Home</Link>
                </div>
                <div className="bw_nav_item">
                  <Link href="/our-story" className="bw_nav_link">Our Story</Link> 
                </div>
                <div className="bw_nav_item">
                  <Link href="/pricing-and-plans" className="bw_nav_link">Pricing & Plans</Link> 
                </div>
                <div className="bw_nav_item">
                  <Link href="/contact-us" className="bw_nav_link">Contact Us</Link> 
                </div>
              </Nav>
              <div className="bw_navbar_cta">
                <Link href="/login" className="bw_btn bw_danger_btn bw_login_nav">Get Started Now</Link>
              </div>
            </Navbar.Collapse>
          </div>
        </Container>
      </Navbar>
    </header>
  )
}

export default Header
