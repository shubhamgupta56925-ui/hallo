import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  useAdvancedMarkerRef,
  useMapsLibrary,
  useMap,
} from '@vis.gl/react-google-maps';
import { Compass, ExternalLink, Heart, MapPin, RotateCcw } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import { LotusDivider } from './LotusDivider';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

interface ResolvedVenue {
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number };
  googleMapsURI: string;
}

interface VenueMapInnerProps {
  onVenueLoaded: (venue: ResolvedVenue) => void;
  onVenueError: (msg: string) => void;
  venue: ResolvedVenue | null;
  errorMsg: string | null;
  retryToken: number;
  onRetry: () => void;
  mapType: 'roadmap' | 'hybrid';
}

const VenueMapInner: React.FC<VenueMapInnerProps> = ({
  onVenueLoaded,
  onVenueError,
  venue,
  errorMsg,
  retryToken,
  onRetry,
  mapType,
}) => {
  const placesLib = useMapsLibrary('places');
  const mapInstance = useMap();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);

  const lastFetchedTokenRef = useRef<number | null>(null);
  const onVenueLoadedRef = useRef(onVenueLoaded);
  const onVenueErrorRef = useRef(onVenueError);
  onVenueLoadedRef.current = onVenueLoaded;
  onVenueErrorRef.current = onVenueError;

  const queryString = WEDDING_INFO.venueSearchQuery;

  // Single-run Places API (New) lookup guarded with useRef to avoid infinite loops
  useEffect(() => {
    if (!placesLib || lastFetchedTokenRef.current === retryToken) return;
    lastFetchedTokenRef.current = retryToken;

    let cancelled = false;

    const fetchVenue = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: queryString,
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
        });

        if (cancelled) return;

        const firstPlace = places?.[0];
        if (!firstPlace || !firstPlace.location) {
          onVenueErrorRef.current('विवाह स्थल का लाइव लोकेशन अभी प्राप्त नहीं हो सका।');
          return;
        }

        const lat = firstPlace.location.lat();
        const lng = firstPlace.location.lng();
        const resolved: ResolvedVenue = {
          displayName: firstPlace.displayName || 'शाही विवाह स्थल',
          formattedAddress: firstPlace.formattedAddress || '',
          location: { lat, lng },
          googleMapsURI:
            firstPlace.googleMapsURI ||
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(queryString)}`,
        };

        onVenueLoadedRef.current(resolved);
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429') ||
          msg.includes('QuotaExceeded')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onVenueErrorRef.current('गूगल मैप्स से लाइव स्थल विवरण लोड करने में अस्थायी समस्या आई।');
      }
    };

    void fetchVenue();

    return () => {
      cancelled = true;
    };
  }, [placesLib, queryString, retryToken]);

  // Smoothly pan to resolved venue once available
  useEffect(() => {
    if (mapInstance && venue) {
      mapInstance.panTo(venue.location);
      mapInstance.setZoom(16);
    }
  }, [mapInstance, venue]);

  const handleRecenter = () => {
    if (mapInstance && venue) {
      mapInstance.panTo(venue.location);
      mapInstance.setZoom(16);
    }
  };

  if (!venue) {
    return (
      <div className="flex h-[380px] w-full flex-col items-center justify-center bg-[#081226] px-6 text-center sm:h-[440px]">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#112042]">
          <MapPin className="h-5 w-5 text-[#E2C16B]" aria-hidden="true" />
        </div>
        <p className="mt-4 max-w-md text-sm text-[#D9CFB8]">
          {errorMsg || 'रॉयल गूगल मैप और विवाह स्थल लोड हो रहा है...'}
        </p>
        {errorMsg && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#112042] px-5 py-2 text-xs font-medium text-[#F7F1E3] transition-colors hover:border-[#F2DA8E]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#E2C16B]" aria-hidden="true" />
            <span>पुनः प्रयास करें</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="relative h-[380px] w-full sm:h-[440px]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        colorScheme="DARK"
        mapTypeId={mapType}
        defaultCenter={venue.location}
        defaultZoom={16}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={venue.location}
          title={venue.displayName}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          {/* Custom Pulsing Antique-Gold Heart Pin */}
          <div className="relative flex cursor-pointer items-center justify-center">
            <span
              aria-hidden="true"
              className="animate-heart-pulse absolute h-12 w-12 rounded-full border-2 border-[#E8C97A] bg-[#D4AF37]/25"
            />
            <span
              aria-hidden="true"
              className="animate-heart-pulse absolute h-12 w-12 rounded-full border border-[#F6E2A1]/70 [animation-delay:0.9s]"
            />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFF3C4] bg-gold-metallic shadow-[0_8px_22px_rgba(0,0,0,0.65)]">
              <Heart
                className="h-5 w-5 fill-[#070E1F] text-[#070E1F]"
                aria-hidden="true"
              />
            </div>
          </div>
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#070E1F]">
              <p className="font-semibold text-sm">{venue.displayName}</p>
              {venue.formattedAddress && (
                <p className="mt-1 text-xs leading-snug text-slate-700">
                  {venue.formattedAddress}
                </p>
              )}
              <a
                href={venue.googleMapsURI}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8C651D] underline"
              >
                दिशा-निर्देश देखें
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Subtle gold inner frame accent & recenter button */}
      <button
        type="button"
        onClick={handleRecenter}
        aria-label="विवाह स्थल पिन पर केंद्रित करें"
        className="absolute right-3 bottom-12 z-10 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#070E1F]/92 px-3.5 py-2 text-xs font-medium text-[#F7F1E3] shadow-lg backdrop-blur-sm transition-colors hover:border-[#F2DA8E] hover:bg-[#112042] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C16B]"
      >
        <RotateCcw className="h-3.5 w-3.5 text-[#E2C16B]" aria-hidden="true" />
        <span className="whitespace-nowrap">पिन पर लौटें</span>
      </button>
    </div>
  );
};

export const RoyalVenueMap: React.FC = () => {
  const [venue, setVenue] = useState<ResolvedVenue | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');

  const fallbackMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    WEDDING_INFO.venueSearchQuery
  )}`;

  return (
    <section
      id="venue"
      className="relative border-b border-[#D4AF37]/20 bg-[#070E1F] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#E2C16B] sm:text-sm">
            <Compass className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <span>विवाह स्थल एवं मार्गदर्शिका</span>
          </div>
          <h2 className="font-royal mt-3 text-3xl text-[#F7F1E3] sm:text-4xl">
            रॉयल वेडिंग वेन्यू मैप
          </h2>
          <p className="mt-2 text-sm text-[#D9CFB8]">
            पिन पर स्पर्श करके स्थल की सटीक लोकेशन और सीधा रास्ता देखें
          </p>
          <LotusDivider className="mt-5" />
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#0C1730] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          {/* Map Top Toolbar with Dark / Satellite interactive selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/20 bg-[#0A1328] px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-2 text-xs text-[#D9CFB8] sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-[#E2C16B]" aria-hidden="true" />
              <span className="truncate font-medium text-[#F7F1E3]">
                {venue ? venue.displayName : 'जयपुर, राजस्थान'}
              </span>
            </div>

            <div
              role="group"
              aria-label="मैप दृश्य बदलें"
              className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#070E1F] p-1"
            >
              <button
                type="button"
                onClick={() => setMapType('roadmap')}
                className={`min-h-[36px] rounded-full px-3.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  mapType === 'roadmap'
                    ? 'bg-gold-metallic text-[#070E1F]'
                    : 'text-[#D9CFB8] hover:text-[#F7F1E3]'
                }`}
              >
                रॉयल डार्क मैप
              </button>
              <button
                type="button"
                onClick={() => setMapType('hybrid')}
                className={`min-h-[36px] rounded-full px-3.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  mapType === 'hybrid'
                    ? 'bg-gold-metallic text-[#070E1F]'
                    : 'text-[#D9CFB8] hover:text-[#F7F1E3]'
                }`}
              >
                सैटेलाइट दृश्य
              </button>
            </div>
          </div>

          {/* Interactive Google Maps Platform Surface */}
          <div className="relative w-full overflow-hidden border-b border-[#D4AF37]/20">
            {MAPS_API_KEY ? (
              <APIProvider
                apiKey={MAPS_API_KEY}
                libraries={['places', 'marker']}
                language="hi"
                region="IN"
              >
                <VenueMapInner
                  venue={venue}
                  errorMsg={errorMsg}
                  retryToken={retryToken}
                  onRetry={() => {
                    setErrorMsg(null);
                    setRetryToken((t) => t + 1);
                  }}
                  onVenueLoaded={(v) => {
                    setVenue(v);
                    setErrorMsg(null);
                  }}
                  onVenueError={(msg) => setErrorMsg(msg)}
                  mapType={mapType}
                />
              </APIProvider>
            ) : (
              <div className="flex h-[360px] flex-col items-center justify-center bg-[#081226] px-6 text-center">
                <MapPin className="h-8 w-8 text-[#D4AF37]" aria-hidden="true" />
                <p className="mt-3 text-sm text-[#D9CFB8]">
                  गूगल मैप्स एपीआई कुंजी सक्रिय होते ही लाइव रॉयल मैप यहाँ दिखाई देगा।
                </p>
              </div>
            )}
          </div>

          {/* Venue Details & Wide Metallic Gold Open in Google Maps CTA */}
          <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#E2C16B]">
                विवाह एवं प्रीतिभोज स्थल
              </p>
              <h3 className="font-royal mt-1.5 text-2xl text-[#F7F1E3] sm:text-3xl">
                {venue ? venue.displayName : 'राजमहल विवाह प्रांगण, जयपुर'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D9CFB8]">
                {venue?.formattedAddress
                  ? venue.formattedAddress
                  : errorMsg ||
                    'लाइव पता गूगल मैप्स प्लेटफ़ॉर्म से प्राप्त किया जा रहा है।'}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#D9CFB8]/80">
                <span>वैले पार्किंग उपलब्ध</span>
                <span aria-hidden="true" className="text-[#D4AF37]">
                  ·
                </span>
                <span>सपरिवार पधारने का स्नेहपूर्ण अनुरोध</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <a
                href={venue?.googleMapsURI || fallbackMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gold-metallic px-6 py-3.5 text-sm font-semibold text-[#070E1F] shadow-[0_12px_30px_rgba(212,175,55,0.3)] transition-transform duration-200 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C16B] active:scale-[0.99]"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">
                  गूगल मैप्स में खोलें (Open in Google Maps)
                </span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
