import type { ReactNode } from "react";

const PURPLE = "#c084fc";
const PINK = "#f86cb5";
const LINE = "rgb(255 255 255 / 0.6)";

function Glyph({ children, size = 22 }: { children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

const stroke = {
  stroke: PURPLE,
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function FigmaGlanceIcon({ name }: { name: "clock" | "live" | "projects" | "award" | "calendar" | "rupee" | "briefcase" | "trend" }) {
  if (name === "clock") {
    return (
      <Glyph>
        <circle cx="12" cy="12" r="8.2" {...stroke} />
        <path d="M12 8.2V12l3 1.8" {...stroke} />
      </Glyph>
    );
  }
  if (name === "live") {
    return (
      <Glyph>
        <rect x="2.5" y="6.5" width="14.5" height="11" rx="2.4" {...stroke} />
        <path d="M17 10.2 21.2 7.6v8.8L17 13.8Z" {...stroke} />
      </Glyph>
    );
  }
  if (name === "projects") {
    return (
      <Glyph>
        <rect x="4" y="9.5" width="13.5" height="9" rx="2" {...stroke} />
        <path d="M7 9.5V8.2A2 2 0 0 1 9 6.2h9.2A2 2 0 0 1 20.2 8.2v7.2a2 2 0 0 1-2 2H16" {...stroke} />
      </Glyph>
    );
  }
  if (name === "award") {
    return (
      <Glyph>
        <circle cx="12" cy="9.2" r="5.2" {...stroke} />
        <path d="M9.2 13.6 8 21l4-2.2L16 21l-1.2-7.4" {...stroke} />
      </Glyph>
    );
  }
  if (name === "calendar") {
    return (
      <Glyph>
        <rect x="3.4" y="5.2" width="17.2" height="15.2" rx="2.2" {...stroke} />
        <path d="M8 3.6v3.2M16 3.6v3.2M3.4 10.2h17.2" {...stroke} />
      </Glyph>
    );
  }
  if (name === "rupee") {
    return (
      <Glyph>
        <path d="M7 6.2h10M7 10.4h10M7 6.2c4.6 0 7 2.2 7 5.4 0 3.6-3 5.8-7 5.8M7 14.4h5.6" {...stroke} />
      </Glyph>
    );
  }
  if (name === "briefcase") {
    return (
      <Glyph>
        <rect x="3.2" y="7.2" width="17.6" height="12.4" rx="2" {...stroke} />
        <path d="M8.4 7.2V5.6A1.6 1.6 0 0 1 10 4h4a1.6 1.6 0 0 1 1.6 1.6v1.6M3.2 12.6h17.6" {...stroke} />
      </Glyph>
    );
  }
  return (
    <Glyph>
      <path d="M4 17.4 10.2 10l3.4 3.4L20 7" {...stroke} />
      <path d="M14.6 7H20v5.4" {...stroke} />
    </Glyph>
  );
}

export function FigmaArrowIcon({ className }: { className?: string }) {
  return <img className={className} src="/career-paths/icon-arrow-right.svg" width={16} height={16} alt="" />;
}

export function FigmaDownloadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2v8M4.5 7 8 10.5 11.5 7M2 11v3h12v-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FigmaChevronDown({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 6.2 8 10.2 12 6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FigmaWeekIcon({ name }: { name: "layers" | "flag" }) {
  if (name === "flag") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3.2 13.4V2.8M3.2 3.2h8.2l-1.6 2.7 1.6 2.7H3.2" stroke="#fe8324" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M1.5 5.5 8 2l6.5 3.5L8 9Zm0 3.5L8 12.5 14.5 9" stroke="#fe8324" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function FigmaRocket() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 16.5C3 17.76 2.5 21.5 2.5 21.5S6.24 21 7.5 19.5c.71-.84.7-2.13-.09-2.91A1.98 1.98 0 0 0 4.5 16.5Z" stroke="#fe8324" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 15 9 12c.53-1.38 1.2-2.7 2-3.95C12.17 6.19 13.79 4.65 15.71 3.59 17.64 2.54 19.8 1.99 22 2c0 2.72-.78 7.5-6 11-1.26.8-2.6 1.47-4 2Z" stroke="#fe8324" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" stroke="#fe8324" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" stroke="#fe8324" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const AFTER_ICONS = {
  nsdc: "/career-paths/icon-purpose.svg",
  dice: "/career-paths/icon-shine.svg",
  crew: "/career-paths/icon-users-1.svg",
  career: "/career-paths/icon-career.svg",
  mentor: "/career-paths/icon-education.svg",
} as const;

export function FigmaAfterIcon({ kind }: { kind: keyof typeof AFTER_ICONS }) {
  return <img src={AFTER_ICONS[kind]} width={16} height={16} alt="" />;
}

function Sparkle({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size / 20})`}
      d="M10 0 13 7 20 10 13 13 10 20 7 13 0 10 7 7Z"
      fill={PINK}
      stroke="none"
    />
  );
}

export function FigmaReasonArt({ kind }: { kind: "mentor" | "projects" | "skills" | "portfolio" }) {
  return (
    <svg viewBox="0 0 320 140" fill="none" stroke={LINE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "mentor" && (
        <>
          <rect x="128" y="20" width="72" height="34" rx="12" />
          <path d="M146 54 138 66 160 54M144 33h40m-40 10h26" />
          <circle cx="105" cy="78" r="15" />
          <path d="M78 124a27 27 0 0 1 54 0" />
          <path d="M150 100h26" strokeDasharray="2 6" />
          <circle cx="222" cy="86" r="11" />
          <path d="M202 124a20 20 0 0 1 40 0" />
          <Sparkle x={251} y={34} size={22} />
        </>
      )}
      {kind === "projects" && (
        <>
          <rect x="84" y="22" width="152" height="100" rx="10" />
          <path d="M84 44h152" />
          <circle cx="99" cy="33" r="2.5" fill={PINK} stroke="none" />
          <circle cx="109" cy="33" r="2.5" fill={PINK} stroke="none" />
          <rect x="98" y="58" width="62" height="48" rx="6" />
          <path d="M98 96 118 78 132 90 144 80 160 96M174 62h46m-46 14h46m-46 14h28" />
          <path d="M226 98 256 110 243 114 239 127Z" fill={PINK} stroke="none" />
        </>
      )}
      {kind === "skills" && (
        <>
          <circle cx="62" cy="40" r="4" />
          <rect x="70" y="92" width="34" height="32" rx="6" />
          <rect x="118" y="68" width="34" height="56" rx="6" />
          <rect x="166" y="44" width="34" height="80" rx="6" />
          <path d="M216 92Q242 86 246 48M236 52l10-4 6 10" />
          <Sparkle x={248} y={22} size={28} />
        </>
      )}
      {kind === "portfolio" && (
        <>
          <rect x="96" y="26" width="110" height="82" rx="10" transform="rotate(-8 151 67)" />
          <rect x="104" y="32" width="110" height="82" rx="10" transform="rotate(5 159 73)" />
          <rect x="100" y="28" width="120" height="88" rx="10" />
          <circle cx="130" cy="60" r="9" />
          <path d="M118 98 140 78 156 92 170 80 194 98M178 52h28m-28 12h20" />
          <circle cx="240" cy="38" r="15" stroke={PINK} />
          <path d="M233 38 238 43 247 33" stroke={PINK} />
        </>
      )}
    </svg>
  );
}
