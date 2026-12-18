import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Mail,
  Music,
  Plus,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';

/* ============================================================================
 * 1. 3D TILT — Pointer-tracked perspective tilt with pearl-gold highlight
 * ========================================================================== */
interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  maxTilt = 6,
  glowColor = 'rgba(197, 162, 74, 0.22)',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springX = useSpring(rotateX, { stiffness: 260, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 260, damping: 22 });
  const springGlareOpacity = useSpring(glareOpacity, { stiffness: 220, damping: 24 });

  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, ${glowColor}, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 2 * maxTilt);
    rotateY.set((px - 0.5) * 2 * maxTilt);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full transition-shadow duration-300 ${className}`}
      >
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg, opacity: springGlareOpacity }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        />
        {children}
      </motion.div>
    </div>
  );
};

/* ============================================================================
 * 2. NUMBER POP-IN — Spring-blur vertical rolling digit display
 * ========================================================================== */
interface NumberPopInProps {
  value: number | string;
  className?: string;
}

export const NumberPopIn: React.FC<NumberPopInProps> = ({ value, className = '' }) => {
  const str = String(value);
  return (
    <span className={`inline-flex overflow-hidden tabular-nums ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={str}
          initial={{ y: 14, opacity: 0, scale: 0.88, filter: 'blur(3px)' }}
          animate={{ y: 0, opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ y: -14, opacity: 0, scale: 0.88, filter: 'blur(3px)' }}
          transition={{ type: 'spring', stiffness: 440, damping: 28, mass: 0.7 }}
          className="inline-block"
        >
          {str}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/* ============================================================================
 * 3. TEXT STATE SWAPS — Smooth blur + vertical swap between text states
 * ========================================================================== */
interface TextStateSwapProps {
  stateKey: string;
  text: React.ReactNode;
  className?: string;
}

