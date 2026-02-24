import { useTranslation } from 'react-i18next';
import { extractedProjects } from '../data/extractedProjects';
import { motion, useSpring } from 'framer-motion';
import { useEffect } from 'react';

const AbstractBackground = () => {
    const mouseX = useSpring(0, { stiffness: 40, damping: 20 });
    const mouseY = useSpring(0, { stiffness: 40, damping: 20 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth) * 2 - 1;
            const y = (e.clientY / window.innerHeight) * 2 - 1;
            mouseX.set(x);
            mouseY.set(y);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    // Líneas orgánicas base
    const Lines = (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
            <path d="M 20 0 C 40 30 10 70 30 100" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M 60 0 C 80 40 40 60 60 100" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M 90 0 C 70 20 100 80 80 100" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M 0 30 C 50 20 60 50 100 40" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M 0 80 C 40 90 80 70 100 85" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
    );

    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: -1, background: '#080808', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '20%', left: '10%', width: '40vw', height: '40vw', background: 'radial-gradient(circle, rgba(55,108,0,0.15) 0%, transparent 60%)', filter: 'blur(80px)' }} />
            <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(235,234,229,0.05) 0%, transparent 60%)', filter: 'blur(100px)' }} />

            <div style={{ position: 'absolute', inset: '-15%', filter: 'blur(8px)', opacity: 0.3 }}>
                <motion.div style={{ position: 'absolute', inset: 0, color: 'rgba(235, 234, 229, 0.4)' }}>
                    {Lines}
                </motion.div>
            </div>
        </div>
    );
};

const AllProjects = () => {
    const { t } = useTranslation();

    return (
        <section style={{ position: 'relative', minHeight: '100vh', paddingBottom: '10vh' }}>
            <AbstractBackground />

            <div className="container section-padding" style={{ paddingTop: '15vh', position: 'relative', zIndex: 2 }}>
                <h1 className="text-h1" style={{ color: 'var(--color-cream)', marginBottom: '4rem' }}>
                    {t('nav.projects')} / <span style={{ color: 'var(--color-green)' }}>ARCHIVE</span>
                </h1>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2.5rem' }}>
                    {extractedProjects.map((project, idx) => (
                        <a key={idx} href={project.href} target="_blank" rel="noreferrer" className="glass-card distort-area">
                            <div className="glass-image-container">
                                <img src={project.img} alt={project.title} className="glass-image" />
                            </div>
                            <h3 className="text-h3" style={{ color: 'var(--color-cream)', margin: '0 0 0.5rem 0', fontSize: '1.8rem' }}>{project.title}</h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                <p className="text-body" style={{ color: 'rgba(235,234,229,0.7)', fontSize: '0.9rem', maxWidth: '70%', lineHeight: '1.3' }}>{project.roles}</p>
                                <p className="text-body" style={{ color: 'var(--color-green)', margin: 0, fontWeight: 'bold' }}>{project.year}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AllProjects;
