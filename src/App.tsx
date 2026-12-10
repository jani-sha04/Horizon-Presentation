import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  LayoutGrid,
  StickyNote,
  X,
  Radio,
} from 'lucide-react';
import { SLIDES_META } from './data/presentationData';
import {
  Slide1Opening,
  Slide2Problem,
  Slide3DualMode,
  Slide4FiveHazards,
} from './slides/Slides1to4';
import {
  Slide5Architecture,
  Slide6CivilianMode,
  Slide7ScientificMode,
  Slide8Calculators,
} from './slides/Slides5to8';
import {
  Slide9DetectVsForecast,
  Slide10Validation,
  Slide11LimitationsFuture,
  Slide12Conclusion,
} from './slides/Slides9to12';

export function App() {
  const [currentSlide, setCurrentSlide] = useState(0); // 0-indexed (0..11)
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  const totalSlides = SLIDES_META.length;

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'o' || e.key === 'O') {
        e.preventDefault();
        setShowOverview((v) => !v);
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setShowNotes((v) => !v);
      } else if (e.key === 'Escape') {
        setShowOverview(false);
        setShowNotes(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, toggleFullscreen]);

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide1Opening onStart={goNext} />;
      case 1:
        return <Slide2Problem />;
      case 2:
        return <Slide3DualMode />;
      case 3:
        return <Slide4FiveHazards />;
      case 4:
        return <Slide5Architecture />;
      case 5:
        return <Slide6CivilianMode />;
      case 6:
        return <Slide7ScientificMode />;
      case 7:
        return <Slide8Calculators />;
      case 8:
        return <Slide9DetectVsForecast />;
      case 9:
        return <Slide10Validation />;
      case 10:
        return <Slide11LimitationsFuture />;
      case 11:
        return <Slide12Conclusion />;
      default:
        return null;
    }
  };

  const meta = SLIDES_META[currentSlide];
  const progressPct = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div className="relative w-screen h-screen bg-[#030712] bg-topo-grid text-white flex flex-col overflow-hidden select-none">
      {/* Top HUD Bar */}
      <header className="h-12 px-6 border-b border-cyan-500/15 bg-slate-950/75 backdrop-blur-md flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400" />
            <span className="font-tech text-xs font-bold tracking-[0.2em] text-white">HORIZON</span>
          </div>
          <span className="text-slate-600">|</span>
          <span className="font-tech text-[11px] text-cyan-400">{meta.act}</span>
          <span className="hidden md:inline text-xs text-slate-400">— {meta.shortTitle}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowNotes((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
              showNotes
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white'
            }`}
            title="Presenter Notes (N)"
          >
            <StickyNote className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes</span>
          </button>

          <button
            onClick={() => setShowOverview((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
              showOverview
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white'
            }`}
            title="Slide Overview (O)"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Overview</span>
          </button>

          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
            title="Toggle Fullscreen (F)"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>
        </div>
      </header>

      {/* Main Slide Stage */}
      <main className="flex-1 relative min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="w-full h-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>

        {/* Presenter Notes Drawer */}
        <AnimatePresence>
          {showNotes && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              className="absolute bottom-4 right-6 w-[440px] max-w-[90vw] glass-panel rounded-2xl p-4 z-30 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2 mb-2">
                <span className="font-tech text-[11px] text-cyan-300">
                  PRESENTER NOTES · SLIDE {String(currentSlide + 1).padStart(2, '0')}
                </span>
                <button
                  onClick={() => setShowNotes(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">{meta.presenterNotes}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation & Progress Bar */}
      <footer className="h-13 px-6 border-t border-cyan-500/15 bg-slate-950/85 backdrop-blur-md flex items-center justify-between shrink-0 z-20 relative">
        {/* Progress Line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={goPrev}
            disabled={currentSlide === 0}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-slate-700 text-slate-200 hover:border-cyan-400 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            onClick={goNext}
            disabled={currentSlide === totalSlides - 1}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-cyan-500/20 border border-cyan-400/50 text-cyan-100 hover:bg-cyan-500/30 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Slide Dots */}
        <div className="hidden md:flex items-center gap-1.5">
          {SLIDES_META.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              title={`${idx + 1}. ${s.shortTitle}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === currentSlide
                  ? 'w-7 bg-cyan-400'
                  : idx < currentSlide
                  ? 'w-2 bg-emerald-400/60 hover:bg-emerald-400'
                  : 'w-2 bg-slate-700 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3 font-tech text-xs">
          <span className="text-slate-400 hidden sm:inline">← / → Keys · F Fullscreen</span>
          <span className="px-2.5 py-1 rounded bg-slate-900 border border-cyan-500/25 text-cyan-300">
            {String(currentSlide + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </div>
      </footer>

      {/* Slide Overview Modal */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-lg z-50 flex flex-col p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="font-tech text-xs text-cyan-400">PRESENTATION OVERVIEW</span>
                <h2 className="font-display text-2xl font-bold text-white">All 12 Slides</h2>
              </div>
              <button
                onClick={() => setShowOverview(false)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-4 gap-4 overflow-y-auto flex-1">
              {SLIDES_META.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setCurrentSlide(idx);
                    setShowOverview(false);
                  }}
                  className={`text-left glass-panel rounded-xl p-4 flex flex-col justify-between transition-all cursor-pointer hover:border-cyan-400 ${
                    idx === currentSlide ? 'ring-2 ring-cyan-400' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-tech text-xs text-cyan-400">
                      SLIDE {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] text-slate-400">{s.act}</span>
                  </div>
                  <div className="font-display text-sm font-bold text-white">{s.shortTitle}</div>
                  <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">{s.title}</div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
