import type { ReactNode } from "react";

const PURPLE = "#c084fc";
const PINK = "#f0abfc";
const LINE = "rgb(255 255 255 / 0.72)";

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
      <path d="M8 2.4v8.2M5 8.2 8 11.2 11 8.2M3.2 13.6h9.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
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
      <rect x="2.4" y="7.2" width="8.8" height="6" rx="1.2" stroke="#fe8324" strokeWidth="1.35" />
      <path d="M5 7.2V6.2A1.2 1.2 0 0 1 6.2 5h6.4A1.2 1.2 0 0 1 13.8 6.2v4.4a1.2 1.2 0 0 1-1.2 1.2H11" stroke="#fe8324" strokeWidth="1.35" />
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
  const c = size / 2;
  return (
    <path
      d={`M${x + c} ${y}l${size * 0.09} ${size * 0.32}L${x + size} ${y + c}l-${size * 0.32} ${size * 0.09}L${x + c} ${y + size}l-${size * 0.09}-${size * 0.32}L${x} ${y + c}l${size * 0.32}-${size * 0.09}Z`}
      stroke={PINK}
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  );
}

export function FigmaReasonArt({ kind }: { kind: "mentor" | "projects" | "skills" | "portfolio" }) {
  const line = { fill: "none" as const, stroke: LINE, strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  if (kind === "mentor") {
    return (
      <svg width={320} height={140} viewBox="0 0 320 140" fill="none" aria-hidden="true">
        <rect x="128" y="20" width="72" height="34" rx="10" {...line} />
        <path d="M146 54 136 66 160 54" {...line} />
        <circle cx="148" cy="37" r="2.2" fill={LINE} />
        <circle cx="164" cy="37" r="2.2" fill={LINE} />
        <circle cx="180" cy="37" r="2.2" fill={LINE} />
        <circle cx="105" cy="78" r="15" {...line} />
        <path d="M80 124c3-16 11-27 25-27s22 11 25 27" {...line} />
        <circle cx="163" cy="100" r="1.6" fill={LINE} />
        <circle cx="173" cy="100" r="1.6" fill={LINE} />
        <circle cx="183" cy="100" r="1.6" fill={LINE} />
        <circle cx="222" cy="86" r="11" {...line} />
        <path d="M204 124c2-12 8-21 18-21s16 9 18 21" {...line} />
        <Sparkle x={251} y={34} size={22} />
      </svg>
    );
  }

  if (kind === "projects") {
    return (
      <svg width={320} height={140} viewBox="0 0 320 140" fill="none" aria-hidden="true">
        <g transform="rotate(7 160 72)">
          <rect x="84" y="22" width="152" height="100" rx="10" {...line} />
          <path d="M84 44h152" {...line} />
          <rect x="98" y="58" width="62" height="48" rx="4" {...line} />
          <path d="M106 94 120 78l10 8 16-20 14 14v14H106Z" {...line} />
          <path d="M174 64h40M174 76h32M174 88h24" {...line} />
        </g>
        <path d="M232 96 236 124l8-10 10 16 4-3-10-16 12-2Z" fill={PINK} />
      </svg>
    );
  }

  if (kind === "skills") {
    return (
      <svg width={320} height={140} viewBox="0 0 320 140" fill="none" aria-hidden="true">
        <circle cx="62" cy="40" r="4" {...line} />
        <rect x="70" y="92" width="34" height="32" rx="5" {...line} />
        <rect x="118" y="68" width="34" height="56" rx="5" {...line} />
        <rect x="166" y="44" width="34" height="80" rx="5" {...line} />
        <path d="M214 86c10-16 22-30 38-36" {...line} />
        <path d="M241 40l11 10 8-18" {...line} />
        <Sparkle x={248} y={22} size={28} />
      </svg>
    );
  }

  return (
    <svg width={320} height={140} viewBox="0 0 320 140" fill="none" aria-hidden="true">
      <rect x="96" y="36" width="112" height="84" rx="8" {...line} transform="rotate(-9 152 78)" />
      <rect x="108" y="28" width="116" height="88" rx="8" {...line} transform="rotate(6 166 72)" />
      <rect x="100" y="28" width="120" height="88" rx="8" {...line} />
      <circle cx="130" cy="60" r="9" {...line} />
      <path d="M118 98h76L168 78 148 92 132 84Z" {...line} />
      <rect x="178" y="52" width="28" height="12" rx="3" {...line} />
      <circle cx="240" cy="38" r="15" stroke={PINK} strokeWidth="1.6" />
      <path d="M233 38.5 238 43.5 249 32" stroke={PINK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export type TeachArtKind = "thinking" | "research" | "systems" | "craft" | "delivery";

const orange = "#fe8324";

function TeachIcon({ kind }: { kind: TeachArtKind }) {
  switch (kind) {
    case "thinking":
      return (
        <>
          <circle cx="120" cy="82" r="27.25" />
          <path d="M104 105l5 21m32-21-5 20m-29 1h26m-21 7h16" strokeOpacity=".8" />
          <path d="M112 93V82c0-15 16-15 16 0v11" stroke={orange} strokeWidth="2" />
          <circle cx="120" cy="84" r="2.5" fill={orange} stroke="none" style={{ filter: "drop-shadow(0 3px 4px #ff8000)" }} />
        </>
      );
    case "research":
      return (
        <>
          <circle cx="112" cy="80" r="27.25" />
          <path d="M132 100l22 22" strokeWidth="4" />
          <circle cx="112" cy="80" r="11" stroke={orange} />
          <circle cx="112" cy="80" r="2" fill={orange} stroke="none" />
          <path d="M92 82q7-12 18-6" strokeWidth="1" strokeOpacity=".7" />
        </>
      );
    case "systems":
      return (
        <>
          <path d="M102 84v8m13-22h10" strokeOpacity=".65" />
          <rect x="89" y="57" width="26" height="26" rx="6" />
          <rect x="125" y="57" width="26" height="26" rx="6" fill={orange} stroke={orange} />
          <rect x="89" y="93" width="26" height="26" rx="6" stroke={orange} />
          <circle cx="138" cy="106" r="13" />
        </>
      );
    case "craft":
      return (
        <>
          <path d="M40 118h30m50-60h40" stroke={orange} strokeWidth="1" />
          <path d="M40 118C70 118 80 58 120 58S160 118 200 118" />
          <g fill={orange} stroke="none">
            <circle cx="80" cy="58" r="3" />
            <circle cx="160" cy="58" r="3" />
            <circle cx="70" cy="118" r="3" />
            <rect x="115" y="53" width="10" height="10" rx="2" />
          </g>
          <path fill="#1a1a1c" d="M37 115h6v6h-6zm160 0h6v6h-6z" />
        </>
      );
    case "delivery":
      return (
        <>
          <path d="M19 106Q52 106 90 82" stroke={orange} strokeDasharray="3 5" strokeWidth="1" />
          <path d="M120 50l29 17v34l-29 17-29-17V67Z M120 84v34" />
          <path d="M91 67l29 17 29-17" stroke={orange} />
        </>
      );
  }
}

export function TeachCardArt({ kind }: { kind: TeachArtKind }) {
  const glow = `glow-${kind}`;
  const fade = `fade-${kind}`;
  return (
    <svg viewBox="0 0 240 190" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={glow}>
          <stop stopColor={orange} stopOpacity=".65" />
          <stop offset=".32" stopColor={orange} stopOpacity=".27" />
          <stop offset=".6" stopColor={orange} stopOpacity=".11" />
          <stop offset="1" stopColor={orange} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={fade} x2="0" y2="1">
          <stop stopColor="#1a1a1c" stopOpacity="0" />
          <stop offset=".85" stopColor="#1a1a1c" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="88" r="106" fill={`url(#${glow})`} />
      <g stroke="white" strokeOpacity=".08">
        <path d="M0 88h240M120 0v176" />
        <circle cx="120" cy="88" r="101.5" />
        <circle cx="120" cy="88" r="77.5" strokeDasharray="2 5" opacity=".75" />
        <circle cx="120" cy="88" r={kind === "craft" ? 30 : 53.5} />
      </g>
      <path d="M14 18h12m-6-6v12m190-6h12m-6-6v12" stroke="white" strokeOpacity=".2" />
      <circle cx="172" cy="30" r="3.5" fill={orange} style={{ filter: "drop-shadow(0 0 3px #fe8324)" }} />
      <circle cx="78" cy="123" r="2.5" fill="white" />
      <circle cx="210" cy="136" r="2" fill="white" opacity=".55" />
      <g stroke="white" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        <TeachIcon kind={kind} />
      </g>
      <rect y="120" width="240" height="70" fill={`url(#${fade})`} />
    </svg>
  );
}
