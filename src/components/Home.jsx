import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
import cyberSecurityImg from '../assets/cyber security.jpg'
import printingPressImg from '../assets/printing press.webp'
import impact1 from '../assets/eco friendly.webp'
import impact2 from '../assets/gallery/11.jpg'
import impact3 from '../assets/gallery/10.jpg'
import impact4 from '../assets/gallery/17.jpg'
import impact5 from '../assets/gallery/2.webp'
import impact6 from '../assets/gallery/3.jpg'
import heroVideo from '../assets/video/hero.mp4'


function Home() {
  const navigate = useNavigate()

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero hero-video-section" id="home">
        <video
          className="hero-video-bg"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Cameroon Green Horizon</h1>
          <p>Empowering Communities through sustainable innovations.<br />
             We leverage technology with sustainability to create<br />
             lasting impact in our communities</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Partner with Us</button>
            <button className="btn btn-secondary">Request a Quote</button>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop" alt="Team" />
          </div>
          <div className="about-content">
            <h2>Who We Are</h2>
            <p>Cameroon Green Horizon is committed to implementing 10 of the 17 United Nations Sustainable Development Goals in Cameroon.</p>
            <button className="btn btn-see-more" onClick={() => navigate('/about')}>See More</button>
          </div>
        </div>
      </section>

      {/* Our Focus Areas Section */}
      <section className="focus-section">
        <h2>Our Focus Areas</h2>
        <p className="focus-subtitle">We actively contribute to 10 United Nations Sustainable Development Goals (SDGs) through our projects and services.</p>
        <div className="focus-grid">
          <div className="focus-card">
            <div className="focus-icon">🎓</div>
            <h3>Quality Education</h3>
          </div>
          <div className="focus-card">
            <div className="focus-icon">💼</div>
            <h3>Decent Work & Growth</h3>
          </div>
          <div className="focus-card">
            <div className="focus-icon">🏭</div>
            <h3>Sustainable Industry</h3>
          </div>
          <div className="focus-card">
            <div className="focus-icon">⚡</div>
            <h3>Affordable Energy</h3>
          </div>
          <div className="focus-card">
            <div className="focus-icon">♻️</div>
            <h3>Responsible Consumption</h3>
          </div>
          <div className="focus-card">
            <div className="focus-icon">🏘️</div>
            <h3>Sustainable Communities</h3>
          </div>
          <div className="focus-card">
            <div className="focus-icon">🤝</div>
            <h3>Partnership</h3>
          </div>
          <div className="focus-card">
            <div className="focus-icon">🌍</div>
            <h3>Life on Land</h3>
          </div>
          <div className="focus-card">
            <div className="focus-icon">🌱</div>
            <h3>Climate Action</h3>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="services-section" id="services">
        <h2>Featured Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🔒</div>
            <h3>IT & Cyber Security</h3>
            <p>We protect your digital assets and ensure your organization's cybersecurity infrastructure is robust against evolving threats.</p>
            <img src={cyberSecurityImg} alt="Cyber Security" />
          </div>
          <div className="service-card">
            <div className="service-icon">⚙️</div>
            <h3>Ultra-Modern Printing press</h3>
            <p>Our state-of-the-art printing facilities deliver high-quality products for businesses of all sizes with quick turnaround times.</p>
            <img src={printingPressImg} alt="Printing" />
          </div>
          <div className="service-card">
            <div className="service-icon">📱</div>
            <h3>Digital Marketing & Graphics</h3>
            <p>We help organizations build their digital presence through creative campaigns, branding, and strategic marketing solutions.</p>
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop" alt="Marketing" />
          </div>
        </div>
        <button className="btn btn-view-more" onClick={() => navigate('/services')}>View more Services</button>
      </section>

      {/* Our Impact Section */}
      <section className="impact-section" id="gallery">
        <h2>Our Impact</h2>
        <p className="impact-subtitle">Capturing the beauty of our natural world (African Mindset)</p>
        <div className="impact-gallery">
          <img src={impact1} alt="Impact 1" />
          <img src={impact2} alt="Impact 2" />
          <img src={impact3} alt="Impact 3" />
          <img src={impact4} alt="Impact 4" />
          <img src={impact5} alt="Impact 5" />
          <img src={impact6} alt="Impact 6" />
        </div>
        <button className="btn btn-view-more" onClick={() => navigate('/gallery')}>View more</button>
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

export default Home
