import { useState } from 'react'
import './Contact.css'
import Navbar from './Navbar'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
    alert('Thank you for your message! We will get back to you soon.')
  }

  return (
    <>
      <Navbar />

      {/* Contact Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
        </div>
      </section>

      {/* Get In Touch Section */}
      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-form-container">
            <div className="contact-form-content">
              <h2>Get In Touch</h2>
              <p>We love our customers, so feel free to visit during normal business hours.</p>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter Your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Title"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Send Message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-send">Send Now</button>
              </form>
            </div>

            <div className="contact-info-container">
              <div className="contact-info-grid">
                <div className="info-card">
                  <div className="info-icon">📞</div>
                  <h3>Phone</h3>
                  <p>+237 xxx-xxx-xxx</p>
                </div>

                <div className="info-card">
                  <div className="info-icon">💬</div>
                  <h3>WhatsApp</h3>
                  <p>+237 xxx-xxx-xxx</p>
                </div>

                <div className="info-card">
                  <div className="info-icon">✉️</div>
                  <h3>Email</h3>
                  <p>Cameroon.greenhor@org.cgt</p>
                </div>

                <div className="info-card">
                  <div className="info-icon">🏢</div>
                  <h3>Office</h3>
                  <p>Yaounde, Jouance</p>
                </div>
              </div>

              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.565129381276!2d11.502435!3d3.848033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x108bcf45cc852293%3A0x93e42203a1cba6c!2sYaound%C3%A9!5e0!3m2!1sen!2scm!4v1634567890123"
                  width="100%"
                  height="400"
                  style={{ border: 0, borderRadius: '8px' }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Cameroon Green Horizon Location"
                ></iframe>
              </div>
            </div>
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
              <li><a href="/gallery">Gallery</a></li>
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

export default Contact
