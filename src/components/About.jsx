import { motion } from 'framer-motion';
import { FaCode, FaBrain, FaRocket, FaGraduationCap } from 'react-icons/fa';
import './About.css';

const About = () => {
    const highlights = [
        {
            icon: <FaCode />,
            title: 'Full Stack Development',
            description: 'Building end-to-end web applications with modern technologies'
        },
        {
            icon: <FaBrain />,
            title: 'Backend Development',
            description: 'Building robust APIs with Node.js, Express.js, and PostgreSQL databases'
        },
        {
            icon: <FaRocket />,
            title: 'Problem Solver',
            description: 'Turning complex challenges into elegant, scalable solutions'
        },
        {
            icon: <FaGraduationCap />,
            title: 'Continuous Learner',
            description: 'Always exploring new technologies and best practices'
        }
    ];

    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                
                <div className="about-content">
                    <motion.div 
                        className="about-text"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3>Passionate Developer & Tech Enthusiast</h3>
                        <p>
                            I'm a Full Stack Developer with a deep passion for creating innovative digital experiences. 
                            My journey in tech has led me through web development, artificial intelligence, and 
                            automation - always seeking to push boundaries and deliver exceptional results.
                        </p>
                        <p>
                            When I'm not coding, you'll find me exploring the latest in AI research, contributing 
                            to open-source projects, or experimenting with new frameworks and tools. I believe 
                            in writing clean, maintainable code and building products that make a real difference.
                        </p>
                        <div className="about-stats">
                            <div className="stat">
                                <span className="stat-number">10+</span>
                                <span className="stat-label">Projects Completed</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">1+</span>
                                <span className="stat-label">Years Experience</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">5+</span>
                                <span className="stat-label">Technologies</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        className="about-highlights"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {highlights.map((item, index) => (
                            <motion.div 
                                key={item.title}
                                className="highlight-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="highlight-icon">{item.icon}</div>
                                <div className="highlight-content">
                                    <h4>{item.title}</h4>
                                    <p>{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;

