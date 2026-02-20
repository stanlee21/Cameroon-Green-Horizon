import './About.css'
import Navbar from './Navbar'

function About() {
  return (
    <>
      <Navbar />

      {/* Who We Are Section */}
      <section className="about-header">
        <h2>Who We Are</h2>
        <p>
          Cameroon Green Horizon is a forward-thinking organization dedicated to driving sustainable
          development and innovation across Cameroon and Africa. Our mission is rooted in the
          implementation of 10 of the 17 United Nations Sustainable Development Goals (SDGs).
        </p>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-vision-section">
        <div className="mission-vision-container">
          <div className="mission-card">
            <div className="card-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To promote sustainable development in Cameroon by implementing key SDGs,
              leveraging technology, and providing innovative services that improve lives
              and protect the environment
            </p>
          </div>
          <div className="vision-card">
            <div className="card-icon">💡</div>
            <h3>Our Vision</h3>
            <p>
              A Cameroon where sustainability, technology, and economic progress coexist
              harmoniously, setting a model for Africa and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="core-values-section">
        <div className="core-values-container">
          <div className="core-values-image">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop" alt="Core Values" />
          </div>
          <div className="core-values-content">
            <div className="core-values-icon">🤝</div>
            <h2>Our Core Values</h2>
            <ul className="values-list">
              <li>Integrity</li>
              <li>Innovation</li>
              <li>Sustainability</li>
              <li>Community Empowerment</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-column">
            <h4>Cameroon Green Horizon</h4>
            <p>Empowering communities through sustainable innovations. We leverage technology with sustainability to create lasting impact.</p>
            <div className="newsletter">
              <h5>Subscribe to our Newsletter</h5>
              <input type="email" placeholder="Your email" />
              <button className="btn btn-subscribe">Subscribe</button>
            </div>
            <div className="social-icons">
              <a href="#facebook">f</a>
              <a href="#twitter">𝕏</a>
              <a href="#instagram">📷</a>
            </div>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/#gallery">Gallery</a></li>
              <li><a href="/services">Services</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Contact Us</h4>
            <p>📞 +237 xxx-xxx-xxx</p>
            <p>📍 Yaounde, Cameroon</p>
            <p>📧 Cameroon.greenhor@org.cgt</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Cameroon Green Horizon. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  )
}

export default About
