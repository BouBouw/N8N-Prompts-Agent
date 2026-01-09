import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Html, OrbitControls, Torus, Icosahedron, Float, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

// The glowing inner soul of the sphere
function InnerCore() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        meshRef.current.rotation.x += 0.005;
        meshRef.current.rotation.y += 0.005;
    });

    return (
        <Sphere args={[1.5, 64, 64]} ref={meshRef}>
            <MeshDistortMaterial
                color="#a855f7"
                emissive="#7c3aed"
                emissiveIntensity={2}
                distort={0.3}
                speed={3}
                toneMapped={false}
            />
        </Sphere>
    );
}

// The outer glass shell
function GlassShell() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        const t = state.clock.getElapsedTime();
        meshRef.current.rotation.z = t * 0.1;
        meshRef.current.rotation.x = t * 0.15;
    });

    return (
        <Icosahedron args={[2.2, 0]} ref={meshRef}>
            <meshPhysicalMaterial
                roughness={0}
                metalness={0.1}
                transmission={1}
                thickness={2}
                ior={1.5}
                color="#ffffff"
                attenuationColor="#a855f7"
                attenuationDistance={1}
                clearcoat={1}
            />
        </Icosahedron>
    );
}

// Orbiting Data Rings
function OrbitingRing({ radius, speed, rotateX = 0, rotateY = 0, color = "#a855f7" }: { radius: number, speed: number, rotateX?: number, rotateY?: number, color?: string }) {
    const ref = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!ref.current) return;
        ref.current.rotation.z += speed;
    });

    return (
        <group rotation={[rotateX, rotateY, 0]}>
            <Torus args={[radius, 0.02, 16, 100]} ref={ref}>
                <meshBasicMaterial color={color} toneMapped={false} />
            </Torus>
        </group>
    );
}

// Floating Particles
function Particles() {
    const pointsRef = useRef<THREE.Points>(null);

    useFrame((state) => {
        if (!pointsRef.current) return;
        pointsRef.current.rotation.y += 0.002;
    });

    return (
        <points ref={pointsRef}>
            <sphereGeometry args={[10, 64, 64]} />
            <pointsMaterial color="#c084fc" size={0.03} transparent opacity={0.4} sizeAttenuation toneMapped={false} />
        </points>
    );
}

// Orbiting Satellite Node with HTML Label
function Satellite({ label, color, initialAngle, radius, speed }: { label: string, color: string, initialAngle: number, radius: number, speed: number }) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.getElapsedTime() * speed + initialAngle;
        groupRef.current.position.x = Math.cos(t) * radius;
        groupRef.current.position.z = Math.sin(t) * radius * 0.5; // Elliptical orbit
        groupRef.current.position.y = Math.sin(t * 0.5) * 0.5; // Bobbing motion
    });

    return (
        <group ref={groupRef}>
            {/* Glowing Dot */}
            <mesh>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshBasicMaterial color={color} toneMapped={false} />
            </mesh>

            {/* HTML Label */}
            <Html
                position={[0.2, 0, 0]}
                center
                transform
                sprite
                zIndexRange={[100, 0]}
                occlude="blending"
            >
                <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-[#0F0B18]/90 border border-white/10 backdrop-blur-md shadow-xl whitespace-nowrap transition-opacity duration-300">
                    <div className={`w-2 h-2 rounded-full ${color === '#3b82f6' ? 'bg-blue-500' : color === '#22c55e' ? 'bg-green-500' : color === '#eab308' ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ backgroundColor: color }} />
                    <span className="font-medium text-sm text-white">{label}</span>
                </div>
            </Html>
        </group>
    );
}

function Scene() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (!groupRef.current) return;
        // Subtle mouse interaction for the whole group
        const { x, y } = state.pointer;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, y * 0.2, 0.1);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x * 0.2, 0.1);
    });

    return (
        <group ref={groupRef}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                <InnerCore />
                <GlassShell />

                {/* Orbital Rings */}
                <OrbitingRing radius={2.8} speed={0.01} rotateX={Math.PI / 3} />
                <OrbitingRing radius={3.2} speed={-0.015} rotateY={Math.PI / 4} color="#4f46e5" />
                <OrbitingRing radius={3.6} speed={0.008} rotateX={-Math.PI / 4} color="#a855f7" />
            </Float>
            <Particles />

            {/* Satellites - Radius increased to 7 for wider spread */}
            <Satellite label="DataStack" color="#3b82f6" radius={7} speed={0.3} initialAngle={0} />
            <Satellite label="NeuroLink" color="#22c55e" radius={7} speed={0.3} initialAngle={Math.PI / 2} />
            <Satellite label="Brightly" color="#eab308" radius={7} speed={0.3} initialAngle={Math.PI} />
            <Satellite label="StratoLink" color="#ef4444" radius={7} speed={0.3} initialAngle={Math.PI * 1.5} />
        </group>
    );
}

export default function InteractiveCore() {
    return (
        <div className="w-full h-full relative">
            <Canvas dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 2, 15]} fov={45} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 5]} intensity={1} color="#c084fc" />
                <pointLight position={[-10, -5, -5]} intensity={1} color="#4f46e5" />

                <Scene />

                <EffectComposer disableNormalPass>
                    <Bloom
                        luminanceThreshold={1}
                        mipmapBlur
                        intensity={1.5}
                        radius={0.6}
                    />
                </EffectComposer>
            </Canvas>
        </div>
    );
}
