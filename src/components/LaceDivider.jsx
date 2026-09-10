import { useId, useLayoutEffect, useRef } from 'react';
import './LaceDivider.css';

/**
 * Fine Gothic Lace Divider — Intricate, delicate vector lace border
 * Inspired by haute-couture Chantilly & Guipure lace.
 */

export function LaceDivider({
    variant = 'light',
    flip = false,
    className = '',
    style = {}
}) {
    const uniqueId = useId().replace(/:/g, '');
    const patternId = `fine-gothic-lace-${uniqueId}`;

    return (
        <div
            className={`lace-divider lace-divider--${variant} ${flip ? 'lace-divider--flip' : ''} ${className}`}
            style={style}
            aria-hidden="true"
        >
            <svg
                className="lace-divider__svg"
                width="100%"
                height="44"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern
                        id={patternId}
                        width="40"
                        height="44"
                        patternUnits="userSpaceOnUse"
                    >
                        {/* 1. Header ribbon / Pasacintas superior */}
                        <line x1="0" y1="1" x2="40" y2="1" stroke="currentColor" strokeWidth="0.75" opacity="0.45" />
                        <line x1="0" y1="5" x2="40" y2="5" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                        
                        {/* Header eyelets */}
                        <circle cx="10" cy="3" r="0.9" fill="currentColor" opacity="0.6" />
                        <circle cx="20" cy="3" r="1.1" fill="currentColor" opacity="0.8" />
                        <circle cx="30" cy="3" r="0.9" fill="currentColor" opacity="0.6" />
                        
                        {/* Cross-stitch ribbon weave */}
                        <path
                            d="M0,1 L5,5 L10,1 L15,5 L20,1 L25,5 L30,1 L35,5 L40,1"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.45"
                            opacity="0.25"
                        />

                        {/* 2. Openwork tul / Mesh netting */}
                        <path
                            d="M0,5 L10,15 L20,5 L30,15 L40,5 M0,15 L10,5 M30,5 L40,15 M10,15 L20,24 L30,15"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.4"
                            opacity="0.2"
                        />
                        <circle cx="10" cy="15" r="0.7" fill="currentColor" opacity="0.35" />
                        <circle cx="30" cy="15" r="0.7" fill="currentColor" opacity="0.35" />

                        {/* 3. Lace body subtle translucent silhouette */}
                        <path
                            d="M0,6 Q20,18 40,6 L40,21 C34,24 30,31 20,38 C10,31 6,24 0,21 Z"
                            fill="currentColor"
                            opacity="0.07"
                        />

                        {/* 4. Gothic filigree arches */}
                        {/* Upper arch */}
                        <path
                            d="M4,9 C10,17 15,22 20,23 C25,22 30,17 36,9"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.55"
                            opacity="0.4"
                        />
                        {/* Main pointed gothic arch */}
                        <path
                            d="M2,16 C7,23 14,30 20,34 C26,30 33,23 38,16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.8"
                            opacity="0.65"
                        />
                        {/* Inner concentric arch */}
                        <path
                            d="M5,16 C9,22 14,27 20,29 C26,27 31,22 35,16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.5"
                            opacity="0.35"
                        />

                        {/* 5. Central Trefoil / Fleur-de-lis motif */}
                        <path
                            d="M20,15 C18.8,18 18.8,21 20,23 C21.2,21 21.2,18 20,15 Z"
                            fill="currentColor"
                            opacity="0.45"
                            stroke="currentColor"
                            strokeWidth="0.4"
                        />
                        <path
                            d="M19.5,20 C17.2,19.2 16.2,21.5 18.6,22.5 Z"
                            fill="currentColor"
                            opacity="0.35"
                            stroke="currentColor"
                            strokeWidth="0.4"
                        />
                        <path
                            d="M20.5,20 C22.8,19.2 23.8,21.5 21.4,22.5 Z"
                            fill="currentColor"
                            opacity="0.35"
                            stroke="currentColor"
                            strokeWidth="0.4"
                        />
                        {/* Central pearl */}
                        <circle cx="20" cy="21" r="1.1" fill="currentColor" opacity="0.85" />
                        
                        {/* Side rosettes */}
                        <circle cx="12" cy="21" r="0.9" fill="currentColor" opacity="0.4" />
                        <circle cx="28" cy="21" r="0.9" fill="currentColor" opacity="0.4" />

                        {/* 6. Scalloped hem contour line */}
                        <path
                            d="M0,21 C5,24 10,31 20,38 C30,31 35,24 40,21"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.95"
                            opacity="0.8"
                        />
                        <path
                            d="M0,23 C5,26 11,32 20,36.8 C29,32 35,26 40,23"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.45"
                            opacity="0.3"
                        />

                        {/* 7. Picot Loops with delicate micro-pearls */}
                        <circle cx="4" cy="23" r="1" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.65" />
                        <circle cx="4" cy="23" r="0.45" fill="currentColor" opacity="0.75" />

                        <circle cx="8" cy="26" r="1" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.65" />
                        <circle cx="8" cy="26" r="0.45" fill="currentColor" opacity="0.75" />

                        <circle cx="13" cy="30" r="1" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.65" />
                        <circle cx="13" cy="30" r="0.45" fill="currentColor" opacity="0.75" />

                        <circle cx="17" cy="35" r="1" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.65" />
                        <circle cx="17" cy="35" r="0.45" fill="currentColor" opacity="0.75" />

                        <circle cx="23" cy="35" r="1" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.65" />
                        <circle cx="23" cy="35" r="0.45" fill="currentColor" opacity="0.75" />

                        <circle cx="27" cy="30" r="1" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.65" />
                        <circle cx="27" cy="30" r="0.45" fill="currentColor" opacity="0.75" />

                        <circle cx="32" cy="26" r="1" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.65" />
                        <circle cx="32" cy="26" r="0.45" fill="currentColor" opacity="0.75" />

                        <circle cx="36" cy="23" r="1" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.65" />
                        <circle cx="36" cy="23" r="0.45" fill="currentColor" opacity="0.75" />

                        {/* 8. Cusp drops between scallops */}
                        <line x1="0" y1="21" x2="0" y2="24.5" stroke="currentColor" strokeWidth="0.65" opacity="0.55" />
                        <circle cx="0" cy="25.5" r="0.95" fill="currentColor" opacity="0.8" />
                        <line x1="40" y1="21" x2="40" y2="24.5" stroke="currentColor" strokeWidth="0.65" opacity="0.55" />
                        <circle cx="40" cy="25.5" r="0.95" fill="currentColor" opacity="0.8" />

                        {/* 9. Dangling Pearl Drop at scallop apex */}
                        <line x1="20" y1="38" x2="20" y2="41" stroke="currentColor" strokeWidth="0.55" opacity="0.7" />
                        <circle cx="20" cy="42.2" r="1.2" fill="currentColor" opacity="0.9" />
                    </pattern>
                </defs>
                <rect width="100%" height="44" fill={`url(#${patternId})`} />
            </svg>
        </div>
    );
}

