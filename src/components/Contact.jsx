import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        if (!formData.name.trim()) {
            setStatus({ type: 'error', message: 'Please enter your name' });
            return false;
        }
        if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            setStatus({ type: 'error', message: 'Please enter a valid email address' });
            return false;
        }
        if (!formData.message.trim()) {
            setStatus({ type: 'error', message: 'Please enter your message' });
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;

        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            // n8n webhook integration - replace with your actual n8n webhook URL
            const response = await fetch('https://your-n8n-instance.com/webhook/contact-form', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    timestamp: new Date().toISOString()
                })
            });

            if (response.ok) {
                setStatus({ 
                    type: 'success', 
                    message: 'Message sent successfully! I\'ll get back to you soon.' 
                });
                setFormData({ name: '', email: '', message: '' });
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            setStatus({ 
                type: 'error', 
                message: 'Failed to send message. Please try again or email me directly.' 
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <div className="contact-content">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3>Let's Talk</h3>
                        <p>I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>

                        <a href="mailto:mahassan1509@gmail.com" className="info-item">
                            <FaEnvelope className="icon" aria-hidden="true" />
                            <span>mahassan1509@gmail.com</span>
                        </a>
                        <a href="tel:+923001234567" className="info-item">
                            <FaPhone className="icon" aria-hidden="true" />
                            <span>+92 300 1234567</span>
                        </a>
                        <div className="info-item">
                            <FaMapMarkerAlt className="icon" aria-hidden="true" />
                            <span>Lahore, Pakistan / Remote</span>
                        </div>
                    </motion.div>

                    <motion.form
                        className="contact-form"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        onSubmit={handleSubmit}
                        noValidate
                    >
                        {status.message && (
                            <div className={`form-status ${status.type}`}>
                                {status.type === 'success' ? (
                                    <FaCheckCircle aria-hidden="true" />
                                ) : (
                                    <FaExclamationCircle aria-hidden="true" />
                                )}
                                <span>{status.message}</span>
                            </div>
                        )}
                        
                        <div className="form-group">
                            <label htmlFor="name" className="visually-hidden">Your Name</label>
                            <input 
                                type="text" 
                                id="name"
                                name="name"
                                placeholder="Your Name" 
                                value={formData.name}
                                onChange={handleChange}
                                required 
                                aria-required="true"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email" className="visually-hidden">Your Email</label>
                            <input 
                                type="email" 
                                id="email"
                                name="email"
                                placeholder="Your Email" 
                                value={formData.email}
                                onChange={handleChange}
                                required 
                                aria-required="true"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message" className="visually-hidden">Your Message</label>
                            <textarea 
                                id="message"
                                name="message"
                                placeholder="Your Message" 
                                rows="5" 
                                value={formData.message}
                                onChange={handleChange}
                                required
                                aria-required="true"
                            ></textarea>
                        </div>
                        <button 
                            type="submit" 
                            className="btn btn-primary"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Sending...' : 'Send Message'}
                        </button>
                    </motion.form>
                </div>
            </div>
            <footer className="footer">
                <p>© {new Date().getFullYear()} Muhammad Hassan. All rights reserved.</p>
            </footer>
        </section>
    );
};

export default Contact;
