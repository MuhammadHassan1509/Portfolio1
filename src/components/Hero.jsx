import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaDownload } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <motion.span
                        className="greeting"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Hello, I'm
                    </motion.span>

                    <motion.h1
                        className="name"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        Muhammad Hassan
                    </motion.h1>

                    <motion.h2
                        className="role"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        Full Stack Developer
                    </motion.h2>

                    <motion.p
                        className="description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        I build exceptional digital experiences that are fast, accessible, and visually stunning.
                    </motion.p>

                    <motion.div
                        className="hero-buttons"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <a href="#projects" className="btn btn-primary">View Work</a>
                        <a href="#contact" className="btn btn-outline">Contact Me</a>
                        <a 
                            href="public/Muhammad Hassan.pdf" 
                            className="btn btn-secondary"
                            download
                            aria-label="Download my resume as PDF"
                        >
                            <FaDownload aria-hidden="true" /> Resume
                        </a>
                    </motion.div>

                    <motion.div
                        className="social-icons"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                    >
                        <a 
                            href="https://github.com/MuhammadHassan1509" 
                            target="_blank" 
                            rel="noreferrer"
                            aria-label="Visit my GitHub profile"
                        >
                            <FaGithub aria-hidden="true" />
                        </a>
                        <a 
                            href="https://www.linkedin.com/in/muhammadhassan1509/" 
                            target="_blank" 
                            rel="noreferrer"
                            aria-label="Visit my LinkedIn profile"
                        >
                            <FaLinkedin aria-hidden="true" />
                        </a>
                        <a 
                            href="https://www.instagram.com/mhassan._.15/" 
                            target="_blank" 
                            rel="noreferrer"
                            aria-label="Visit my Instagram profile"
                        >
                            <FaInstagram aria-hidden="true" />
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    <div className="glow-circle" aria-hidden="true"></div>
                    <div className="code-card" aria-hidden="true">
                        <div className="card-header">
                            <span className="dot red"></span>
                            <span className="dot yellow"></span>
                            <span className="dot green"></span>
                        </div>
                        <div className="card-body">
                            <pre>
                                <code>
                                    <span className="keyword">const</span> <span className="variable">developer</span> = {'{'}
                                    {'\n'}  <span className="property">name</span>: <span className="string">'Muhammad Hassan'</span>,
                                    {'\n'}  <span className="property">role</span>: <span className="string">'Full Stack Dev'</span>,
                                    {'\n'}  <span className="property">skills</span>: [<span className="string">'React.js'</span>, <span className="string">'Express.js'</span>, <span className="string">'Next.js'</span>],
                                    {'\n'}  <span className="property">hardWorker</span>: <span className="boolean">true</span>
                                    {'\n'}{'}'};
                                </code>
                            </pre>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
