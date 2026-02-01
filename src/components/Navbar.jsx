import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';
import { PROFILE } from '../data/content';

const NAV_LINKS = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.navContainer}`}>
                <a href="#" className={styles.logo}>
                    &lt;{PROFILE.name.split(' ')[0]} /&gt;
                </a>

                {/* Desktop Menu */}
                <div className={styles.desktopMenu}>
                    <ul className={styles.navLinks}>
                        {NAV_LINKS.map(link => (
                            <li key={link.name}>
                                <a href={link.href} className={styles.navLink}>{link.name}</a>
                            </li>
                        ))}
                    </ul>
                    <div className={styles.navActions}>
                        <ThemeToggle />
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button className={styles.mobileToggle} onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
                    {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className={styles.mobileMenu}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <ul className={styles.mobileLinks}>
                                {NAV_LINKS.map(link => (
                                    <li key={link.name}>
                                        <a href={link.href} onClick={() => setIsOpen(false)}>{link.name}</a>
                                    </li>
                                ))}
                            </ul>
                            <div className={styles.mobileActions}>
                                <ThemeToggle />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
