import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Roles = () => {
    const { t } = useTranslation();
    const [hoveredID, setHoveredID] = useState<number | null>(null);

    const roles = [
        { id: 1, title: t('roles.r1_title'), desc: t('roles.r1_desc') },
        { id: 2, title: t('roles.r2_title'), desc: t('roles.r2_desc') },
        { id: 3, title: t('roles.r3_title'), desc: t('roles.r3_desc') },
        { id: 4, title: t('roles.r4_title'), desc: t('roles.r4_desc') },
        { id: 5, title: t('roles.r5_title'), desc: t('roles.r5_desc') },
    ];

    return (
        <section id="roles" className="section-padding" style={{ backgroundColor: 'var(--color-black-light)' }}>
            <div className="container">
                <h2 className="text-h2" style={{ marginBottom: '4rem', color: 'var(--color-cream)' }}>
                    {t('roles.title')}
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {roles.map((role) => (
                        <motion.div
                            key={role.id}
                            className="role-card distort-area"
                            tabIndex={0}
                            onMouseEnter={() => setHoveredID(role.id)}
                            onMouseLeave={() => setHoveredID(null)}
                            onFocus={() => setHoveredID(role.id)}
                            onBlur={() => setHoveredID(null)}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                padding: '2rem',
                                borderTop: '1px solid rgba(235, 234, 229, 0.1)',
                                borderBottom: role.id === roles.length ? '1px solid rgba(235, 234, 229, 0.1)' : 'none',
                                position: 'relative',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                outlineOffset: '-3px',
                            }}
                            layout
                        >
                            {/* Green Overlay Background */}
                            <AnimatePresence>
                                {hoveredID === role.id && (
                                    <motion.div
                                        initial={{ scaleY: 0, transformOrigin: 'bottom' }}
                                        animate={{ scaleY: 1 }}
                                        exit={{ scaleY: 0, transformOrigin: 'top' }}
                                        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'var(--color-green)', zIndex: 0 }}
                                    />
                                )}
                            </AnimatePresence>

                            <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <motion.h3
                                    className="text-h3"
                                    animate={{ color: hoveredID === role.id ? 'var(--color-black)' : 'var(--color-cream)' }}
                                    transition={{ duration: 0.3 }}
                                    style={{ margin: 0 }}
                                >
                                    {role.title}
                                </motion.h3>

                                <AnimatePresence>
                                    {hoveredID === role.id && (
                                        <motion.p
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            transition={{ duration: 0.3, delay: 0.1 }}
                                            className="text-body-large"
                                            style={{ color: 'var(--color-black)', maxWidth: '400px', margin: 0 }}
                                        >
                                            {role.desc}
                                        </motion.p>
                                    )}
                                </AnimatePresence>

                                <motion.div
                                    initial={{ rotate: 0 }}
                                    animate={{ rotate: hoveredID === role.id ? 45 : 0 }}
                                    transition={{ duration: 0.4 }}
                                    style={{
                                        color: hoveredID === role.id ? 'var(--color-black)' : 'var(--color-green)',
                                        fontSize: '2rem',
                                        fontWeight: 300,
                                    }}
                                >
                                    ↗
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Roles;
