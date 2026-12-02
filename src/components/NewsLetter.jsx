
import { useState } from "react";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  Hash,
  Sparkles,
} from "lucide-react";
import "../App.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  }

  return (
    <section className="newsletter-section">
      <div className="newsletter-banner">
        <div className="newsletter-circle newsletter-circle-left" />
        <div className="newsletter-circle newsletter-circle-right" />
        <div className="newsletter-dot newsletter-dot-one" />
        <div className="newsletter-dot newsletter-dot-two" />

        <div className="newsletter-content">
          <div className="newsletter-info">
           

            <h2>Join Our Newsletter</h2>

            <p className="newsletter-description">
              Get exclusive offers, exciting discounts, new arrivals,
              and the latest shopping updates delivered to your inbox.
            </p>

            <form
              onSubmit={handleSubmit}
              className="newsletter-form"
            >
              <div className="newsletter-input-wrapper">
                <Mail size={18} className="newsletter-mail-icon" />

                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  required
                />
              </div>

              <button type="submit" className="newsletter-button">
                Subscribe
                <ArrowRight size={16} />
              </button>
            </form>

            {subscribed && (
              <p className="newsletter-success" role="status">
                Thank you for subscribing!
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
