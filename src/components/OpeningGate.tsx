import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WEDDING_INFO } from '../data/weddingData';

interface OpeningGateProps {
  onOpened: () => void;
}

const PalaceDoorLattice: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  const isLeft = side === 'left';
  return (
    <svg
      viewBox="0 0 420 900"
      preserveAspectRatio="none"
      className="h-full w-full select-none pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`goldStroke-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F6E2A1" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#D4AF37" stopOpacity="0.88" />
          <stop offset="68%" stopColor="#9A7225" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#EFE0A5" stopOpacity="0.95" />
        </linearGradient>

        <linearGradient id={`goldSoft-${side}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F4DC96" stopOpacity="0.28" />
          <stop offset="50%" stopColor="#C99B3B" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F4DC96" stopOpacity="0.25" />
        </linearGradient>

        {/* Delicate Indian Jaali (Mughal/Rajputana star-diamond lattice) */}
        <pattern
          id={`jaaliPattern-${side}`}
          width="42"
          height="42"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M21 0L42 21L21 42L0 21Z"
            fill="none"
            stroke={`url(#goldStroke-${side})`}
            strokeWidth="0.65"
            strokeOpacity="0.45"
          />
          <circle
            cx="21"
            cy="21"
            r="6.5"
            fill="none"
            stroke={`url(#goldStroke-${side})`}
            strokeWidth="0.6"
            strokeOpacity="0.42"
          />
          <path
            d="M21 11L24 18L31 21L24 24L21 31L18 24L11 21L18 18Z"
            fill="none"
            stroke={`url(#goldStroke-${side})`}
            strokeWidth="0.55"
            strokeOpacity="0.38"
          />
          <circle cx="0" cy="0" r="2.2" fill="#D4AF37" fillOpacity="0.28" />
          <circle cx="42" cy="0" r="2.2" fill="#D4AF37" fillOpacity="0.28" />
          <circle cx="0" cy="42" r="2.2" fill="#D4AF37" fillOpacity="0.28" />
          <circle cx="42" cy="42" r="2.2" fill="#D4AF37" fillOpacity="0.28" />
        </pattern>
      </defs>

      {/* Outer metallic border frame */}
      <rect
        x={isLeft ? 18 : 10}
        y="20"
        width="392"
        height="860"
        fill="none"
        stroke={`url(#goldStroke-${side})`}
        strokeWidth="2.4"
      />
      <rect
        x={isLeft ? 30 : 22}
        y="32"
        width="368"
        height="836"
        fill="none"
        stroke={`url(#goldStroke-${side})`}
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />

      {/* Jaali carved panel inside scalloped palace arch */}
      <path
        d={
          isLeft
            ? 'M 54 195 Q 82 152 126 146 Q 168 100 215 84 Q 262 100 304 146 Q 348 152 374 195 L 374 795 L 54 795 Z'
            : 'M 46 195 Q 72 152 116 146 Q 158 100 205 84 Q 252 100 294 146 Q 338 152 366 195 L 366 795 L 46 795 Z'
        }
        fill={`url(#jaaliPattern-${side})`}
        stroke={`url(#goldStroke-${side})`}
        strokeWidth="2.2"
      />

      {/* Secondary inner recessed arch outline for 3D depth */}
      <path
        d={
          isLeft
            ? 'M 68 206 Q 94 166 134 161 Q 173 118 215 103 Q 257 118 296 161 Q 336 166 360 206 L 360 780 L 68 780 Z'
            : 'M 60 206 Q 84 166 124 161 Q 163 118 205 103 Q 247 118 286 161 Q 326 166 352 206 L 352 780 L 60 780 Z'
        }
        fill={`url(#goldSoft-${side})`}
        stroke={`url(#goldStroke-${side})`}
        strokeWidth="1.15"
        strokeOpacity="0.72"
      />

      {/* Horizontal carved palace bands dividing upper, middle, and lower door reliefs */}
      <line
        x1={isLeft ? 54 : 46}
        y1="330"
        x2={isLeft ? 374 : 366}
        y2="330"
        stroke={`url(#goldStroke-${side})`}
        strokeWidth="1.6"
        strokeOpacity="0.75"
      />
      <line
        x1={isLeft ? 54 : 46}
        y1="590"
        x2={isLeft ? 374 : 366}
        y2="590"
        stroke={`url(#goldStroke-${side})`}
        strokeWidth="1.6"
        strokeOpacity="0.75"
      />

      {/* Ornamental corner rosettes */}
      {[
        [isLeft ? 48 : 40, 52],
        [isLeft ? 380 : 372, 52],
        [isLeft ? 48 : 40, 846],
        [isLeft ? 380 : 372, 846],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle
            cx={cx}
            cy={cy}
            r="10"
            fill="none"
            stroke={`url(#goldStroke-${side})`}
            strokeWidth="1.1"
            strokeOpacity="0.75"
          />
          <circle cx={cx} cy={cy} r="3.2" fill="#E6C672" fillOpacity="0.85" />
        </g>
      ))}

      {/* Inner seam gilded trim */}
      <rect
        x={isLeft ? 410 : 0}
        y="0"
        width="10"
        height="900"
        fill={`url(#goldStroke-${side})`}
        fillOpacity="0.42"
      />
    </svg>
  );
};

