
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="footer">
        
      <div className="footer-brand">
        <a className="logo" href="#">
          E-Commerce<span>.</span>
        </a>
        <p>69 Selous Ave, Harare, Zimbabwe</p>
        <p>Support (+263) 030000052</p>
        <p>info@demo.com</p>
      </div>

      <div className="footer-column">
        <h3>Help Center</h3>
        <a href="#products">FAQ</a>
        <a href="#about">About E-Commerce</a>
        <a href="#support">Support Tickets</a>
        <a href="#contact">Contact Us</a>
      </div>

      <div className="footer-column">
        <h3>Quick Links</h3>
        <a href="#supplier">Become A Supplier</a>
        <a href="#track-order">Track Order</a>
        <a href="#services">Services & Membership</a>
        <a href="#help">Help & Community</a>
      </div>

      <div className="footer-column">
        <h3>Buy On E-Commerce</h3>
        <a href="#terms">Terms & Conditions</a>
        <a href="#privacy">Privacy Policy</a>
      </div>

  

      <div className="footer-bottom">
        © {new Date().getFullYear()} E-Commerce. All rights reserved.
      </div>
    </footer>
  );
}
