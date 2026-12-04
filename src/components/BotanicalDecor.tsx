export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function BotanicalLeafSvg({
  className = 'w-12 h-12 text-[#9BBF82]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M66 14C42 14 20 28 16 58C38 60 58 46 66 14Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M14 64C26 50 42 34 62 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M32 46C30 38 32 32 36 28M44 35C44 29 47 24 52 22M37 44C44 44 50 41 54 37"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

export function BotanicalSprigSvg({
  className = 'w-40 h-40 text-[#39834B]/15',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M30 155C65 115 95 75 145 25"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M62 118C44 108 35 90 42 74C58 78 68 96 62 118Z"
        fill="currentColor"
      />
      <path
        d="M90 86C72 76 64 58 72 42C88 48 96 64 90 86Z"
        fill="currentColor"
      />
      <path
        d="M72 112C92 120 112 112 120 96C104 88 84 96 72 112Z"
        fill="currentColor"
      />
      <path
        d="M102 78C122 86 142 78 148 62C132 54 114 62 102 78Z"
        fill="currentColor"
      />
      <path
        d="M126 44C122 30 130 18 146 16C148 30 140 42 126 44Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3.5 select-none">
      {/* Custom Botanical Crest Emblem */}
      <div
        className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-105 ${
          light
            ? 'bg-gradient-to-br from-[#174D32] to-[#0F3522] border border-[#E8B94F]/60'
            : 'bg-gradient-to-br from-[#174D32] via-[#1f6241] to-[#39834B] border border-[#E8B94F]/70'
        }`}
      >
        <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="19" stroke="#E8B94F" strokeOpacity="0.35" strokeWidth="1.2" />
          {/* Center lotus/botanical leaf */}
          <path
            d="M24 8C19 16 18 24 24 34C30 24 29 16 24 8Z"
            fill="#E8B94F"
            fillOpacity="0.95"
          />
          {/* Left botanical leaf */}
          <path
            d="M23 34C15 31 11 24 12 16C18 18 22 24 23 34Z"
            fill="#9BBF82"
          />
          {/* Right botanical leaf */}
          <path
            d="M25 34C33 31 37 24 36 16C30 18 26 24 25 34Z"
            fill="#9BBF82"
          />
          {/* Stem & golden base */}
          <path d="M24 34V40" stroke="#E8B94F" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="39.5" r="1.8" fill="#E8B94F" />
        </svg>
      </div>

      {/* Distinct Two-Tone Sculpted Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="font-brand flex items-baseline gap-1.5 text-lg sm:text-[1.35rem] font-extrabold tracking-[0.06em]">
          <span className={light ? 'text-[#F7F1E3]' : 'text-[#174D32]'}>Lakshmi</span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E8B94F] self-center" />
          <span className={light ? 'text-[#E8B94F]' : 'text-[#39834B]'}>Herbals</span>
        </div>

        <div className="mt-1.5 flex items-center gap-2">
          <span className="h-[1.5px] w-4 rounded-full bg-[#E8B94F]" />
          <span
            className={`text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] uppercase ${
              light ? 'text-[#9BBF82]' : 'text-[#C66A45]'
            }`}
          >
            Nature&apos;s Goodness. Naturally Yours.
          </span>
        </div>
      </div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      <div
        className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest mb-4 ${
          light
            ? 'bg-[#E8B94F]/20 text-[#E8B94F] border border-[#E8B94F]/30'
            : 'bg-[#39834B]/10 text-[#39834B] border border-[#39834B]/20'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        {eyebrow}
      </div>
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight ${
          light ? 'text-[#F7F1E3]' : 'text-[#174D32]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? 'text-[#F7F1E3]/85' : 'text-[#174D32]/80'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
