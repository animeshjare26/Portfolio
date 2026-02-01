import { motion } from 'framer-motion';
import { SKILLS } from '../data/content';
import * as Fa from 'react-icons/fa';
import * as Si from 'react-icons/si';
import styles from './Skills.module.css';

const IconMap = {
    'Java': Fa.FaJava,
    'Python': Fa.FaPython,
    'JavaScript': Fa.FaJs,
    'SQL': Fa.FaDatabase,
    'C++': Si.SiCplusplus,
    'React.js': Fa.FaReact,
    'HTML5': Fa.FaHtml5,
    'CSS3': Fa.FaCss3Alt,
    'Tailwind CSS': Si.SiTailwindcss,
    'Redux': Si.SiRedux,
    'Spring Boot': Si.SiSpringboot,
    'Node.js': Fa.FaNodeJs,
    'Express.js': Si.SiExpress,
    'Hibernate': Si.SiHibernate,
    'REST APIs': Fa.FaServer,
    'MySQL': Si.SiMysql,
    'PostgreSQL': Si.SiPostgresql,
    'MongoDB': Si.SiMongodb,
    'Git': Fa.FaGitAlt,
    'Docker': Fa.FaDocker,
    'Postman': Si.SiPostman,
    'IntelliJ': Si.SiIntellij
};

const Skills = () => {
    return (
        <section id="skills" className="section container">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                Technical Arsenal
            </motion.h2>

            <div className={styles.grid}>
                {SKILLS.map((category, index) => (
                    <motion.div
                        key={category.category}
                        className={styles.card}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        onMouseMove={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const x = e.clientX - rect.left;
                            const y = e.clientY - rect.top;
                            const centerX = rect.width / 2;
                            const centerY = rect.height / 2;
                            const rotateX = ((y - centerY) / centerY) * -10; 
                            const rotateY = ((x - centerX) / centerX) * 10;
                            
                            e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
                        }}
                    >
                        <div className={styles.cardGlow} />
                        <h3 className={styles.categoryTitle}>{category.category}</h3>
                        <div className={styles.skillList}>
                            {category.items.map(skill => {
                                const Icon = IconMap[skill] || Fa.FaDatabase;
                                return (
                                    <span key={skill} className={styles.pill}>
                                        <Icon className={styles.icon} />
                                        {skill}
                                    </span>
                                );
                            })}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
