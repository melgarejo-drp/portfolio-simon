import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

// TODO: reemplazar por el correo real de contacto del negocio antes de publicar.
const CONTACT_EMAIL = 'TU-EMAIL-AQUI@ejemplo.com';

const Contact = () => {
    const { t } = useTranslation();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Nuevo proyecto — ${name || 'contacto desde el portfolio'}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        setSent(true);
    };

    return (
        <section id="contact" className="section-padding" style={{ backgroundColor: 'var(--color-black-light)' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>

                <motion.h2
                    className="text-h1"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20%' }}
                    transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                    style={{
                        color: 'var(--color-cream)',
                        marginBottom: '4rem',
                        maxWidth: '1000px',
                        lineHeight: 1.1
                    }}
                >
                    {t('contact.title1')} <span style={{ color: 'var(--color-green)' }}>{t('contact.title2')}</span>
                </motion.h2>

                <motion.form
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
                    style={{
                        width: '100%',
                        maxWidth: '600px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2rem'
                    }}
                    onSubmit={handleSubmit}
                >
                    {/* Inputs */}
                    <div style={{ position: 'relative', width: '100%' }}>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={t('contact.name')}
                            aria-label={t('contact.name')}
                            style={{
                                width: '100%',
                                padding: '1.5rem',
                                backgroundColor: 'transparent',
                                border: 'none',
                                borderBottom: '2px solid rgba(235, 234, 229, 0.2)',
                                color: 'var(--color-cream)',
                                fontFamily: 'var(--font-primary)',
                                fontSize: '1.5rem',
                                outline: 'none',
                                transition: 'border-color 0.3s ease'
                            }}
                            onFocus={(e) => (e.target.style.borderColor = 'var(--color-green)')}
                            onBlur={(e) => (e.target.style.borderColor = 'rgba(235, 234, 229, 0.2)')}
                        />
                    </div>

                    <div style={{ position: 'relative', width: '100%' }}>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={t('contact.email')}
                            aria-label={t('contact.email')}
                            style={{
                                width: '100%',
                                padding: '1.5rem',
                                backgroundColor: 'transparent',
                                border: 'none',
                                borderBottom: '2px solid rgba(235, 234, 229, 0.2)',
                                color: 'var(--color-cream)',
                                fontFamily: 'var(--font-primary)',
                                fontSize: '1.5rem',
                                outline: 'none',
                                transition: 'border-color 0.3s ease'
                            }}
                            onFocus={(e) => (e.target.style.borderColor = 'var(--color-green)')}
                            onBlur={(e) => (e.target.style.borderColor = 'rgba(235, 234, 229, 0.2)')}
                        />
                    </div>

                    <div style={{ position: 'relative', width: '100%' }}>
                        <textarea
                            rows={4}
                            required
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder={t('contact.message')}
                            aria-label={t('contact.message')}
                            style={{
                                width: '100%',
                                padding: '1.5rem',
                                backgroundColor: 'transparent',
                                border: 'none',
                                borderBottom: '2px solid rgba(235, 234, 229, 0.2)',
                                color: 'var(--color-cream)',
                                fontFamily: 'var(--font-primary)',
                                fontSize: '1.5rem',
                                outline: 'none',
                                resize: 'none',
                                transition: 'border-color 0.3s ease'
                            }}
                            onFocus={(e) => (e.target.style.borderColor = 'var(--color-green)')}
                            onBlur={(e) => (e.target.style.borderColor = 'rgba(235, 234, 229, 0.2)')}
                        />
                    </div>

                    {/* Submit */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
                        {sent && (
                            <span role="status" style={{ fontSize: '0.85rem', color: 'var(--color-green)' }}>
                                Se abrió tu cliente de correo con el mensaje listo para enviar.
                            </span>
                        )}
                        <button type="submit" className="btn">
                            <span>{t('contact.submit')}</span>
                        </button>
                    </div>

                </motion.form>
            </div>
        </section>
    );
};

export default Contact;
