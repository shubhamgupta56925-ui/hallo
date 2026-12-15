import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import { LotusDivider } from './LotusDivider';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

interface FlipUnitProps {
  value: string;
  label: string;
}

const FlipUnit: React.FC<FlipUnitProps> = ({ value, label }) => {
  const prevValueRef = useRef(value);
  const [prevValue, setPrevValue] = useState(value);
  const [flipKey, setFlipKey] = useState(0);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setPrevValue(prevValueRef.current);
      prevValueRef.current = value;
      setFlipKey((k) => k + 1);
    }
  }, [value]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-24 w-20 rounded-2xl border border-[#D4AF37]/55 bg-[#0A1328] p-1 shadow-[0_14px_30px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(244,220,150,0.3)] sm:h-28 sm:w-26 [perspective:420px]">
        {/* Static top half showing current value */}
        <div className="relative h-1/2 w-full overflow-hidden rounded-t-xl bg-gradient-to-b from-[#16274D] to-[#0E1B37]">
          <span className="font-latin tabular-nums absolute inset-x-0 bottom-0 translate-y-1/2 text-center text-4xl font-semibold tracking-tight text-[#F7F1E3] sm:text-5xl">
            {value}
          </span>
        </div>

        {/* Static bottom half showing current value */}
        <div className="relative h-1/2 w-full overflow-hidden rounded-b-xl border-t border-[#040814] bg-gradient-to-b from-[#0C1730] to-[#132245]">
          <span className="font-latin tabular-nums absolute inset-x-0 top-0 -translate-y-1/2 text-center text-4xl font-semibold tracking-tight text-[#E8CF88] sm:text-5xl">
            {value}
          </span>
        </div>

        {/* Animated mechanical split-flap leaves when digit ticks */}
        {flipKey > 0 && (
          <React.Fragment key={flipKey}>
            <div
              aria-hidden="true"
              className="flip-top-leaf pointer-events-none absolute inset-x-1 top-1 h-[calc(50%-4px)] overflow-hidden rounded-t-xl bg-gradient-to-b from-[#16274D] to-[#0E1B37] [backface-visibility:hidden]"
            >
              <span className="font-latin tabular-nums absolute inset-x-0 bottom-0 translate-y-1/2 text-center text-4xl font-semibold tracking-tight text-[#F7F1E3] sm:text-5xl">
                {prevValue}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="flip-bottom-leaf pointer-events-none absolute inset-x-1 bottom-1 h-[calc(50%-4px)] overflow-hidden rounded-b-xl border-t border-[#040814] bg-gradient-to-b from-[#0C1730] to-[#132245] [backface-visibility:hidden]"
            >
              <span className="font-latin tabular-nums absolute inset-x-0 top-0 -translate-y-1/2 text-center text-4xl font-semibold tracking-tight text-[#E8CF88] sm:text-5xl">
                {value}
              </span>
            </div>
          </React.Fragment>
        )}

        {/* Center mechanical hinge line & antique brass rivets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 top-1/2 z-10 h-[2px] -translate-y-1/2 bg-[#040814]/90"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1.5 z-20 h-2.5 w-1.5 -translate-y-1/2 rounded-sm bg-[#D4AF37]/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-1.5 z-20 h-2.5 w-1.5 -translate-y-1/2 rounded-sm bg-[#D4AF37]/80"
        />
      </div>

      <span className="mt-3 text-xs font-medium tracking-wide text-[#E2C16B] sm:text-sm">
        {label}
      </span>
    </div>
  );
};

export const FlipCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(WEDDING_INFO.targetDateIso)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(WEDDING_INFO.targetDateIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number, minLen = 2) => String(n).padStart(minLen, '0');

  return (
    <section
      id="countdown"
      className="relative overflow-hidden border-b border-[#D4AF37]/20 bg-[#0A1328] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Animated Royal Wedding Date Showcase */}
        <div className="relative mx-auto max-w-2xl text-center">
          {/* Slowly rotating sacred mandala halo behind wedding date */}
          <svg
            viewBox="0 0 260 260"
            aria-hidden="true"
            className="animate-mandala-slow pointer-events-none absolute top-1/2 left-1/2 -z-0 h-56 w-56 -translate-x-1/2 -translate-y-1/2 text-[#D4AF37]/15 sm:h-68 sm:w-68"
          >
            <circle cx="130" cy="130" r="118" fill="none" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 6" />
            <circle cx="130" cy="130" r="96" fill="none" stroke="currentColor" strokeWidth="0.7" />
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse
                key={i}
                cx="130"
                cy="34"
                rx="10"
                ry="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
                transform={`rotate(${i * 30} 130 130)`}
              />
            ))}
          </svg>

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#E2C16B] sm:text-sm"
            >
              <Calendar className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>शुभ विवाह तिथि एवं मुहूर्त</span>
            </motion.div>

            {/* Animated Royal Three-Part Date Lockup: रविवार | १४ | फ़रवरी २०२७ */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-6 inline-flex flex-col items-center rounded-3xl border border-[#D4AF37]/45 bg-[#0D1A36]/90 px-6 py-6 shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_40px_rgba(212,175,55,0.12)] backdrop-blur-sm sm:px-10 sm:py-7"
            >
              <div className="flex items-center justify-center gap-4 sm:gap-7">
                {/* Day of week */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: 0.15 }}
                  className="border-y border-[#D4AF37]/40 px-3 py-1.5 sm:px-5"
                >
                  <span className="font-royal text-base tracking-wide text-[#F7F1E3] sm:text-xl">
                    रविवार
                  </span>
                </motion.div>

                {/* Animated Hero Date Number with Gentle Breathing & Shimmer */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex flex-col items-center px-1"
                >
                  <span className="font-royal text-gold-shimmer text-5xl leading-none font-bold sm:text-6xl">
                    १४
                  </span>
                  <span className="mt-1 text-xs font-medium tracking-[0.2em] text-[#E8C97A] sm:text-sm">
                    फ़रवरी
                  </span>
                </motion.div>

                {/* Year */}
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: 0.15 }}
                  className="border-y border-[#D4AF37]/40 px-3 py-1.5 sm:px-5"
                >
                  <span className="font-royal text-base tracking-wide text-[#F7F1E3] sm:text-xl">
                    २०२७
                  </span>
                </motion.div>
              </div>

              {/* Animated shimmering gold divider bar */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 h-px w-full max-w-xs origin-center bg-gradient-to-r from-transparent via-[#E8C97A] to-transparent"
              />

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#D9CFB8] sm:text-sm"
              >
                <span>{WEDDING_INFO.tithi}</span>
                <span aria-hidden="true" className="text-[#D4AF37]">
                  ·
                </span>
                <span className="font-medium text-[#F3DF9E]">
                  {WEDDING_INFO.muhurat}
                </span>
              </motion.div>
            </motion.div>

            <LotusDivider className="mt-7" />
          </div>
        </div>

        {/* Mechanical Gold-Trimmed Flip Clock */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-6">
          <FlipUnit value={pad(timeLeft.days, 2)} label="दिन" />
          <FlipUnit value={pad(timeLeft.hours)} label="घंटे" />
          <FlipUnit value={pad(timeLeft.minutes)} label="मिनट" />
          <FlipUnit value={pad(timeLeft.seconds)} label="सेकंड" />
        </div>

        {/* Poetic Romantic Hindi Quote */}
        <blockquote className="mx-auto mt-10 max-w-2xl text-center">
          <p className="font-royal text-lg leading-relaxed text-[#F7F1E3]/92 italic sm:text-xl">
            “दो आत्माओं का पावन मिलन, सात जन्मों का अटूट बंधन — आपके स्नेह और आशीर्वाद से ही यह मंगल उत्सव पूर्ण होगा।”
          </p>
        </blockquote>
      </div>
    </section>
  );
};
