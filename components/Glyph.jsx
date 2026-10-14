// شکل‌های بالا-به-پایینِ نوشیدنی و خوراکی؛ همه با SVG، مرکز در (۰،۰) و شعاع تقریبی ۶۰.
// هر شکل را یک آبجکت `glyph` با فیلد `type` توصیف می‌کند؛ بقیه‌ی فیلدها رنگ و جزئیات همان نوع‌اند.
const CREAM = "#fbf5ea";
const EDGE = "#e2d5bd";
const CHOCOLATE = "#4a2418";

const range = (count) => Array.from({ length: count }, (_, i) => i);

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

/* ---------- نوشیدنی‌ها ---------- */

function CupArt({ art, radius }) {
  switch (art) {
    case "crema":
      return (<><circle r={radius} fill="#9b6a3c" /><circle r={radius * 0.72} fill="#7b4c26" /><circle r={radius * 0.3} fill="#5e3719" opacity="0.7" /></>);
    case "heart":
      return <path d="M0 16C-26 -2 -16 -26 0 -11 16 -26 26 -2 0 16Z" fill="#f5e7d0" />;
    case "foam":
      return (
        <>
          <circle r={radius} fill="#ead4ae" />
          <circle r={radius * 0.82} fill="#f4e6c9" />
          {[[-8, -6], [6, -10], [2, 6], [-12, 8], [12, 2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill="#6b3f24" opacity="0.7" />)}
        </>
      );
    case "cream":
      return (
        <>
          <circle r={radius} fill="#f7efe2" />
          <path d="M-16 0a16 16 0 1 1 16 16a10 10 0 1 1-10-10" fill="none" stroke="#e4d3b5" strokeWidth="5" strokeLinecap="round" />
          <path d="M-20 -8L20 8M-18 6L18 -10" stroke={CHOCOLATE} strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          <circle cx="-14" cy="-14" r="5" fill="#f3b9c4" />
          <circle cx="12" cy="-12" r="5" fill="#fbf5ea" />
        </>
      );
    case "scoop":
      return (
        <>
          <circle r={radius * 0.62} fill="#f6e8c5" stroke="rgba(0,0,0,.12)" strokeWidth="1.5" />
          <circle cx="-7" cy="-7" r="4.5" fill="rgba(255,255,255,.6)" />
          <path d="M-10 8Q0 14 12 5" stroke="#7b4c26" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case "dust":
      return (
        <>
          {range(14).map((i) => {
            const angle = i * 2.4;
            const distance = ((i * 7) % 20) + 2;
            return <circle key={i} cx={Math.cos(angle) * distance} cy={Math.sin(angle) * distance} r="1.8" fill="#9a5a2c" opacity="0.8" />;
          })}
        </>
      );
    default:
      return null;
  }
}

function Cup({ glyph, shadow }) {
  const radius = glyph.mug ? 40 : 36;
  const hasSaucer = !glyph.mug;
  return (
    <g>
      <Shadow on={shadow} r={hasSaucer ? 56 : radius + 4} />
      {hasSaucer && (<><circle r="56" fill="#eadfca" /><circle r="50" fill="#f7eedd" /></>)}
      <rect x={radius - 6} y="-10" width="26" height="20" rx="10" fill={CREAM} stroke={EDGE} strokeWidth="2" />
      <circle r={radius} fill={CREAM} stroke={EDGE} strokeWidth="2" />
      <circle r={radius - 6} fill={glyph.liquid} />
      <CupArt art={glyph.art} radius={radius - 6} />
    </g>
  );
}

function Tea({ glyph, shadow }) {
  return (
    <g>
      <Shadow on={shadow} r={54} />
      <circle r="54" fill="#eadfca" />
      <circle r="48" fill="#f7eedd" />
      <rect x="26" y="-34" width="13" height="13" rx="2" fill="#fff" stroke={EDGE} transform="rotate(18 32 -28)" />
      <rect x="32" y="-22" width="13" height="13" rx="2" fill="#fff" stroke={EDGE} transform="rotate(-8 38 -16)" />
      <circle r="24" fill="#c98f55" />
      <circle r="20" fill={glyph.color} />
      <circle r="20" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="2" />
      <path d="M-12 -8A14 14 0 0 1 0 -15" stroke="rgba(255,255,255,.5)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M-44 20L-14 30" stroke="#c9ccd0" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

// فرنچ‌پرس از بالا: بدنه‌ی شیشه‌ای، درپوش رنگی، دسته و فنجان کوچک کنارش
function Teapot({ glyph, shadow }) {
  return (
    <Plate shadow={shadow} r={60}>
      <rect x="22" y="-9" width="34" height="18" rx="9" fill="#2b2b2b" />
      <path d="M-26 -26L-44 -38L-34 -18Z" fill="#cfd5d9" stroke="#aab2b8" strokeWidth="2" strokeLinejoin="round" />
      <circle r="32" fill="#e8ecee" stroke="#aab2b8" strokeWidth="2.5" />
      <circle r="26" fill={glyph.color} />
      <circle r="26" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
      <circle r="7" fill="#2b2b2b" />
      <circle r="3" fill="#8a8f93" />
      <path d="M-18 -14A22 22 0 0 1 -4 -22" stroke="rgba(255,255,255,.6)" strokeWidth="3" strokeLinecap="round" fill="none" />
    </Plate>
  );
}

const CITRUS = {
  lemon: { fill: "#f4d35e", edge: "#e8b923", lines: "#fff3b0" },
  lime: { fill: "#8cc152", edge: "#5f9a2f", lines: "#d9f3a8" },
  orange: { fill: "#f59e42", edge: "#d97a1c", lines: "#ffd7a1" },
};

function CitrusSlice({ kind, x, y }) {
  const { fill, edge, lines } = CITRUS[kind];
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="16" fill={fill} stroke={edge} strokeWidth="2" />
      <path d="M0 -14V14M-14 0H14M-10 -10L10 10M10 -10L-10 10" stroke={lines} strokeWidth="1.5" />
    </g>
  );
}

function Garnish({ glyph }) {
  const { garnish } = glyph;
  if (CITRUS[garnish]) return <CitrusSlice kind={garnish} x={-14} y={-6} />;

  switch (garnish) {
    case "mint":
      return (
        <g fill="#4f8f4a">
          <ellipse cx="-8" cy="-4" rx="13" ry="7" transform="rotate(-30 -8 -4)" />
          <ellipse cx="8" cy="-2" rx="13" ry="7" transform="rotate(25 8 -2)" />
          <ellipse cx="0" cy="8" rx="12" ry="6" fill="#67a85f" />
        </g>
      );
    case "seeds":
      return [[-14, -10], [-2, -18], [10, -8], [-8, 4], [8, 8], [-18, 10], [0, 18]].map(([x, y], i) => (
        <g key={i}><circle cx={x} cy={y} r="5" fill="#d1172f" /><circle cx={x - 1.5} cy={y - 1.5} r="1.5" fill="#ff9aa8" /></g>
      ));
    case "cream":
      return (
        <g>
          <circle r="22" fill="#f7efe2" />
          <path d="M-14 -4Q0 -16 14 -4M-12 6Q0 -4 12 6" stroke="#e4d3b5" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M-16 0L16 -2" stroke={glyph.drizzle || CHOCOLATE} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case "strawberry":
      return (
        <g transform="translate(-10 -4)">
          <path d="M0 16C-18 2 -14 -14 0 -10 14 -14 18 2 0 16Z" fill="#d1172f" />
          <path d="M-6 -12L0 -20 6 -12Z" fill="#4f8f4a" />
          {[[-6, -2], [4, -3], [-1, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.3" fill="#ffd6dc" />)}
        </g>
      );
    case "pineapple":
      return (
        <g transform="translate(-12 -6)">
          <circle r="15" fill="#f7d154" stroke="#e0a82e" strokeWidth="2" />
          <circle r="4.5" fill="#fff0a8" />
          <path d="M0 -14V-5M0 5V14M-14 0H-5M5 0H14" stroke="#e0a82e" strokeWidth="1.4" />
        </g>
      );
    default:
      return null;
  }
}

const ICE_CUBES = [[-18, -14, 18, 10], [8, -22, 16, -14], [-8, 8, 17, 22], [16, 6, 14, -6]];

function Glass({ glyph, shadow }) {
  const { straw } = glyph;
  return (
    <g>
      <Shadow on={shadow} r={44} />
      <circle r="44" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.6)" strokeWidth="3" />
      <circle r="38" fill={glyph.liquid} opacity="0.96" />
      {glyph.ice && ICE_CUBES.map(([x, y, size, angle], i) => (
        <rect key={i} x={x} y={y} width={size} height={size} rx="4" fill="rgba(255,255,255,.34)" stroke="rgba(255,255,255,.7)" strokeWidth="1.5" transform={`rotate(${angle} ${x + size / 2} ${y + size / 2})`} />
      ))}
      <Garnish glyph={glyph} />
      <path d="M-32 -20A36 36 0 0 1 -10 -34" stroke="rgba(255,255,255,.55)" strokeWidth="4" strokeLinecap="round" fill="none" />
      {straw && (<g><path d="M8 -6L30 -40" stroke={straw} strokeWidth="6" strokeLinecap="round" /><circle cx="8" cy="-6" r="4.5" fill="none" stroke={straw} strokeWidth="2.5" /></g>)}
    </g>
  );
}

/* ---------- صبحانه و غذا ---------- */

function FriedEgg({ x, y, angle = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path d="M-22 -4C-26 -20 -8 -28 6 -22C22 -26 30 -8 24 4C28 18 8 26 -4 22C-18 28 -30 14 -22 -4Z" fill="#fffaf0" stroke={EDGE} strokeWidth="1.5" />
      <circle r="9" fill="#f5a623" />
      <circle cx="-3" cy="-3" r="3" fill="#ffd27a" />
    </g>
  );
}

function Sausage({ x, y, angle }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <ellipse rx="20" ry="6.5" fill="#a5462c" stroke="#7c2f1b" strokeWidth="1.5" />
      <path d="M-12 -2Q0 -4 12 -2" stroke="#d98a63" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Omelette({ glyph }) {
  return (
    <g transform="rotate(-8)">
      <path d="M-38 10A38 30 0 0 1 38 10Q0 28 -38 10Z" fill="#f3c243" stroke="#d99d1c" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-26 6Q0 -12 26 6" stroke="#fbe08a" strokeWidth="4" fill="none" strokeLinecap="round" />
      {glyph.tomato && [[-18, 4], [-4, -4], [12, 0], [22, 8], [2, 10]].map(([x, y], i) => <rect key={i} x={x - 4} y={y - 4} width="8" height="8" rx="2" fill="#c8202f" transform={`rotate(${i * 25} ${x} ${y})`} />)}
      {glyph.bacon && [[-20, -2, -20], [8, -6, 15]].map(([x, y, angle], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <rect x="-13" y="-4" width="26" height="8" rx="4" fill="#b84a3a" />
          <path d="M-10 0H10" stroke="#f1c1a4" strokeWidth="2" />
        </g>
      ))}
      {glyph.cheese && <path d="M-26 14q8 -8 16 0t16 0t16 0" fill="none" stroke="#f8a02c" strokeWidth="5" strokeLinecap="round" />}
    </g>
  );
}

function Egg({ glyph, shadow }) {
  return (
    <Plate shadow={shadow} r={60}>
      {glyph.style === "omelette" ? (
        <Omelette glyph={glyph} />
      ) : glyph.sausage ? (
        <>
          <FriedEgg x={-14} y={-10} angle={-10} scale={0.85} />
          <FriedEgg x={-10} y={20} angle={12} scale={0.7} />
          <Sausage x={24} y={-14} angle={-70} />
          <Sausage x={34} y={-8} angle={-76} />
        </>
      ) : (
        <>
          <FriedEgg x={-12} y={-8} angle={-10} />
          <FriedEgg x={14} y={14} angle={14} scale={0.85} />
        </>
      )}
    </Plate>
  );
}

function BreakfastPlatter({ shadow }) {
  return (
    <Plate shadow={shadow} r={62}>
      <rect x="10" y="10" width="30" height="30" rx="6" fill="#e8bd7a" stroke="#c9954a" strokeWidth="2" transform="rotate(14 25 25)" />
      <ellipse cx="-22" cy="20" rx="19" ry="13" fill="#b5532c" stroke="#8a3a1a" strokeWidth="1.5" />
      {[[-30, 16], [-22, 24], [-14, 16], [-24, 14]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="3.5" ry="2.4" fill="#e8a26f" />)}
      <rect x="-6" y="-6" width="30" height="20" rx="5" fill="#e8949a" stroke="#c9707a" strokeWidth="1.5" transform="rotate(-8)" />
      <FriedEgg x={-22} y={-16} angle={-10} scale={0.78} />
      <Sausage x={22} y={-26} angle={-18} />
      <Sausage x={26} y={-14} angle={-10} />
    </Plate>
  );
}

function Toast({ glyph, shadow }) {
  const filling = glyph.filling || "#f6c84c";
  return (
    <Plate shadow={shadow} r={62}>
      <g transform="rotate(14)">
        <path d="M-36 -30L30 -30L-36 36Z" fill="#e8bd7a" stroke="#c9954a" strokeWidth="3" strokeLinejoin="round" transform="translate(-3 -3)" />
        <path d="M36 -22L36 36L-30 36Z" fill="#e8bd7a" stroke="#c9954a" strokeWidth="3" strokeLinejoin="round" transform="translate(3 3)" />
        <path d="M-30 30L24 -24" stroke={filling} strokeWidth="7" strokeLinecap="round" opacity="0.9" />
        <path d="M-6 36L36 -6" stroke={filling} strokeWidth="7" strokeLinecap="round" opacity="0.9" />
        {glyph.nuts && [[-12, 12], [6, -6], [20, 12], [-24, 24]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="5" ry="3.6" fill="#a8743a" transform={`rotate(${i * 40} ${x} ${y})`} />)}
      </g>
    </Plate>
  );
}

function Sandwich({ glyph, shadow }) {
  const { meat = "#e29a9a" } = glyph;
  return (
    <Plate shadow={shadow} r={62}>
      <g transform="rotate(-10)">
        <path d="M-38 30L-38 -30L26 30Z" fill="#f1d9a8" stroke="#c9a566" strokeWidth="3" strokeLinejoin="round" transform="translate(-4 4)" />
        <path d="M-38 -30L26 30" stroke="#6b8e4e" strokeWidth="6" strokeLinecap="round" transform="translate(-4 4)" />
        <path d="M-34 -22L18 30" stroke={meat} strokeWidth="5" strokeLinecap="round" transform="translate(-4 4)" />
        <path d="M38 -30L38 30L-26 -30Z" fill="#f1d9a8" stroke="#c9a566" strokeWidth="3" strokeLinejoin="round" transform="translate(4 -4)" />
        <path d="M38 30L-26 -30" stroke="#6b8e4e" strokeWidth="6" strokeLinecap="round" transform="translate(4 -4)" />
        {glyph.grill && (
          <g stroke="#8a5a2c" strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
            <path d="M-30 14L-12 -4M-22 22L-2 2M30 -14L12 4M22 -22L2 -2" />
          </g>
        )}
        {glyph.pick ? (
          <g><path d="M-6 8L14 -22" stroke="#d9a441" strokeWidth="2.5" strokeLinecap="round" /><circle cx="14" cy="-22" r="4" fill="#b3122b" /></g>
        ) : (
          <circle cx="-6" cy="0" r="3.4" fill="#b3122b" />
        )}
      </g>
    </Plate>
  );
}

function Fries({ glyph, shadow }) {
  return (
    <Plate shadow={shadow} r={60}>
      <rect x="-40" y="-32" width="80" height="64" rx="12" fill="#f7ecd3" stroke="#b3122b" strokeWidth="3" />
      {range(24).map((i) => {
        const x = ((i * 29) % 52) - 26;
        const y = ((i * 17) % 28) - 14;
        const angle = ((i * 47) % 60) - 30;
        return <rect key={i} x="-3" y="-20" width="6" height="40" rx="3" fill={i % 2 ? "#f6c84c" : "#e8a317"} stroke="#c98a10" strokeWidth="0.8" transform={`translate(${x} ${y}) rotate(${angle})`} />;
      })}
      {glyph.cheese && (
        <g fill="none" stroke="#f8a02c" strokeWidth="7" strokeLinecap="round" opacity="0.92">
          <path d="M-30 -8q8 -10 16 0t16 0t16 0t16 0" />
          <path d="M-26 10q8 -10 16 0t16 0t16 0" />
        </g>
      )}
      {glyph.ham && (
        <g>
          {[[-18, -6, -12], [4, 10, 10], [18, -10, 20]].map(([x, y, angle], i) => <rect key={i} x={x - 9} y={y - 6} width="18" height="12" rx="3" fill="#e8949a" stroke="#c9707a" strokeWidth="1.2" transform={`rotate(${angle} ${x} ${y})`} />)}
          {[[-26, 14], [10, -20], [26, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill={i === 1 ? "#4f8f4a" : "#f6c84c"} />)}
        </g>
      )}
    </Plate>
  );
}

/* ---------- بیکری، کوکی و کیک ---------- */

function Croissant({ glyph, shadow }) {
  const radiusX = [12, 15, 18, 15, 12];
  const radiusY = [8, 10, 12, 10, 8];
  const fill = ["#d08a43", "#d99a4f", "#e0a65a", "#d99a4f", "#d08a43"];
  return (
    <Plate shadow={shadow}>
      {glyph.lettuce && <path d="M-34 24Q-44 4 -26 -4Q-14 -22 6 -14Q30 -16 34 6Q38 26 14 30Q-14 40 -34 24Z" fill="#7fb35a" stroke="#5f9a2f" strokeWidth="2" />}
      {range(5).map((i) => {
        const theta = (i - 2) * 30;
        const radian = (theta * Math.PI) / 180;
        const cx = 36 * Math.sin(radian);
        const cy = -34 * Math.cos(radian) + 16;
        return <ellipse key={i} cx={cx} cy={cy} rx={radiusX[i] + 3} ry={radiusY[i] + 2} fill={fill[i]} stroke="#b86f2b" strokeWidth="1.5" transform={`rotate(${theta} ${cx} ${cy})`} />;
      })}
      <path d="M-26 2Q-12 -8 -2 -12M-6 -12Q8 -8 20 2" stroke="#b86f2b" strokeWidth="1.5" fill="none" opacity="0.6" />
      {glyph.drizzle && (
        <g fill="none" stroke={glyph.drizzle} strokeWidth="4" strokeLinecap="round">
          <path d="M-30 -8Q-14 -22 0 -8T30 -8" />
          <path d="M-24 6Q-10 -6 2 6T26 6" />
        </g>
      )}
      {glyph.fruit && [[-14, -2], [4, -6], [16, 4]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.5" fill={i === 1 ? "#f5e7b0" : "#c8202f"} stroke="#fff" strokeWidth="1.2" />)}
      {glyph.lettuce && <path d="M-8 -2Q4 -10 14 0" stroke="#fff4c8" strokeWidth="6" strokeLinecap="round" fill="none" />}
    </Plate>
  );
}

// رول دارچینی از بالا: مارپیچ خمیر، با رگه‌های روکش
function Roll({ glyph, shadow }) {
  return (
    <Plate shadow={shadow}>
      <circle r="34" fill="#d9a05b" stroke="#b86f2b" strokeWidth="2.5" />
      <path d="M-4 0a5 5 0 0 1 10 0a10 10 0 0 1 -20 0a15 15 0 0 1 30 0a20 20 0 0 1 -40 0a25 25 0 0 1 50 0" transform="translate(-5 0)" fill="none" stroke="#a8601f" strokeWidth="4" strokeLinecap="round" />
      {glyph.glaze && (
        <g fill="none" stroke={glyph.glaze} strokeWidth="5" strokeLinecap="round" opacity="0.92">
          <path d="M-26 -14Q-12 -24 2 -14T28 -14" />
          <path d="M-30 2Q-14 -8 0 2T30 2" />
          <path d="M-24 18Q-10 8 4 18T26 18" />
        </g>
      )}
    </Plate>
  );
}

function Cookie({ glyph, shadow }) {
  const { dough = "#d29a5e", chip = CHOCOLATE } = glyph;
  return (
    <Plate shadow={shadow}>
      <circle r="32" fill={dough} stroke="#b87a3d" strokeWidth="2" />
      {[[-14, -12], [8, -18], [16, 2], [-4, 6], [-18, 12], [10, 18], [-2, -4]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="6" ry="4.6" fill={chip} transform={`rotate(${i * 37} ${x} ${y})`} />)}
    </Plate>
  );
}

const BAR_TOPPINGS = {
  seeds: (i) => <ellipse key={i} rx="2.6" ry="1.5" fill="#fff3d6" />,
  nuts: (i) => <circle key={i} r="3.4" fill="#c58b4a" />,
  coconut: (i) => <ellipse key={i} rx="3.2" ry="1.4" fill="#fffaf0" />,
  pistachio: (i) => <circle key={i} r="3" fill="#8aa84a" />,
};

function Bar({ glyph, shadow }) {
  const topping = BAR_TOPPINGS[glyph.topping];
  return (
    <Plate shadow={shadow}>
      <g transform="rotate(-18)">
        <rect x="-38" y="-17" width="76" height="34" rx="9" fill={glyph.base} stroke="rgba(0,0,0,.25)" strokeWidth="2" />
        {glyph.drizzle && <path d="M-32 -6L30 -10M-30 6L32 2" stroke={glyph.drizzle} strokeWidth="3.5" strokeLinecap="round" />}
        {topping && range(12).map((i) => (
          <g key={i} transform={`translate(${-30 + (i % 6) * 12} ${i < 6 ? -7 : 7}) rotate(${i * 53})`}>{topping(i)}</g>
        ))}
      </g>
    </Plate>
  );
}

function Cheesecake({ glyph, shadow }) {
  const { body = "#f4dfae", top = "#f9ebc6" } = glyph;
  return (
    <Plate shadow={shadow}>
      <path d="M0 34L-40 -26Q0 -46 40 -26Z" fill={body} stroke="rgba(0,0,0,.18)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 24L-30 -20Q0 -34 30 -20Z" fill={top} />
      {glyph.sauce && <path d="M-26 -18Q0 -30 26 -18" stroke={glyph.sauce} strokeWidth="5" fill="none" opacity="0.8" strokeLinecap="round" />}
      {glyph.berries && [[-14, -16], [2, -22], [16, -14], [-2, -6]].map(([x, y], i) => (<g key={i}><circle cx={x} cy={y} r="5.5" fill="#a3182e" /><circle cx={x - 1.5} cy={y - 1.5} r="1.6" fill="#ff9aa8" /></g>))}
      {glyph.crumb && [[-12, -12], [0, -18], [12, -10], [-2, -2], [8, 4], [-10, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.8" fill="#c98f55" />)}
    </Plate>
  );
}

/* ---------- بستنی و دسر ---------- */

function Scoop({ glyph, shadow }) {
  return (
    <Plate shadow={shadow}>
      <g transform="rotate(30)">
        <rect x="14" y="-12" width="34" height="22" rx="4" fill="#e8c58a" stroke="#c9954a" strokeWidth="1.5" />
        <path d="M22 -12V10M30 -12V10M38 -12V10" stroke="#c9954a" strokeWidth="1.2" />
      </g>
      <circle r="30" fill={glyph.color} stroke="rgba(0,0,0,.18)" strokeWidth="2" />
      <path d="M-20 -6Q-6 -22 12 -14M-22 8Q-8 -4 14 4" stroke="rgba(255,255,255,.4)" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="-12" cy="-14" r="5" fill="rgba(255,255,255,.45)" />
    </Plate>
  );
}

// دسر ظرفی از بالا: لایه‌های هم‌مرکز، رنگ‌ها از بیرون به داخل
function DessertCup({ glyph, shadow }) {
  const radii = [38, 28, 17];
  return (
    <g>
      <Shadow on={shadow} r={46} />
      <circle r="44" fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.65)" strokeWidth="3" />
      {glyph.layers.map((color, i) => <circle key={i} r={radii[i]} fill={color} />)}
      <circle r="6" fill={CREAM} />
      <path d="M-30 -20A36 36 0 0 1 -10 -34" stroke="rgba(255,255,255,.55)" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Tiramisu({ glyph, shadow }) {
  return (
    <Plate shadow={shadow}>
      <rect x="-30" y="-24" width="60" height="56" rx="8" fill="#e8d2a8" />
      <rect x="-30" y="22" width="60" height="10" rx="5" fill="#4a2c1c" />
      <rect x="-30" y="16" width="60" height="6" fill="#f7efe2" />
      <rect x="-30" y="-30" width="60" height="52" rx="8" fill={glyph.top} stroke="rgba(0,0,0,.18)" strokeWidth="2" />
      {range(14).map((i) => <circle key={i} cx={((i * 23) % 46) - 23} cy={((i * 13) % 36) - 20} r="1.8" fill={glyph.dust} opacity="0.85" />)}
      <ellipse cx="14" cy="-14" rx="8" ry="4.5" fill="#4f8f4a" transform="rotate(-25 14 -14)" />
    </Plate>
  );
}

function Strawberry({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 11C-13 2 -10 -9 0 -6 10 -9 13 2 0 11Z" fill="#d1172f" />
      <path d="M-4 -8L0 -14 4 -8Z" fill="#4f8f4a" />
    </g>
  );
}

function DessertBoard({ glyph, shadow }) {
  return (
    <g>
      <Shadow on={shadow} r={60} />
      <rect x="-52" y="-40" width="104" height="80" rx="16" fill="#b98a55" stroke="#8a6234" strokeWidth="2.5" />
      <path d="M-44 -20H44M-44 0H44M-44 20H44" stroke="#a37845" strokeWidth="1.5" opacity="0.7" />
      <path d="M-40 28Q-20 8 0 24T40 10" stroke="#3b1d14" strokeWidth="5" fill="none" strokeLinecap="round" />
      {glyph.scoop && (<g><circle cx="-24" cy="-6" r="15" fill="#f6e8c5" stroke="rgba(0,0,0,.15)" strokeWidth="1.5" /><circle cx="-29" cy="-11" r="4" fill="rgba(255,255,255,.5)" /></g>)}
      {glyph.croissant && <ellipse cx="-24" cy="-6" rx="17" ry="9" fill="#d99a4f" stroke="#b86f2b" strokeWidth="1.5" transform="rotate(-20 -24 -6)" />}
      <Strawberry x={4} y={-22} />
      <Strawberry x={30} y={-4} />
      {[[8, 0], [20, 10]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill="#f5e7b0" stroke="#d9c27a" strokeWidth="1.5" />)}
      {[[-4, 26, 10], [30, 26, -8], [-34, -28, 14]].map(([x, y, angle], i) => <rect key={i} x={x - 6} y={y - 6} width="12" height="12" rx="3" fill="#fffaf0" stroke="#eadfca" strokeWidth="1" transform={`rotate(${angle} ${x} ${y})`} />)}
    </g>
  );
}

/* ---------- افزودنی‌ها ---------- */

// بطری سیروپ از بالا: بدنه‌ی رنگی، در پوش و پمپ
function Syrup({ glyph, shadow }) {
  return (
    <g>
      <Shadow on={shadow} r={34} />
      <rect x="10" y="-5" width="34" height="10" rx="5" fill="#2b2b2b" transform="rotate(-24)" />
      <circle r="30" fill={glyph.color} stroke="rgba(0,0,0,.2)" strokeWidth="2.5" />
      <circle r="21" fill="rgba(255,255,255,.18)" />
      <circle r="12" fill="#2b2b2b" />
      <circle r="5" fill="#8a8f93" />
      <path d="M-22 -14A26 26 0 0 1 -8 -26" stroke="rgba(255,255,255,.55)" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}

function ServiceTray({ shadow }) {
  return (
    <g>
      <Shadow on={shadow} r={56} />
      <rect x="-56" y="-12" width="14" height="24" rx="7" fill="#b8864b" />
      <rect x="42" y="-12" width="14" height="24" rx="7" fill="#b8864b" />
      <rect x="-48" y="-34" width="96" height="68" rx="16" fill="#3b1d14" stroke="#b8864b" strokeWidth="3" />
      <rect x="-40" y="-26" width="80" height="52" rx="10" fill="#4a2418" />
      <rect x="-38" y="-18" width="22" height="22" rx="3" fill="#fbf5ea" transform="rotate(-14 -27 -7)" />
      <circle cx="4" cy="0" r="19" fill="#eadfca" />
      <circle cx="4" cy="0" r="12" fill={CREAM} stroke={EDGE} strokeWidth="1.5" />
      <circle cx="4" cy="0" r="8" fill="#3b2112" />
      <circle cx="32" cy="8" r="9" fill="#d29a5e" stroke="#b87a3d" strokeWidth="1.5" />
      <circle cx="30" cy="5" r="1.8" fill={CHOCOLATE} />
      <circle cx="35" cy="10" r="1.8" fill={CHOCOLATE} />
    </g>
  );
}

const GLYPHS = {
  cup: Cup,
  tea: Tea,
  teapot: Teapot,
  glass: Glass,
  egg: Egg,
  platter: BreakfastPlatter,
  toast: Toast,
  sandwich: Sandwich,
  fries: Fries,
  croissant: Croissant,
  roll: Roll,
  cookie: Cookie,
  bar: Bar,
  cheesecake: Cheesecake,
  scoop: Scoop,
  dessertCup: DessertCup,
  tiramisu: Tiramisu,
  board: DessertBoard,
  syrup: Syrup,
  tray: ServiceTray,
};

export default function Glyph({ glyph, shadow = false }) {
  const Shape = GLYPHS[glyph.type];
  return Shape ? <Shape glyph={glyph} shadow={shadow} /> : null;
}

export function MiniGlyph({ glyph, size = 56 }) {
  return (
    <svg className="mini-glyph" viewBox="-64 -64 128 128" width={size} height={size} aria-hidden="true" focusable="false">
      <Glyph glyph={glyph} />
    </svg>
  );
}
