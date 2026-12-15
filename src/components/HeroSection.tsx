import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WEDDING_ASSETS, WEDDING_INFO } from '../data/weddingData';
import { LotusDivider, SideLotusMotif } from './LotusDivider';

interface HeroSectionProps {
  gateOpened: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ gateOpened }) => {
  const [heroBgFailed, setHeroBgFailed] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#D4AF37]/20 bg-[#070E1F] pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Full-bleed palace twilight ambiance backdrop with measured dark scrim */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {!heroBgFailed && (
          <img
            src={WEDDING_ASSETS.heroBg}
            alt="उदयपुर-जयपुर शैली का प्रकाशित राजमहल आँगन"
            referrerPolicy="no-referrer"
            onError={() => setHeroBgFailed(true)}
            className="h-full w-full object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070E1F]/90 via-[#070E1F]/78 to-[#070E1F]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.14),transparent_58%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Mangal Aashirwad Invocation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: gateOpened ? 1 : 0.85, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-royal text-lg tracking-wide text-[#E8C97A] sm:text-xl">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#D9CFB8]/90 sm:text-sm">
            वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
          </p>
          <p className="mt-3 text-xs text-[#D9CFB8]/80 sm:text-sm">
            परमपिता परमेश्वर की असीम अनुकंपा एवं पूर्वजों के आशीर्वाद से सपरिवार स्नेहभरा आमंत्रण
          </p>
        </motion.div>

        {/* Main 2-column desktop editorial lockup (stacks gracefully on mobile) */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left / Center Calligraphy & Couple Names */}
          <div className="flex flex-col items-center justify-center rounded-3xl border border-[#D4AF37]/25 bg-[#0B152C]/82 px-6 py-10 text-center backdrop-blur-sm sm:px-10 sm:py-12 lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#E2C16B] sm:text-sm">
              शुभ परिणयोत्सव · {WEDDING_INFO.dateDisplayHi}
            </p>

            {/* Animated Stroke-Reveal Calligraphy SVG — Groom & Bride in Hindi & English Serif */}
            <div className="mt-6 flex w-full flex-col items-center">
              {/* Groom Name flanked by lotus line-art dividers */}
              <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                <SideLotusMotif className="hidden w-12 sm:block" />
                <div className="flex flex-col items-center">
                  <svg
                    viewBox="0 0 360 92"
                    className="h-16 w-64 overflow-visible sm:h-20 sm:w-80"
                    role="img"
                    aria-label={`${WEDDING_INFO.groomHi} (${WEDDING_INFO.groomEn})`}
                  >
                    <defs>
                      <linearGradient id="groomGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#F8E7AE" />
                        <stop offset="50%" stopColor="#D9B252" />
                        <stop offset="100%" stopColor="#F5DFA0" />
                      </linearGradient>
                    </defs>
                    <text
                      x="50%"
                      y="64"
                      textAnchor="middle"
                      fill="url(#groomGoldGrad)"
                      stroke="#F4DC96"
                      strokeWidth="1.2"
                      className={`font-royal text-[62px] ${
                        gateOpened ? 'animate-calligraphy' : ''
                      }`}
                    >
                      {WEDDING_INFO.groomHi}
                    </text>
                  </svg>
                  <span className="font-latin -mt-1 text-xl tracking-[0.26em] text-[#F7F1E3]/90 sm:text-2xl">
                    {WEDDING_INFO.groomEn}
                  </span>
                </div>
                <SideLotusMotif flip className="hidden w-12 sm:block" />
              </div>

              {/* Sacred "संग" Lotus Connector */}
              <div className="my-4 flex items-center justify-center gap-4">
                <LotusDivider compact />
                <span className="font-royal text-xl text-[#E2C16B] sm:text-2xl">
                  संग
                </span>
                <LotusDivider compact />
              </div>

              {/* Bride Name flanked by lotus line-art dividers */}
              <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                <SideLotusMotif className="hidden w-12 sm:block" />
                <div className="flex flex-col items-center">
                  <svg
                    viewBox="0 0 360 92"
                    className="h-16 w-64 overflow-visible sm:h-20 sm:w-80"
                    role="img"
                    aria-label={`${WEDDING_INFO.brideHi} (${WEDDING_INFO.brideEn})`}
                  >
                    <defs>
                      <linearGradient id="brideGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#F8E7AE" />
                        <stop offset="50%" stopColor="#D9B252" />
                        <stop offset="100%" stopColor="#F5DFA0" />
                      </linearGradient>
                    </defs>
                    <text
                      x="50%"
                      y="64"
                      textAnchor="middle"
                      fill="url(#brideGoldGrad)"
                      stroke="#F4DC96"
                      strokeWidth="1.2"
                      style={{ animationDelay: '0.45s' }}
                      className={`font-royal text-[62px] ${
                        gateOpened ? 'animate-calligraphy' : ''
                      }`}
                    >
                      {WEDDING_INFO.brideHi}
                    </text>
                  </svg>
                  <span className="font-latin -mt-1 text-xl tracking-[0.26em] text-[#F7F1E3]/90 sm:text-2xl">
                    {WEDDING_INFO.brideEn}
                  </span>
                </div>
                <SideLotusMotif flip className="hidden w-12 sm:block" />
              </div>
            </div>

            <p className="mt-7 max-w-lg text-sm leading-relaxed text-[#D9CFB8] sm:text-base">
              इस मंगल बेला पर आपके स्नेह, उपस्थिति और आशीर्वाद की आकांक्षा के साथ हम आपको इस पावन उत्सव में सपरिवार सादर आमंत्रित करते हैं।
            </p>

            {/* Single Dominant Primary CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#schedule"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gold-metallic px-8 py-3 text-sm font-semibold text-[#070E1F] shadow-[0_10px_28px_rgba(212,175,55,0.28)] transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C16B] active:scale-[0.98]"
              >
                कार्यक्रम देखें
              </a>
              <a
                href="#venue"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#D4AF37]/45 px-7 py-3 text-sm font-medium text-[#F7F1E3] transition-colors duration-200 hover:border-[#E2C16B] hover:bg-[#D4AF37]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C16B]"
              >
                विवाह स्थल देखें
              </a>
            </div>
          </div>

          {/* Right Royal Couple Editorial Portrait in Heritage Arch Frame */}
          <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#0B152C] p-3 lg:col-span-5">
            <div className="relative h-full min-h-[380px] w-full overflow-hidden rounded-[20px] border border-[#D4AF37]/25">
              {!portraitFailed ? (
                <img
                  src={WEDDING_ASSETS.couplePortrait}
                  alt="आर्यन एवं काव्या — शाही राजमहल प्रांगण में"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[380px] w-full flex-col items-center justify-center bg-gradient-to-b from-[#132347] to-[#081024] p-8 text-center">
                  <span className="font-royal text-4xl text-gold-metallic">
                    {WEDDING_INFO.initialsHi}
                  </span>
                  <span className="mt-2 text-sm text-[#D9CFB8]">
                    {WEDDING_INFO.dateDisplayHi}
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070E1F]/90 via-[#070E1F]/40 to-transparent px-5 pt-14 pb-5">
                <p className="font-royal text-lg text-[#F7F1E3]">
                  आर्यन एवं काव्या
                </p>
                <p className="text-xs text-[#E2C16B]/95">
                  जयपुर · {WEDDING_INFO.dateDisplayHi}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Symmetrically Aligned Family Introduction (Parivar Parichay) */}
        <div className="mt-12 rounded-3xl border border-[#D4AF37]/25 bg-[#0C1730]/85 px-6 py-8 sm:px-10 sm:py-10">
          <div className="text-center">
            <h2 className="font-royal text-2xl text-[#F7F1E3] sm:text-3xl">
              परिवार परिचय
            </h2>
            <LotusDivider compact className="mt-3" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[#D4AF37]/20">
            {/* Groom's Family */}
            <div className="flex flex-col items-center px-4 text-center md:px-8">
              <span className="text-xs font-medium tracking-wider text-[#E2C16B]">
                {WEDDING_INFO.groomFamily.heading}
              </span>
              <h3 className="font-royal mt-2 text-2xl text-[#F7F1E3]">
                चिरंजीव {WEDDING_INFO.groomHi}
              </h3>
              <p className="mt-2 text-xs text-[#D9CFB8]/80">
                {WEDDING_INFO.groomFamily.relation}
              </p>
              <p className="mt-1 text-base font-medium text-[#F7F1E3]">
                {WEDDING_INFO.groomFamily.parents}
              </p>
              <p className="mt-2 text-sm text-[#D9CFB8]/85">
                {WEDDING_INFO.groomFamily.grandparents}
              </p>
              <p className="mt-2 text-xs text-[#E2C16B]/90">
                {WEDDING_INFO.groomFamily.city}
              </p>
            </div>

            {/* Bride's Family */}
            <div className="flex flex-col items-center border-t border-[#D4AF37]/20 px-4 pt-8 text-center md:border-t-0 md:px-8 md:pt-0">
              <span className="text-xs font-medium tracking-wider text-[#E2C16B]">
                {WEDDING_INFO.brideFamily.heading}
              </span>
              <h3 className="font-royal mt-2 text-2xl text-[#F7F1E3]">
                आयुष्मती {WEDDING_INFO.brideHi}
              </h3>
              <p className="mt-2 text-xs text-[#D9CFB8]/80">
                {WEDDING_INFO.brideFamily.relation}
              </p>
              <p className="mt-1 text-base font-medium text-[#F7F1E3]">
                {WEDDING_INFO.brideFamily.parents}
              </p>
              <p className="mt-2 text-sm text-[#D9CFB8]/85">
                {WEDDING_INFO.brideFamily.grandparents}
              </p>
              <p className="mt-2 text-xs text-[#E2C16B]/90">
                {WEDDING_INFO.brideFamily.city}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
