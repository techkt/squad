import React from "react";
import { useState } from "react";
import emailjs from 'emailjs-com';
import './Squad.css';


const Squad = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  emailjs.sendForm(
    'service_mp3une5',     // Replace with your actual EmailJS service ID
    'template_9vvcq7v',    // Replace with your template ID
    e.target,
    'mezAatom95jl5L5Dk'      // Replace with your EmailJS public key
  ).then(
    () => {
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    },
    (error) => {
      console.error('EmailJS error:', error);
      alert('Failed to send message. Please try again.');
    }
  );
};


  return (
    <div className="squad-box">
      <div className="squad-header">
        <h1>Squad</h1> 
        <h4>make the tech world  something new</h4>
        </div>
      <div className="squad-mainpage">
        <h4>this is squad</h4>
        <h2>The Best Website Developer Your Company Need</h2>
        <p>Here you can find all the latest updates and news about our team.</p>  
        </div>
        <div className="land-card-box">
        <div className="all-cards-box-1">
        <div className="squad-boxcard-1">
        <div className="squad-card">
          <h3>Web Development</h3>
        </div>
        </div>
        <div className="squad-boxcard-2">
        <div className="squad-card">  
          <h3>App Development</h3>
          </div>
          </div>
        </div>
         <div className="all-cards-box-2">
        <div className="squad-boxcard-3">
        <div className="squad-card">
          <h3>Web Development</h3>
        </div>
        </div>
        </div>
         <div className="all-cards-box-2">
        <div className="squad-boxcard-4">
        <div className="squad-card">
          <h3>Web Development</h3>
        </div>
        </div>
         <div className="squad-boxcard-2-1">
        <div className="squad-card">  
          <h3>App Development</h3>
          </div>
          </div>
        </div>
        </div>
        <div className="squad-centre-page">
          <div className="squad-centre-text">
          <h4>what we do ?</h4>
        </div>
        <div className="squad-centre-option">
          <div className="squad-centre-box">
          <div className="squad-centre-btn-2">Web Design</div>
          <p>Web design is the process of planning, creating, and arranging content for websites. It focuses on both the visual look (UI – User Interface) and the functionality & experience (UX – User Experience).</p>
          </div>
          <div className="squad-centre-box">
          <div className="squad-centre-btn-2">web Development</div>
          <p>Web development is the process of building and maintaining websites or web applications.
           It’s more about the functionality and logic (how the website works), while web design focuses on looks and user experience.</p>
          </div>
          <div className="squad-centre-box">
          <div className="squad-centre-btn-2">full stack</div>
          <p>Full Stack Development means being able to work on both the frontend (client-side) and the backend (server-side) of a website or web application — basically end-to-end development.</p>
          </div>
         
        </div>
        </div>
        <div className="squad-about-page">
          <div className="squad-about-option">
          <div className="squad-about-text">
          <h4>about us</h4>
          <h2>We Help You To Build Your Dream Website</h2>
          <p>We are a team of experienced web developers and designers who are passionate about creating beautiful and functional websites. We work closely with our clients to understand their needs and goals, and we strive to deliver the best possible results.</p>
          
          </div>
          <div className="squad-about-text">
          <h4>mission</h4>
          <h2>We Help You To Build Your Dream Website</h2>
          <p>We are a team of experienced web developers and designers who are passionate about creating beautiful and functional websites. We work closely with our clients to understand their needs and goals, and we strive to deliver the best possible results.</p>
          
          </div>
          <div className="squad-about-text">
          <h4>vision</h4>
          <h2>We Help You To Build Your Dream Website</h2>
          <p>We are a team of experienced web developers and designers who are passionate about creating beautiful and functional websites. We work closely with our clients to understand their needs and goals, and we strive to deliver the best possible results.</p>
          </div>
          </div>
          <div className="squad-cut"></div>
          <div className="squad-cut-1"></div>
          <div className="squad-cut-2"></div>
        </div>
        <div className="squad-clint-page">
          <h2>the project we do for our clients</h2>
          <div className="squad-clint-box">
            <div className="squad-clint-card"></div>
            <div className="squad-clint-card-1"></div>
            <div className="squad-clint-card-2"></div>
          </div>
          <div className="squad-clint-text">
            <h1 className="make">Make</h1>
            <h1 className="something">Something</h1>
            <h1 className="new">New</h1>
          </div>
          <div className="squad-clint-question">
            <div className="squad-clint-ques-box">
              <h1>why choose us</h1>
              <p>We are a team of experienced web developers and designers who are passionate about creating beautiful and functional websites. We work closely with our clients to understand their needs and goals, and we strive to deliver the best possible results.</p>
            </div>
          </div>
        </div>
          <section className="testimonials">
        <div className="container">
            <div className="section-title">
                <h2>What Our Clients Say</h2>
                <p>Don't just take our word for it - hear from our satisfied clients.</p>
            </div>
            <div className="testimonial-grid">
                <div className="testimonial-card">
                    <div className="testimonial-text">
                        <p>"TechNova transformed our outdated systems into a modern, efficient platform that has saved us countless hours and significantly improved our customer experience."</p>
                    </div>
                    <div className="testimonial-author">
                        <div className="author-image">
                            <img src="https://randomuser.me/api/portraits/women/45.jpg" alt="Sarah Johnson"/>
                        </div>
                        <div className="author-info">
                            <h4>Sarah Johnson</h4>
                            <p>CEO, Retail Solutions Inc.</p>
                        </div>
                    </div>
                </div>
                <div className="testimonial-card">
                    <div className="testimonial-text">
                        <p>"The mobile app developed by squad has been instrumental in growing our customer base and increasing engagement. Their team was professional and delivered on time."</p>
                    </div>
                    <div className="testimonial-author">
                        <div className="author-image">
                            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Michael Chen"/>
                        </div>
                        <div className="author-info">
                            <h4>Michael Chen</h4>
                            <p>Director, Fitness Plus</p>
                        </div>
                    </div>
                </div>
                <div className="testimonial-card">
                    <div className="testimonial-text">
                        <p>"We've worked with several software firms in the past, but squad stands out for their technical expertise and commitment to understanding our business needs."</p>
                    </div>
                    <div className="testimonial-author">
                        <div className="author-image">
                            <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Emily Rodriguez"/>
                        </div>
                        <div className="author-info">
                            <h4>Emily Rodriguez</h4>
                            <p>COO, Green Energy Partners</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <div className="squad-footer">
       <section id="contact">
      <div className='main-header'>
        <h2>Get in Touch</h2>
        <p>Ready to start your project? Contact us today for a free consultation.</p>
      </div>
      <div className='contact-box'>
      <div className='contact-info'>
      <h3>Let's Talk about your project</h3>
      <div className='contact-details'>
        <div className='contact-items'>
          <div className='contact-icon'>
            <h4>our office </h4>
            <p>India, Kerala</p>
          </div>
          <div className='contact-icon'>
            <h4>Email us</h4>
            <p>squad.connect.contact@gmail.com</p>
          </div>
        </div>
      </div>
      </div>
      <div className='contact-form'>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button type="submit">Submit</button>
      </form>
      </div>
      </div>
    </section>
   </div>
     <footer>
        <div className="container">
            <div className="footer-content">
                <div className="footer-column">
                    <h3>softwere company</h3>
                    <p>Innovative software solutions tailored to your business needs. We deliver quality, efficiency, and results.</p>
                    <div className="social-links">
                        <a href="#"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill='#fff' d="M576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 440 146.7 540.8 258.2 568.5L258.2 398.2L205.4 398.2L205.4 320L258.2 320L258.2 286.3C258.2 199.2 297.6 158.8 383.2 158.8C399.4 158.8 427.4 162 438.9 165.2L438.9 236C432.9 235.4 422.4 235 409.3 235C367.3 235 351.1 250.9 351.1 292.2L351.1 320L434.7 320L420.3 398.2L351 398.2L351 574.1C477.8 558.8 576 450.9 576 320z"/></svg></a>
                        <a href="#"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill='#fff' d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z"/></svg></a>
                        <a href="#"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill='#fff' d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z"/></svg></a>
                        <a href="#"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#fff" d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z"/></svg></a>
                    </div>
                </div>
                <div className="footer-column">
                    <h3>Services</h3>
                    <ul className="footer-links">
                        <li><a href="#">Custom Software Development</a></li>
                        <li><a href="#">Mobile App Development</a></li>
                        <li><a href="#">Cloud Solutions</a></li>
                        
                    </ul>
                </div>
                <div className="footer-column">
                    <h3>Company</h3>
                    <ul className="footer-links">
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Our Team</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-column">
                    <h3>Newsletter</h3>
                    <p>Subscribe to our newsletter for the latest updates and insights.</p>
                    <form>
                        <input type="email" placeholder="Your Email..." required/>
                        <button type="submit" class="cta-button">Subscribe</button>
                    </form>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 softwere company. All Rights Reserved. | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
            </div>
        </div>
    </footer>
    </div>
  );
}
export default Squad;