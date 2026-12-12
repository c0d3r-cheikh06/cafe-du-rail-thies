import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';

interface RailwayStageProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

/**
 * Scène ferroviaire WebGL persistante V2 :
 * reste active et synchronisée tout au long du parcours (0 % -> 100 % Terminus).
 */
export function RailwayStage({ scrollProgress, reducedMotion }: RailwayStageProps) {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<{
    setScrollProgress: (p: number) => void;
    dispose: () => void;
  } | null>(null);

  const [fallbackMode, setFallbackMode] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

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
        controllerRef.current = ctrl;
      } catch {
        if (!cancelled) setFallbackMode(true);
      }
    }, 40);

    return () => {
      cancelled = true;
      window.clearTimeout(initTimer);
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  useEffect(() => {
    controllerRef.current?.setScrollProgress(scrollProgress);
  }, [scrollProgress]);

  if (fallbackMode) {
    return (
      <div className="railway-fallback" aria-label={t.hero.trainFallbackLabel}>
        <div className="railway-fallback-horizon" />
        <div className="railway-fallback-rails" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`railway-stage ${ready ? 'is-ready' : ''}`} aria-hidden="true">
      <canvas ref={canvasRef} className="railway-canvas" />
      <div className="railway-scrim" />
    </div>
  );
}
