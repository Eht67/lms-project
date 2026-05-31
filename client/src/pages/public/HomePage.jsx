const HomePage = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">Modern Learning Platform</span>

            <h1>
              Learn Skills That Shape
              <span> Your Future</span>
            </h1>

            <p>
              Access high-quality courses, expert instructors, and practical
              learning experiences designed to help you grow professionally.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn">Explore Courses</button>

              <button className="secondary-btn">Become Instructor</button>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-inner">
              <h3>LMS Pro</h3>

              <div className="feature-item">
                <span>✓</span>
                <p>50+ Premium Courses</p>
              </div>

              <div className="feature-item">
                <span>✓</span>
                <p>Expert Mentors</p>
              </div>

              <div className="feature-item">
                <span>✓</span>
                <p>Certificates Included</p>
              </div>

              <div className="feature-item">
                <span>✓</span>
                <p>Lifetime Access</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-card">
            <h2>10K+</h2>
            <p>Students Enrolled</p>
          </div>

          <div className="stat-card">
            <h2>150+</h2>
            <p>Professional Courses</p>
          </div>

          <div className="stat-card">
            <h2>40+</h2>
            <p>Expert Instructors</p>
          </div>

          <div className="stat-card">
            <h2>95%</h2>
            <p>Student Satisfaction</p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Everything You Need To Learn</h2>

            <p>
              Powerful tools and modern learning experiences built for students
              and instructors.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <h3>Interactive Courses</h3>

              <p>
                Learn with structured lessons, projects, and hands-on exercises.
              </p>
            </div>

            <div className="feature-card">
              <h3>Expert Mentors</h3>

              <p>
                Learn directly from industry professionals and experienced
                educators.
              </p>
            </div>

            <div className="feature-card">
              <h3>Track Progress</h3>

              <p>Monitor your learning journey and complete milestones.</p>
            </div>

            <div className="feature-card">
              <h3>Flexible Learning</h3>

              <p>Study anytime at your own pace from any device.</p>
            </div>

            <div className="feature-card">
              <h3>Certifications</h3>

              <p>Earn professional certificates after course completion.</p>
            </div>

            <div className="feature-card">
              <h3>Community Support</h3>

              <p>Join discussions and collaborate with other learners.</p>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="courses-section">
        <div className="container">
          <div className="section-header">
            <h2>Popular Courses</h2>

            <p>Discover some of our most enrolled learning programs.</p>
          </div>

          <div className="courses-grid">
            <div className="course-card">
              <h3>React Masterclass</h3>
              <p>Advanced frontend development with React and APIs.</p>
            </div>

            <div className="course-card">
              <h3>Node.js Backend</h3>
              <p>Build scalable backend systems with Express and MongoDB.</p>
            </div>

            <div className="course-card">
              <h3>UI/UX Design</h3>
              <p>
                Learn professional interface and experience design principles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Students Say</h2>

            <p>Thousands of learners trust LMS Pro to improve their skills.</p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>
                "Excellent platform with amazing instructors and practical
                projects."
              </p>

              <h4>Sarah Ahmed</h4>
            </div>

            <div className="testimonial-card">
              <p>
                "The courses helped me land my first frontend developer role."
              </p>

              <h4>Ali Raza</h4>
            </div>

            <div className="testimonial-card">
              <p>"Clean platform, structured content, and very easy to use."</p>

              <h4>Usman Tariq</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section">
        <div className="container contact-container">
          <div className="contact-content">
            <h2>Get In Touch</h2>

            <p>
              Have questions about courses, instructors, or enrollment? Contact
              our support team anytime.
            </p>

            <div className="contact-details">
              <p>Email: support@lmspro.com</p>
              <p>Phone: +92 300 1234567</p>
              <p>Sahiwal, Punjab, Pakistan</p>
            </div>
          </div>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" />

            <input type="email" placeholder="Your Email" />

            <textarea placeholder="Your Message" rows="6"></textarea>

            <button className="primary-btn">Send Message</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-container">
          <div>
            <h3>LMS Pro</h3>

            <p>
              Modern learning management platform for students and instructors.
            </p>
          </div>

          <div className="footer-links">
            <a href="#">Home</a>
            <a href="#">Courses</a>
            <a href="#">Instructors</a>
            <a href="#">Contact</a>
          </div>
        </div>

        <div className="copyright">© 2026 LMS Pro. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default HomePage;
