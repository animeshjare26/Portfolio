import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiLayers, FiDatabase, FiArrowRight, FiCheckCircle, FiActivity } from 'react-icons/fi';
import { PROJECTS } from '../data/content';
import styles from './ProjectsV2.module.css';

const ProjectsV2 = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" className="section container">
            <motion.h2 
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ textAlign: 'center', marginBottom: '60px' }}
            >
                Key Technical Contributions
            </motion.h2>

            <div className={styles.grid}>
                {PROJECTS.map((project, index) => {
                    const handleMouseMove = (e) => {
                        const { currentTarget: target, clientX, clientY } = e;
                        const { left, top } = target.getBoundingClientRect();
                        target.style.setProperty("--mouse-x", `${clientX - left}px`);
                        target.style.setProperty("--mouse-y", `${clientY - top}px`);
                    };

                    return (
                        <motion.div 
                            key={project.id}
                            layoutId={`card-${project.id}`}
                            className={styles.card}
                            onClick={() => setSelectedProject(project)}
                            onMouseMove={handleMouseMove}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className={styles.spotlight} />
                            <div className={styles.cardHeader}>
                                <h3 className={styles.cardTitle}>{project.title}</h3>
                                <p className={styles.cardSubtitle}>{project.subtitle}</p>
                            </div>
                            
                            <div className={styles.cardBody}>
                                <div className={styles.impactHeader}>
                                    <FiActivity className={styles.icon} />
                                    <span>Key Impact</span>
                                </div>
                                <ul className={styles.impactList}>
                                    {project.highlights?.slice(0, 2).map((h, i) => (
                                        <li key={i}>
                                            <FiCheckCircle class={styles.checkIcon} />
                                            <span>{h}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className={styles.cardFooter}>
                                <div className={styles.techTags}>
                                    {project.tech?.slice(0, 3).map(t => <span key={t} className={styles.tag}>{t}</span>)}
                                    {project.tech?.length > 3 && <span className={styles.tag}>+{project.tech.length - 3}</span>}
                                </div>
                                <div className={styles.viewBtn}>
                                    View Architecture <FiArrowRight />
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <div className={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
                        <motion.div 
                            layoutId={`card-${selectedProject.id}`}
                            className={styles.modal}
                            onClick={e => e.stopPropagation()}
                        >
                            <button className={styles.closeBtn} onClick={() => setSelectedProject(null)}>
                                <FiX size={24} />
                            </button>

                            <div className={styles.modalHeader}>
                                <h2 className={styles.modalTitle}>{selectedProject.title}</h2>
                                <div className={styles.links}>
                                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer"><FiGithub /> Code</a>
                                    <a href={selectedProject.live} target="_blank" rel="noopener noreferrer"><FiExternalLink /> Live Demo</a>
                                </div>
                            </div>
                            
                            <p className={styles.modalDescription}>{selectedProject.description}</p>

                            {selectedProject.architecture && (
                                <div className={styles.architectureSection}>
                                    <h3><FiLayers style={{marginRight: '8px'}}/> System Architecture</h3>
                                    <div className={styles.archGrid}>
                                        <div className={styles.archItem}>
                                            <span className={styles.label}>Pattern</span>
                                            <span className={styles.value}>{selectedProject.architecture.type}</span>
                                        </div>
                                        <div className={styles.archItem}>
                                            <span className={styles.label}>Database Strategies</span>
                                            <span className={styles.value}>{selectedProject.architecture.db || 'Standard Implementation'}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className={styles.highlights}>
                                <h3>Full Engineering Highlights</h3>
                                <ul>
                                    {selectedProject.highlights?.map((h, i) => (
                                        <li key={i}>{h}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className={styles.fullTech}>
                                <h3>Tech Stack</h3>
                                <div className={styles.techList}>
                                    {selectedProject.tech?.map(t => <span key={t} className={styles.tag}>{t}</span>)}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default ProjectsV2;