export const TextStateSwap: React.FC<TextStateSwapProps> = ({
  stateKey,
  text,
  className = '',
}) => (
  <AnimatePresence mode="wait" initial={false}>
    <motion.span
      key={stateKey}
      initial={{ opacity: 0, y: 7, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -7, filter: 'blur(4px)' }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-block ${className}`}
    >
      {text}
    </motion.span>
  </AnimatePresence>
);

/* ============================================================================
 * 4. CONFETTI BURST — Silver Palace Cobalt, Antique Gold & Ivory celebration
 * ========================================================================== */
export function triggerCelebrationConfetti(mode: 'seal' | 'rsvp' | 'cheer' = 'seal') {
  const colors = ['#1e336b', '#c5a24a', '#d8c06e', '#6f7f9f', '#ffffff'];
  try {
    if (mode === 'seal') {
      confetti({
        particleCount: 70,
        spread: 85,
        startVelocity: 36,
        origin: { y: 0.54 },
        colors,
      });
      setTimeout(() => {
        confetti({
          particleCount: 36,
          angle: 60,
          spread: 58,
          origin: { x: 0.14, y: 0.65 },
          colors,
        });
        confetti({
          particleCount: 36,
          angle: 120,
          spread: 58,
          origin: { x: 0.86, y: 0.65 },
          colors,
        });
      }, 180);
      return;
    }

    if (mode === 'rsvp') {
      confetti({
        particleCount: 85,
        spread: 95,
        startVelocity: 40,
        origin: { y: 0.66 },
        colors,
      });
      return;
    }

    confetti({
      particleCount: 40,
      spread: 65,
      startVelocity: 28,
      origin: { y: 0.72 },
      colors,
    });
  } catch {
    // No-op in headless/non-canvas fallback environments
  }
}

/* ============================================================================
 * 6. ICON SWAP — Rotating spring + blur swap between icon states
 * ========================================================================== */
interface IconSwapProps {
  activeKey: string;
  icon: React.ReactNode;
  className?: string;
}

export const IconSwap: React.FC<IconSwapProps> = ({ activeKey, icon, className = '' }) => (
  <span className={`relative inline-flex items-center justify-center ${className}`}>
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={activeKey}
        initial={{ opacity: 0, scale: 0.55, rotate: -45, filter: 'blur(3px)' }}
        animate={{ opacity: 1, scale: 1, rotate: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.55, rotate: 45, filter: 'blur(3px)' }}
        transition={{ type: 'spring', stiffness: 460, damping: 24 }}
        className="inline-flex items-center justify-center"
      >
        {icon}
      </motion.span>
    </AnimatePresence>
  </span>
);

/* ============================================================================
 * 7. SUCCESS CHECK — Animated SVG check inside halo ring (Light Paper)
 * ========================================================================== */
interface SuccessCheckProps {
  size?: number;
  className?: string;
}

export const SuccessCheck: React.FC<SuccessCheckProps> = ({ size = 20, className = '' }) => (
  <motion.span
    initial={{ scale: 0.6, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
    className={`relative inline-flex items-center justify-center rounded-full bg-emerald-600/15 text-emerald-700 ring-1 ring-emerald-600/40 ${className}`}
    style={{ width: size + 10, height: size + 10 }}
  >
    <motion.span
      initial={{ scale: 0.8, opacity: 0.7 }}
      animate={{ scale: 1.55, opacity: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="pointer-events-none absolute inset-0 rounded-full border border-emerald-600/50"
    />
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path
        d="M5 13l4 4L19 7"
        strokeDasharray={28}
        initial={{ strokeDashoffset: 28 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 0.36, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  </motion.span>
);

/* ============================================================================
 * 8. AVATAR GROUP HOVER — Overlapping circles fanning out with floating tooltip
 * ========================================================================== */
export interface AvatarCircleItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  color: string;
}

interface AvatarGroupHoverProps {
  items: AvatarCircleItem[];
  onSelect?: (id: string) => void;
}

export const AvatarGroupHover: React.FC<AvatarGroupHoverProps> = ({ items, onSelect }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex items-center">
        {items.map((item, idx) => {
          const isHovered = hoveredId === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId(null)}
              onClick={() => onSelect?.(item.id)}
              animate={{
                marginLeft: idx === 0 ? 0 : hoveredId ? -2 : -9,
                y: isHovered ? -6 : 0,
                scale: isHovered ? 1.12 : 1,
                zIndex: isHovered ? 30 : items.length - idx,
              }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className={`relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${item.color} text-[10px] font-bold tracking-wider text-white ring-2 ring-[#f4f4f6] shadow-sm focus:outline-none`}
              aria-label={`${item.name} — ${item.role}`}
            >
              {item.initials}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: -4, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 440, damping: 26 }}
                    className="pointer-events-none absolute -top-13 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-xl border border-[#181b22]/15 bg-[#f7f7f9]/95 px-2.5 py-1 text-left shadow-xl backdrop-blur-md"
                  >
                    <p className="text-[11px] font-semibold text-[#181b22]">{item.name}</p>
                    <p className="text-[10px] text-[#9b7b2f]">{item.role}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * 10. ERROR STATE SHAKE — Spring shake wrapper on validation error
 * ========================================================================== */
interface ShakeWrapperProps {
  shakeKey: number;
  hasError?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const ShakeWrapper: React.FC<ShakeWrapperProps> = ({
  shakeKey,
  hasError = false,
  children,
  className = '',
}) => (
  <motion.div
    key={shakeKey}
    animate={
      shakeKey > 0 && hasError ? { x: [0, -10, 10, -7, 7, -3, 3, 0] } : { x: 0 }
    }
    transition={{ duration: 0.42, ease: 'easeInOut' }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ============================================================================
 * 11. INPUT CLEAR WITH DISSOLVE — Ghost text floats & blurs away on clear
 * ========================================================================== */
interface DissolveClearInputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  id?: string;
  hasError?: boolean;
  maxLength?: number;
}

export const DissolveClearInput: React.FC<DissolveClearInputProps> = ({
  value,
  onChange,
  placeholder,
  multiline = false,
  rows = 3,
  id,
  hasError = false,
  maxLength,
}) => {
  const [ghostText, setGhostText] = useState<string | null>(null);
  const [ghostKey, setGhostKey] = useState(0);

  const handleClear = () => {
    if (!value) return;
    setGhostText(value);
    setGhostKey((k) => k + 1);
    onChange('');
    setTimeout(() => setGhostText(null), 460);
  };

  const baseClass = `w-full rounded-xl border bg-white/85 px-3.5 py-2.5 pr-9 text-sm text-[#181b22] placeholder:text-[#7e8594] transition-colors focus:outline-none ${
    hasError
      ? 'border-rose-500 ring-1 ring-rose-400/40'
      : 'border-[#181b22]/15 focus:border-[#1e336b]/60 focus:bg-white'
  }`;

  return (
    <div className="relative overflow-hidden rounded-xl">
      {multiline ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${baseClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={baseClass}
        />
      )}

      {/* Dissolving ghost layer */}
      <AnimatePresence>
        {ghostText && (
          <motion.div
            key={ghostKey}
            initial={{ opacity: 0.85, y: 0, scale: 1, filter: 'blur(0px)' }}
            animate={{ opacity: 0, y: -12, scale: 1.03, filter: 'blur(8px)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 px-3.5 py-2.5 pr-9 text-sm text-[#4a505e]"
          >
            {ghostText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clear button */}
      <AnimatePresence>
        {value.length > 0 && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleClear}
            aria-label="Xóa nội dung"
            className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#181b22]/10 text-[#4a505e] hover:bg-[#181b22]/20 hover:text-[#181b22]"
          >
            <X className="h-3 w-3" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ============================================================================
 * 12. SKELETON LOADER AND REVEAL — Organic shimmer skeleton before image reveal
 * ========================================================================== */
interface SkeletonImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
}

export const SkeletonImage: React.FC<SkeletonImageProps> = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-[#dfe1e7] ${wrapperClassName}`}>
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-10 overflow-hidden bg-[#e5e7ec]"
          >
            <div className="organic-shimmer-lobe-a absolute -inset-8" />
            <div className="organic-shimmer-lobe-b absolute -inset-8" />
          </motion.div>
        )}
      </AnimatePresence>
      <motion.img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 1.03 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      />
    </div>
  );
};

/* ============================================================================
 * 13. TEXT REVEAL — Masked word-by-word rising reveal
 * ========================================================================== */
interface TextRevealProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
}) => {
  const words = useMemo(() => text.split(' '), [text]);
  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom pb-0.5">
          <motion.span
            initial={{ y: '105%', opacity: 0, filter: 'blur(3px)' }}
            whileInView={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.5,
              delay: delay + idx * 0.032,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`inline-block ${wordClassName}`}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

/* ============================================================================
 * 14. SHIMMER TEXT — Ink-to-Cobalt-to-Antique-Gold metallic text shimmer
 * ========================================================================== */
interface ShimmerTextProps {
  children: React.ReactNode;
  className?: string;
}

export const ShimmerText: React.FC<ShimmerTextProps> = ({ children, className = '' }) => (
  <span className={`shimmer-text-metallic ${className}`}>{children}</span>
);

/* ============================================================================
 * 15. ORGANIC SHIMMER — Multi-lobe drifting pearl & gold aura sheen overlay
 * ========================================================================== */
export const OrganicShimmer: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
  >
    <div className="organic-shimmer-lobe-a absolute -inset-1/4" />
    <div className="organic-shimmer-lobe-b absolute -inset-1/4" />
  </div>
);

/* ============================================================================
 * 16. DROPDOWN MENU MORPH — Custom spring-morphing select menu (Light Ivory)
 * ========================================================================== */
export interface MorphOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

interface MorphDropdownProps<T extends string> {
  options: MorphOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
}

export function MorphDropdown<T extends string>({
  options,
  value,
  onChange,
  label,
}: MorphDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pillId = useId();
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {label && (
        <span className="mb-1.5 block text-xs font-medium text-[#4a505e]">{label}</span>
      )}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileTap={{ scale: 0.985 }}
        aria-expanded={open}
        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
          open
            ? 'border-[#1e336b]/55 bg-white text-[#181b22] shadow-[0_6px_20px_rgba(30,51,107,0.12)]'
            : 'border-[#181b22]/15 bg-white/85 text-[#181b22] hover:border-[#181b22]/35'
        }`}
      >
        <div className="min-w-0 flex-1 truncate">
          <span className="font-medium">{current.label}</span>
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          className="ml-2 shrink-0 text-[#1e336b]"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scaleY: 0.84, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 6, scaleY: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8, scaleY: 0.84, filter: 'blur(4px)' }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            style={{ transformOrigin: 'top center' }}
            className="absolute left-0 right-0 z-40 overflow-hidden rounded-xl border border-[#181b22]/15 bg-[#f7f7fa]/98 p-1.5 shadow-2xl backdrop-blur-xl"
          >
            {options.map((opt) => {
              const selected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className="relative flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:text-[#181b22]"
                >
                  {selected && (
                    <motion.span
                      layoutId={`morph-dropdown-${pillId}`}
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#1e336b]/12 to-[#c5a24a]/16 ring-1 ring-[#1e336b]/25"
                    />
                  )}
                  <span className="relative z-10 flex flex-col">
                    <span className={selected ? 'font-semibold text-[#181b22]' : 'text-[#393f4d]'}>
                      {opt.label}
                    </span>
                    {opt.hint && <span className="text-[11px] text-[#666d7d]">{opt.hint}</span>}
                  </span>
                  {selected && <Check className="relative z-10 h-4 w-4 text-[#1e336b]" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================================
 * 17. TOAST OPEN/CLOSE — Light gallery paper floating toast notifications
 * ========================================================================== */
interface ToastItem {
  id: number;
  title: string;
  description?: string;
  tone?: 'gold' | 'success' | 'info';
}

interface ToastContextValue {
  pushToast: (title: string, description?: string, tone?: ToastItem['tone']) => void;
}

const ToastContext = createContext<ToastContextValue>({
  pushToast: () => undefined,
});

export const useToast = () => useContext(ToastContext);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counterRef = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, description?: string, tone: ToastItem['tone'] = 'gold') => {
      const id = ++counterRef.current;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, tone }]);
      setTimeout(() => dismiss(id), 3600);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 top-16 z-[70] flex w-[min(340px,calc(100vw-2rem))] flex-col gap-2.5"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 48, scale: 0.9, filter: 'blur(4px)' }}
              animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: 64, scale: 0.9, filter: 'blur(4px)' }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className="pointer-events-auto relative overflow-hidden rounded-2xl border border-[#181b22]/15 bg-[#f7f7f9]/95 p-3.5 shadow-[0_14px_35px_rgba(24,27,34,0.16)] backdrop-blur-xl"
            >
              <div className="flex items-start gap-3">
                {t.tone === 'success' ? (
                  <SuccessCheck size={15} />
                ) : (
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#c5a24a]/18 text-[#9a7828]">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#181b22]">{t.title}</p>
                  {t.description && (
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#4a505e]">
                      {t.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  aria-label="Đóng thông báo"
                  className="text-[#727989] hover:text-[#181b22]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 3.5, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1e336b] via-[#c5a24a] to-[#8d97ab]"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

/* ============================================================================
 * 18. LIKE BUTTON — Tactile heart bounce, shockwave ring, burst sparks & pop counter
 * ========================================================================== */
interface TactileLikeButtonProps {
  count: number;
  liked: boolean;
  onToggle: () => void;
  label?: string;
}

export const TactileLikeButton: React.FC<TactileLikeButtonProps> = ({
  count,
  liked,
  onToggle,
  label,
}) => {
  const [burstKey, setBurstKey] = useState(0);

  const handleClick = () => {
    if (!liked) setBurstKey((k) => k + 1);
    onToggle();
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileTap={{ scale: 0.9 }}
      className={`relative inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
        liked
          ? 'border-rose-500/45 bg-rose-500/12 text-rose-700'
          : 'border-[#181b22]/15 bg-white/75 text-[#4a505e] hover:border-rose-400/50 hover:text-[#181b22]'
      }`}
    >
      {burstKey > 0 && (
        <span key={burstKey} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
          <motion.span
            initial={{ scale: 0.4, opacity: 0.85 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-rose-500"
          />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <motion.span
              key={deg}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{
                x: Math.cos((deg * Math.PI) / 180) * 16,
                y: Math.sin((deg * Math.PI) / 180) * 16,
                scale: 0,
                opacity: 0,
              }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="absolute h-1.5 w-1.5 rounded-full bg-rose-500"
            />
          ))}
        </span>
      )}

      <IconSwap
        activeKey={liked ? 'liked' : 'unliked'}
        icon={
          <Heart
            className={`h-3.5 w-3.5 ${
              liked ? 'fill-rose-500 text-rose-500' : 'text-[#5b6270]'
            }`}
          />
        }
      />
      {label && <span>{label}</span>}
      <NumberPopIn value={count} className="font-mono text-[11px]" />
    </motion.button>
  );
};

/* ============================================================================
 * 19. LEARN MORE HOVER — Sliding arrow duplicate + expanding sheen (Ink/Cobalt)
 * ========================================================================== */
interface LearnMoreButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'gold' | 'silver';
  className?: string;
}

export const LearnMoreButton: React.FC<LearnMoreButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'gold',
  className = '',
}) => {
  const palette =
    variant === 'gold'
      ? 'border-[#1e336b]/85 bg-gradient-to-r from-[#181b22] via-[#1e336b] to-[#181b22] text-[#f8f6f0] hover:shadow-[0_10px_28px_rgba(30,51,107,0.28)]'
      : 'border-[#181b22]/25 bg-white/80 text-[#181b22] hover:border-[#1e336b]/55 hover:bg-white';

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2.5">
      <span className="transition-all duration-300 group-hover:tracking-[0.02em]">{children}</span>
      <span
        className={`relative inline-flex h-5 w-5 items-center justify-center overflow-hidden rounded-full ${
          variant === 'gold' ? 'bg-white/15' : 'bg-[#181b22]/10'
        }`}
      >
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-5" />
        <ArrowRight className="absolute -translate-x-5 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0" />
      </span>
    </span>
  );

  const sharedClass = `group relative inline-flex items-center justify-center overflow-hidden rounded-full border px-5 py-2.5 text-sm font-medium backdrop-blur-md transition-all duration-300 ${palette} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={sharedClass}>
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClass}>
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      {content}
    </button>
  );
};

