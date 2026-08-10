import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const About = () => {
    const { t } = useTranslation();

    return (
        <section id="about" className="section-padding" style={{ backgroundColor: 'var(--color-black)', borderTop: '1px solid rgba(235, 234, 229, 0.1)', overflow: 'hidden' }}>
            <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>

                {/* Left: Cinematic Portrait Placeholder */}
                <motion.div
                    className="distort-area"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-20%' }}
                    transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                    style={{ flex: '1 1 400px', height: '80vh', position: 'relative', overflow: 'hidden' }}
                >
                    <img
                        src="/simon_profile.jpg"
                        alt="Retrato de Simón Melgarejo, filmmaker y editor"
                        style={{
                            position: 'absolute', inset: 0,
                            width: '100%', height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center',
                            zIndex: 0
                        }}
                    />
                    {/* Grano de película sobre el retrato, coherente con el resto del sitio */}
                    <div
                        aria-hidden="true"
                        style={{
                            position: 'absolute', inset: 0,
                            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
                            opacity: 0.06, mixBlendMode: 'overlay', zIndex: 1, pointerEvents: 'none'
                        }}
                    />
                    <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', zIndex: 2, color: 'rgba(235, 234, 229, 0.55)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem' }}>
                        {t('about.portrait')}
                    </div>
                </motion.div>

                {/* Right: Bio */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20%' }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
                    style={{ flex: '1 1 500px', paddingRight: '1rem' }}
                >
                    <h2 className="text-h2" style={{ color: 'var(--color-green)', marginBottom: '2rem' }}>{t('about.title')}</h2>

                    <div className="text-body-large" style={{ color: 'var(--color-cream)', marginBottom: '2rem' }}>
                        <p style={{ marginBottom: '1.5rem' }}>
                            {t('about.p1')}<strong>{t('about.p1_strong1')}</strong>{t('about.p1_mid')}<strong>{t('about.p1_strong2')}</strong>
                        </p>
                        <p style={{ marginBottom: '1.5rem' }}>
                            {t('about.p2')}<strong>{t('about.p2_strong')}</strong>{t('about.p2_end')}
                        </p>
                        <p>
                            {t('about.p3')}
                        </p>
                    </div>

                    {/* Social Icons */}
                    <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', alignItems: 'center' }}>
                        <a href="https://www.linkedin.com/in/simon-melgarejo/" target="_blank" rel="noreferrer" aria-label="LinkedIn" style={{ color: 'var(--color-cream)', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-green)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-cream)'}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                            </svg>
                        </a>
                        <a href="https://www.instagram.com/by.melgarejo/" target="_blank" rel="noreferrer" aria-label="Instagram" style={{ color: 'var(--color-cream)', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-green)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-cream)'}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                        </a>
                        <a href="https://www.youtube.com/@simonmelgarejo" target="_blank" rel="noreferrer" aria-label="YouTube" style={{ color: 'var(--color-cream)', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-green)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-cream)'}>
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                            </svg>
                        </a>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default About;
