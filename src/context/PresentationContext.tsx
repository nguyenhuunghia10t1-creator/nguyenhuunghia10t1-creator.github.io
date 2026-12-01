import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { siteConfig } from '../config/site.config';

export type ViewMode = 'explore' | 'present';
export type VaultTab = 'qa' | 'ledger' | 'audit';

interface PresentationContextValue {
  mode: ViewMode;
  setMode: (m: ViewMode) => void;
  toggleMode: () => void;
  activeScene: number;
  goToScene: (index: number) => void;
  goToSceneById: (id: string) => void;
  nextScene: () => void;
  prevScene: () => void;
  vaultOpen: boolean;
  vaultTab: VaultTab;
  vaultQuery: string;
  setVaultTab: (tab: VaultTab) => void;
  setVaultQuery: (q: string) => void;
  openVault: (opts?: { tab?: VaultTab; query?: string }) => void;
  closeVault: () => void;
  bmcOpen: boolean;
  setBmcOpen: (v: boolean) => void;
  qrOpen: boolean;
  setQrOpen: (v: boolean) => void;
  publicShareUrl: string;
}

const PresentationContext = createContext<PresentationContextValue | null>(null);

export const PresentationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<ViewMode>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('mode') === 'present' ? 'present' : 'explore';
    }
    return 'explore';
  });

  const [activeScene, setActiveScene] = useState<number>(0);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [vaultTab, setVaultTab] = useState<VaultTab>('qa');
  const [vaultQuery, setVaultQuery] = useState('');
  const [bmcOpen, setBmcOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  const publicShareUrl =
    siteConfig.publicUrl.trim() ||
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://smartbms-ai.vn');

  const setMode = useCallback((next: ViewMode) => {
    setModeState(next);
    if (typeof window !== 'undefined') {
      document.documentElement.setAttribute('data-mode', next);
      const url = new URL(window.location.href);
      if (next === 'present') {
        url.searchParams.set('mode', 'present');
      } else {
        url.searchParams.delete('mode');
      }
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  const toggleMode = useCallback(() => {
    setMode(mode === 'present' ? 'explore' : 'present');
  }, [mode, setMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  const goToScene = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(siteConfig.scenes.length - 1, index));
    const target = siteConfig.scenes[clamped];
    setActiveScene(clamped);
    const el = document.getElementById(target.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    goToScene(activeScene + 1);
  }, [activeScene, goToScene]);

  const prevScene = useCallback(() => {
    goToScene(activeScene - 1);
  }, [activeScene, goToScene]);

  const openVault = useCallback((opts?: { tab?: VaultTab; query?: string }) => {
    if (opts?.tab) setVaultTab(opts.tab);
    if (opts?.query !== undefined) setVaultQuery(opts.query);
    setBmcOpen(false);
    setQrOpen(false);
    setVaultOpen(true);
  }, []);

  const closeVault = useCallback(() => setVaultOpen(false), []);

  // Track active section smoothly while scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          const idx = siteConfig.scenes.findIndex((s) => s.id === id);
          if (idx >= 0) setActiveScene(idx);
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

  // Global hotkeys for effortless classroom projector control
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inTextInput =
        target &&
        (target.tagName === 'TEXTAREA' ||
          (target.tagName === 'INPUT' && (target as HTMLInputElement).type !== 'range') ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openVault();
        return;
      }

      if (e.key === 'Escape') {
        setVaultOpen(false);
        setBmcOpen(false);
        setQrOpen(false);
        return;
      }

      if (inTextInput || e.ctrlKey || e.metaKey || e.altKey) return;

      const lower = e.key.toLowerCase();
      if (lower === 'p') {
        e.preventDefault();
        toggleMode();
      } else if (lower === 'q') {
        e.preventDefault();
        if (vaultOpen) closeVault();
        else openVault();
      } else if (lower === 'b') {
        e.preventDefault();
        setVaultOpen(false);
        setQrOpen(false);
        setBmcOpen((prev) => !prev);
      } else if (lower === 'r') {
        e.preventDefault();
        setVaultOpen(false);
        setBmcOpen(false);
        setQrOpen((prev) => !prev);
      } else if (mode === 'present' && !vaultOpen && !bmcOpen && !qrOpen) {
        if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
          e.preventDefault();
          nextScene();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          prevScene();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, vaultOpen, bmcOpen, qrOpen, toggleMode, openVault, closeVault, nextScene, prevScene]);

  return (
    <PresentationContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        activeScene,
        goToScene,
        goToSceneById,
        nextScene,
        prevScene,
        vaultOpen,
        vaultTab,
        vaultQuery,
        setVaultTab,
        setVaultQuery,
        openVault,
        closeVault,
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
