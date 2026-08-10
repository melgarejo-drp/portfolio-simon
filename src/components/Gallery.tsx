import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const slugify = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const scrim = {
    position: 'absolute' as const,
    inset: 0,
    background: 'linear-gradient(to top, rgba(8,8,8,0.85) 0%, rgba(8,8,8,0.15) 45%, transparent 70%)',
    zIndex: 1,
    pointerEvents: 'none' as const,
};

const Gallery = () => {
    const { t } = useTranslation();
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef });

    // Horizontal drift for the gallery
    const xLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
    const xRight = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

    const row1Projects = [
        { title: 'ALLEGRO LIVE', type: 'Dirección, Motion Graphics', year: '2024', image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/18a76760-a9de-4b2f-bcc3-af0df9794850_rwc_129x40x1781x987x1781.png?h=d44296e495e996c2585988e78064a0eb' },
        { title: 'DOPAMINE - JARA', type: 'Asistente de dirección, VFX, Color', year: '2024', image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/dee7c34e-8588-4c86-b13e-0e172160653b_rwc_0x17x3840x2129x3840.jpg?h=ae737245b51fbf0a536db8da097edd46' },
        { title: 'UN PERDÓN NO ES SUFICIENTE', type: 'Posproducción, DP, Color', year: '2024', image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/4e2928f9-a1f2-4d35-8b08-3208cd2cf9e6_car_18x10.png?h=2f06276f38aa8872c55f14ca6f42fed5' },
        { title: 'TATACOA', type: 'Montaje, VFX, Color', year: '2023', image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/a1950ecc-d306-4fef-9508-94efed8b9f3e_rwc_304x172x1311x727x1311.png?h=812c56fdc0bfccc0d8fe596c0a903a38' },
        { title: 'THE BOOK', type: 'Camarógrafo, Colorista', year: '2023', image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/4f15813f-11be-4c4b-8c20-48a1d6d8afc6_car_18x10.png?h=38c0d97c8d47c34ce1acea1ced83cf34' }
    ];

    const row2Projects = [
        { title: 'TODOS LOS PROYECTOS', type: 'VER ARCHIVO', year: '', image: '', link: '/all-projects' },
        { title: 'STACCATO', type: 'Director', year: '2023', image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/c77e69fd-f11e-4d73-88b2-649ba27001d6_rwc_173x0x1467x814x1467.png?h=b95d49268d9f55f879c42df49f230100' },
        { title: 'NUNCA ES TARDE', type: 'Asistente de dirección', year: '2023', image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/6f2fe3e1-dbf6-4fef-b822-f41d051eb4dd_rwc_16x24x1782x988x1782.png?h=e6906a4f3d0050d98ea3a57af22b2677' },
        { title: 'BÚSCAME - AYKS', type: 'Director, IA creativa', year: '2023', image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/ef654c61-cc05-4f0f-8c99-c75c9b7bd439_rwc_0x8x1920x1064x1920.png?h=1356c492c567140c6d8cabd9f664f835' },
        { title: 'CATÁRSIS', type: 'Director, Animador', year: '2023', image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/45dd827f-9337-495a-bb72-a8e071f7051a_rwc_64x81x1782x988x1782.png?h=e42ad6db9b78acc64316b5915b0086f0' },
        { title: 'LA HISTORIA... SOMBRILLA', type: 'Director, Montaje', year: '2022', image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/a4c9eea7-95ca-43d3-b61b-87b2963e7629_rwc_89x80x1781x987x1781.png?h=e0fbcc4ff6c34a722c6fdb13d61fcfe0' }
    ];

    return (
        <section id="gallery" ref={containerRef} style={{ height: '300vh', backgroundColor: 'var(--color-black)' }}>
            <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'hidden' }}>

                <div style={{ padding: '0 5%', marginBottom: '2rem' }}>
                    <h2 className="text-h2" style={{ color: 'var(--color-cream)' }}>{t('gallery.title')}</h2>
                    <p className="text-body" style={{ color: 'rgba(235, 234, 229, 0.6)' }}>{t('gallery.subtitle')}</p>
                </div>

                {/* Row 1 moving left */}
                <motion.div style={{ display: 'flex', gap: '2rem', x: xLeft, paddingLeft: '5vw', marginBottom: '2rem', width: '200vw' }}>
                    {row1Projects.map((p, i) => (
                        <Link
                            key={i}
                            to={`/project/${slugify(p.title)}`}
                            className="gallery-item glass-card distort-area"
                            style={{ display: 'block', width: '40vw', height: '30vh', minWidth: '400px', position: 'relative', overflow: 'hidden', cursor: 'pointer', padding: 0 }}
                        >
                            <img
                                src={p.image}
                                alt={`${p.title} — ${p.type}`}
                                loading="lazy"
                                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
                            />
                            <div style={scrim} />
                            <div
                                className="hover-overlay"
                                style={{ position: 'absolute', inset: 0, backgroundColor: 'var(--color-green)', opacity: 0, transition: 'opacity 0.4s ease', zIndex: 1, mixBlendMode: 'multiply' }}
                            />
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.5rem', zIndex: 2 }}>
                                <h3 className="text-h3" style={{ color: 'var(--color-cream)', margin: 0 }}>{p.title}</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(235, 234, 229, 0.8)' }}>
                                    <span style={{ fontSize: '0.8rem', letterSpacing: '0.1em' }}>{p.type}</span>
                                    <span style={{ fontSize: '0.8rem' }}>{p.year}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </motion.div>

                {/* Row 2 moving right */}
                <motion.div style={{ display: 'flex', gap: '2rem', x: xRight, paddingLeft: '-5vw', width: '200vw', marginLeft: '-50vw' }}>
                    {row2Projects.map((p, i) => (
                        <Link
                            key={i}
                            to={p.link || `/project/${slugify(p.title)}`}
                            className="gallery-item glass-card distort-area"
                            style={{ display: 'block', width: '30vw', height: '25vh', minWidth: '350px', backgroundColor: p.link ? 'rgba(255, 255, 255, 0.05)' : '#222', position: 'relative', overflow: 'hidden', cursor: 'pointer', border: p.link ? '0.5px solid rgba(255, 255, 255, 0.1)' : 'none', padding: 0 }}
                        >
                            {p.image && (
                                <img
                                    src={p.image}
                                    alt={`${p.title} — ${p.type}`}
                                    loading="lazy"
                                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
                                />
                            )}
                            {!p.link && <div style={scrim} />}
                            <div
                                className="hover-overlay"
                                style={{ position: 'absolute', inset: 0, backgroundColor: 'var(--color-green)', opacity: 0, transition: 'opacity 0.4s ease', zIndex: 1, mixBlendMode: 'multiply' }}
                            />
                            {p.link ? (
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '1.5rem', zIndex: 2 }}>
                                    <h3 className="text-h2" style={{ color: 'var(--color-green)', margin: 0, fontWeight: 300 }} aria-hidden="true">+</h3>
                                    <h3 className="text-h3" style={{ color: 'var(--color-cream)', margin: '0.5rem 0', textAlign: 'center' }}>{t('nav.archive')}</h3>
                                </div>
                            ) : (
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.5rem', zIndex: 2 }}>
                                    <h3 className="text-h3" style={{ color: 'var(--color-cream)', margin: 0 }}>{p.title}</h3>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(235, 234, 229, 0.8)' }}>
                                        <span style={{ fontSize: '0.8rem', letterSpacing: '0.1em' }}>{p.type}</span>
                                        <span style={{ fontSize: '0.8rem' }}>{p.year}</span>
                                    </div>
                                </div>
                            )}
                        </Link>
                    ))}
                </motion.div>

                {/* Playhead overlay simulating a timeline line */}
                <div style={{ position: 'absolute', top: 0, left: '50%', width: '2px', height: '100%', backgroundColor: 'var(--color-green)', opacity: 0.5, zIndex: 10, pointerEvents: 'none' }} />
            </div>
        </section>
    );
};

export default Gallery;
