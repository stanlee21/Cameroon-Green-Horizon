import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
import cyberSecurityImg from '../assets/cyber security.jpg'
import printingPressImg from '../assets/printing press.webp'
import './Services.css'
import ecoImage from '../assets/eco friendly.webp';


function Services() {
  const navigate = useNavigate()

  const services = [
    {
      id: 1,
      title: 'IT & Cyber Security',
      description: 'Help organizations to secure and protect their digital infrastructure. The expert team provides tailored solutions to keep your company protected and secured.',
      icon: '⚙️',
      image: cyberSecurityImg
    },
    {
      id: 2,
      title: 'Ultra Modern Printing press',
      description: 'We deliver creative printing solutions to customers. We use latest printing technology with professional and efficient service delivery mechanisms at our premises.',
      icon: '🖨️',
      image: printingPressImg
    },
    {
      id: 3,
      title: 'Digital Marketing & Graphics',
      description: 'We help bring your brand to life with graphic design and digital marketing. Our team of creative professionals will design and content creation and strategic planning.',
      icon: '📊',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'Office supplies',
      description: 'We offer a wide range of office supplies for your office needs from furniture, stationery and computers. Our dedicated team will help you to get the best deals.',
      icon: '🖥️',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=500&h=400&fit=crop'
    },
    {
      id: 5,
      title: 'Eco-Friendly Tour',
      description: 'Our eco-tourism packages provide the best way to explore nature and discover wildlife. We design tours that understand nature and promote environmental conservation and sustainable development.',
      icon: '🌳',
      image: ecoImage
    },
    {
      id: 6,
      title: 'Web Development',
      description: 'We design and develop responsive, modern websites and web applications tailored to your business needs. Our expert developers deliver high-performance solutions with the latest technologies and best practices.',
      icon: '💻',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=400&fit=crop'
    }
  ]

  return (
    <>
      <Navbar />

      {/* Services Hero Section */}
      <section className="services-hero">
        <div className="services-hero-content">
          <h1>Our Services</h1>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="services-section">
        <div className="services-container">
          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-image">
                  <img src={service.image} alt={service.title} />
                </div>
              </div>
            ))}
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

export default Services
