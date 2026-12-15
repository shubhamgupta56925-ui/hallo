import React from 'react';

interface LotusDividerProps {
  compact?: boolean;
  className?: string;
}

export const LotusDivider: React.FC<LotusDividerProps> = ({
  compact = false,
  className = '',
}) => {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-px bg-gradient-to-r from-transparent via-[#D4AF37]/65 to-[#D4AF37]/90 ${
          compact ? 'w-12 sm:w-16' : 'w-16 sm:w-28'
        }`}
      />
      <svg
        width={compact ? 30 : 42}
        height={compact ? 18 : 24}
        viewBox="0 0 48 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#E2C16B]"
      >
        {/* Center petal */}
        <path
          d="M24 3C26.8 8.5 27.2 14.5 24 21C20.8 14.5 21.2 8.5 24 3Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner flanking petals */}
        <path
          d="M24 21C18.5 17.5 14.8 12.2 14.2 6.8C18.2 8.2 21.6 12.8 24 21Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 21C29.5 17.5 33.2 12.2 33.8 6.8C29.8 8.2 26.4 12.8 24 21Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Outer wide petals */}
        <path
          d="M23.5 21.5C15.5 21.2 9.4 18.2 6.2 13.5C11.4 13.4 16.5 16.2 23.5 21.5Z"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24.5 21.5C32.5 21.2 38.6 18.2 41.8 13.5C36.6 13.4 31.5 16.2 24.5 21.5Z"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Base lotus line */}
        <path
          d="M15 24.5C19 23.4 29 23.4 33 24.5"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="1.2" fill="currentColor" />
      </svg>
      <span
        className={`h-px bg-gradient-to-l from-transparent via-[#D4AF37]/65 to-[#D4AF37]/90 ${
          compact ? 'w-12 sm:w-16' : 'w-16 sm:w-28'
        }`}
      />
    </div>
  );
};

export const SideLotusMotif: React.FC<{ flip?: boolean; className?: string }> = ({
  flip = false,
  className = '',
}) => (
  <svg
    width="56"
    height="32"
    viewBox="0 0 64 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`text-[#D4AF37]/80 shrink-0 ${flip ? '-scale-x-100' : ''} ${className}`}
  >
    <path
      d="M4 18H36"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
    />
    <path
      d="M36 18C41.5 12 48.5 10.5 56 12.5C51.5 16.5 44.5 18.5 36 18Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M36 18C41.5 24 48.5 25.5 56 23.5C51.5 19.5 44.5 17.5 36 18Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M36 18C44 15.8 52.5 16 60 18C52.5 20 44 20.2 36 18Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <circle cx="28" cy="18" r="1.75" fill="currentColor" />
  </svg>
);
