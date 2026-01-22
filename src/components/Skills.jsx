import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaPython, FaDatabase, FaNetworkWired, FaJs, FaGitAlt } from 'react-icons/fa';
import { SiNextdotjs, SiExpress, SiPostgresql, SiSupabase, SiTypescript } from 'react-icons/si';
import './Skills.css';

const Skills = () => {
    const skills = [
        { id: 'javascript', name: 'JavaScript', icon: <FaJs aria-hidden="true" />, color: '#F7DF1E' },
        { id: 'typescript', name: 'TypeScript', icon: <SiTypescript aria-hidden="true" />, color: '#3178C6' },
        { id: 'react', name: 'React', icon: <FaReact aria-hidden="true" />, color: '#61DAFB' },
        { id: 'nextjs', name: 'Next.js', icon: <SiNextdotjs aria-hidden="true" />, color: '#ffffff' },
        { id: 'nodejs', name: 'Node.js', icon: <FaNodeJs aria-hidden="true" />, color: '#339933' },
        { id: 'expressjs', name: 'Express.js', icon: <SiExpress aria-hidden="true" />, color: '#ffffff' },
        { id: 'postgresql', name: 'PostgreSQL', icon: <SiPostgresql aria-hidden="true" />, color: '#336791' },
        { id: 'sql', name: 'SQL', icon: <FaDatabase aria-hidden="true" />, color: '#F29111' },
        { id: 'supabase', name: 'Supabase', icon: <SiSupabase aria-hidden="true" />, color: '#3ECF8E' },
        { id: 'git', name: 'Git', icon: <FaGitAlt aria-hidden="true" />, color: '#F05032' },
        { id: 'n8n', name: 'n8n', icon: <FaNetworkWired aria-hidden="true" />, color: '#FF6B6B' },
        { id: 'python', name: 'Python', icon: <FaPython aria-hidden="true" />, color: '#3776AB' },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="skills-section" aria-labelledby="skills-title">
            <div className="container">
                <h2 id="skills-title" className="section-title">Top Skills</h2>
                <motion.div
                    className="skills-grid"
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    role="list"
                    aria-label="Technical skills"
                >
                    {skills.map((skill) => (
                        <motion.div 
                            key={skill.id} 
                            className="skill-card" 
                            variants={item}
                            role="listitem"
                        >
                            <div className="skill-icon" style={{ color: skill.color }}>
                                {skill.icon}
                            </div>
                            <p className="skill-name">{skill.name}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
