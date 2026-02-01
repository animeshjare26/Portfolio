import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { useRef } from 'react';
import { useTheme } from '../hooks/useTheme';

const TechGeometry = () => {
    const meshRef = useRef();
    
    // Add scroll listener
    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        // Base rotation
        const baseRotX = t * 0.2;
        const baseRotY = t * 0.3;
        
        // Scroll influence
        const scrollY = window.scrollY;
        const scrollRot = scrollY * 0.001; // Sensitivity
        
        if (meshRef.current) {
            meshRef.current.rotation.x = baseRotX + scrollRot;
            meshRef.current.rotation.y = baseRotY + scrollRot;
            
            // Subtle parralax movement
            meshRef.current.position.y = -scrollY * 0.002;
        }
    });

    return (
        <mesh ref={meshRef} position={[4, 0, 0]} scale={3.5}>
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial 
                color="#3b82f6" 
                wireframe 
                transparent
                opacity={0.15} 
                roughness={0.5}
                metalness={0.8}
            />
        </mesh>
    );
};

const Background3D = () => {
    const { theme } = useTheme();

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            pointerEvents: 'none' // Pass clicks through to content
        }}>
            <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                {theme === 'dark' && (
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                )}
                <TechGeometry />
            </Canvas>
        </div>
    );
};

export default Background3D;
