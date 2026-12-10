import Icon from "./Icon";

interface ArtworkProps {
  className?: string;
}

export function HeroArtworkLeft({ className = "" }: ArtworkProps) {
  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 420 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full drop-shadow-[0_24px_40px_rgba(2,6,23,0.45)]"
      >
        <defs>
          <linearGradient id="ncaLeftGlow" x1="70" y1="50" x2="350" y2="350" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" stopOpacity="0.32" />
            <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ncaLeftHoodie" x1="112" y1="196" x2="194" y2="278" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FBBF24" />
            <stop offset="1" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="ncaLeftTeal" x1="236" y1="198" x2="316" y2="278" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2DD4BF" />
            <stop offset="1" stopColor="#0D9488" />
          </linearGradient>
          <linearGradient id="ncaLeftDenim" x1="124" y1="248" x2="176" y2="322" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>

        <circle cx="210" cy="188" r="168" fill="url(#ncaLeftGlow)" />

        {/* Tree + bushes */}
        <rect x="54" y="214" width="10" height="106" rx="5" fill="#78350F" />
        <circle cx="59" cy="194" r="35" fill="#065F46" />
        <circle cx="36" cy="214" r="22" fill="#047857" />
        <circle cx="82" cy="212" r="24" fill="#059669" opacity="0.85" />
        <circle cx="376" cy="302" r="26" fill="#065F46" />
        <circle cx="350" cy="312" r="17" fill="#047857" />

        {/* Ground */}
        <ellipse cx="210" cy="334" rx="156" ry="24" fill="#020617" opacity="0.55" />

        {/* Student 1 - backpack, hoodie, books */}
        <rect x="104" y="206" width="22" height="58" rx="10" fill="#0F766E" />
        <rect x="126" y="214" width="9" height="36" rx="4" fill="#115E59" />
        <rect x="128" y="248" width="18" height="72" rx="9" fill="url(#ncaLeftDenim)" />
        <rect x="154" y="248" width="18" height="72" rx="9" fill="#1D4ED8" />
        <rect x="118" y="314" width="32" height="14" rx="7" fill="#E2E8F0" />
        <rect x="150" y="314" width="32" height="14" rx="7" fill="#F8FAFC" />

        <path
          d="M122 198h54a18 18 0 0 1 18 18v44a16 16 0 0 1-16 16h-58a16 16 0 0 1-16-16v-44a18 18 0 0 1 18-18Z"
          fill="url(#ncaLeftHoodie)"
        />
        <path
          d="M136 200c0 10 7 17 15 17s15-7 15-17"
          stroke="#B45309"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M180 220c10 4 14 14 12 26l-4 16"
          stroke="#D97706"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <rect x="176" y="258" width="34" height="8" rx="2" fill="#EF4444" />
        <rect x="178" y="266" width="30" height="8" rx="2" fill="#3B82F6" />
        <rect x="180" y="274" width="26" height="7" rx="2" fill="#FBBF24" />

        <circle cx="150" cy="172" r="23" fill="#C68642" />
        <path
          d="M127 171c0-16 10-27 23-27s23 11 23 27c-5-7-13-11-23-11s-18 4-23 11Z"
          fill="#111827"
        />
        <circle cx="142" cy="172" r="2.2" fill="#111827" />
        <circle cx="158" cy="172" r="2.2" fill="#111827" />
        <path d="M144 182c4 3 8 3 12 0" stroke="#111827" strokeWidth="2" strokeLinecap="round" />

        {/* Student 2 - laptop */}
        <rect x="250" y="248" width="17" height="72" rx="8.5" fill="#1E40AF" />
        <rect x="274" y="248" width="17" height="72" rx="8.5" fill="#1E3A8A" />
        <rect x="240" y="314" width="31" height="14" rx="7" fill="#E2E8F0" />
        <rect x="270" y="314" width="31" height="14" rx="7" fill="#F8FAFC" />

        <path
          d="M242 200h56a18 18 0 0 1 18 18v42a16 16 0 0 1-16 16h-60a16 16 0 0 1-16-16v-42a18 18 0 0 1 18-18Z"
          fill="url(#ncaLeftTeal)"
        />
        <path d="M242 224c-9 5-12 15-9 27" stroke="#0D9488" strokeWidth="13" strokeLinecap="round" />
        <path d="M300 224c9 5 12 15 9 27" stroke="#0D9488" strokeWidth="13" strokeLinecap="round" />
        <rect x="238" y="252" width="66" height="8" rx="3" fill="#CBD5E1" />
        <rect x="246" y="228" width="50" height="26" rx="3" fill="#334155" />
        <rect x="251" y="233" width="22" height="3" rx="1.5" fill="#60A5FA" />
        <rect x="251" y="239" width="34" height="3" rx="1.5" fill="#94A3B8" />
        <rect x="251" y="245" width="16" height="3" rx="1.5" fill="#FBBF24" />

        <circle cx="270" cy="172" r="22" fill="#8D5524" />
        <path
          d="M248 172c0-16 10-27 22-27s22 11 22 27c-4-8-12-12-22-12s-18 4-22 12Z"
          fill="#111827"
        />
        <circle cx="270" cy="141" r="9" fill="#111827" />
        <circle cx="262" cy="172" r="2.2" fill="#111827" />
        <circle cx="278" cy="172" r="2.2" fill="#111827" />
        <path d="M264 182c4 3 8 3 12 0" stroke="#111827" strokeWidth="2" strokeLinecap="round" />

        {/* Book stack */}
        <rect x="190" y="318" width="44" height="9" rx="2" fill="#EF4444" />
        <rect x="193" y="309" width="38" height="9" rx="2" fill="#3B82F6" />
        <rect x="196" y="300" width="32" height="9" rx="2" fill="#FBBF24" />
      </svg>

      <div className="absolute -left-1 top-10 flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0F172A]/90 px-3 py-2 shadow-xl shadow-black/40 backdrop-blur-md">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
          <Icon name="book" className="h-4 w-4" />
        </span>
        <span className="text-left">
          <span className="block text-[11px] font-semibold leading-tight text-white">
            MTH101 Textbook
          </span>
          <span className="mt-0.5 block text-[10px] font-medium text-emerald-300">
            ₦8,500 · 200L
          </span>
        </span>
      </div>

      <div className="absolute -right-1 -bottom-2 flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-semibold text-emerald-300 backdrop-blur">
        <Icon name="shield" className="h-3.5 w-3.5" />
        Verified students
      </div>
    </div>
  );
}

