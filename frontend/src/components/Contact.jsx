import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import emailjs from "@emailjs/browser";
import PortfolioContent from "../data/PortfolioContent";
import "../styles/Contact.css";

export default function Contact() {
  const { contact } = PortfolioContent;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

  const formatTime = useCallback((milliseconds) => {
    const seconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  }, []);

  const startCountdown = useCallback(
    (remaining) => {
      const interval = setInterval(() => {
        setCooldownRemaining((prev) => {
          const newTime = prev - 1000;
          if (newTime <= 0) {
            clearInterval(interval);
            localStorage.removeItem("lastEmailSent");
            setStatus({ type: "", message: "" });
            return 0;
          }
          setStatus({
            type: "info",
            message: `Please wait ${formatTime(newTime)} before sending another message.`,
          });
          return newTime;
        });
      }, 1000);

      return () => clearInterval(interval);
    },
    [formatTime]
  );

  const checkCooldown = useCallback(() => {
    const lastSent = localStorage.getItem("lastEmailSent");
    if (lastSent) {
      const lastSentTime = parseInt(lastSent, 10);
      const currentTime = Date.now();
      const timeDiff = currentTime - lastSentTime;
      const cooldownPeriod = 24 * 60 * 60 * 1000;

      if (timeDiff < cooldownPeriod) {
        const remaining = cooldownPeriod - timeDiff;
        setCooldownRemaining(remaining);
        startCountdown(remaining);
        setStatus({
          type: "info",
          message: `Please wait ${formatTime(remaining)} before sending another message.`,
        });
        return true;
      } else {
        localStorage.removeItem("lastEmailSent");
        setCooldownRemaining(0);
        return false;
      }
    }
    return false;
  }, [startCountdown, formatTime]);

  useEffect(() => {
    if (PUBLIC_KEY) {
      emailjs.init(PUBLIC_KEY);
    }
    checkCooldown();
  }, [PUBLIC_KEY, checkCooldown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    if (checkCooldown()) {
      setIsSubmitting(false);
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus({
        type: "error",
        message:
          "Email service is not configured yet. You can reach me directly on GitHub (github.com/HarshadL2004).",
      });
      setIsSubmitting(false);
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        message: "Please fill in all fields.",
      });
      setIsSubmitting(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      setIsSubmitting(false);
      return;
    }

    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
      subject: `Portfolio Contact from ${formData.name}`,
      time: new Date().toLocaleString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      year: new Date().getFullYear(),
      reply_to: formData.email,
    };

    try {
      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams
      );

      if (response.status === 200) {
        localStorage.setItem("lastEmailSent", Date.now().toString());
        setCooldownRemaining(24 * 60 * 60 * 1000);

        setStatus({
          type: "success",
          message: "Message sent successfully! I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", message: "" });

        startCountdown(24 * 60 * 60 * 1000);
      } else {
        throw new Error(`Unexpected status: ${response.status}`);
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: error?.message || "Failed to send message. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (status.message) setStatus({ type: "", message: "" });
  };

  const renderInfoIcon = (iconType) => {
    switch (iconType) {
      case "github":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025.8-.223 1.65-.334 2.5-.334.85 0 1.7.111 2.5.334 1.91-1.294 2.75-1.025 2.75-1.025.545 1.376.201 2.393.099 2.646.64.698 1.03 1.591 1.03 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
          </svg>
        );
      case "location":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        );
      default:
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        );
    }
  };

  const SendIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );

  const SpinnerIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="spinner">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="contact-header"
        >
          <span className="section-tag">{contact.tag}</span>
          <h2 className="section-title">
            {contact.title}{" "}
            <span className="highlight">{contact.titleHighlight}</span>
          </h2>
          <p className="section-subtitle">{contact.description}</p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            {contact.info.map((item, idx) => (
              <div key={idx} className="info-item">
                <span className="info-icon">{renderInfoIcon(item.icon)}</span>
                <div>
                  <h4>{item.title}</h4>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="info-link"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p>{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="social-links">
              <h4>Profiles</h4>
              <div className="social-grid">
                {contact.social.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <img
                      src={social.icon}
                      alt={social.name}
                      className={`social-icon ${social.monochrome ? "monochrome" : ""}`}
                      width="22"
                      height="22"
                    />
                    <span className="social-name">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            viewport={{ once: true }}
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={contact.form.namePlaceholder}
                required
                disabled={isSubmitting || cooldownRemaining > 0}
                autoComplete="name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={contact.form.emailPlaceholder}
                required
                disabled={isSubmitting || cooldownRemaining > 0}
                autoComplete="email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={contact.form.messagePlaceholder}
                rows="5"
                required
                disabled={isSubmitting || cooldownRemaining > 0}
              />
            </div>

            {status.message && (
              <div className={`status-message ${status.type}`}>
                {status.message}
              </div>
            )}

            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting || cooldownRemaining > 0}
            >
              {isSubmitting ? (
                <>
                  <SpinnerIcon />
                  Sending...
                </>
              ) : cooldownRemaining > 0 ? (
                `Wait ${formatTime(cooldownRemaining)}`
              ) : (
                <>
                  <SendIcon />
                  {contact.form.submitText}
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
