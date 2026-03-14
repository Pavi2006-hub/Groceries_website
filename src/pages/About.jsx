import React from "react";
import "./About.css";

import owner from "../images/owner.jpeg";
import coowner from "../images/coowner.jpeg";
import admin from "../images/admin.png";

import shop1 from "../images/shop1.jpeg";
import shop2 from "../images/shop2.jpeg";
import partner from "../images/partner.jpeg";


function About() {
  return (
    <div className="about-container">

      {/* Leadership Section */}
     <center> <h1 className="section-title">Our Leadership</h1></center> 

      <div className="team-member">
        <img src={owner} alt="Owner" />
        <div>
          
          <h2><strong>SelvaKumar.A</strong></h2>
          <h3><strong>Role:</strong> Founder & Owner</h3>
          <h4><strong>Strength:</strong> 30 Years Business Experience, Customer Trust</h4>
          <h4>Contact:+91 9942971601</h4>
        </div>
      </div>

      <div className="team-member">
        <img src={coowner} alt="Co Owner" />
        <div>
          <h2><strong>ThangaKani.S</strong></h2>
          <h3><strong>Role:</strong> Share Holder</h3>
          <h4><strong>Strength:</strong> Supply Chain & Management Expert</h4>
          <h4>Contact:+91 9342322591</h4>
        </div>
      </div>

      <div className="team-member">
        <img src={partner} alt="Partner" />
        <div>
          <h2><strong>Prasanna.S</strong></h2>
          <h3><strong>Role:</strong> Partner</h3>
          <h4><strong>Strength:</strong>Supervising</h4>
          <h4>Contact:+91 8825660316</h4>
        </div>
      </div>
            <div className="team-member">
        <img src={admin} alt="Admin" />
        <div>
          <h2><strong>Pavithra.S</strong></h2>
          <h3><strong>Role:</strong> Store Administrator</h3>
          <h4><strong>Strength:</strong> Customer Support & Operations</h4>
          <h4>Contact:+91 6379187991</h4>
        </div>
      </div>

     
      {/* History Section */}
<h2 className="section-title">Our History</h2>

<ul className="history-list">
  <li>Our shop was established 4 years ago with a vision to provide quality products and dependable service.</li>
  <li>We have previously operated branches in Kaliyapuram, Tiruchirappalli, and Ooty, expanding our reach to serve more customers.</li>
  <li>Over the years, we have achieved steady growth and success through dedication, trust, and customer satisfaction.</li>
</ul>

      {/* Positives Section */}
      <h2 className="section-title">Why Choose Us</h2>
      <ul className="positives-list">
        <li>✔ 30+ Years of Trusted Service</li>
        <li>✔ Fresh and Quality Products</li>
        <li>✔ Friendly Customer Service</li>
        <li>✔ Affordable Pricing</li>
        <li>✔ Fast Billing & Organized Store</li>
      </ul>

      {/* Gallery Section */}
      <h2 className="section-title">Our Shop Gallery</h2>
      <div className="gallery">
        <img src={shop1} alt="Shop 1" />
        <img src={shop2} alt="Shop 2" />
        
      </div>

    </div>
  );
}

export default About;