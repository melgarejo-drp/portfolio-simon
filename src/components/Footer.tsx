import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <footer style={{
            backgroundColor: 'var(--color-black)',
            borderTop: '1px solid rgba(235, 234, 229, 0.1)',
            padding: '4rem 5%',
            marginTop: 'auto'
        }}>
            <div className="container" style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '2rem'
            }}>

                {/* Left: Copyright */}
                <div style={{ flex: '1 1 300px' }}>
                    <div style={{ fontFamily: 'var(--font-primary)', color: 'var(--color-cream)', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        Simón Melgarejo
                    </div>
                    <p style={{ color: 'rgba(235, 234, 229, 0.6)', fontSize: '0.9rem', lineHeight: '1.5', maxWidth: '400px' }}>
                        &copy; {new Date().getFullYear()} Simón Melgarejo. Todos los derechos reservados.<br />
                        Diseño y desarrollo de portafolio cinemático.<br />
                        Prohibida su reproducción total o parcial sin autorización.
                    </p>
                </div>

                {/* Right: Vertical Links */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', textAlign: 'right' }}>
                    <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: 'var(--color-cream)', textAlign: 'right', cursor: 'pointer', fontFamily: 'var(--font-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-green)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-cream)'}>
                        {t('nav.home', 'Inicio')}
                    </button>
                    <button onClick={() => { navigate('/'); setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 100); }} style={{ background: 'none', border: 'none', color: 'var(--color-cream)', textAlign: 'right', cursor: 'pointer', fontFamily: 'var(--font-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-green)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-cream)'}>
                        Destacados
                    </button>
                    <button onClick={() => navigate('/all-projects')} style={{ background: 'none', border: 'none', color: 'var(--color-cream)', textAlign: 'right', cursor: 'pointer', fontFamily: 'var(--font-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-green)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-cream)'}>
                        {t('nav.gallery', 'Línea de tiempo / Archivo')}
                    </button>
                    <button onClick={() => { navigate('/'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100); }} style={{ background: 'none', border: 'none', color: 'var(--color-cream)', textAlign: 'right', cursor: 'pointer', fontFamily: 'var(--font-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-green)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-cream)'}>
                        {t('nav.about', 'Sobre mí')}
                    </button>
                    <button onClick={() => { navigate('/'); setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100); }} style={{ background: 'none', border: 'none', color: 'var(--color-cream)', textAlign: 'right', cursor: 'pointer', fontFamily: 'var(--font-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-green)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-cream)'}>
                        {t('nav.contact', 'Contacto')}
                    </button>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
