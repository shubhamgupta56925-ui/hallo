import { useEffect, useState } from 'react';
import { OpeningGate } from './components/OpeningGate';
import { HeroSection } from './components/HeroSection';
import { FlipCountdown } from './components/FlipCountdown';
import { RoyalVenueMap } from './components/RoyalVenueMap';
import { EventTimeline } from './components/EventTimeline';
import { AmbientPetalsCanvas } from './components/AmbientPetalsCanvas';
import { LotusDivider } from './components/LotusDivider';
import { WEDDING_INFO } from './data/weddingData';

export default function App() {
  const [gateOpened, setGateOpened] = useState(false);
  const [gateKey, setGateKey] = useState(0);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleReplayGate = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setGateOpened(false);
    setGateKey((k) => k + 1);
  };

  return (
    <div className="relative min-h-screen bg-[#070E1F] text-[#F7F1E3]">
      {/* Full-Screen Royal Palace Velvet Opening Gate */}
      <OpeningGate key={gateKey} onOpened={() => setGateOpened(true)} />

      {/* Non-Intrusive Ambient Rose Petals & Gold Dust Overlay */}
      <AmbientPetalsCanvas />

      {/* Required Google Maps Platform Demo Key Quota Notice (shown only if triggered) */}
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Clean 3-Zone Top Navigation Bar (Compact <= 56px) */}
      <header className="sticky top-0 z-40 h-14 border-b border-[#D4AF37]/20 bg-[#070E1F]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            className="font-royal text-lg tracking-wide text-gold-metallic whitespace-nowrap shrink-0"
          >
            {WEDDING_INFO.groomHi} · {WEDDING_INFO.brideHi}
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="मुख्य नेविगेशन"
            className="hidden items-center gap-6 text-sm font-medium text-[#D9CFB8] md:flex"
          >
            <a
              href="#hero"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7F1E3]"
            >
              परिवार परिचय
            </a>
            <a
              href="#countdown"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7F1E3]"
            >
              शुभ तिथि
            </a>
            <a
              href="#venue"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7F1E3]"
            >
              विवाह स्थल
            </a>
            <a
              href="#schedule"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7F1E3]"
            >
              कार्यक्रम
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <a
              href="#venue"
              className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-gold-metallic px-5 py-2 text-xs font-semibold text-[#070E1F] whitespace-nowrap shrink-0 transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C16B]"
            >
              विवाह स्थल
            </a>
          </div>
        </div>
      </header>

      {/* Seamless Vertical Royal Wedding Experience */}
      <main className="relative z-10">
        {/* Couple Names Calligraphy & Family Introduction */}
        <HeroSection gateOpened={gateOpened} />

        {/* Animated Wedding Date & Mechanical Split-Flap Flip-Clock Countdown */}
        <FlipCountdown />

        {/* Royal Dark Google Map with Pulsing Heart Pin */}
        <RoyalVenueMap />

        {/* Multi-Day Event Timeline Tabs */}
        <EventTimeline />
      </main>

      {/* Quiet Dignified Footer */}
      <footer className="relative z-10 border-t border-[#D4AF37]/20 bg-[#050A17] py-12 text-center">
        <div className="mx-auto max-w-4xl px-5">
          <LotusDivider compact />
          <p className="font-royal mt-5 text-2xl text-gold-metallic">
            {WEDDING_INFO.groomHi} एवं {WEDDING_INFO.brideHi}
          </p>
          <p className="mt-2 text-xs text-[#D9CFB8]/80 sm:text-sm">
            {WEDDING_INFO.dateDisplayHi} · जयपुर, राजस्थान
          </p>
          <p className="mt-4 text-xs text-[#D9CFB8]/60">
            दर्शनाभिलाषी — समस्त राठौड़ एवं शर्मा परिवार
          </p>
          <button
            type="button"
            onClick={handleReplayGate}
            className="mt-5 text-xs font-medium text-[#E2C16B]/90 underline-offset-4 transition-colors hover:text-[#F3DF9E] hover:underline"
          >
            शाही द्वार पुनः देखें
          </button>
        </div>
      </footer>
    </div>
  );
}
