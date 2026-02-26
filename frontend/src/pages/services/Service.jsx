import "./Service.css";

function Service() {
  return (
    <div className="services-section">
      <h1>Our Services</h1>

      <div className="services-grid">
        <div className="service-box">
          <h3>Web Development</h3>
          <p>Responsive and scalable websites.</p>
        </div>

        <div className="service-box">
          <h3>UI/UX Design</h3>
          <p>Modern and user-friendly interfaces.</p>
        </div>

        <div className="service-box">
          <h3>SEO Optimization</h3>
          <p>Improve search engine ranking.</p>
        </div>
      </div>
    </div>
  );
}

export default Service;