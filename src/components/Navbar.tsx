import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SMLogo } from './SMLogo';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { scrollY } = useScroll();
    const backgroundColor = useTransform(scrollY, [0, 100], ['rgba(0,0,0,0)', 'rgba(0,0,0,0.8)']);
    const backdropFilter = useTransform(scrollY, [0, 100], ['blur(0px)', 'blur(10px)']);
    const navPadding = useTransform(scrollY, [0, 100], ['1.5rem 5%', '0.75rem 5%']);
    const [currentLang, setCurrentLang] = useState(i18n.language || 'es');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const [activeSection, setActiveSection] = useState('home');

    // Subscribe to language changes so state is always synced
    useEffect(() => {
        const handleLangChange = (lng: string) => setCurrentLang(lng);
        i18n.on('languageChanged', handleLangChange);

        const handleScroll = () => {
            const sections = ['home', 'roles', 'projects', 'gallery', 'about', 'contact'];
            let current = 'home';

            for (const id of sections) {
                const element = document.getElementById(id);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    // Si el inicio de la sección está por encima/cerca de la mitad de pantalla
                    // y su final también abarca esa porción.
                    if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                        current = id;
                    }
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            i18n.off('languageChanged', handleLangChange);
        };
    }, [i18n]);

    useEffect(() => {
        if (!isMenuOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsMenuOpen(false);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isMenuOpen]);

    const toggleLang = () => {
        const nextLang = currentLang === 'es' ? 'en' : 'es';
        i18n.changeLanguage(nextLang);
    };

    const navLinks = [
        { id: 'home', label: t('nav.home') },
        { id: 'roles', label: t('nav.roles') },
        { id: 'projects', label: t('nav.highlights') },
        { id: 'gallery', label: t('nav.projects') },
        { id: 'about', label: t('nav.about') },
        { id: 'contact', label: t('nav.contact') }
    ];

    const scrollTo = (id: string) => {
        if (id === 'archive') {
            navigate('/all-projects');
            return;
        }

        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
            return;
        }

        if (id === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setIsMenuOpen(false);
            return;
        }

        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMenuOpen(false);
    };

    return (
        <motion.nav
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 100,
                padding: navPadding,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor,
                backdropFilter,
                borderBottom: '1px solid rgba(235,234,229,0.05)',
                transition: 'padding 0.1s ease-out'
            }}
        >
            <button
                type="button"
                onClick={() => scrollTo('home')}
                aria-label={t('nav.home')}
                style={{ cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
            >
                <SMLogo />
            </button>

            <div className="nav-actions" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ display: 'none', gap: '1.5rem' }} className="nav-links">
                    {navLinks.map(link => (
                        <button
                            key={link.id}
                            type="button"
                            onClick={() => scrollTo(link.id)}
                            aria-current={activeSection === link.id ? 'true' : undefined}
                            style={{
                                background: 'none',
                                border: 'none',
                                padding: 0,
                                color: activeSection === link.id ? 'var(--color-green)' : 'var(--color-cream)',
                                cursor: 'pointer',
                                textTransform: 'uppercase',
                                fontSize: '0.8rem',
                                fontFamily: 'var(--font-secondary)',
                                letterSpacing: '0.05em',
                                transition: 'color 0.2s ease',
                                fontWeight: activeSection === link.id ? 700 : 400,
                            }}
                            className="nav-item"
                        >
                            {link.label}
                        </button>
                    ))}
                </div>

                <button
                    onClick={toggleLang}
                    aria-label="Cambiar idioma / Switch language"
                    style={{
                        background: 'transparent',
                        border: '1px solid var(--color-green)',
                        color: 'var(--color-green)',
                        padding: '0.4rem 0.8rem',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-primary)',
                        textTransform: 'uppercase',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--color-green)';
                        e.currentTarget.style.color = 'var(--color-black)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = 'var(--color-green)';
                    }}
                >
                    {currentLang === 'es' ? 'EN' : 'ES'}
                </button>

                {/* Hamburger menu */}
                <button
                    className="menu-button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={isMenuOpen}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-cream)',
                        cursor: 'pointer',
                        padding: '0.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 101,
                    }}
                >
                    <div style={{ width: '24px', height: '2px', backgroundColor: 'currentColor', transition: 'all 0.3s ease', transform: isMenuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none' }}></div>
                    <div style={{ width: '24px', height: '2px', backgroundColor: 'currentColor', transition: 'all 0.3s ease', opacity: isMenuOpen ? 0 : 1 }}></div>
                    <div style={{ width: '24px', height: '2px', backgroundColor: 'currentColor', transition: 'all 0.3s ease', transform: isMenuOpen ? 'rotate(-45deg) translate(5px, -6px)' : 'none' }}></div>
                </button>
            </div>

            {/* Mobile menu overlay */}
            <motion.div
                initial={false}
                animate={{
                    opacity: isMenuOpen ? 1 : 0,
                    pointerEvents: isMenuOpen ? 'auto' : 'none'
                }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: 'rgba(8, 8, 8, 0.95)',
                    backdropFilter: 'blur(20px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '2rem',
                    zIndex: 90
                }}
                aria-hidden={!isMenuOpen}
            >
                {navLinks.map(link => (
                    <button
                        key={link.id}
                        type="button"
                        tabIndex={isMenuOpen ? 0 : -1}
                        onClick={() => scrollTo(link.id)}
                        aria-current={activeSection === link.id ? 'true' : undefined}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: activeSection === link.id ? 'var(--color-green)' : 'var(--color-cream)',
                            cursor: 'pointer',
                            textTransform: 'uppercase',
                            fontFamily: 'var(--font-secondary)',
                            fontSize: '1.5rem',
                            letterSpacing: '0.1em',
                            fontWeight: activeSection === link.id ? 700 : 400,
                        }}
                    >
                        {link.label}
                    </button>
                ))}
            </motion.div>

            <style>{`
                @media (max-width: 900px) {
                    .nav-links { display: none !important; }
                    .nav-actions { gap: 1rem !important; }
                }
                @media (min-width: 901px) {
                    .nav-links { display: flex !important; }
                    .menu-button { display: none !important; }
                }
                .nav-item:hover { color: var(--color-green) !important; }
                nav button:focus-visible { outline: 2px solid var(--color-green); outline-offset: 3px; border-radius: 2px; }
            `}</style>
        </motion.nav>
    );
};

export default Navbar;
