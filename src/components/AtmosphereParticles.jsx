import { useEffect, useRef } from 'react';
import './AtmosphereParticles.css';

/**
 * AtmosphereParticles — Ethereal floating embers & stardust
 * Embodying the Perle Noire essence: "De la sombra nace nuestro brillo".
 * Features warm antique gold motes, subtle ruby embers, and delicate glowing stardust.
 */
export default function AtmosphereParticles({
    count = 35,
    className = '',
    interactive = true
}) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        let animationFrameId;
        let isVisible = true;
        let width = 0;
        let height = 0;
        let dpr = 1;

        // Mouse position for subtle organic interaction
        const mouse = { x: -9999, y: -9999, radius: 100 };

        // Color palettes for gothic romance luxury: Antique Gold, Crimson Ruby, Pearl
        const palettes = [
            { r: 212, g: 188, b: 142 }, // Gold Light #d4bc8e
            { r: 201, g: 169, b: 110 }, // Antique Gold #c9a96e
            { r: 180, g: 45,  b: 45  }, // Crimson Ruby #b42d2d
            { r: 139, g: 30,  b: 30  }, // Deep Burgundy #8b1e1e
            { r: 247, g: 245, b: 246 }, // Pearl Shimmer #f7f5f6
        ];

        // Determine particle density based on screen width
        const isMobile = window.innerWidth <= 768;
        const totalParticles = isMobile ? Math.min(count, 18) : count;

        let particles = [];

        function initParticle(p = {}, startAtRandomY = true) {
            p.x = Math.random() * width;
            p.y = startAtRandomY ? Math.random() * height : height + Math.random() * 20;
            p.radius = Math.random() * 1.8 + 0.6; // 0.6px to 2.4px
            p.speedY = Math.random() * 0.35 + 0.15; // Slow upward drift
            p.speedX = (Math.random() - 0.5) * 0.15;
            p.swaySpeed = Math.random() * 0.015 + 0.008;
            p.swayAmount = Math.random() * 1.2 + 0.4;
            p.swayOffset = Math.random() * Math.PI * 2;
            
            // Opacity lifecycle
            p.baseAlpha = Math.random() * 0.5 + 0.2;
            p.alpha = 0;
            p.targetAlpha = p.baseAlpha;
            p.pulseSpeed = Math.random() * 0.02 + 0.01;
            p.pulseOffset = Math.random() * Math.PI * 2;

            // Color selection (65% gold/pearl, 35% ruby embers)
            p.color = palettes[Math.floor(Math.random() * palettes.length)];
            
            // Halo glow radius
            p.haloRadius = p.radius * (Math.random() * 2.5 + 2.5);
            return p;
        }

        function resize() {
            if (!canvas) return;
            const rect = canvas.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.scale(dpr, dpr);

            if (particles.length === 0) {
                particles = Array.from({ length: totalParticles }, () => initParticle({}, true));
            } else {
                particles.forEach(p => {
                    if (p.x > width) p.x = Math.random() * width;
                    if (p.y > height) p.y = Math.random() * height;
                });
            }
        }

        resize();
        window.addEventListener('resize', resize, { passive: true });

        // Mouse interaction listeners
        const handleMouseMove = (e) => {
            if (!interactive || !canvas) return;
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };

        const handleMouseLeave = () => {
            mouse.x = -9999;
            mouse.y = -9999;
        };

        if (interactive) {
            window.addEventListener('mousemove', handleMouseMove, { passive: true });
            document.addEventListener('mouseleave', handleMouseLeave);
        }

        // Pause animation when off-screen to preserve battery & CPU
        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
                if (isVisible && !animationFrameId) {
                    render(0);
                }
            },
            { threshold: 0.05 }
        );
        observer.observe(canvas);

        let tick = 0;

        function render() {
            if (!isVisible) {
                animationFrameId = null;
                return;
            }

            ctx.clearRect(0, 0, width, height);
            tick++;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                // Upward drift and sinusoidal sway
                p.y -= p.speedY;
                p.x += p.speedX + Math.sin(tick * p.swaySpeed + p.swayOffset) * p.swayAmount * 0.15;

                // Subtle mouse repulsion / gentle breeze
                if (interactive && mouse.x > -1000) {
                    const dx = p.x - mouse.x;
                    const dy = p.y - mouse.y;
                    const dist = Math.hypot(dx, dy);

                    if (dist < mouse.radius && dist > 0) {
                        const force = (mouse.radius - dist) / mouse.radius;
                        const angle = Math.atan2(dy, dx);
                        p.x += Math.cos(angle) * force * 1.2;
                        p.y += Math.sin(angle) * force * 1.2;
                    }
                }

                // Smooth shimmering pulse
                const pulse = Math.sin(tick * p.pulseSpeed + p.pulseOffset);
                const currentAlpha = Math.max(0, p.baseAlpha + pulse * 0.25);

                // Fade out as it approaches top
                let edgeFactor = 1;
                if (p.y < 60) edgeFactor = Math.max(0, p.y / 60);
                if (p.y > height - 40) edgeFactor = Math.max(0, (height - p.y) / 40);

                const finalAlpha = currentAlpha * edgeFactor;

                // Reset particle if it rises above top
                if (p.y < -10 || p.x < -20 || p.x > width + 20) {
                    initParticle(p, false);
                }

                if (finalAlpha <= 0.01) continue;

                // Draw soft atmospheric halo glow
                const rgb = `${p.color.r}, ${p.color.g}, ${p.color.b}`;
                const gradient = ctx.createRadialGradient(
                    p.x, p.y, 0,
                    p.x, p.y, p.haloRadius
                );
                gradient.addColorStop(0, `rgba(${rgb}, ${finalAlpha * 0.8})`);
                gradient.addColorStop(0.3, `rgba(${rgb}, ${finalAlpha * 0.25})`);
                gradient.addColorStop(1, `rgba(${rgb}, 0)`);

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.haloRadius, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();

                // Draw sharp core sparkle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, finalAlpha * 1.4)})`;
                ctx.fill();
            }

            animationFrameId = requestAnimationFrame(render);
        }

        render();

        return () => {
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
            observer.disconnect();
            window.removeEventListener('resize', resize);
            if (interactive) {
                window.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, [count, interactive]);

    return (
        <canvas
            ref={canvasRef}
            className={`atmosphere-particles ${className}`}
            aria-hidden="true"
        />
    );
}
