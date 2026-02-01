import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, TrackballControls, Billboard } from '@react-three/drei';
import { SKILLS } from '../data/content';
import * as THREE from 'three';
import styles from './Skills3D.module.css';
import { motion } from 'framer-motion';

const Word = ({ children, position, color }) => {
  const fontProps = { fontSize: 2.5, letterSpacing: -0.05, lineHeight: 1, 'material-toneMapped': false }
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const over = (e) => (e.stopPropagation(), setHovered(true))
  const out = () => setHovered(false)
  
  // Animate hover effect
  useFrame(({ camera }) => {
    // Make text always face camera
    ref.current.quaternion.copy(camera.quaternion)
    // Subtle scale pulsing if hovered
    ref.current.scale.lerp(new THREE.Vector3().setScalar(hovered ? 1.4 : 1), 0.1)
    ref.current.material.color.lerp(new THREE.Color(hovered ? '#3b82f6' : color), 0.1)
  })

  return (
    <Text 
      ref={ref} 
      position={position} 
      {...fontProps} 
      onPointerOver={over} 
      onPointerOut={out}
      color={color}
    >
      {children}
    </Text>
  )
}

const Cloud = ({ count = 4, radius = 20 }) => {
  // Flatten skills
  const skills = useMemo(() => {
    const allSkills = SKILLS.flatMap(cat => cat.items);
    return allSkills;
  }, []);

  // Create spherical distribution
  const words = useMemo(() => {
    const temp = []
    const spherical = new THREE.Spherical()
    const phiSpan = Math.PI / (skills.length + 1)
    const thetaSpan = (Math.PI * 2) / skills.length
    
    for (let i = 0; i < skills.length; i++) {
        // Distribute nicely on sphere
        spherical.set(radius, phiSpan * i, thetaSpan * i)
        const pos = new THREE.Vector3().setFromSpherical(spherical)
        temp.push([pos, skills[i]])
    }
    return temp
  }, [radius, skills])
  
  return words.map(([pos, word], index) => <Word key={index} position={pos} color="#a1a1aa">{word}</Word>)
}

const Skills3D = () => {
    return (
        <section id="skills" className={styles.section}>
            <div className="container">
                <motion.h2 
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '20px' }}
                >
                    Technical Arsenal
                </motion.h2>
                <p className={styles.instruction}>Interactive 3D View • Drag to Rotate</p>
                
                <div className={styles.canvasContainer}>
                    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 35], fov: 90 }}>
                        <fog attach="fog" args={['#050505', 0, 80]} />
                        <Cloud count={8} radius={22} />
                        <TrackballControls noZoom />
                    </Canvas>
                </div>
            </div>
        </section>
    );
};

export default Skills3D;
