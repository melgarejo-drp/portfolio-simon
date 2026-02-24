import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, MeshDistortMaterial } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import * as THREE from 'three';
import ReelModal from './ReelModal';

const Object3D = () => {
    const meshRef = useRef<THREE.Mesh>(null);
    const { viewport, mouse } = useThree();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;

            // React to cursor position
            meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, (mouse.x * viewport.width) / 20, 0.05);
            meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, (mouse.y * viewport.height) / 20, 0.05);
        }
    });

    return (
        <mesh ref={meshRef} position={[0, 0, 0]}>
            <octahedronGeometry args={[2, 2]} />
            <MeshDistortMaterial
                color="#376C00"
                attach="material"
                distort={0.4}
                speed={1.5}
                roughness={0.2}
                metalness={0.8}
                wireframe={true}
            />
        </mesh>
    );
};

const Hero = () => {
    const { t } = useTranslation();
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 1000], [0, 300]);
    const opacity = useTransform(scrollY, [0, 500], [1, 0]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [hasBeenTriggered, setHasBeenTriggered] = useState(false);
    const [showReelButton, setShowReelButton] = useState(false);

    useEffect(() => {
        const unsubscribe = scrollY.on('change', (latest) => {
            if (latest > 50 && !hasBeenTriggered) {
                setIsModalOpen(true);
                setHasBeenTriggered(true);
            }
        });
        return () => unsubscribe();
    }, [scrollY, hasBeenTriggered]);

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setShowReelButton(true);
    };

    return (
        <section id="home" className="hero-section" style={{ position: 'relative', height: '100vh', width: '100vw', overflow: 'hidden' }}>

            {/* 3D Background */}
            <div className="absolute inset-0 z-0" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[2, 2, 2]} intensity={1.5} color="#376C00" />
                    <Environment preset="night" />
                    <Object3D />
                </Canvas>
            </div>

            {/* Typography */}
            <motion.div
                className="hero-content"
                style={{ y, opacity, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 10, pointerEvents: 'none' }}
            >
                <motion.h1
                    className="text-huge"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
                    style={{ textAlign: 'center', mixBlendMode: 'difference' }}
                >
                    {t('hero.title')}<br />{t('hero.subtitle')}
                </motion.h1>

                {showReelButton && (
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="btn distort-area"
                        onClick={() => setIsModalOpen(true)}
                        style={{
                            marginTop: '2rem',
                            pointerEvents: 'auto',
                            padding: '0.8rem 1.6rem',
                            fontSize: '0.9rem',
                            display: 'flex',
                            gap: '0.5rem',
                            alignItems: 'center'
                        }}
                    >
                        <span>▶</span> Mira mi reel
                    </motion.button>
                )}
            </motion.div>

            {/* Reel Modal */}
            <ReelModal isOpen={isModalOpen} onClose={handleCloseModal} />

            {/* Scroll Indicator */}
            <motion.div
                className="scroll-indicator"
                style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity, pointerEvents: 'none' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <span style={{ fontSize: '0.875rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px', color: 'var(--color-cream)', opacity: 0.6 }}>{t('hero.scroll')}</span>
                <div style={{ width: '1px', height: '40px', backgroundColor: 'rgba(235, 234, 229, 0.2)', position: 'relative', overflow: 'hidden' }}>
                    <motion.div
                        style={{ width: '100%', height: '50%', backgroundColor: 'var(--color-green)' }}
                        animate={{ y: ['-100%', '200%'] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                    />
                </div>
            </motion.div>

        </section>
    );
};

export default Hero;
