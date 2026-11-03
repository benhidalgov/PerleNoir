import { useId, useLayoutEffect, useRef } from 'react';
import './LaceDivider.css';

const VALANCE_PEARLS = [[6, 12.8], [12, 20.1], [18, 27.4], [24, 34.7], [36, 34.7], [42, 27.4], [48, 20.1], [54, 12.8]];


/**
 * Gradual Lace Valance (Cenefa de Encaje de Bajada Gradual en V)
 * Intricate, 100% transparent Victorian gothic triangular valance with concentric arches,
 * dangling pearls, and delicate silk thread guide with glowing amulet.
 */
export function GradualLaceValance({
    variant = 'gold',
    flip = false,
    showAmulet = true,
    className = '',
    style = {}
}) {
    const patternId = `gradual-lace-valance-${useId().replace(/:/g, '')}`;
    const svgRef = useRef(null);
    const patternRef = useRef(null);

    // Center the repeating 60px tile so a V-apex lands on the container's horizontal center
    useLayoutEffect(() => {
        const svg = svgRef.current;
        const pattern = patternRef.current;
        if (!svg || !pattern) return;

        const apply = () => {
            const width = svg.getBoundingClientRect().width;
            const tile = 60;
            const apex = 30;
            const offset = (((width / 2 - apex) % tile) + tile) % tile;
            pattern.setAttribute('patternTransform', `translate(${offset} 0)`);
        };

        apply();
        const observer = new ResizeObserver(apply);
        observer.observe(svg);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            className={`gradual-lace-valance gradual-lace-valance--${variant} ${flip ? 'gradual-lace-valance--flip' : ''} ${className}`}
            style={style}
            aria-hidden="true"
        >
            {showAmulet && (
                <div className="gradual-lace-valance__guide">
                    <div className="gradual-lace-valance__line" />
                    <div className="gradual-lace-valance__amulet">
                        <span className="gradual-lace-valance__symbol">✦</span>
                    </div>
                    <div className="gradual-lace-valance__line" />
                </div>
            )}

            <svg
                ref={svgRef}
                className="gradual-lace-valance__svg"
                width="100%"
                height="54"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern
                        ref={patternRef}
                        id={patternId}
                        width="60"
                        height="54"
                        patternUnits="userSpaceOnUse"
                        patternTransform="translate(0 0)"
                    >
                        {/* 1. Pasacintas superior / Running top ribbon */}
                        <line x1="0" y1="1" x2="60" y2="1" stroke="currentColor" strokeWidth="0.75" opacity="0.45" />
                        <line x1="0" y1="5.5" x2="60" y2="5.5" stroke="currentColor" strokeWidth="0.45" opacity="0.3" />

                        {/* Pasacintas running cross-stitch */}
                        <path
                            d="M0,1 L7.5,5.5 L15,1 L22.5,5.5 L30,1 L37.5,5.5 L45,1 L52.5,5.5 L60,1"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.4"
                            opacity="0.25"
                        />
                        {/* Header eyelets */}
                        {[[15, 0.9, 0.6], [30, 1.1, 0.85], [45, 0.9, 0.6]].map(([cx, r, o], i) => (
                            <circle key={i} cx={cx} cy="3.2" r={r} fill="currentColor" opacity={o} />
                        ))}

                        {/* 2. Main Chevron V-point triangular borders */}
                        <path d="M0,5.5 L30,42 L60,5.5" fill="none" stroke="currentColor" strokeWidth="0.95" opacity="0.8" />
                        <path d="M0,8 L30,40 L60,8" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.3" />

                        {/* 3. Concentric Gothic Hanging Arches */}
                        <path d="M5,9 Q30,24 55,9" fill="none" stroke="currentColor" strokeWidth="0.55" opacity="0.4" />
                        <path d="M9,13.5 Q30,31 51,13.5" fill="none" stroke="currentColor" strokeWidth="0.65" opacity="0.55" />
                        <path d="M14,19 Q30,37.5 46,19" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.7" />

                        {/* 4. Radiating Filigree Spokes */}
                        <line x1="30" y1="5.5" x2="30" y2="33" stroke="currentColor" strokeWidth="0.45" opacity="0.4" />
                        <line x1="18" y1="5.5" x2="26" y2="28" stroke="currentColor" strokeWidth="0.35" opacity="0.25" />
                        <line x1="42" y1="5.5" x2="34" y2="28" stroke="currentColor" strokeWidth="0.35" opacity="0.25" />

                        {/* 5. Picot Pearls along the chevron diagonal edges */}
                        {VALANCE_PEARLS.map(([cx, cy], i) => (
                            <circle key={i} cx={cx} cy={cy} r="0.85" fill="currentColor" opacity="0.7" />
                        ))}

                        {/* Center internal decorative pearl */}
                        <circle cx="30" cy="19.5" r="1.2" fill="currentColor" opacity="0.85" />

                        {/* 6. Dangling Pearl Drop at V-Apex */}
                        <line x1="30" y1="42" x2="30" y2="47" stroke="currentColor" strokeWidth="0.6" opacity="0.75" />
                        <circle cx="30" cy="49.5" r="1.5" fill="currentColor" opacity="0.9" />
                    </pattern>
                </defs>
                <rect width="100%" height="54" fill={`url(#${patternId})`} />
            </svg>
        </div>
    );
}

export const GradualLaceDivider = GradualLaceValance;

export function RedStripe() {
    return <div className="red-stripe" aria-hidden="true" />;
}

export default GradualLaceValance;
