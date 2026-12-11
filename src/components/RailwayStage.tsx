import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';

interface RailwayStageProps {
  scrollProgress: number;
  active: boolean;
  reducedMotion: boolean;
}

/**
 * Conteneur WebGL paresseux (lazy-loaded) pour la scène ferroviaire 3D.
 * Charge Three.js de façon différée pour ne pas bloquer l'affichage initial
 * et bascule proprement vers une composition vectorielle sobre si WebGL manque.
 */
export function RailwayStage({ scrollProgress, active, reducedMotion }: RailwayStageProps) {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<{
    setScrollProgress: (p: number) => void;
    setActive: (active: boolean) => void;
    dispose: () => void;
  } | null>(null);

  const [fallbackMode, setFallbackMode] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Vérifier la disponibilité réelle du contexte WebGL avant d'importer Three.js
    let webglSupported = false;
    try {
      const probe = document.createElement('canvas');
      webglSupported = Boolean(
        window.WebGLRenderingContext &&
          (probe.getContext('webgl2') || probe.getContext('webgl'))
      );
    } catch {
      webglSupported = false;
    }

    if (!webglSupported) {
      setFallbackMode(true);
      return;
    }

    let cancelled = false;
    const initTimer = window.setTimeout(async () => {
      try {
        const { RailwayController } = await import('../railway/RailwayController');
        if (cancelled || !canvasRef.current) return;

        const ctrl = new RailwayController({
          canvas: canvasRef.current,
          reducedMotion,
          onReady: () => {
            if (!cancelled) setReady(true);
          },
          onContextLost: () => {
            if (!cancelled) setFallbackMode(true);
          },
        });
        ctrl.setScrollProgress(scrollProgress);
        ctrl.setActive(active);
        controllerRef.current = ctrl;
      } catch {
        if (!cancelled) setFallbackMode(true);
      }
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(initTimer);
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
    // Initialisation unique au montage (les mises à jour scroll/active passent ci-dessous)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  useEffect(() => {
    controllerRef.current?.setScrollProgress(scrollProgress);
  }, [scrollProgress]);

  useEffect(() => {
    controllerRef.current?.setActive(active);
  }, [active]);

  if (fallbackMode) {
    return (
      <div className="railway-fallback" aria-label={t.hero.trainFallbackLabel}>
        <div className="railway-fallback-horizon" />
        <div className="railway-fallback-rails" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`railway-stage ${ready ? 'is-ready' : ''} ${!active ? 'is-receded' : ''}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="railway-canvas" />
      <div className="railway-scrim" />
    </div>
  );
}
