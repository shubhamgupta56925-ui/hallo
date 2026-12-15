import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock,
  Crown,
  Flame,
  Flower2,
  MapPin,
  Music,
  Shirt,
  Sparkles,
  Sun,
} from 'lucide-react';
import { EVENT_SCHEDULE, WeddingEvent } from '../data/weddingData';
import { LotusDivider } from './LotusDivider';

const DressIcon: React.FC<{ type: WeddingEvent['dressIcon'] }> = ({ type }) => {
  const cls = 'h-4 w-4 shrink-0 text-[#E2C16B]';
  switch (type) {
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'flower':
      return <Flower2 className={cls} aria-hidden="true" />;
    case 'music':
      return <Music className={cls} aria-hidden="true" />;
    case 'crown':
      return <Crown className={cls} aria-hidden="true" />;
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    default:
      return <Sparkles className={cls} aria-hidden="true" />;
  }
};

export const EventTimeline: React.FC = () => {
  const [activeDayId, setActiveDayId] = useState<'day1' | 'day2' | 'wedding'>('day1');

  const currentDay =
    EVENT_SCHEDULE.find((d) => d.id === activeDayId) || EVENT_SCHEDULE[0];

  return (
    <section
      id="schedule"
      className="relative border-b border-[#D4AF37]/20 bg-[#0A1328] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-wider text-[#E2C16B] sm:text-sm">
            मांगलिक कार्यक्रम विवरण
          </p>
          <h2 className="font-royal mt-2.5 text-3xl text-[#F7F1E3] sm:text-4xl">
            तीन दिवसीय शाही उत्सव
          </h2>
          <p className="mt-2 text-sm text-[#D9CFB8]">
            प्रत्येक दिन की रस्में, समय, स्थल और परिधान संकेत देखने के लिए दिवस चुनें
          </p>
          <LotusDivider className="mt-5" />
        </div>

        {/* Luxury Gold-Outlined Interactive Pill Tabs */}
        <div
          role="tablist"
          aria-label="विवाह कार्यक्रम के दिन"
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          {EVENT_SCHEDULE.map((day) => {
            const isActive = day.id === activeDayId;
            return (
              <button
                key={day.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveDayId(day.id)}
                className={`min-h-[46px] rounded-full border px-6 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C16B] ${
                  isActive
                    ? 'border-[#F2DA8E] bg-gold-metallic text-[#070E1F] shadow-[0_8px_24px_rgba(212,175,55,0.28)]'
                    : 'border-[#D4AF37]/45 bg-[#070E1F]/70 text-[#F7F1E3] hover:border-[#E2C16B] hover:bg-[#112042]'
                }`}
              >
                {day.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Day Header */}
        <div className="mt-8 text-center">
          <p className="font-royal text-xl text-[#E8C97A] sm:text-2xl">
            {currentDay.dateLabel}
          </p>
          <p className="mt-1 text-xs text-[#D9CFB8]/85 sm:text-sm">
            {currentDay.dayName}
          </p>
        </div>

        {/* Animated Event Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentDay.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {currentDay.events.map((ev, index) => (
              <article
                key={ev.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/28 bg-[#0D1A36] p-6 transition-colors duration-200 hover:border-[#E2C16B]/55"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#E2C16B]">
                    <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {ev.time}
                    </span>
                    <span className="tabular-nums text-[#D9CFB8]/65">
                      ०{index + 1}
                    </span>
                  </div>

                  <h3 className="font-royal mt-3 text-xl leading-snug text-[#F7F1E3]">
                    {ev.ritual}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D9CFB8]/85">
                    {ev.subtitle}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#D4AF37]/18 pt-4 text-xs text-[#D9CFB8]">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span>{ev.hall}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Shirt
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span className="flex items-center gap-1.5">
                      <span>{ev.dressCode}</span>
                      <DressIcon type={ev.dressIcon} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
