import { useParams, useNavigate } from 'react-router-dom';
import { motion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { extractedProjects } from '../data/extractedProjects';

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

    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: -1, background: '#080808', overflow: 'hidden' }}>
            <motion.div style={{ position: 'absolute', top: '10%', left: '25%', width: '40vw', height: '40vw', background: 'radial-gradient(circle, rgba(55,108,0,0.15) 0%, transparent 65%)', filter: 'blur(100px)', x: mouseX }} />
            <motion.div style={{ position: 'absolute', bottom: '10%', right: '20%', width: '30vw', height: '30vw', background: 'radial-gradient(circle, rgba(235,234,229,0.05) 0%, transparent 60%)', filter: 'blur(80px)', y: mouseY }} />
        </div>
    );
};

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [projectData, setProjectData] = useState<any>(null);

    useEffect(() => {
        const match = extractedProjects.find(p => p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === id);
        if (match) {
            setProjectData(match);
        } else {
            setProjectData({
                title: id?.replace(/-/g, ' ').toUpperCase() || 'PROJECT',
                img: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/18a76760-a9de-4b2f-bcc3-af0df9794850_rwc_129x40x1781x987x1781.png?h=d44296e495e996c2585988e78064a0eb',
                roles: 'Dirección, Montaje, Color',
                year: '2024',
                href: 'https://simonmelgarejo.myportfolio.com/',
                text: 'Pieza representativa cargada autómaticamente en modo fallback.'
            });
        }
    }, [id]);

    if (!projectData) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ width: '100vw', minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}
        >
            <AbstractBackground />

            <div className="section-padding container" style={{ paddingTop: '15vh' }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{ background: 'transparent', border: 'none', color: 'var(--color-cream)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '3rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                >
                    <span style={{ fontSize: '1.5rem' }}>&larr;</span> VOLVER
                </button>

                <div className="glass-card distort-area" style={{ padding: 'clamp(2rem, 5vw, 4rem)', width: '100%' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                        <div style={{ textAlign: 'center' }}>
                            <h1 className="text-huge" style={{ color: 'var(--color-green)' }}>{projectData.title}</h1>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1rem' }}>
                                <span className="text-body" style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}>{projectData.roles}</span>
                                <span className="text-body" style={{ color: 'var(--color-green)' }}>|</span>
                                <span className="text-body" style={{ fontWeight: 'bold' }}>{projectData.year}</span>
                            </div>
                        </div>

                        <div className="glass-image-container" style={{ aspectRatio: '21/9', marginTop: '3rem', cursor: 'default' }}>
                            <img src={projectData.img} alt={projectData.title} className="glass-image" style={{ filter: 'none', transform: 'none' }} />
                        </div>

                        <div style={{ marginTop: '5rem', display: 'flex', flexDirection: 'column', gap: '3rem', alignItems: 'center', width: '100%' }}>
                            <div style={{ textAlign: 'center', maxWidth: '800px' }}>
                                <p className="text-body-large" style={{ color: 'rgba(235,234,229,0.8)', lineHeight: 1.8 }}>
                                    {projectData.text}
                                </p>
                            </div>

                            <a
                                href={projectData.href}
                                target="_blank"
                                rel="noreferrer"
                                className="btn"
                                style={{ fontSize: '1.2rem', padding: '1rem 3rem', borderRadius: 'var(--radius-glass-card)' }}
                            >
                                VER PROYECTO ORIGINAL ↗
                            </a>

                            <div style={{ width: '100%', height: '85vh', minHeight: '600px', backgroundColor: '#000', borderRadius: 'var(--radius-glass-image)', overflow: 'hidden', border: '1px solid rgba(235,234,229,0.1)' }}>
                                <iframe
                                    src={projectData.href}
                                    title={`Proyecto Completo - ${projectData.title}`}
                                    style={{ width: '100%', height: '100%', border: 'none' }}
                                    sandbox="allow-scripts allow-same-origin allow-popups"
                                />
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </motion.div>
    );
};

export default ProjectDetail;
