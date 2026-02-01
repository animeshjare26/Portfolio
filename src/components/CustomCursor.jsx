import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import styles from './CustomCursor.module.css';

const CustomCursor = () => {
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // Separate spring configurations for different feel
    const ringSpringConfig = { damping: 25, stiffness: 150 }; // More fluid/trailing
    const dotSpringConfig = { damping: 20, stiffness: 400 };  // More precise/snappy

    const cursorRingX = useSpring(0, ringSpringConfig);
    const cursorRingY = useSpring(0, ringSpringConfig);
    const cursorDotX = useSpring(0, dotSpringConfig);
    const cursorDotY = useSpring(0, dotSpringConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            const { clientX, clientY } = e;
            cursorRingX.set(clientX);
            cursorRingY.set(clientY);
            cursorDotX.set(clientX);
            cursorDotY.set(clientY);
            
            if (!isVisible) setIsVisible(true);
        };

        const handleHover = (e) => {
            const target = e.target;
            if (!target) return;

            const isClickable = 
                target.tagName === 'A' || 
                target.tagName === 'BUTTON' || 
                target.closest('button') || 
                target.closest('a') ||
                target.getAttribute('role') === 'button' ||
                window.getComputedStyle(target).cursor === 'pointer';
            
            setIsHovered(isClickable);
        };

        window.addEventListener('mousemove', moveCursor, { passive: true });
        window.addEventListener('mouseover', handleHover, { passive: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleHover);
        };
    }, [isVisible, cursorRingX, cursorRingY, cursorDotX, cursorDotY]);

    if (!isVisible) return null;

    return (
        <>
            {/* Outer Fluid Ring */}
            <motion.div 
                className={styles.cursorRing}
                style={{
                    x: cursorRingX,
                    y: cursorRingY,
                    xPercent: -50,
                    yPercent: -50,
                }}
                animate={{
                    width: isHovered ? 90 : 40,
                    height: isHovered ? 90 : 40,
                    opacity: 1,
                    backgroundColor: isHovered ? 'rgba(59, 130, 246, 0.15)' : 'rgba(59, 130, 246, 0.05)',
                    borderColor: isHovered ? 'rgba(59, 130, 246, 0.8)' : 'rgba(59, 130, 246, 0.3)',
                    borderWidth: isHovered ? '3px' : '2px',
                }}
                transition={{
                    type: "spring",
                    damping: 30,
                    stiffness: 200,
                    mass: 0.8
                }}
            />
            {/* Inner Core Dot */}
            <motion.div 
                className={styles.cursorDot}
                style={{
                    x: cursorDotX,
                    y: cursorDotY,
                    xPercent: -50,
                    yPercent: -50,
                }}
                animate={{
                    scale: isHovered ? 1.5 : 1,
                    backgroundColor: isHovered ? '#60a5fa' : '#3b82f6',
                }}
            />
        </>
    );
};

export default CustomCursor;