export const OpeningGate: React.FC<OpeningGateProps> = ({ onOpened }) => {
  const [phase, setPhase] = useState<'closed' | 'glowing' | 'opening' | 'done'>('closed');

  useEffect(() => {
    if (phase === 'closed' || phase === 'glowing' || phase === 'opening') {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  const handleOpen = () => {
    if (phase !== 'closed') return;
    setPhase('glowing');
    window.setTimeout(() => {
      setPhase('opening');
    }, 340);
    window.setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
      onOpened();
    }, 1520);
  };

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="शाही विवाह निमंत्रण द्वार"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          onClick={handleOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
          tabIndex={0}
          className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden bg-[#050A17] focus:outline-none [perspective:1400px]"
        >
          {/* Warm radiant golden light beam emerging from the center seam */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scaleY: 0.12, scaleX: 0.35 }}
            animate={
              phase === 'glowing'
                ? { opacity: 1, scaleY: 1, scaleX: 1 }
                : phase === 'opening'
                ? { opacity: 0.85, scaleY: 1.05, scaleX: 6.5 }
                : { opacity: 0.14, scaleY: 0.65, scaleX: 0.25 }
            }
            transition={{ duration: phase === 'opening' ? 1.05 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#FBE8A6] to-transparent blur-md"
          />
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={
              phase === 'glowing'
                ? { opacity: 0.95 }
                : phase === 'opening'
                ? { opacity: 0 }
                : { opacity: 0 }
            }
            transition={{ duration: 0.65 }}
            className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFF7D6] to-transparent shadow-[0_0_28px_8px_rgba(244,210,115,0.85)]"
          />

          {/* LEFT VELVET PALACE DOOR */}
          <motion.div
            initial={{ x: '0%', rotateY: 0 }}
            animate={
              phase === 'opening'
                ? { x: '-102%', rotateY: 8 }
                : { x: '0%', rotateY: 0 }
            }
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-1/2 origin-left overflow-hidden bg-velvet-navy shadow-[inset_-18px_0_45px_rgba(0,0,0,0.75)]"
          >
            {/* Subtle parallax depth inner layer */}
            <motion.div
              animate={phase === 'opening' ? { x: '-6%' } : { x: '0%' }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              <PalaceDoorLattice side="left" />
            </motion.div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-[#9E7727]/20 via-[#F4DC96]/80 to-[#9E7727]/20" />
          </motion.div>

          {/* RIGHT VELVET PALACE DOOR */}
          <motion.div
            initial={{ x: '0%', rotateY: 0 }}
            animate={
              phase === 'opening'
                ? { x: '102%', rotateY: -8 }
                : { x: '0%', rotateY: 0 }
            }
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-1/2 origin-right overflow-hidden bg-velvet-navy shadow-[inset_18px_0_45px_rgba(0,0,0,0.75)]"
          >
            <motion.div
              animate={phase === 'opening' ? { x: '6%' } : { x: '0%' }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              <PalaceDoorLattice side="right" />
            </motion.div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-[#9E7727]/20 via-[#F4DC96]/80 to-[#9E7727]/20" />
          </motion.div>

          {/* HEAVY ENGRAVED BRASS CIRCULAR DOOR KNOCKER & SEAL */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={
              phase === 'glowing'
                ? { scale: 1.04, opacity: 1 }
                : phase === 'opening'
                ? { scale: 1.18, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute z-40 flex flex-col items-center px-6 text-center"
          >
            {/* Auspicious header above knocker */}
            <p className="mb-5 text-sm tracking-wide text-[#E8CF88]/95 sm:text-base">
              ॥ श्री गणेशाय नमः ॥
            </p>

            {/* Circular sculpted antique brass medallion & hanging ring */}
            <div className="relative flex flex-col items-center">
              <div
                className="relative flex h-44 w-44 items-center justify-center rounded-full border-2 border-[#E6C672] bg-gradient-to-br from-[#2B200B] via-[#131D38] to-[#081023] p-2 shadow-[0_18px_50px_rgba(0,0,0,0.85),0_0_45px_rgba(212,175,55,0.28),inset_0_2px_14px_rgba(246,226,161,0.35)] sm:h-52 sm:w-52"
              >
                {/* Brushed brass engraved inner rings */}
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#D4AF37]/65 bg-gradient-to-b from-[#172342]/95 to-[#091227]/98 px-4">
                  <span className="font-royal text-3xl tracking-wide text-gold-metallic sm:text-4xl">
                    {WEDDING_INFO.initialsHi}
                  </span>
                  <span className="font-latin mt-0.5 text-sm tracking-[0.25em] text-[#E6CD87]/90">
                    {WEDDING_INFO.initialsEn}
                  </span>
                  <span className="my-2 h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />
                  <span className="text-xs font-medium text-[#F7F1E3]/95 sm:text-sm">
                    {WEDDING_INFO.dateDisplayHi}
                  </span>
                  <span className="mt-0.5 text-[11px] tabular-nums tracking-[0.18em] text-[#D8C79B]/80">
                    {WEDDING_INFO.dateNumeric}
                  </span>
                </div>
              </div>

              {/* Sculpted brass knocker ring hanging below medallion */}
              <div className="-mt-4 h-12 w-12 rounded-full border-[4px] border-[#D4AF37] shadow-[0_8px_20px_rgba(0,0,0,0.75),inset_0_2px_4px_rgba(255,244,200,0.5)]" />
            </div>

            {/* Clear tap-to-open Hindi affordance */}
            <div className="mt-7 flex flex-col items-center gap-1.5">
              <span className="rounded-full border border-[#D4AF37]/55 bg-[#09142B]/90 px-6 py-2.5 text-sm font-medium text-[#F7F1E3] shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-sm">
                शाही निमंत्रण खोलने के लिए स्पर्श करें
              </span>
              <span className="text-xs text-[#D9CFB8]/75">
                आर्यन एवं काव्या का पावन परिणयोत्सव
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
