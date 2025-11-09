import React from 'react';
import FooterLinks from './FooterLinks';
import SocialLinks from './SocialLinks';

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container ftr_content" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:18}}>
        <div className="ftr_sec">
          <h4>Estate</h4>
          <p>Your trusted partner in finding the perfect home. Quality properties, exceptional service.</p>
        </div>
        <FooterLinks />
        <div className="ftr_sec">
          <h4>Contact Info</h4>
          <p>Email: info@estate.com</p>
          <p>Phone: +91 99999 00000</p>
          <p>Address: Mumbai, India</p>
        </div>
        <div className="ftr_sec">
          <h4>Follow Us</h4>
          <SocialLinks />
        </div>
      </div>
      <div className="container fter_bottom" style={{paddingTop:12}}>
        <p style={{opacity:0.8}}>© {new Date().getFullYear()} Estate. All rights reserved.</p>
      </div>
    </footer>
  );
}