export function HeroArtworkRight({ className = "" }: ArtworkProps) {
  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 420 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full drop-shadow-[0_24px_40px_rgba(2,6,23,0.45)]"
      >
        <defs>
          <linearGradient id="ncaRightGlow" x1="70" y1="50" x2="350" y2="350" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1D4ED8" stopOpacity="0.3" />
            <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ncaRightDesk" x1="64" y1="232" x2="356" y2="246" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C2410C" />
            <stop offset="1" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="ncaRightFridge" x1="356" y1="196" x2="404" y2="332" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F8FAFC" />
            <stop offset="1" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>

        <circle cx="210" cy="188" r="168" fill="url(#ncaRightGlow)" />

        {/* Wall shelf with books */}
        <rect x="56" y="118" width="88" height="7" rx="3.5" fill="#1E293B" />
        <rect x="66" y="94" width="11" height="24" rx="2" fill="#F59E0B" />
        <rect x="80" y="88" width="10" height="30" rx="2" fill="#3B82F6" />
        <rect x="93" y="98" width="9" height="20" rx="2" fill="#EF4444" />
        <rect x="105" y="91" width="12" height="27" rx="2" fill="#10B981" />
        <circle cx="129" cy="107" r="9" fill="#0F766E" />
        <rect x="120" y="107" width="18" height="11" rx="3" fill="#C2410C" />

        {/* Ground */}
        <ellipse cx="210" cy="338" rx="158" ry="22" fill="#020617" opacity="0.55" />

        {/* Guitar leaning by the desk */}
        <g transform="rotate(-10 76 292)">
          <ellipse cx="72" cy="300" rx="22" ry="28" fill="#F59E0B" />
          <ellipse cx="72" cy="296" rx="13" ry="16" fill="#B45309" opacity="0.55" />
          <circle cx="72" cy="294" r="7" fill="#78350F" />
          <rect x="78" y="240" width="7" height="56" rx="3" fill="#B45309" />
          <rect x="76" y="228" width="11" height="15" rx="3" fill="#78350F" />
        </g>

        {/* Desk */}
        <rect x="64" y="232" width="292" height="14" rx="6" fill="url(#ncaRightDesk)" />
        <rect x="64" y="246" width="292" height="8" fill="#7C2D12" />
        <rect x="84" y="254" width="12" height="78" rx="5" fill="#78350F" />
        <rect x="324" y="254" width="12" height="78" rx="5" fill="#78350F" />

        {/* Laptop */}
        <rect x="148" y="224" width="112" height="8" rx="3" fill="#CBD5E1" />
        <rect x="160" y="164" width="88" height="62" rx="6" fill="#0F172A" stroke="#475569" strokeWidth="3" />
        <rect x="168" y="172" width="30" height="4" rx="2" fill="#60A5FA" />
        <rect x="168" y="180" width="52" height="4" rx="2" fill="#94A3B8" />
        <rect x="168" y="188" width="42" height="4" rx="2" fill="#34D399" />
        <rect x="168" y="196" width="58" height="4" rx="2" fill="#94A3B8" />
        <rect x="168" y="204" width="24" height="4" rx="2" fill="#FBBF24" />

        {/* Lamp */}
        <circle cx="317" cy="182" r="38" fill="#FBBF24" opacity="0.12" />
        <rect x="298" y="224" width="38" height="8" rx="4" fill="#334155" />
        <path d="M317 224v-58" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <path d="M296 166h42l-9 26h-24l-9-26Z" fill="#F59E0B" />
        <rect x="308" y="160" width="18" height="6" rx="3" fill="#B45309" />

        {/* Plant */}
        <path d="M107 196c0-16-8-26-20-30 2 16 8 26 20 30Z" fill="#059669" />
        <path d="M107 196c0-18 10-28 24-30-2 16-10 26-24 30Z" fill="#10B981" />
        <path d="M107 196v-22" stroke="#065F46" strokeWidth="3" strokeLinecap="round" />
        <rect x="92" y="196" width="30" height="30" rx="5" fill="#C2410C" />
        <rect x="90" y="192" width="34" height="8" rx="4" fill="#9A3412" />

        {/* Mini fridge */}
        <rect x="356" y="196" width="48" height="136" rx="8" fill="url(#ncaRightFridge)" />
        <rect x="356" y="196" width="48" height="46" rx="8" fill="#F8FAFC" />
        <rect x="356" y="240" width="48" height="2" fill="#CBD5E1" />
        <rect x="394" y="208" width="4" height="18" rx="2" fill="#94A3B8" />
        <rect x="394" y="252" width="4" height="26" rx="2" fill="#94A3B8" />
        <circle cx="370" cy="216" r="3" fill="#F87171" />
        <rect x="364" y="228" width="16" height="3" rx="1.5" fill="#94A3B8" />

        {/* Box */}
        <rect x="298" y="296" width="50" height="42" rx="4" fill="#B45309" />
        <path d="M323 296v42M298 314h50" stroke="#FDE68A" strokeWidth="4" opacity="0.65" />

        {/* Backpack under desk */}
        <rect x="118" y="270" width="42" height="58" rx="12" fill="#0F766E" />
        <rect x="126" y="284" width="26" height="20" rx="6" fill="#115E59" />
        <path d="M130 270c0-8 4-12 9-12s9 4 9 12" stroke="#115E59" strokeWidth="4" />

        {/* Sneaker */}
        <path
          d="M218 330c-4-6-2-14 6-16l10-2 4 8 16 4c8 2 10 8 6 12h-36c-3 0-5-2-6-6Z"
          fill="#E2E8F0"
        />
        <path d="M218 330h42" stroke="#94A3B8" strokeWidth="3" />
        <path d="M236 318l4 8" stroke="#94A3B8" strokeWidth="2" />
      </svg>

      <div className="absolute -right-1 top-12 flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0F172A]/90 px-3 py-2 shadow-xl shadow-black/40 backdrop-blur-md">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
          <Icon name="laptop" className="h-4 w-4" />
        </span>
        <span className="text-left">
          <span className="block text-[11px] font-semibold leading-tight text-white">
            MacBook Air M1
          </span>
          <span className="mt-0.5 block text-[10px] font-medium text-emerald-300">
            ₦360,000 · UK used
          </span>
        </span>
      </div>

      <div className="absolute -bottom-2 -left-1 flex items-center gap-2 rounded-full border border-white/10 bg-[#0F172A]/90 px-3 py-1.5 shadow-xl shadow-black/40 backdrop-blur-md">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-nca-red/15 text-nca-red">
          <Icon name="pin" className="h-3 w-3" />
        </span>
        <span className="text-left">
          <span className="block text-[10px] font-semibold leading-none text-white">Main Campus</span>
          <span className="mt-0.5 block text-[9px] leading-none text-slate-400">UI, Ibadan</span>
        </span>
      </div>
    </div>
  );
}
