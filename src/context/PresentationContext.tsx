import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { siteConfig } from '../config/site.config';

interface PresentationContextValue {
  activeScene: number;
  goToScene: (index: number) => void;
  goToSceneById: (id: string) => void;
  nextScene: () => void;
  prevScene: () => void;
  bmcOpen: boolean;
  setBmcOpen: (v: boolean) => void;
  qrOpen: boolean;
  setQrOpen: (v: boolean) => void;
  publicShareUrl: string;
}

const PresentationContext = createContext<PresentationContextValue | null>(null);

function detectCurrentSceneIndex(): number {
  let current = 0;
  let bestDist = Number.POSITIVE_INFINITY;
  const anchorY = 88;

  for (const scene of siteConfig.scenes) {
    const el = document.getElementById(scene.id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    const dist = Math.abs(rect.top - anchorY);
    if (dist < bestDist) {
      bestDist = dist;
      current = scene.index;
    }
  }
  return current;
}

export const PresentationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeScene, setActiveScene] = useState<number>(0);
  const activeSceneRef = useRef<number>(0);
  const scrollLockUntilRef = useRef<number>(0);
  const [bmcOpen, setBmcOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  const publicShareUrl =
    siteConfig.publicUrl.trim() ||
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://smartbms-ai.vn');

  const goToScene = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(siteConfig.scenes.length - 1, index));
    const target = siteConfig.scenes[clamped];
    activeSceneRef.current = clamped;
    setActiveScene(clamped);
    scrollLockUntilRef.current = Date.now() + 700;
    if (clamped === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(target.id);
    if (el) {
      const targetTop = Math.max(0, Math.round(window.scrollY + el.getBoundingClientRect().top - 72));
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  }, []);

  const goToSceneById = useCallback(
    (id: string) => {
      const idx = siteConfig.scenes.findIndex((s) => s.id === id);
      if (idx >= 0) goToScene(idx);
    },
    [goToScene]
  );

  const nextScene = useCallback(() => {
    const base =
      Date.now() < scrollLockUntilRef.current ? activeSceneRef.current : detectCurrentSceneIndex();
    goToScene(base + 1);
  }, [goToScene]);

  const prevScene = useCallback(() => {
    const base =
      Date.now() < scrollLockUntilRef.current ? activeSceneRef.current : detectCurrentSceneIndex();
    goToScene(base - 1);
  }, [goToScene]);

  // Track active section smoothly while scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < scrollLockUntilRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          const idx = siteConfig.scenes.findIndex((s) => s.id === id);
          if (idx >= 0) {
            activeSceneRef.current = idx;
            setActiveScene(idx);
          }
        }
      },
      { rootMargin: '-18% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    siteConfig.scenes.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Silent keyboard chapter navigation (ArrowUp/ArrowDown/ArrowLeft/ArrowRight/PageUp/PageDown) + modal shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === 'Escape') {
        setBmcOpen(false);
        setQrOpen(false);
        return;
      }

      if (inEditable || e.ctrlKey || e.metaKey || e.altKey) return;

      const lower = e.key.toLowerCase();
      if (lower === 'b') {
        e.preventDefault();
        setQrOpen(false);
        setBmcOpen((prev) => !prev);
        return;
      }
      if (lower === 'r') {
        e.preventDefault();
        setBmcOpen(false);
        setQrOpen((prev) => !prev);
        return;
      }

      const anyDialogOpen = bmcOpen || qrOpen || Boolean(document.querySelector('[role="dialog"]'));
      if (anyDialogOpen) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        nextScene();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevScene();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bmcOpen, qrOpen, nextScene, prevScene]);

  return (
    <PresentationContext.Provider
      value={{
        activeScene,
        goToScene,
        goToSceneById,
        nextScene,
        prevScene,
        bmcOpen,
        setBmcOpen,
        qrOpen,
        setQrOpen,
        publicShareUrl,
      }}
    >
      {children}
    </PresentationContext.Provider>
  );
};

export function usePresentation() {
  const ctx = useContext(PresentationContext);
  if (!ctx) throw new Error('usePresentation must be used inside PresentationProvider');
  return ctx;
}
