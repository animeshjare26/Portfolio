import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { EXPERIENCEROADMAP } from '../data/content';
import styles from './Roadmap.module.css';

const RoadmapNode = ({ job, index }) => {
    const isEven = index % 2 === 0;

    return (
        <motion.div 
            className={`${styles.roadmapItem} ${isEven ? styles.left : styles.right}`}
            initial={{ opacity: 0, x: isEven ? -100 : 100, scale: 0.8 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100 
            }}
        >
            <div className={styles.nodeConnector}></div>
            <motion.div 
                className={styles.content}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
                <div className={styles.contentHeader}>
                    <span className={styles.date}>{job.period}</span>
                    <h3 className={styles.role}>{job.role}</h3>
                    <h4 className={styles.company}>{job.company}</h4>
                </div>
                <p className={styles.description}>{job.description}</p>
                <div className={styles.tags}>
                    {job.technologies.map(t => (
                        <span key={t} className={styles.tag}>{t}</span>
                    ))}
                </div>
            </motion.div>
            <div className={styles.dot}>
                <div className={styles.innerDot}></div>
                <div className={styles.dotGlow}></div>
            </div>
        </motion.div>
    );
};

const Roadmap = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const pathHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);
    const pathOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

    return (
        <section id="experience" className={`section ${styles.roadmapSection}`}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.header}
                >
                    <span className={styles.subtitle}>My Progression</span>
                    <h2 className={styles.title}>Career Journey</h2>
                </motion.div>

                <div className={styles.roadmapContainer} ref={containerRef}>
                    <div className={styles.pathBackground}></div>
                    <motion.div 
                        className={styles.activePath}
                        style={{ 
                            height: pathHeight,
                            opacity: pathOpacity
                        }}
                    ></motion.div>
                    
                    {EXPERIENCEROADMAP.map((job, index) => (
                        <RoadmapNode key={index} job={job} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Roadmap;
