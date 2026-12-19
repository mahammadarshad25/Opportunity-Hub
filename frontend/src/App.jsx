

import './App.css'
import './LandingPage.css'
import heroImg from './assets/hero.png'
function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="/" className="brand">
          <span className="brand-icon">O</span>
          OpportunityHub
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#opportunities">Opportunities</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#join">About</a>
        </nav>

        <div className="nav-actions">
          <a href="/login" className="login-btn">Login</a>
          <a href="/register" className="signup-btn">Get Started</a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            YOUR FUTURE STARTS HERE
          </span>

          <h1>
            Discover Opportunities.
            <span>Build Your Future.</span>
          </h1>

          <p>
            Explore internships, jobs and training programs.
            Connect with opportunities that match your skills
            and take the next step in your career journey.
          </p>

          <div className="hero-buttons">
            <a href="/register" className="primary-btn">
              Get Started
            </a>

            <a href="#opportunities" className="secondary-btn">
              Explore Opportunities
            </a>
          </div>

          <div className="hero-trust">
            <div>
              <strong>Internships</strong>
              <span>Build Experience</span>
            </div>

            <div>
              <strong>Jobs</strong>
              <span>Start Your Career</span>
            </div>

            <div>
              <strong>Training</strong>
              <span>Develop Skills</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <img src={heroImg} alt="Career opportunities" />

          <div className="floating-card">
            <div className="floating-icon">✓</div>
            <div>
              <strong>New Opportunities</strong>
              <p>Your future starts today</p>
            </div>
          </div>
        </div>
      </section>

      {/* OPPORTUNITIES */}
      <section className="categories-section" id="opportunities">
        <div className="section-heading">
          <span>EXPLORE POSSIBILITIES</span>
          <h2>Find Opportunities That Matter</h2>
          <p>
            Discover the right platform to learn, grow and
            achieve your professional goals.
          </p>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <div className="category-icon">💼</div>
            <h3>Internships</h3>
            <p>
              Gain practical experience and develop industry-ready
              skills through internship opportunities.
            </p>
            <a href="/register">Explore Internships →</a>
          </div>

          <div className="category-card">
            <div className="category-icon">🚀</div>
            <h3>Jobs</h3>
            <p>
              Discover career opportunities and connect with
              employers looking for talented candidates.
            </p>
            <a href="/register">Explore Jobs →</a>
          </div>

          <div className="category-card">
            <div className="category-icon">🎓</div>
            <h3>Training Programs</h3>
            <p>
              Improve your knowledge through training programs
              and professional learning opportunities.
            </p>
            <a href="/register">Explore Training →</a>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span>SIMPLE PROCESS</span>
          <h2>How OpportunityHub Works</h2>
          <p>
            Start discovering opportunities with three simple steps.
          </p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span>01</span>
            <h3>Create Your Account</h3>
            <p>
              Register on OpportunityHub and build your professional profile.
            </p>
          </div>

          <div className="step-card">
            <span>02</span>
            <h3>Explore Opportunities</h3>
            <p>
              Browse internships, jobs and training programs.
            </p>
          </div>

          <div className="step-card">
            <span>03</span>
            <h3>Apply and Grow</h3>
            <p>
              Submit applications and track your career progress.
            </p>
          </div>
        </div>
      </section>

      {/* JOIN SECTION */}
      <section className="join-section" id="join">
        <div>
          <span>TAKE THE NEXT STEP</span>
          <h2>Your Next Opportunity Awaits.</h2>
          <p>
            Create your account today and discover opportunities
            that can shape your future.
          </p>
        </div>

        <div className="join-buttons">
          <a href="/register" className="join-primary">
            Create Account
          </a>

          <a href="/login" className="join-secondary">
            Login
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="brand footer-brand">
          <span className="brand-icon">O</span>
          OpportunityHub
        </div>

        <p>
          Connecting talent with opportunities.
        </p>

        <span>© 2026 OpportunityHub. All rights reserved.</span>
      </footer>

    </div>
  )
}

export default App
