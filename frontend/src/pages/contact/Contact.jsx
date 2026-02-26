import "./Contact.css";

function Contact() {
  return (
    <div className="contact-section">
      <h1>Contact Us</h1>

      <form className="contact-form-box">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="4" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;