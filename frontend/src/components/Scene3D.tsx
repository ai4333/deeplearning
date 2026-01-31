import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedMesh = () => {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        meshRef.current.rotation.x = Math.sin(time / 4);
        meshRef.current.rotation.y = Math.cos(time / 2);
    });

    return (
        <Sphere ref={meshRef} args={[1, 100, 200]} scale={2.4}>
            <MeshDistortMaterial
                color="#161b22"
                speed={2}
                distort={0.4}
                radius={1}
            />
        </Sphere>
    );
};

const Particles = () => {
    const count = 2000;
    const meshRef = useRef<THREE.Points>(null!);

    const particlesPosition = React.useMemo(() => {
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return positions;
    }, [count]);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            meshRef.current.rotation.y = time * 0.05;
        }
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particlesPosition.length / 3}
                    array={particlesPosition}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial size={0.015} color="#58a6ff" sizeAttenuation={true} transparent opacity={0.4} />
        </points>
    );
};

const Scene3D: React.FC = () => {
    return (
        <div className="scene-container">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#58a6ff" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#f85149" />
                <AnimatedMesh />
                <Particles />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
            <style>{`
                .scene-container {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    z-index: -1;
                    background: radial-gradient(circle at center, #0d1117 0%, #010409 100%);
                    pointer-events: none;
                }
            `}</style>
        </div>
    );
};

export default Scene3D;
