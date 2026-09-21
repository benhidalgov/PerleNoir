// Shared Framer Motion presets — single source of truth
export const EASE = [0.16, 1, 0.3, 1];

// Stagger reveal variants for lists (cards, blocks, lines)
export const stagger = ({ y = 24, delay = 0.1, duration = 0.6 } = {}) => ({
    hidden: { opacity: 0, y },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * delay, duration, ease: EASE },
    }),
});
