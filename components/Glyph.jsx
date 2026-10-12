// شکل‌های بالا-به-پایینِ نوشیدنی و خوراکی؛ همه با SVG، مرکز در (۰،۰) و شعاع تقریبی ۶۰.
const CREAM = "#fbf5ea";
const EDGE = "#e2d5bd";

function Shadow({ on, r = 54 }) {
  if (!on) return null;
  return <circle r={r} cx="9" cy="12" fill="#000" opacity="0.3" filter="url(#soft)" />;
}

function Plate({ shadow, r = 58, children }) {
  return (
    <g>
      <Shadow on={shadow} r={r} />
      <circle r={r} fill="#eadfca" />
      <circle r={r - 6} fill="#f7eedd" />
      {children}
    </g>
  );
}

function CupArt({ art, R, liquid }) {
  switch (art) {
    case "crema":
      return (<><circle r={R} fill="#9b6a3c" /><circle r={R * 0.72} fill="#7b4c26" /><circle r={R * 0.3} fill="#5e3719" opacity="0.7" /></>);
    case "heart":
      return <path d="M0 16C-26 -2 -16 -26 0 -11 16 -26 26 -2 0 16Z" fill="#f5e7d0" />;
    case "foam":
      return (
        <>
          <circle r={R} fill="#ead4ae" />
          <circle r={R * 0.82} fill="#f4e6c9" />
          {[[-8, -6], [6, -10], [2, 6], [-12, 8], [12, 2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill="#6b3f24" opacity="0.7" />)}
        </>
      );
    case "cream":
      return (
        <>
          <circle r={R} fill="#f7efe2" />
          <path d="M-16 0a16 16 0 1 1 16 16a10 10 0 1 1-10-10" fill="none" stroke="#e4d3b5" strokeWidth="5" strokeLinecap="round" />
          <path d="M-20 -8L20 8M-18 6L18 -10" stroke="#4a2418" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          <circle cx="-14" cy="-14" r="5" fill="#f3b9c4" />
          <circle cx="12" cy="-12" r="5" fill="#fbf5ea" />
        </>
      );
    case "dust":
      return (
        <>
          {Array.from({ length: 14 }).map((_, i) => {
            const a = i * 2.4, r = ((i * 7) % 20) + 2;
            return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r="1.8" fill="#9a5a2c" opacity="0.8" />;
          })}
        </>
      );
    default:
      return <circle r={R * 0.9} fill={liquid} opacity="0" />;
  }
}

function Cup({ g, shadow }) {
  const R = g.mug ? 40 : 36;
  const saucer = !g.mug;
  return (
    <g>
      <Shadow on={shadow} r={saucer ? 56 : R + 4} />
      {saucer && (<><circle r="56" fill="#eadfca" /><circle r="50" fill="#f7eedd" /></>)}
      <rect x={R - 6} y="-10" width="26" height="20" rx="10" fill={CREAM} stroke={EDGE} strokeWidth="2" />
      <circle r={R} fill={CREAM} stroke={EDGE} strokeWidth="2" />
      <circle r={R - 6} fill={g.liquid} />
      <CupArt art={g.art} R={R - 6} liquid={g.liquid} />
    </g>
  );
}

function Tea({ g, shadow }) {
  return (
    <g>
      <Shadow on={shadow} r={54} />
      <circle r="54" fill="#eadfca" />
      <circle r="48" fill="#f7eedd" />
      <rect x="26" y="-34" width="13" height="13" rx="2" fill="#fff" stroke={EDGE} transform="rotate(18 32 -28)" />
      <rect x="32" y="-22" width="13" height="13" rx="2" fill="#fff" stroke={EDGE} transform="rotate(-8 38 -16)" />
      <circle r="24" fill="#c98f55" />
      <circle r="20" fill={g.color} />
      <circle r="20" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="2" />
      <path d="M-12 -8A14 14 0 0 1 0 -15" stroke="rgba(255,255,255,.5)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M-44 20L-14 30" stroke="#c9ccd0" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Glass({ g, shadow }) {
  const ice = [[-18, -14, 18, 10], [8, -22, 16, -14], [-8, 8, 17, 22], [16, 6, 14, -6]];
  return (
    <g>
      <Shadow on={shadow} r={44} />
      <circle r="44" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.6)" strokeWidth="3" />
      <circle r="38" fill={g.liquid} opacity="0.96" />
      {g.ice && ice.map(([x, y, s, r], i) => (
        <rect key={i} x={x} y={y} width={s} height={s} rx="4" fill="rgba(255,255,255,.34)" stroke="rgba(255,255,255,.7)" strokeWidth="1.5" transform={`rotate(${r} ${x + s / 2} ${y + s / 2})`} />
      ))}
      {g.garnish === "lemon" && (
        <g transform="translate(-14 -6)">
          <circle r="16" fill="#f4d35e" stroke="#e8b923" strokeWidth="2" />
          <path d="M0 -14V14M-14 0H14M-10 -10L10 10M10 -10L-10 10" stroke="#fff3b0" strokeWidth="1.5" />
        </g>
      )}
      {g.garnish === "mint" && (
        <g fill="#4f8f4a">
          <ellipse cx="-8" cy="-4" rx="13" ry="7" transform="rotate(-30 -8 -4)" />
          <ellipse cx="8" cy="-2" rx="13" ry="7" transform="rotate(25 8 -2)" />
          <ellipse cx="0" cy="8" rx="12" ry="6" fill="#67a85f" />
        </g>
      )}
      {g.garnish === "seeds" && [[-14, -10], [-2, -18], [10, -8], [-8, 4], [8, 8], [-18, 10], [0, 18]].map(([x, y], i) => (
        <g key={i}><circle cx={x} cy={y} r="5" fill="#d1172f" /><circle cx={x - 1.5} cy={y - 1.5} r="1.5" fill="#ff9aa8" /></g>
      ))}
      {g.garnish === "cream" && (
        <g><circle r="22" fill="#f7efe2" /><path d="M-14 -4Q0 -16 14 -4M-12 6Q0 -4 12 6" stroke="#e4d3b5" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M-16 0L16 -2" stroke="#4a2418" strokeWidth="2.5" strokeLinecap="round" /></g>
      )}
      <path d="M-32 -20A36 36 0 0 1 -10 -34" stroke="rgba(255,255,255,.55)" strokeWidth="4" strokeLinecap="round" fill="none" />
      {g.straw && (<g><path d="M8 -6L30 -40" stroke={g.straw} strokeWidth="6" strokeLinecap="round" /><circle cx="8" cy="-6" r="4.5" fill="none" stroke={g.straw} strokeWidth="2.5" /></g>)}
    </g>
  );
}

function Croissant({ shadow }) {
  const rx = [12, 15, 18, 15, 12], ry = [8, 10, 12, 10, 8];
  const fill = ["#d08a43", "#d99a4f", "#e0a65a", "#d99a4f", "#d08a43"];
  return (
    <Plate shadow={shadow}>
      {[0, 1, 2, 3, 4].map((i) => {
        const th = (i - 2) * 30, rad = (th * Math.PI) / 180;
        return <ellipse key={i} cx={36 * Math.sin(rad)} cy={-34 * Math.cos(rad) + 16} rx={rx[i] + 3} ry={ry[i] + 2} fill={fill[i]} stroke="#b86f2b" strokeWidth="1.5" transform={`rotate(${th} ${36 * Math.sin(rad)} ${-34 * Math.cos(rad) + 16})`} />;
      })}
      <path d="M-26 2Q-12 -8 -2 -12M-6 -12Q8 -8 20 2" stroke="#b86f2b" strokeWidth="1.5" fill="none" opacity="0.6" />
    </Plate>
  );
}

function Cheesecake({ shadow }) {
  return (
    <Plate shadow={shadow}>
      <path d="M0 34L-40 -26Q0 -46 40 -26Z" fill="#f4dfae" stroke="#e0c283" strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 24L-30 -20Q0 -34 30 -20Z" fill="#f9ebc6" />
      <path d="M-26 -18Q0 -30 26 -18" stroke="#a3182e" strokeWidth="5" fill="none" opacity="0.7" strokeLinecap="round" />
      {[[-14, -16], [2, -22], [16, -14], [-2, -6]].map(([x, y], i) => (<g key={i}><circle cx={x} cy={y} r="5.5" fill="#a3182e" /><circle cx={x - 1.5} cy={y - 1.5} r="1.6" fill="#ff9aa8" /></g>))}
    </Plate>
  );
}

function AnarCake({ shadow }) {
  return (
    <Plate shadow={shadow}>
      <path d="M0 34L-40 -26Q0 -46 40 -26Z" fill="#4a2018" stroke="#2f120d" strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 24L-30 -20Q0 -34 30 -20Z" fill="#7a1d2e" />
      {[[-14, -14], [0, -22], [14, -14], [-6, -4], [8, -2], [0, 8], [-16, -2], [18, -6]].map(([x, y], i) => (<g key={i}><circle cx={x} cy={y} r="4.6" fill="#d1172f" /><circle cx={x - 1.3} cy={y - 1.3} r="1.4" fill="#ff9aa8" /></g>))}
      <ellipse cx="22" cy="14" rx="8" ry="4" fill="#b8864b" transform="rotate(-20 22 14)" />
    </Plate>
  );
}

function Brownie({ shadow }) {
  return (
    <Plate shadow={shadow}>
      <g transform="rotate(-12)">
        <rect x="-32" y="-32" width="64" height="64" rx="9" fill="#3b1d14" />
        <path d="M-22 -14L-4 -20M6 -4L22 -12M-18 12L0 6M8 20L22 14" stroke="#5c3123" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="14" cy="-18" rx="9" ry="5" fill="#b8864b" transform="rotate(25 14 -18)" />
        {[[-20, -22], [-8, 4], [18, 8], [-22, 20]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill="#f7efe2" opacity="0.8" />)}
      </g>
    </Plate>
  );
}

function Cookie({ shadow }) {
  return (
    <Plate shadow={shadow}>
      <circle r="32" fill="#d29a5e" stroke="#b87a3d" strokeWidth="2" />
      {[[-14, -12], [8, -18], [16, 2], [-4, 6], [-18, 12], [10, 18], [-2, -4]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="6" ry="4.6" fill="#4a2418" transform={`rotate(${i * 37} ${x} ${y})`} />)}
    </Plate>
  );
}

function Fries({ g, shadow }) {
  return (
    <Plate shadow={shadow} r={60}>
      <rect x="-40" y="-32" width="80" height="64" rx="12" fill="#f7ecd3" stroke="#b3122b" strokeWidth="3" />
      {Array.from({ length: 24 }).map((_, i) => {
        const x = ((i * 29) % 52) - 26, y = ((i * 17) % 28) - 14, rot = ((i * 47) % 60) - 30;
        return <rect key={i} x="-3" y="-20" width="6" height="40" rx="3" fill={i % 2 ? "#f6c84c" : "#e8a317"} stroke="#c98a10" strokeWidth="0.8" transform={`translate(${x} ${y}) rotate(${rot})`} />;
      })}
      {g.cheese && (
        <g fill="none" stroke="#f8a02c" strokeWidth="7" strokeLinecap="round" opacity="0.92">
          <path d="M-30 -8q8 -10 16 0t16 0t16 0t16 0" />
          <path d="M-26 10q8 -10 16 0t16 0t16 0" />
        </g>
      )}
    </Plate>
  );
}

function Toast({ shadow }) {
  return (
    <Plate shadow={shadow} r={62}>
      <g transform="rotate(14)">
        <path d="M-36 -30L30 -30L-36 36Z" fill="#e8bd7a" stroke="#c9954a" strokeWidth="3" strokeLinejoin="round" transform="translate(-3 -3)" />
        <path d="M36 -22L36 36L-30 36Z" fill="#e8bd7a" stroke="#c9954a" strokeWidth="3" strokeLinejoin="round" transform="translate(3 3)" />
        <path d="M-30 30L24 -24" stroke="#f6c84c" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
        <path d="M-6 36L36 -6" stroke="#f6c84c" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
      </g>
    </Plate>
  );
}

function Sandwich({ shadow }) {
  return (
    <Plate shadow={shadow} r={62}>
      <g transform="rotate(-10)">
        <path d="M-38 30L-38 -30L26 30Z" fill="#f1d9a8" stroke="#c9a566" strokeWidth="3" strokeLinejoin="round" transform="translate(-4 4)" />
        <path d="M-38 -30L26 30" stroke="#6b8e4e" strokeWidth="6" strokeLinecap="round" transform="translate(-4 4)" />
        <path d="M-34 -22L18 30" stroke="#e29a9a" strokeWidth="5" strokeLinecap="round" transform="translate(-4 4)" />
        <path d="M38 -30L38 30L-26 -30Z" fill="#f1d9a8" stroke="#c9a566" strokeWidth="3" strokeLinejoin="round" transform="translate(4 -4)" />
        <path d="M38 30L-26 -30" stroke="#6b8e4e" strokeWidth="6" strokeLinecap="round" transform="translate(4 -4)" />
        <circle cx="-6" cy="0" r="3.4" fill="#b3122b" />
      </g>
    </Plate>
  );
}

export default function Glyph({ g, shadow = false }) {
  switch (g.t) {
    case "cup": return <Cup g={g} shadow={shadow} />;
    case "tea": return <Tea g={g} shadow={shadow} />;
    case "glass": return <Glass g={g} shadow={shadow} />;
    case "croissant": return <Croissant shadow={shadow} />;
    case "cheesecake": return <Cheesecake shadow={shadow} />;
    case "anarcake": return <AnarCake shadow={shadow} />;
    case "brownie": return <Brownie shadow={shadow} />;
    case "cookie": return <Cookie shadow={shadow} />;
    case "fries": return <Fries g={g} shadow={shadow} />;
    case "toast": return <Toast shadow={shadow} />;
    case "sandwich": return <Sandwich shadow={shadow} />;
    default: return null;
  }
}

export function MiniGlyph({ g, size = 56 }) {
  return (
    <svg className="mini-glyph" viewBox="-64 -64 128 128" width={size} height={size} aria-hidden="true" focusable="false">
      <Glyph g={g} />
    </svg>
  );
}
