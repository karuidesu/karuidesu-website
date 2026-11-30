"use client";

import React, { useEffect, useRef } from 'react';

/**
 * Voûte Céleste Réaliste & Moteur Spatial 3D pour le portfolio de Diane (karuidesu).
 * 
 * Conception Astrophysique Authentique :
 * 1. Étoiles réelles fixes sur la voûte céleste (aucune dérive artificielle ni objets fictifs).
 *    - Distribution par magnitudes astronomiques réelles (poussières stellaires lointaines, étoiles moyennes, étoiles repères).
 *    - Classes spectrales réelles (O/B bleu-blanc chaud, A blanc pur, F/G solaire, K ambre, M naine rouge).
 *    - Scintillation atmosphérique naturelle (variations subtiles de luminosité, position fixe).
 * 2. Voie Lactée (Milky Way) diffuse et poussières interstellaires douces et organiques.
 * 3. Parallaxe de profondeur 3D fluide, synchronisée uniquement avec le scroll de l'utilisateur.
 * 4. Météores (Étoiles filantes) réalistes : passage hypersonique fulgurant et éphémère.
 */

// Températures et couleurs spectrales réelles des étoiles
const SPECTRAL_COLORS = [
  { r: 215, g: 230, b: 255 }, // O/B : Bleu-blanc chaud (ex: Rigel)
  { r: 248, g: 250, b: 255 }, // A : Blanc pur (ex: Véga, Sirius)
  { r: 255, g: 245, b: 225 }, // F/G : Blanc chaud / Solaire (ex: Capella, Soleil)
  { r: 255, g: 220, b: 170 }, // K : Ambre doux (ex: Arcturus)
  { r: 255, g: 190, b: 165 }, // M : Teinte rubis / orangée (ex: Bételgeuse)
];

interface Star {
  x: number;
  y: number;
  depth: number; // 0 (très lointain) à 1 (plus proche)
  size: number;
  spectral: { r: number; g: number; b: number };
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  isBright: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  life: number;
  maxLife: number;
  thickness: number;
  alpha: number;
}

