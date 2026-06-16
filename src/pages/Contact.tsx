import { useState } from 'react';
import '../App.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements[0] as HTMLInputElement).value.trim();
    const email = (form.elements[1] as HTMLInputElement).value.trim();
    const message = (form.elements[2] as HTMLTextAreaElement).value.trim();

    // Basic validation
    if (!name || !email || !message) {
      setError('⚠️ Please fill in all fields correctly.');
      setTimeout(() => setError(''), 4000); // auto-hide after 4s
      return;
    }

    // Reset error and show success
    setError('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    form.reset();
  };

  return (
    <div className="page-container">
      <div className="content-box fade-in">
        <h1 className="title">Contact Us</h1>
        <p className="details">📧 Email: info@techtrimmers.com</p>
        <p className="details">📞 Phone: +27 123 456 7890</p>
        <p className="details">🌍 Location: Brakpan, Gauteng, South Africa</p>

        {/* Contact form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows={5} required></textarea>
          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>

        {/* Success popup */}
        {submitted && (
          <div className="success-popup">✅ Message sent successfully!</div>
        )}

        {/* Error popup */}
        {error && <div className="error-popup">{error}</div>}
      </div>
    </div>
  );
}
