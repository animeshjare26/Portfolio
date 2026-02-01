import { useRef, useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiTwitter, FiMessageCircle } from 'react-icons/fi';
import { PROFILE } from '../data/content';
import styles from './Contact.module.css';

const MagneticOrb = ({ children, href, label, initialX, initialY }) => {
    const orbRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 150 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e) => {
        if (!orbRef.current) return;
        const rect = orbRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

        // Magnetic pull logic (stronger when closer)
        const radius = 250;
        if (distance < radius) {
            const power = (radius - distance) / radius;
            x.set(distanceX * power * 0.4);
            y.set(distanceY * power * 0.4);
        } else {
            x.set(0);
            y.set(0);
        }
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <motion.a
            ref={orbRef}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.orb}
            style={{
                x: springX,
                y: springY,
                left: initialX,
                top: initialY,
            }}
            onMouseLeave={handleMouseLeave}
            whileHover={{ scale: 1.2, zIndex: 10 }}
            aria-label={label}
        >
            <div className={styles.orbContent}>
                {children}
            </div>
            <span className={styles.orbLabel}>{label}</span>
        </motion.a>
    );
};

const Contact = () => {
    return (
        <section id="contact" className={styles.contact}>
            <div className={styles.backgroundEffects}>
                <div className={styles.glow1}></div>
                <div className={styles.glow2}></div>
            </div>

            <div className={`container ${styles.hubWrapper}`}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.content}
                >
                    <span className={styles.subtitle}>Innovate & Connect</span>
                    <h2 className={styles.title}>Let's Build Something</h2>
                    <p className={styles.description}>
                        My inbox is always open for new opportunities or just a friendly hello.
                    </p>

                    <div className={styles.hubCore}>
                        <motion.a 
                            href={`mailto:${PROFILE.email}`}
                            className={styles.mainPulse}
                            animate={{
                                boxShadow: [
                                    '0 0 20px rgba(59, 130, 246, 0.3)',
                                    '0 0 40px rgba(59, 130, 246, 0.6)',
                                    '0 0 20px rgba(59, 130, 246, 0.3)'
                                ]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            <div className={styles.pulseInner}>
                                <FiMail className={styles.mailIcon} />
                                <span>Say Hello</span>
                            </div>
                        </motion.a>

                        {/* Social Orbs positioned floating around the center */}
                        <MagneticOrb 
                            href={PROFILE.social.github} 
                            label="GitHub"
                            initialX="15%"
                            initialY="20%"
                        >
                            <FiGithub />
                        </MagneticOrb>

                        <MagneticOrb 
                            href={PROFILE.social.linkedin} 
                            label="LinkedIn"
                            initialX="80%"
                            initialY="30%"
                        >
                            <FiLinkedin />
                        </MagneticOrb>

                        <MagneticOrb 
                            href={PROFILE.social.twitter} 
                            label="Twitter"
                            initialX="20%"
                            initialY="75%"
                        >
                            <FiTwitter />
                        </MagneticOrb>

                        <MagneticOrb 
                            href={PROFILE.social.whatsapp} 
                            label="WhatsApp"
                            initialX="75%"
                            initialY="70%"
                        >
                            <FiMessageCircle />
                        </MagneticOrb>
                    </div>
                </motion.div>

                <footer className={styles.footer}>
                    <p>© {new Date().getFullYear()} Designed & Built with passion</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
