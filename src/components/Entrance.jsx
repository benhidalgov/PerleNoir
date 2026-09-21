import { useEffect } from 'react';
import { motion } from 'framer-motion';
import './Entrance.css';

/**
 * Clean & Luminous Spider Web — Concentric with the logo
 */
const SpiderWeb = () => {
    const spokes = 14;
    // Concentric rings expanding outward from behind the logo
    const rings = [35, 52, 70, 88, 108, 128, 148, 168, 188];

    return (
        <svg
            className="entrance__web"
            viewBox="-180 -180 360 360"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
        >
            {/* Radial Spokes radiating from (0,0) */}
            {Array.from({ length: spokes }).map((_, i) => {
                const angle = ((i * 360) / spokes * Math.PI) / 180;
                const x2 = 190 * Math.cos(angle);
                const y2 = 190 * Math.sin(angle);
                return (
                    <motion.line
                        key={`spoke-${i}`}
                        x1="0"
                        y1="0"
                        x2={x2}
                        y2={y2}
                        className="spider-spoke"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.85 }}
                        transition={{ duration: 1.6, delay: i * 0.04, ease: "easeOut" }}
                    />
                );
            })}

            {/* Concentric Connecting Threads with realistic sag */}
            {rings.map((r, ringIndex) => {
                let d = "";
                for (let i = 0; i < spokes; i++) {
                    const a1 = ((i * 360) / spokes * Math.PI) / 180;
                    const a2 = (((i + 1) * 360) / spokes * Math.PI) / 180;
                    const x1 = r * Math.cos(a1);
                    const y1 = r * Math.sin(a1);
                    const x2 = r * Math.cos(a2);
                    const y2 = r * Math.sin(a2);

                    const midA = ((i + 0.5) * 360 / spokes * Math.PI) / 180;
                    const ctrlR = r * 0.86; // Sag toward center
                    const cx = ctrlR * Math.cos(midA);
                    const cy = ctrlR * Math.sin(midA);

                    if (i === 0) {
                        d += `M ${x1},${y1} `;
                    }
                    d += `Q ${cx},${cy} ${x2},${y2} `;
                }

                return (
                    <motion.path
                        key={`ring-${ringIndex}`}
                        d={d}
                        className="spider-thread"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.78 }}
                        transition={{
                            duration: 1.6,
                            delay: 0.25 + ringIndex * 0.12,
                            ease: "easeInOut",
                        }}
                    />
                );
            })}
        </svg>
    );
};

export default function Entrance({ onEnter }) {
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Enter' || e.key === 'Escape') onEnter?.();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onEnter]);

    return (
        <motion.div
            className="entrance"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onEnter?.()}
        >
            {/* Luminous Spider Web */}
            <SpiderWeb />

            {/* Centered Logo PNG Badge (Dead Center 50% 50%) */}
            <div className="entrance__centerpiece">
                <motion.div
                    className="entrance__logo-container"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                    <img
                        src="/logo-icon.png"
                        alt="Perle Noire"
                        className="entrance__logo"
                    />
                </motion.div>
            </div>

            {/* Brand Typography & Tagline directly below */}
            <div className="entrance__text-wrapper">
                <motion.div
                    className="entrance__divider"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 90, opacity: 1 }}
                    transition={{ duration: 1, delay: 1, ease: 'easeInOut' }}
                />

                <motion.h1
                    className="entrance__title"
                    initial={{ opacity: 0, y: 15, letterSpacing: '0.2em' }}
                    animate={{ opacity: 1, y: 0, letterSpacing: '0.4em' }}
                    transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    PERLE NOIRE
                </motion.h1>

                <motion.div
                    className="entrance__ornament-center"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.5, duration: 0.6 }}
                >
                    <div className="entrance__ornament-line" />
                    <span className="entrance__ornament-symbol">✦</span>
                    <div className="entrance__ornament-line" />
                </motion.div>

                <motion.p
                    className="entrance__tagline"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.7 }}
                >
                    De la sombra nace nuestro brillo
                </motion.p>

                <motion.p
                    className="entrance__sub"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 2.1 }}
                >
                    Moda Alternativa &amp; Alta Sensibilidad
                </motion.p>
            </div>

            <motion.button
                className="entrance__skip"
                onClick={(e) => { e.stopPropagation(); onEnter?.(); }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 2.4 }}
            >
                Entrar →
            </motion.button>
        </motion.div>
    );
}
