import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p>Designed & Built by Animesh Jare</p>
            <p className={styles.small}>© {new Date().getFullYear()}</p>
        </footer>
    );
};

export default Footer;
