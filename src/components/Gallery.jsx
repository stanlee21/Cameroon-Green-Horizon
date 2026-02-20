import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './Navbar'
import './Gallery.css'
import img11 from '../assets/gallery/11.jpg'
import img10 from '../assets/gallery/10.jpg'
import img17 from '../assets/gallery/17.jpg'
import img2 from '../assets/gallery/2.webp'
import img3 from '../assets/gallery/3.jpg'
import img4 from '../assets/gallery/4.jpg'
import img5 from '../assets/gallery/5.jpg'
import img6 from '../assets/gallery/6.jpg'
import img7 from '../assets/gallery/7.jpg'
import img8 from '../assets/gallery/8.jpg'
import img9 from '../assets/gallery/9.jpg'
import img12 from '../assets/gallery/12.jpg'
import img13 from '../assets/gallery/13.jpg'
import img14 from '../assets/gallery/14.jpg'
import img15 from '../assets/gallery/15.jpg'
import img16 from '../assets/gallery/16.jpg'

function Gallery() {
  const navigate = useNavigate()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const carouselImages = [img11, img10, img17]

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Auto-rotate carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % carouselImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const galleryImages = [
    { id: 1, src: img2, alt: 'Gallery image 2', size: 'small' },
    { id: 2, src: img3, alt: 'Gallery image 3', size: 'medium' },
    { id: 3, src: img4, alt: 'Gallery image 4', size: 'medium' },
    { id: 4, src: img5, alt: 'Gallery image 5', size: 'tall' },
    { id: 5, src: img6, alt: 'Gallery image 6', size: 'medium' },
    { id: 6, src: img7, alt: 'Gallery image 7', size: 'medium' },
    { id: 7, src: img8, alt: 'Gallery image 8', size: 'small' },
    { id: 8, src: img9, alt: 'Gallery image 9', size: 'medium' },
    { id: 9, src: img10, alt: 'Gallery image 10', size: 'medium' },
    { id: 10, src: img11, alt: 'Gallery image 11', size: 'tall' },
    { id: 11, src: img12, alt: 'Gallery image 12', size: 'small' },
    { id: 12, src: img13, alt: 'Gallery image 13', size: 'medium' },
    { id: 13, src: img14, alt: 'Gallery image 14', size: 'medium' },
    { id: 14, src: img15, alt: 'Gallery image 15', size: 'medium' },
    { id: 15, src: img16, alt: 'Gallery image 16', size: 'tall' },
    { id: 16, src: img17, alt: 'Gallery image 17', size: 'medium' },
  ]

  const fullWidthImage = img10

  return (
    <>
      <Navbar />

      {/* Gallery Hero Section */}
      <section className="gallery-hero" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${carouselImages[currentImageIndex]})` }}>
        <div className="gallery-hero-content">
          <h1>Gallery</h1>
          <p>There's much to see here. So, take your time, look around, and learn all there is to know about us. We hope you enjoy our site and take a moment to drop us a line.</p>
        </div>
        <div className="carousel-indicators">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(index)}
            />
          ))}
        </div>
      </section>

      {/* Gallery Grid Section */}
      <section className="gallery-section">
        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div key={image.id} className={`gallery-item ${image.size}`}>
              <img src={image.src} alt={image.alt} />
            </div>
          ))}
        </div>
      </section>

      {/* Full Width Gallery Image */}
      <section className="gallery-fullwidth">
        <img src={fullWidthImage} alt="Gallery full width" />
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

export default Gallery
