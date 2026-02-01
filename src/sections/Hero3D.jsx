import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useRef, useMemo, useState } from 'react';
import * as THREE from 'three';
import { PROFILE } from '../data/content';
import styles from './Hero3D.module.css';
import { useTheme } from '../hooks/useTheme';

const QuantumOverdrive = () => {
    const groupRef = useRef();
    const shellRef = useRef();
    const coreRef = useRef();
    const satelliteRef = useRef();
    const lightRef = useRef();
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        const mouseX = state.mouse.x;
        const mouseY = state.mouse.y;
        
        if (groupRef.current) {
            // Smoothly track cursor
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouseY * 0.4, 0.05);
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseX * 0.4, 0.05);
        }

        if (shellRef.current) {
            const targetScale = hovered ? 2.0 : 1.0;
            shellRef.current.scale.setScalar(THREE.MathUtils.lerp(shellRef.current.scale.x, targetScale, 0.1));
            shellRef.current.rotation.z = t * 0.2;
            shellRef.current.rotation.y = -t * 0.1;
        }

        if (coreRef.current) {
            coreRef.current.rotation.y = t * 3;
            const flicker = 2 + Math.sin(t * 15) * 1;
            coreRef.current.material.emissiveIntensity = hovered ? 6 : flicker;
        }

        if (satelliteRef.current) {
            // Orbiting satellite
            satelliteRef.current.position.x = Math.sin(t * 1.5) * 3.5;
            satelliteRef.current.position.z = Math.cos(t * 1.5) * 3.5;
            satelliteRef.current.position.y = Math.sin(t * 0.5) * 1.5;
            satelliteRef.current.rotation.x = t * 2;
        }

        if (lightRef.current) {
            // Light follows mouse in 3D space
            lightRef.current.position.x = mouseX * 5;
            lightRef.current.position.y = mouseY * 5;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <group 
                ref={groupRef}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                {/* 1. Interactive Point Light - Hidden but affects scene */}
                <pointLight ref={lightRef} intensity={hovered ? 3 : 1} color="#60a5fa" />

                {/* 2. The Singularity Core */}
                <mesh ref={shellRef}>
                    <icosahedronGeometry args={[1.5, 2]} />
                    <meshStandardMaterial 
                        color="#3b82f6"
                        wireframe
                        transparent
                        opacity={hovered ? 0.7 : 0.15}
                        metalness={1}
                        roughness={0}
                        emissive="#3b82f6"
                        emissiveIntensity={hovered ? 3 : 0.5}
                    />
                </mesh>

                <mesh ref={coreRef} scale={0.4}>
                    <octahedronGeometry args={[1, 0]} />
                    <MeshDistortMaterial 
                        color="#ffffff"
                        distort={hovered ? 1.2 : 0.5}
                        speed={hovered ? 10 : 2}
                        emissive="#60a5fa"
                        emissiveIntensity={4}
                        metalness={1}
                    />
                </mesh>

                {/* 3. The Entangled Satellite */}
                <mesh ref={satelliteRef} scale={0.25}>
                    <dodecahedronGeometry />
                    <meshStandardMaterial 
                        color="#60a5fa"
                        emissive="#60a5fa"
                        emissiveIntensity={hovered ? 5 : 1}
                        wireframe
                    />
                </mesh>

                {/* 4. Energy Bands (Triple-Knot) */}
                <mesh rotation={[Math.PI / 2, 0, 0]} scale={0.9}>
                    <torusKnotGeometry args={[2.5, 0.015, 256, 32, 2, 3]} />
                    <meshStandardMaterial 
                        color="#60a5fa" 
                        emissive="#3b82f6" 
                        emissiveIntensity={hovered ? 2 : 0.3} 
                        transparent
                        opacity={0.4}
                    />
                </mesh>

                {/* 5. Dynamic Cloud of Data Particles */}
                {[...Array(15)].map((_, i) => (
                    <Float key={i} speed={4} rotationIntensity={3}>
                        <mesh position={[
                            (Math.random() - 0.5) * 8,
                            (Math.random() - 0.5) * 8,
                            (Math.random() - 0.5) * 4
                        ]} scale={0.03}>
                            <boxGeometry />
                            <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={2} />
                        </mesh>
                    </Float>
                ))}
            </group>
        </Float>
    );
};

const Hero3D = () => {
    const { theme } = useTheme();
    const [isHovered, setIsHovered] = useState(false);

    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <motion.div 
                    className={styles.content}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className={styles.greeting}>Hello, I'm</h2>
                    <h1 className={styles.title}>{PROFILE.name}</h1>
                    <h2 className={styles.subtitle}>
                        <span className="gradient-text">Java Full Stack Developer</span>
                    </h2>
                    <p className={styles.description}>
                        Building scalable enterprise systems with Spring Boot, React, and Modern Cloud Architecture.
                        From Intern to Associate, crafting robust solutions for complex problems.
                    </p>
                    <div className={styles.actions}>
                        <a href="#projects" className={styles.primaryBtn}>View Work</a>
                        <a href="#contact" className={styles.secondaryBtn}>Contact Me</a>
                    </div>
                </motion.div>
                
                <div 
                    className={styles.canvasContainer}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
                        <ambientLight intensity={0.4} />
                        <pointLight position={[10, 10, 10]} intensity={1.5} color="#3b82f6" />
                        {theme === 'dark' && (
                            <Stars 
                                radius={100} 
                                depth={50} 
                                count={4000} 
                                factor={isHovered ? 10 : 4} // "Hyperspace Jump" effect
                                saturation={0} 
                                fade 
                                speed={isHovered ? 3 : 1} // Acceleration
                            />
                        )}
                        <QuantumOverdrive />
                        <OrbitControls enableZoom={false} enablePan={false} />
                    </Canvas>
                </div>
            </div>
        </section>
    );
};

export default Hero3D;