/* ============================================================================
 * 20. CHECKBOX CHECK — Spring box pop, fill bloom & SVG tick draw (Light Paper)
 * ========================================================================== */
interface CraftCheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: string;
}

export const CraftCheckbox: React.FC<CraftCheckboxProps> = ({ checked, onChange, label }) => (
  <motion.button
    type="button"
    role="checkbox"
    aria-checked={checked}
    onClick={onChange}
    whileTap={{ scale: 0.97 }}
    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
      checked
        ? 'border-[#1e336b]/45 bg-[#1e336b]/8 text-[#181b22] shadow-sm'
        : 'border-[#181b22]/12 bg-white/70 text-[#4a505e] hover:border-[#181b22]/30'
    }`}
  >
    <motion.span
      animate={{ scale: checked ? [1, 1.2, 1] : 1 }}
      transition={{ duration: 0.28 }}
      className={`relative flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
        checked
          ? 'border-[#1e336b] bg-[#1e336b] text-white'
          : 'border-[#181b22]/35 bg-white'
      }`}
    >
      <AnimatePresence>
        {checked && (
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M5 13l4 4L19 7"
              strokeDasharray={28}
              initial={{ strokeDashoffset: 28 }}
              animate={{ strokeDashoffset: 0 }}
              exit={{ strokeDashoffset: 28 }}
              transition={{ duration: 0.22 }}
            />
          </svg>
        )}
      </AnimatePresence>
    </motion.span>
    <span className="leading-snug">{label}</span>
  </motion.button>
);

/* ============================================================================
 * 5. GOOEY PLUS REVEAL — SVG feGaussianBlur + feColorMatrix floating quick menu
 * ========================================================================== */
interface GooeyQuickMenuProps {
  bgmPlaying: boolean;
  isOpened: boolean;
  onToggleBgm: () => void;
  onReplayEnvelope: () => void;
  onOpenInviteModal: () => void;
}

export const GooeyQuickMenu: React.FC<GooeyQuickMenuProps> = ({
  bgmPlaying,
  isOpened,
  onToggleBgm,
  onReplayEnvelope,
  onOpenInviteModal,
}) => {
  const [open, setOpen] = useState(false);
  const { pushToast } = useToast();

  const actions = [
    {
      id: 'confetti',
      title: 'Bắn pháo hoa chúc mừng',
      icon: <Sparkles className="h-4 w-4" />,
      onClick: () => {
        triggerCelebrationConfetti('cheer');
        pushToast('Chúc mừng sinh nhật Vinh!', '19/12/2026 tại nhà — hẹn gặp mọi người nha!');
      },
    },
    {
      id: 'bgm',
      title: bgmPlaying ? 'Tạm dừng nhạc Silver Palace' : 'Bật nhạc nền Silver Palace',
      icon: <Music className="h-4 w-4" />,
      onClick: () => {
        onToggleBgm();
      },
    },
    {
      id: 'invite',
      title: 'Tạo link mời riêng',
      icon: <Share2 className="h-4 w-4" />,
      onClick: () => {
        setOpen(false);
        onOpenInviteModal();
      },
    },
    {
      id: 'envelope',
      title: isOpened ? 'Gấp lại phong bì' : 'Mở thư mời',
      icon: <Mail className="h-4 w-4" />,
      onClick: () => {
        setOpen(false);
        onReplayEnvelope();
      },
    },
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end sm:bottom-5 sm:right-5">
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="silver-palace-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <AnimatePresence>
        {open && (
          <div className="pointer-events-none absolute bottom-[68px] right-14 flex flex-col items-end gap-3.5">
            {actions.map((act, idx) => (
              <motion.span
                key={act.id}
                initial={{ opacity: 0, x: 14, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 14, scale: 0.9 }}
                transition={{ delay: idx * 0.035, duration: 0.22 }}
                className="whitespace-nowrap rounded-full border border-[#181b22]/15 bg-[#f7f7fa]/95 px-3 py-1 text-xs font-medium text-[#181b22] shadow-lg backdrop-blur-md"
              >
                {act.title}
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div
        style={{ filter: 'url(#silver-palace-goo)' }}
        className="flex flex-col items-center gap-3 p-2"
      >
        <AnimatePresence>
          {open &&
            actions.map((act, idx) => (
              <motion.button
                key={act.id}
                type="button"
                aria-label={act.title}
                onClick={act.onClick}
                initial={{ y: 42, scale: 0.35, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ y: 36, scale: 0.3, opacity: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 22,
                  delay: (actions.length - 1 - idx) * 0.035,
                }}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c5a24a]/60 bg-[#1e336b] text-[#f5ecd3] shadow-lg"
              >
                {act.icon}
              </motion.button>
            ))}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Đóng menu nhanh' : 'Mở menu thao tác nhanh'}
          whileTap={{ scale: 0.9 }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c5a24a]/65 bg-gradient-to-br from-[#181b22] to-[#1e336b] text-[#f5ecd3] shadow-[0_8px_24px_rgba(24,27,34,0.28)]"
        >
          <IconSwap
            activeKey={open ? 'close' : 'plus'}
            icon={open ? <X className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
          />
        </motion.button>
      </div>
    </div>
  );
};
