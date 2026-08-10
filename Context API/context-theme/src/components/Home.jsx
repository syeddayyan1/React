
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Home = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`home ${theme}`}>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Our Website</h1>
          <p>
            A simple React website built using Context API.
          </p>

          <button className="hero-btn">
            Explore Now
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Our Features</h2>

        <div className="feature-container">

          <div className="feature-card">
            <h3>⚡ Fast</h3>
            <p>
              Our website is fast, simple and easy to use.
            </p>
          </div>

          <div className="feature-card">
            <h3>🎨 Modern</h3>
            <p>
              Clean and modern design for a better experience.
            </p>
          </div>

          <div className="feature-card">
            <h3>🔒 Secure</h3>
            <p>
              Your experience and data are handled with care.
            </p>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-content">
          <h2>About Us</h2>

          <p>
            We create simple and user-friendly web experiences
            using modern React technologies.
          </p>
        </div>
      </section>

    </div>
  );
};

export default Home;

