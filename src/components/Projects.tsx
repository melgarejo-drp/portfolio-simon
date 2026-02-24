import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionTemplate } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import ProTextTypeEffect from './ProTextType';

const ProjectSection = ({ project, index }: { project: any; index: number }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

    // --- Parallax 3D Image Setup ---

    // Smooth the mouse values to avoid judder
    // We use Framer Motion springs for hardware-accelerated smooth dampening
    const mouseX = useSpring(0, { stiffness: 100, damping: 30 });
    const mouseY = useSpring(0, { stiffness: 100, damping: 30 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { clientX, clientY } = e;
        const width = window.innerWidth;
        const height = window.innerHeight;

        // Calculate a normalized value between -1 and 1
        const x = (clientX / width) * 2 - 1;
        const y = (clientY / height) * 2 - 1;

        mouseX.set(x * 15); // max 15px shift
        mouseY.set(y * 15); // max 15px shift
    };


    // --- Scroll Transformations ---
    const yImage = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

    // 1. Image Blur & Grayscale
    const imgBlurVal = useTransform(scrollYProgress, [0.3, 0.45], [0, 15]);
    const imgGrayVal = useTransform(scrollYProgress, [0.2, 0.4], [0, 100]);
    const imageFilter = useMotionTemplate`blur(${imgBlurVal}px) grayscale(${imgGrayVal}%)`;

    // 2. Subtext fades out LATER & gets blurred (aumentada legibilidad)
    const subtextOpacity = useTransform(scrollYProgress, [0.45, 0.6], [1, 0]);
    const subtextBlurVal = useTransform(scrollYProgress, [0.45, 0.6], [0, 10]);
    const subtextFilter = useMotionTemplate`blur(${subtextBlurVal}px)`;

    // 3. Title Properties
    const titleColor = useTransform(scrollYProgress, [0.2, 0.4], ['#EBEAE5', '#b4b4b4ff']);
    const dashColor = useTransform(scrollYProgress, [0.2, 0.4], ['#376C00', '#b4b4b4ff']);

    // 4. Fade out Title upon reaching Impact section
    const titleOpacityOut = useTransform(scrollYProgress, [0.75, 0.85], [1, 0]);
    const titleBlurOut = useTransform(scrollYProgress, [0.75, 0.85], [0, 15]);
    const titleFilterOut = useMotionTemplate`blur(${titleBlurOut}px)`;


    const [sliderPos, setSliderPos] = useState(50);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    // Dummy array of 3 images for the carousel. Normally this would be `project.images`
    const carouselImages = [project.image, '/simon_profile.jpg', project.image];

    return (
        <div ref={ref} className="project-wrapper" style={{ padding: '4rem 0', minHeight: '150vh', position: 'relative' }}>
            {/* Context Phase */}
            <motion.div
                className="phase-context section-padding"
                style={{
                    position: 'sticky',
                    top: '10vh',
                    height: '80vh',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center'
                }}
                onMouseMove={handleMouseMove}
            >
                <motion.div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '120%', y: yImage, zIndex: 0 }}>
                    {/* The Parallax Image layer */}
                    <motion.div
                        style={{
                            width: 'calc(100% + 40px)', // overshoot to prevent border showing during parallax
                            height: 'calc(100% + 40px)',
                            margin: '-20px',
                            backgroundColor: index % 2 === 0 ? '#111' : '#1a1a1a',
                            backgroundImage: project.image ? `url(${project.image})` : 'none',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            opacity: 0.6,
                            x: mouseX,
                            y: mouseY,
                            filter: imageFilter
                        }}
                    />
                </motion.div>

                <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%' }}>

                    {/* Animated Single Line Typography w/ Framer Script Hook */}
                    <motion.div
                        style={{ position: 'relative', width: '100%', minHeight: '80px', display: 'flex', alignItems: 'center', opacity: titleOpacityOut, filter: titleFilterOut }}
                    >
                        <ProTextTypeEffect
                            text={project.title}
                            as="h2"
                            className="text-h1"
                            style={{
                                color: titleColor,
                                margin: 0,
                                textTransform: 'uppercase',
                                display: 'inline-block'
                            }}
                            typingSpeed={50}
                            cursorCharacterPreset="|"
                            cursorColorMode="custom"
                            cursorCustomColor="var(--color-green)"
                            dashColor={dashColor}
                        />
                    </motion.div>

                    {/* Subtext Grid (Fades out LATER, blurs correctly, space-between layout) */}
                    <motion.div
                        style={{
                            marginTop: '2rem',
                            display: 'flex',
                            gap: '2rem',
                            justifyContent: 'space-between',
                            opacity: subtextOpacity,
                            filter: subtextFilter,
                            width: '100%'
                        }}
                    >
                        <div style={{ maxWidth: '400px' }}>
                            <span style={{ color: 'var(--color-cream)', fontWeight: 'bold', fontSize: '1.2rem', textTransform: 'uppercase' }}>{t('projects.p1_prob_title')}</span>
                            <p className="text-body" style={{ marginTop: '0.2rem' }}>{project.problem}</p>
                        </div>
                        <div style={{ maxWidth: '400px', textAlign: 'right' }}>
                            <span style={{ color: 'var(--color-cream)', fontWeight: 'bold', fontSize: '1.2rem', textTransform: 'uppercase' }}>{t('projects.p1_dir_title')}</span>
                            <p className="text-body" style={{ marginTop: '0.2rem' }}>{project.direction}</p>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* BTS / Color Grade phase */}
            <div className="phase-bts section-padding container" style={{ position: 'relative', zIndex: 5, marginTop: '8vh', marginBottom: '8vh' }}>
                <h3 className="text-h3" style={{ marginBottom: '2rem', textTransform: 'uppercase' }}>{t('projects.images_title', 'Imágenes del proyecto')}</h3>
                <div
                    className="slider-container distort-area"
                    style={{ width: '100%', height: 'min(70vh, 600px)', position: 'relative', overflow: 'hidden', cursor: 'ew-resize', backgroundColor: '#080808', borderRadius: 'var(--radius-glass-card)' }}
                    onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const pos = ((e.clientX - rect.left) / rect.width) * 100;
                        setSliderPos(pos);
                    }}
                >
                    {/* RAW / Log layer as Background (Right side conceptually, but it takes whole background) */}
                    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#222', backgroundImage: `url(${carouselImages[activeImageIndex]})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'contrast(0.7) saturate(0) brightness(0.9) sepia(0.2)' }} />

                    {/* Graded layer on Top with Variable Width (Left side visible via clip-path) */}
                    <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${carouselImages[activeImageIndex]})`, backgroundSize: 'cover', backgroundPosition: 'center', clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }} />

                    {/* Floating divisor stick to replace the borderRight */}
                    <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${sliderPos}%`, width: '2px', backgroundColor: 'var(--color-green)', transform: 'translateX(-50%)' }} />

                    {/* Left label: COLORIZADO */}
                    <div style={{ position: 'absolute', bottom: '20px', left: '20px', color: '#fff', fontSize: '0.8rem', fontWeight: 'bold', fontFamily: 'var(--font-primary)', letterSpacing: '0.1em', zIndex: 2 }}>{t('projects.graded')}</div>
                    {/* Right label: RAW V-LOG */}
                    <div style={{ position: 'absolute', bottom: '20px', right: '20px', color: '#fff', fontSize: '0.8rem', fontWeight: 'bold', fontFamily: 'var(--font-primary)', letterSpacing: '0.1em', zIndex: 2 }}>{t('projects.log')}</div>
                </div>

                {/* 3-Dot Carousel Navigation */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
                    {carouselImages.map((_, i) => (
                        <div
                            key={i}
                            onClick={() => setActiveImageIndex(i)}
                            style={{
                                width: '10px',
                                height: '10px',
                                borderRadius: '50%',
                                backgroundColor: activeImageIndex === i ? 'var(--color-green)' : 'rgba(235, 234, 229, 0.3)',
                                cursor: 'pointer',
                                transition: 'background-color 0.3s ease'
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Results Phase */}
            <div className="phase-results section-padding container glass-card distort-area" style={{ position: 'relative', zIndex: 5, padding: 'var(--impact-card-padding)' }}>
                <h3 className="text-h2" style={{ marginBottom: '1rem' }}>{t('projects.impact')}</h3>
                <p className="text-body-large" style={{ fontStyle: 'italic', marginBottom: '2rem', color: 'rgba(235, 234, 229, 0.8)' }}>"{project.quote}"</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
                    {project.metrics.map((m: any, i: number) => (
                        <div key={i}>
                            <div className="text-h2" style={{ color: 'var(--color-green)' }}>{m.value}</div>
                            <div className="text-body" style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}>{m.label}</div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', width: '100%', justifyContent: 'var(--impact-button-align)' }}>
                    <button
                        className="btn"
                        style={{ fontSize: 'var(--impact-button-size)', borderRadius: 'var(--impact-button-radius)' }}
                        onClick={() => {
                            const slug = project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                            navigate(`/project/${slug}`);
                        }}
                    >
                        {t('projects.viewProject')}
                    </button>
                </div>
            </div>

        </div>
    );
};

const Projects = () => {
    const { t } = useTranslation();
    const projectsData = [
        {
            title: `${t('projects.p1_title')} - ${t('projects.p1_sub')}`,
            problem: t('projects.p1_prob_desc'),
            direction: t('projects.p1_dir_desc'),
            quote: t('projects.p1_quote'),
            metrics: [{ value: '2.4M', label: t('projects.metrics_views') }, { value: '45+', label: t('projects.metrics_awards') }],
            image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
        },
        {
            title: `${t('projects.p2_title')} - ${t('projects.p2_sub')}`,
            problem: t('projects.p2_prob_desc'),
            direction: t('projects.p2_dir_desc'),
            quote: t('projects.p2_quote'),
            metrics: [{ value: '1.2M', label: t('projects.metrics_views') }, { value: 'Global', label: t('projects.metrics_reach') }],
            image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/b52d5ce9-bef1-48e1-9b16-be5baba6709a_rwc_97x48x1782x988x1782.png?h=6268093b3679b791ec1bb4aacf4cfbae'
        },
        {
            title: `${t('projects.p3_title')} - ${t('projects.p3_sub')}`,
            problem: t('projects.p3_prob_desc'),
            direction: t('projects.p3_dir_desc'),
            quote: t('projects.p3_quote'),
            metrics: [{ value: 'Winner', label: t('projects.metrics_awards') }, { value: '150k+', label: t('projects.metrics_views') }],
            image: 'https://cdn.myportfolio.com/6d347c69-e7a6-45bb-954c-1a4304767254/052cae9c-9809-4e68-bb4d-3d10163a7439_car_18x10.png?h=48b9b46bb0323e348945daf3cc92c5e7'
        }
    ];

    return (
        <section id="projects" style={{ backgroundColor: 'var(--color-black)' }}>
            {projectsData.map((p, i) => (
                <ProjectSection key={i} project={p} index={i} />
            ))}
        </section>
    );
};

export default Projects;
