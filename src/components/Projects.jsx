import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            id: 'jarvis-ai',
            title: 'Jarvis AI Assistant',
            description: 'An advanced AI assistant capable of performing various tasks through voice and text commands, inspired by Iron Man\'s Jarvis.',
            tags: ['Python', 'AI', 'Automation', 'Voice Recognition'],
            github: 'https://github.com/MuhammadHassan1509/Jarvis_AI_Assisstant',
            demo: 'https://github.com/MuhammadHassan1509/Jarvis_AI_Assisstant',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'aken-chatbot',
            title: 'Aken - Agentic AI Chatbot',
            description: 'A smart agentic AI chatbot designed to handle complex queries and perform autonomous tasks using modern LLMs.',
            tags: ['Python', 'LLM', 'LangChain', 'Agentic AI'],
            github: 'https://github.com/MuhammadHassan1509/Aken--Agentic-AI-Chatbot',
            demo: 'https://github.com/MuhammadHassan1509/Aken--Agentic-AI-Chatbot',
            image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'password-manager',
            title: 'Password Manager',
            description: 'A secure and efficient password manager to store and organize your credentials safely.',
            tags: ['React', 'Encryption', 'Security', 'Web App'],
            github: 'https://github.com/MuhammadHassan1509/password-manager',
            demo: 'https://muhammadhassan1509.github.io/password-manager/',
            image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];

    return (
        <section id="projects" className="projects-section" aria-labelledby="projects-title">
            <div className="container">
                <h2 id="projects-title" className="section-title">Featured Projects</h2>
                <div className="projects-grid" role="list" aria-label="Project showcase">
                    {projects.map((project, index) => (
                        <motion.article
                            key={project.id}
                            className="project-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            role="listitem"
                        >
                            <div className="project-image">
                                <img 
                                    src={project.image} 
                                    alt={`Screenshot of ${project.title} project`}
                                    loading="lazy"
                                />
                                <div className="project-overlay">
                                    <div className="project-links">
                                        <a 
                                            href={project.github} 
                                            target="_blank" 
                                            rel="noreferrer"
                                            aria-label={`View ${project.title} source code on GitHub`}
                                        >
                                            <FaGithub aria-hidden="true" /> Code
                                        </a>
                                        <a 
                                            href={project.demo} 
                                            target="_blank" 
                                            rel="noreferrer"
                                            aria-label={`View ${project.title} live demo`}
                                        >
                                            <FaExternalLinkAlt aria-hidden="true" /> Live Demo
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <div className="project-tags" aria-label="Technologies used">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