/**
 * Double-sided insertion lace band (Entredós de encaje fino)
 * Used between main content sections.
 */
export function LacePattern({
    variant = 'light',
    className = '',
    style = {}
}) {
    const uniqueId = useId().replace(/:/g, '');
    const patternId = `fine-gothic-band-${uniqueId}`;

    return (
        <div
            className={`lace-divider lace-divider--band lace-divider--${variant} ${className}`}
            style={style}
            aria-hidden="true"
        >
            <svg
                className="lace-pattern__svg"
                width="100%"
                height="56"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern
                        id={patternId}
                        width="40"
                        height="56"
                        patternUnits="userSpaceOnUse"
                    >
                        {/* Center running guide lines */}
                        <line x1="0" y1="20" x2="40" y2="20" stroke="currentColor" strokeWidth="0.5" opacity="0.25" />
                        <line x1="0" y1="36" x2="40" y2="36" stroke="currentColor" strokeWidth="0.5" opacity="0.25" />

                        {/* Tul mesh */}
                        <path
                            d="M0,20 L10,28 L20,20 L30,28 L40,20 M0,36 L10,28 L20,36 L30,28 L40,36"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.4"
                            opacity="0.2"
                        />

                        {/* Top Scallop Edge */}
                        <path
                            d="M0,17 C5,14 10,8 20,4 C30,8 35,14 40,17"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.85"
                            opacity="0.75"
                        />
                        {/* Top Picots & Drops */}
                        <circle cx="4" cy="15" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="8" cy="12" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="13" cy="8" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="17" cy="5" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="23" cy="5" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="27" cy="8" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="32" cy="12" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="36" cy="15" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="20" cy="2" r="1.1" fill="currentColor" opacity="0.85" />

                        {/* Bottom Scallop Edge */}
                        <path
                            d="M0,39 C5,42 10,48 20,52 C30,48 35,42 40,39"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.85"
                            opacity="0.75"
                        />
                        {/* Bottom Picots & Drops */}
                        <circle cx="4" cy="41" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="8" cy="44" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="13" cy="48" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="17" cy="51" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="23" cy="51" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="27" cy="48" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="32" cy="44" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="36" cy="41" r="0.9" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
                        <circle cx="20" cy="54" r="1.1" fill="currentColor" opacity="0.85" />

                        {/* Center Diamond Trellis Medallion */}
                        <path
                            d="M20,20 L28,28 L20,36 L12,28 Z"
                            fill="currentColor"
                            opacity="0.08"
                            stroke="currentColor"
                            strokeWidth="0.7"
                        />
                        <path
                            d="M20,23 L25,28 L20,33 L15,28 Z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.4"
                            opacity="0.4"
                        />
                        {/* Medallion center pearl */}
                        <circle cx="20" cy="28" r="1.2" fill="currentColor" opacity="0.9" />
                        <circle cx="0" cy="28" r="0.9" fill="currentColor" opacity="0.6" />
                        <circle cx="40" cy="28" r="0.9" fill="currentColor" opacity="0.6" />
                    </pattern>
                </defs>
                <rect width="100%" height="56" fill={`url(#${patternId})`} />
            </svg>
        </div>
    );
}

