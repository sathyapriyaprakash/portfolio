
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailto = `mailto:sathyapriya09@gmail.com?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <section className="portfolio-section reveal" id="contact">
      <div className="section-container">

        <span className="section-label">08 — CONTACT</span>

        <h2>
          Let's Create Something <span>Meaningful.</span>
        </h2>

        <p className="section-description">
          Have an idea, opportunity or project in mind?
          I'd love to hear from you.
        </p>

        <div className="contact-layout">

          <div className="contact-info">
            <span className="contact-small-label">GET IN TOUCH</span>

            <h3>
              Let's turn your <span>ideas</span> into reality.
            </h3>

            <p>
              I'm always interested in learning, collaborating
              and exploring opportunities in web development,
              Java programming and UI/UX design.
            </p>

            <a
              href="mailto:sathyapriya09@gmail.com"
              className="contact-detail"
            >
              <span className="contact-detail-icon">@</span>
              <span>
                <small>EMAIL ME</small>
                sathyapriya09@gmail.com
              </span>
              <b>↗</b>
            </a>

            <div className="contact-detail">
              <span className="contact-detail-icon">⌖</span>
              <span>
                <small>LOCATION</small>
                Tiruppur, Tamil Nadu, India
              </span>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/sathyapriyaprakash"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/sathyapriyaprakash/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <span className="contact-small-label">
              SEND A MESSAGE
            </span>

            <h3>Let's Talk.</h3>

            <div className="contact-input-row">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Tell me about your idea..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="contact-submit">
              Send Message <span>↗</span>
            </button>

            <p className="contact-form-note">
              Your email app will open to send the message.
            </p>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