export default function Universe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Positions de scroll et souris avec inertie douce
    let targetScrollY = 0;
    let currentScrollY = 0;
    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let mouseX = 0;
    let mouseY = 0;

    let stars: Star[] = [];
    let milkyWayStars: { x: number; y: number; size: number; alpha: number }[] = [];
    let shootingStar: ShootingStar | null = null;
    let nextShootingStarDelay = Math.random() * 300 + 200; // 5 à 10 secondes
    let time = 0;

    // Initialisation de la voûte céleste réaliste
    const initStars = () => {
      stars = [];
      // Quantité d'étoiles adaptée à la surface pour une densité naturelle de nuit noire
      const totalArea = width * height;
      const count = Math.floor(Math.max(width, height) * 0.95);

      for (let i = 0; i < count; i++) {
        // Profondeur 3D non-linéaire (la grande majorité des étoiles sont lointaines)
        const depth = Math.pow(Math.random(), 2.2);
        
        // Distribution de magnitude : la majorité sont microscopiques, très peu sont dominantes
        const rand = Math.random();
        let size = 0.55;
        let isBright = false;
        let baseAlpha = Math.random() * 0.4 + 0.35;

        if (rand > 0.96) {
          // Étoiles de 1ère magnitude (les plus brillantes du ciel)
          size = Math.random() * 0.7 + 1.3;
          isBright = true;
          baseAlpha = Math.random() * 0.3 + 0.7;
        } else if (rand > 0.8) {
          // Étoiles de moyenne magnitude
          size = Math.random() * 0.5 + 0.9;
          baseAlpha = Math.random() * 0.3 + 0.5;
        } else {
          // Fond stellaire discret
          size = Math.random() * 0.4 + 0.45;
        }

        const spectral = SPECTRAL_COLORS[Math.floor(Math.random() * SPECTRAL_COLORS.length)];

        stars.push({
          x: Math.random() * width,
          // Couvre une hauteur plus importante pour permettre le voyage en parallaxe au scroll
          y: Math.random() * (height * 2.8) - height * 0.4,
          depth,
          size,
          spectral,
          baseAlpha,
          twinkleSpeed: Math.random() * 0.04 + 0.015,
          twinklePhase: Math.random() * Math.PI * 2,
          isBright,
        });
      }

      // Nuage stellaire de la Voie Lactée (micro-étoiles indissociables formant le poudroiement)
      milkyWayStars = [];
      const numMilkyStars = Math.floor(totalArea / 4500);
      for (let i = 0; i < numMilkyStars; i++) {
        // Bande diagonale traversant le ciel
        const t = Math.random();
        const centerX = t * width;
        const centerY = (1 - t) * height + (Math.random() - 0.5) * (height * 0.45);
        const spread = (Math.random() - 0.5) * (width * 0.35);

        milkyWayStars.push({
          x: centerX + spread,
          y: centerY + (Math.random() - 0.5) * (height * 0.3),
          size: Math.random() * 0.6 + 0.3,
          alpha: Math.random() * 0.35 + 0.1,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY || document.documentElement.scrollTop;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseTargetX = (e.clientX - width / 2) * 0.15;
      mouseTargetY = (e.clientY - height / 2) * 0.15;
    };

    // Météore réaliste (étoile filante naturelle)
    const spawnShootingStar = () => {
      const angle = (Math.PI / 180) * (Math.random() * 25 + 30); // 30° à 55°
      const startX = Math.random() * (width * 0.85) + width * 0.05;
      const startY = Math.random() * (height * 0.4);
      const speed = Math.random() * 10 + 18; // Vitesse hypersonique réelle
      const maxLife = Math.floor(Math.random() * 18 + 18); // Très bref (250-400ms)

      shootingStar = {
        x: startX,
        y: startY,
        length: Math.random() * 120 + 90,
        speed,
        angle,
        life: 0,
        maxLife,
        thickness: Math.random() * 1.2 + 0.8,
        alpha: 0,
      };
    };

    // ==========================================
    // BOUCLE DE RENDU DU CIEL RÉEL
    // ==========================================
    const animate = () => {
      time += 0.016;

      // Amortissement inertiel doux pour le scroll et la souris
      currentScrollY += (targetScrollY - currentScrollY) * 0.06;
      mouseX += (mouseTargetX - mouseX) * 0.05;
      mouseY += (mouseTargetY - mouseY) * 0.05;

      // 1. Ciel nocturne authentique (Noir cosmique pur avec très légère nuance azurée naturelle)
      ctx.fillStyle = '#010207';
      ctx.fillRect(0, 0, width, height);

      // 2. Lueur diffuse et subtile de la Voie Lactée (Arche galactique)
      const mwGrad = ctx.createLinearGradient(0, height, width, 0);
      mwGrad.addColorStop(0, 'rgba(15, 23, 42, 0)');
      mwGrad.addColorStop(0.3, 'rgba(30, 41, 59, 0.12)');
      mwGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.05)'); // Poussière interstellaire
      mwGrad.addColorStop(0.7, 'rgba(30, 27, 75, 0.08)');
      mwGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');

      ctx.save();
      ctx.fillStyle = mwGrad;
      ctx.beginPath();
      ctx.ellipse(width * 0.5, height * 0.5, width * 0.7, height * 0.35, -Math.PI / 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3. Poussières stellaires d'arrière-plan de la Voie Lactée
      const mwScrollOffset = currentScrollY * 0.04;
      for (let m of milkyWayStars) {
        const sy = (m.y - mwScrollOffset) % (height * 1.5);
        const finalY = sy < 0 ? sy + height * 1.5 : sy;
        if (finalY > height) continue;

        ctx.fillStyle = `rgba(224, 231, 255, ${m.alpha})`;
        ctx.fillRect(m.x, finalY, m.size, m.size);
      }

      // 4. Étoiles réelles (Scintillation naturelle + Parallaxe 3D au scroll uniquement)
      const scrollRange = height * 2.8;

      for (let s of stars) {
        // Parallaxe 3D selon la profondeur de l'étoile
        // Les étoiles lointaines (depth ~ 0) bougent très peu, les étoiles plus proches réagissent avec élégance
        const parallaxFactor = 0.08 + s.depth * 0.38;
        const totalOffsetY = currentScrollY * parallaxFactor - mouseY * (0.1 + s.depth * 0.2);
        const totalOffsetX = mouseX * (0.05 + s.depth * 0.15);

        // Bouclage vertical continu et sans accroc
        let renderY = (s.y - totalOffsetY) % scrollRange;
        if (renderY < -20) renderY += scrollRange;
        if (renderY > height + 20) continue;

        const renderX = s.x + totalOffsetX;
        if (renderX < -10 || renderX > width + 10) continue;

        // Scintillation astrophysique réaliste (onde combinée)
        const twinkle = Math.sin(time * s.twinkleSpeed * 60 + s.twinklePhase) * 0.5 + 0.5;
        const alpha = Math.max(0.12, Math.min(1, s.baseAlpha * (0.65 + twinkle * 0.45)));

        ctx.fillStyle = `rgba(${s.spectral.r}, ${s.spectral.g}, ${s.spectral.b}, ${alpha})`;

        if (s.isBright) {
          // Étoile brillante avec douce diffusion de lumière
          ctx.beginPath();
          ctx.arc(renderX, renderY, s.size, 0, Math.PI * 2);
          ctx.shadowBlur = 6;
          ctx.shadowColor = `rgba(${s.spectral.r}, ${s.spectral.g}, ${s.spectral.b}, 0.8)`;
          ctx.fill();
          ctx.shadowBlur = 0;

          // Discret reflet en croix de diffraction sur les plus éclatantes (effet optique réel)
          if (alpha > 0.85 && s.size > 1.4) {
            ctx.strokeStyle = `rgba(${s.spectral.r}, ${s.spectral.g}, ${s.spectral.b}, ${alpha * 0.35})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(renderX - 4, renderY);
            ctx.lineTo(renderX + 4, renderY);
            ctx.moveTo(renderX, renderY - 4);
            ctx.lineTo(renderX, renderY + 4);
            ctx.stroke();
          }
        } else {
          // Étoile ponctuelle nette
          ctx.beginPath();
          ctx.arc(renderX, renderY, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5. Météore naturel (Étoile filante fulgurante)
      if (shootingStar) {
        shootingStar.life++;
        const progress = shootingStar.life / shootingStar.maxLife;

        // Pic d'intensité au milieu du passage dans l'atmosphère
        shootingStar.alpha = Math.sin(progress * Math.PI);

        const hx = shootingStar.x;
        const hy = shootingStar.y;
        const tx = hx - Math.cos(shootingStar.angle) * (shootingStar.length * Math.min(progress * 1.5, 1));
        const ty = hy - Math.sin(shootingStar.angle) * (shootingStar.length * Math.min(progress * 1.5, 1));

        const trail = ctx.createLinearGradient(hx, hy, tx, ty);
        trail.addColorStop(0, `rgba(255, 255, 255, ${shootingStar.alpha * 0.95})`);
        trail.addColorStop(0.2, `rgba(224, 242, 254, ${shootingStar.alpha * 0.7})`);
        trail.addColorStop(1, 'rgba(224, 242, 254, 0)');

        ctx.save();
        ctx.strokeStyle = trail;
        ctx.lineWidth = shootingStar.thickness;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#e0f2fe';

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();

        // Éclat de la tête du météore
        ctx.fillStyle = `rgba(255, 255, 255, ${shootingStar.alpha})`;
        ctx.beginPath();
        ctx.arc(hx, hy, shootingStar.thickness * 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Déplacement à vitesse hypersonique
        shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
        shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;

        if (
          shootingStar.life >= shootingStar.maxLife ||
          shootingStar.x > width + 100 ||
          shootingStar.y > height + 100
        ) {
          shootingStar = null;
          nextShootingStarDelay = Math.random() * 350 + 250; // Pause naturelle entre les météores
        }
      } else {
        nextShootingStarDelay--;
        if (nextShootingStarDelay <= 0) {
          spawnShootingStar();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    resize();
    handleScroll();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
