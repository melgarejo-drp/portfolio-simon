import { motion, useScroll, useTransform } from 'framer-motion';

export const SMLogo = () => {
    const { scrollY } = useScroll();

    // Gira el engranaje basado en el scroll. Al multiplicarlo, asegura que gire infinitamente en páginas largas.
    const rotate = useTransform(scrollY, (y) => y * 0.3);

    return (
        <div style={{ position: 'relative', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* SVG del Engranaje Giratorio - Completamente Sólido y con aspas rectas */}
            <motion.svg
                style={{ rotate, position: 'absolute', width: '100%', height: '100%', color: 'var(--color-cream)' }}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
            >
                <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.43-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z" />
            </motion.svg>

            {/* Texto Estático en el centro */}
            <span style={{
                position: 'relative',
                fontWeight: 900,
                fontSize: '12px',
                color: 'var(--color-black)',
                letterSpacing: '0.001em',
                fontFamily: 'var(--font-primary)'
            }}>
                SM
            </span>
        </div>
    );
};