/**
 * Corner lace ornaments for framing
 */
export function LaceCorners({ color = 'var(--color-burgundy)' }) {
    const cornerSvg = (
        <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" fill="none" stroke={color}>
            {/* Outer corner border */}
            <path d="M2,2 L78,2 M2,2 L2,78" strokeWidth="0.8" opacity="0.5" />
            <path d="M6,6 L70,6 M6,6 L6,70" strokeWidth="0.5" opacity="0.3" />

            {/* Gothic filigree arcs */}
            <path d="M6,36 C18,36 36,18 36,6" strokeWidth="0.8" opacity="0.6" />
            <path d="M6,56 C28,56 56,28 56,6" strokeWidth="0.9" opacity="0.75" />

            {/* Inner trefoil rosette */}
            <circle cx="20" cy="20" r="4" strokeWidth="0.7" opacity="0.6" />
            <circle cx="20" cy="20" r="1.5" fill={color} opacity="0.8" />
            
            {/* Picots */}
            <circle cx="10" cy="10" r="1.2" fill={color} opacity="0.6" />
            <circle cx="30" cy="10" r="1" fill={color} opacity="0.5" />
            <circle cx="10" cy="30" r="1" fill={color} opacity="0.5" />
            <circle cx="42" cy="18" r="1" fill={color} opacity="0.5" />
            <circle cx="18" cy="42" r="1" fill={color} opacity="0.5" />
        </svg>
    );

    return (
        <>
            <div className="lace-corner lace-corner--top-left">{cornerSvg}</div>
            <div className="lace-corner lace-corner--top-right">{cornerSvg}</div>
            <div className="lace-corner lace-corner--bottom-left">{cornerSvg}</div>
            <div className="lace-corner lace-corner--bottom-right">{cornerSvg}</div>
        </>
    );
}

/**
 * Inline ornamental divider
 */
export function OrnamentDivider() {
    return (
        <div className="ornament-divider" aria-hidden="true">
            <div className="ornament-divider__line" />
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                {/* Gothic four-point star rosette */}
                <path
                    d="M10,1 L12.5,7.5 L19,10 L12.5,12.5 L10,19 L7.5,12.5 L1,10 L7.5,7.5 Z"
                    fill="var(--color-red)"
                    opacity="0.8"
                />
                <circle cx="10" cy="10" r="1.8" fill="var(--color-offwhite)" opacity="0.9" />
            </svg>
            <div className="ornament-divider__line" />
        </div>
    );
}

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
    const uniqueId = useId().replace(/:/g, '');
    const patternId = `gradual-lace-valance-${uniqueId}`;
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
                        <circle cx="15" cy="3.2" r="0.9" fill="currentColor" opacity="0.6" />
                        <circle cx="30" cy="3.2" r="1.1" fill="currentColor" opacity="0.85" />
                        <circle cx="45" cy="3.2" r="0.9" fill="currentColor" opacity="0.6" />

                        {/* 2. Main Chevron V-point triangular borders */}
                        <path
                            d="M0,5.5 L30,42 L60,5.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.95"
                            opacity="0.8"
                        />
                        <path
                            d="M0,8 L30,40 L60,8"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.4"
                            opacity="0.3"
                        />

                        {/* 3. Concentric Gothic Hanging Arches */}
                        <path
                            d="M5,9 Q30,24 55,9"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.55"
                            opacity="0.4"
                        />
                        <path
                            d="M9,13.5 Q30,31 51,13.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.65"
                            opacity="0.55"
                        />
                        <path
                            d="M14,19 Q30,37.5 46,19"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.75"
                            opacity="0.7"
                        />

                        {/* 4. Radiating Filigree Spokes */}
                        <line x1="30" y1="5.5" x2="30" y2="33" stroke="currentColor" strokeWidth="0.45" opacity="0.4" />
                        <line x1="18" y1="5.5" x2="26" y2="28" stroke="currentColor" strokeWidth="0.35" opacity="0.25" />
                        <line x1="42" y1="5.5" x2="34" y2="28" stroke="currentColor" strokeWidth="0.35" opacity="0.25" />

                        {/* 5. Picot Pearls along the chevron diagonal edges */}
                        <circle cx="6" cy="12.8" r="0.85" fill="currentColor" opacity="0.7" />
                        <circle cx="12" cy="20.1" r="0.85" fill="currentColor" opacity="0.7" />
                        <circle cx="18" cy="27.4" r="0.85" fill="currentColor" opacity="0.7" />
                        <circle cx="24" cy="34.7" r="0.85" fill="currentColor" opacity="0.7" />

                        <circle cx="36" cy="34.7" r="0.85" fill="currentColor" opacity="0.7" />
                        <circle cx="42" cy="27.4" r="0.85" fill="currentColor" opacity="0.7" />
                        <circle cx="48" cy="20.1" r="0.85" fill="currentColor" opacity="0.7" />
                        <circle cx="54" cy="12.8" r="0.85" fill="currentColor" opacity="0.7" />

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
