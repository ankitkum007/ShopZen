import React from "react";
import "../styles/Footer.css"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <h3>ShopZen</h3>
          <p>You one-stop shop for all you needs</p>
        </div>
        <div className="footer-link">
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <a href="#">Teams of Service</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
      <div className="footer-bootom">
        <p>© 2026 SalesSavvy. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
