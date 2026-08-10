import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translations for English and Spanish
const resources = {
    en: {
        translation: {
            "nav": {
                "home": "Home",
                "roles": "Roles",
                "highlights": "Highlights",
                "projects": "Timeline",
                "about": "About",
                "contact": "Contact",
                "archive": "All projects"
            },
            "hero": {
                "scroll": "Scroll",
                "title": "SIMÓN MELGAREJO",
                "subtitle": "FILMMAKER & EDITOR",
                "reelCta": "Watch my reel"
            },
            "roles": {
                "title": "DISCIPLINE & EXPERTISE",
                "r1_title": "Direction",
                "r1_desc": "Crafting visionary narratives and leading production teams.",
                "r2_title": "Filmmaking",
                "r2_desc": "Capturing raw, high-contrast cinematic visuals.",
                "r3_title": "Video Editing",
                "r3_desc": "Slicing timelines to build aggressive, intentional pacing.",
                "r4_title": "Color",
                "r4_desc": "Painting frames with moody, industrial palettes.",
                "r5_title": "AI Creative Systems",
                "r5_desc": "Deploying neural networks to expand storytelling toolsets."
            },
            "gallery": {
                "title": "THE TIMELINE",
                "subtitle": "NON-LINEAR EDIT BAY",
                "ai": "AI SYSTEM",
                "editorial": "EDITORIAL",
                "color": "COLOR GRADE",
                "franchise": "FRANCHISE"
            },
            "projects": {
                "impact": "Impact",
                "viewProject": "VIEW FULL PROJECT",
                "metrics_views": "Views",
                "metrics_awards": "Awards",
                "metrics_eng": "Engagement",
                "metrics_reach": "Reach",
                "p1_title": "Neon Dystopia",
                "p1_sub": "Short Series",
                "p1_prob_title": "PROBLEM",
                "p1_prob_desc": "Convey intense kinetic energy with a limited budget.",
                "p1_dir_title": "DIRECTION",
                "p1_dir_desc": "High-contrast lighting, rapid jump cuts, industrial sound design.",
                "p1_quote": "The pacing grabs you and refuses to let go.",
                "p2_title": "La vida no es una __",
                "p2_sub": "Educational Ent.",
                "p2_prob_title": "PROBLEM",
                "p2_prob_desc": "Transform an educational campaign into a deeply engaging format with high production value.",
                "p2_dir_title": "DIRECTION",
                "p2_dir_desc": "Cinematic direction, meticulous VFX compositing, and a saturated atmospheric color grade.",
                "p2_quote": "A raw, powerful format that teaches without acting like a lesson.",
                "p3_title": "El Invasor",
                "p3_sub": "Animated Short",
                "p3_prob_title": "CHALLENGE",
                "p3_prob_desc": "Convey environmental urgency through animation within a strict constraint of 60 seconds.",
                "p3_dir_title": "EXECUTION",
                "p3_dir_desc": "Handcrafted illustration, dynamic keyframing, and evocative sound design.",
                "p3_quote": "Winner of Cineminutos por el Océano, Delphinus, Cancún.",
                "log": "RAW V-LOG",
                "graded": "COLOR GRADED"
            },
            "about": {
                "portrait": "[ PORTRAIT // SIMÓN MELGAREJO ]",
                "title": "VISION. SYSTEM. EXECUTION.",
                "p1": "I am not just organizing clips on a timeline. I build systems for storytelling. My process merges a ",
                "p1_strong1": "filmmaker’s mindset",
                "p1_mid": " with ",
                "p1_strong2": "independent production efficiency.",
                "p2": "From operating raw cine-cameras to managing post-production pipelines, I treat every project as an interconnected puzzle. I use ",
                "p2_strong": "AI as a creative amplifier",
                "p2_end": ", allowing for expanding what's possible within tight constraints, rather than a crutch.",
                "p3": "The result? Bold, industrial, and highly intentional narratives."
            },
            "contact": {
                "title1": "LET'S CREATE",
                "title2": "TOGETHER.",
                "name": "Your name",
                "email": "Your email",
                "message": "Your message",
                "submit": "Send message"
            }
        }
    },
    es: {
        translation: {
            "nav": {
                "home": "Inicio",
                "roles": "Cargos",
                "highlights": "Destacados",
                "projects": "Proyectos",
                "about": "Sobre mí",
                "contact": "Contacto",
                "archive": "Todos los proyectos"
            },
            "hero": {
                "scroll": "Deslizar",
                "title": "SIMÓN MELGAREJO",
                "subtitle": "FILMMAKER & EDITOR",
                "reelCta": "Mira mi reel"
            },
            "roles": {
                "title": "DISCIPLINA Y EXPERIENCIA",
                "r1_title": "Dirección",
                "r1_desc": "Elaborando narrativas visionarias y liderando equipos de producción.",
                "r2_title": "Filmmaking",
                "r2_desc": "Capturando imágenes cinematográficas crudas y de alto contraste.",
                "r3_title": "Edición de video",
                "r3_desc": "Cortando líneas de tiempo para construir un ritmo agresivo e intencional.",
                "r4_title": "Colorización",
                "r4_desc": "Pintando cuadros con paletas de colores industriales y melancólicas.",
                "r5_title": "IA creativa",
                "r5_desc": "Ejecutando redes neuronales para expandir la narrativa."
            },
            "gallery": {
                "title": "LA LÍNEA DE TIEMPO",
                "subtitle": "SALA DE EDICIÓN NO LINEAL",
                "ai": "SISTEMA IA",
                "editorial": "EDITORIAL",
                "color": "COLORIZACIÓN",
                "franchise": "FRANQUICIA"
            },
            "projects": {
                "impact": "Impacto",
                "viewProject": "VER PROYECTO COMPLETO",
                "metrics_views": "Vistas",
                "metrics_awards": "Premios",
                "metrics_eng": "Interacciones",
                "metrics_reach": "Global",
                "p1_title": "Hablando como los locos",
                "p1_sub": "Podcast",
                "p1_prob_title": "PROBLEMA",
                "p1_prob_desc": "Transmitir intensa energía cinética con presupuesto limitado.",
                "p1_dir_title": "DIRECCIÓN",
                "p1_dir_desc": "Iluminación de alto contraste, cortes rápidos, diseño sonoro industrial.",
                "p1_quote": "El ritmo te atrapa y se rehúsa a soltarte.",
                "p2_title": "La vida no es una __",
                "p2_sub": "Miniserie",
                "p2_prob_title": "PROBLEMA",
                "p2_prob_desc": "Transformar una campaña educativa en un formato profundamente cautivador.",
                "p2_dir_title": "DIRECCIÓN",
                "p2_dir_desc": "Dirección cinematográfica, montaje meticuloso de VFX y colorización atmosférica.",
                "p2_quote": "Un formato crudo y poderoso que enseña sin que se note la lección.",
                "p3_title": "El Invasor",
                "p3_sub": "Cortometraje Animado",
                "p3_prob_title": "RETO",
                "p3_prob_desc": "Transmitir la urgencia ambiental mediante animación bajo la estricta limitante de 60 segundos.",
                "p3_dir_title": "EJECUCIÓN",
                "p3_dir_desc": "Ilustración artesanal, animación fluida y edición dinámica.",
                "p3_quote": "Ganador Cineminutos por el Océano, Delphinus, Cancún.",
                "log": "RAW V-LOG",
                "graded": "COLORIZADO"
            },
            "about": {
                "portrait": "[ RETRATO // SIMÓN MELGAREJO ]",
                "title": "VISIÓN. SISTEMA. EJECUCIÓN.",
                "p1": "No solo organizo clips. Yo construyo sistemas narrativos. Mi proceso combina la ",
                "p1_strong1": "mentalidad de un cineasta",
                "p1_mid": " con la ",
                "p1_strong2": "eficiencia de la producción independiente.",
                "p2": "Desde operar cámaras de cine hasta gestionar conductos de postproducción, trato cada proyecto como un rompecabezas. Yo uso la ",
                "p2_strong": "IA como un amplificador",
                "p2_end": ", para expandir lo que es posible bajo restricciones.",
                "p3": "El resultado? Narrativas atrevidas, industriales y altamente intencionales."
            },
            "contact": {
                "title1": "HAGAMOS ALGO",
                "title2": "CINEMATOGRÁFICO.",
                "name": "Tu nombre",
                "email": "Tu correo",
                "message": "Tu mensaje",
                "submit": "Enviar mensaje"
            }
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'es',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

// Mantiene el atributo lang del documento sincronizado con el idioma activo
// (accesibilidad para lectores de pantalla + SEO por idioma).
document.documentElement.lang = i18n.language;
i18n.on('languageChanged', (lng) => {
    document.documentElement.lang = lng;
});

export default i18n;
