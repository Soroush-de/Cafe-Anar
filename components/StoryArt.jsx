// تصویرسازی قصه‌ی انار: شخصیت‌ها و صحنه‌ها با SVG.
const INK = "#260a10";

function Face({ mood = "smile", y = 4 }) {
  const eye = (x) => (
    <g key={x}>
      <circle cx={x} cy={y} r="6.5" fill="#fff" />
      <circle cx={x + 1} cy={y + 1} r="3.2" fill={INK} />
    </g>
  );
  return (
    <g>
      {mood === "sleepy" ? (
        <g stroke={INK} strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d={`M-14 ${y}q5 4 10 0`} /><path d={`M4 ${y}q5 4 10 0`} />
        </g>
      ) : (
        [-9, 9].map(eye)
      )}
      {mood === "open" && <ellipse cx="0" cy={y + 15} rx="5" ry="6" fill={INK} />}
      {mood === "wow" && <ellipse cx="0" cy={y + 14} rx="4" ry="5" fill={INK} />}
      {(mood === "smile" || mood === "sleepy") && <path d={`M-7 ${y + 12}Q0 ${y + 19} 7 ${y + 12}`} stroke={INK} strokeWidth="2.6" strokeLinecap="round" fill="none" />}
      <circle cx="-17" cy={y + 10} r="4" fill="#ff8da1" opacity="0.55" />
      <circle cx="17" cy={y + 10} r="4" fill="#ff8da1" opacity="0.55" />
    </g>
  );
}

export function Anarak({ x = 0, y = 0, s = 1, mood = "smile", rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="0" cy="46" rx="24" ry="5" fill="#000" opacity="0.14" />
      <path d="M0 -34C22 -34 30 -10 26 12C22 34 8 44 0 44C-8 44 -22 34 -26 12C-30 -10 -22 -34 0 -34Z" fill="#b3122b" stroke={INK} strokeWidth="3" />
      <path d="M-15 -20C-20 -8 -20 4 -17 12" stroke="#ef6b80" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M-8 -33L-12 -47L0 -39L12 -47L8 -33Z" fill="#7a1d2e" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <Face mood={mood} />
    </g>
  );
}

export function Bean({ x = 0, y = 0, s = 1, mood = "smile", rot = -10 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="48" rx="26" ry="5" fill="#000" opacity="0.14" />
      <g transform={`rotate(${rot})`}>
        <ellipse rx="29" ry="38" fill="#7a4a2b" stroke={INK} strokeWidth="3" />
        <path d="M-3 -34C9 -12 -9 12 3 34" stroke="#3f2415" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <g transform="translate(-9 0)"><Face mood={mood} y={-2} /></g>
      </g>
    </g>
  );
}

export function Croissant({ x = 0, y = 0, s = 1, mood = "smile" }) {
  const rx = [14, 18, 22, 18, 14], ry = [11, 14, 17, 14, 11];
  const fill = ["#d08a43", "#d99a4f", "#e5ad62", "#d99a4f", "#d08a43"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="34" rx="46" ry="5" fill="#000" opacity="0.14" />
      {[0, 1, 2, 3, 4].map((i) => {
        const th = (i - 2) * 32, r = (th * Math.PI) / 180;
        const cx = 40 * Math.sin(r), cy = -34 * Math.cos(r) + 24;
        return <ellipse key={i} cx={cx} cy={cy} rx={rx[i]} ry={ry[i]} fill={fill[i]} stroke={INK} strokeWidth="3" transform={`rotate(${th} ${cx} ${cy})`} />;
      })}
      <g transform="translate(0 -4) scale(0.9)"><Face mood={mood} y={0} /></g>
    </g>
  );
}

function PlaneTree({ x, y = 250, s = 1, c = "#6f7d5a" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-9" y="-70" width="18" height="76" rx="6" fill="#8a6a4a" stroke={INK} strokeWidth="3" />
      <circle cx="0" cy="-110" r="46" fill={c} stroke={INK} strokeWidth="3" />
      <circle cx="-38" cy="-84" r="30" fill={c} stroke={INK} strokeWidth="3" />
      <circle cx="38" cy="-84" r="30" fill={c} stroke={INK} strokeWidth="3" />
      <circle cx="0" cy="-110" r="43" fill={c} />
    </g>
  );
}

function Dome({ x, y, s = 1, c = "#2f9a98" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-48" y="-6" width="96" height="40" fill="#e9d3a8" stroke={INK} strokeWidth="3" />
      <path d="M-44 -6A44 44 0 0 1 44 -6Z" fill={c} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M0 -50V-66" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="0" cy="-69" r="4" fill="#f4d35e" stroke={INK} strokeWidth="2" />
      <path d="M-14 -6V34M14 -6V34" stroke="#c9ad7c" strokeWidth="3" />
    </g>
  );
}

function Steam({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.85">
      <path d="M-14 0q-8 -12 0 -22t0 -20" /><path d="M0 0q-8 -12 0 -22t0 -20" /><path d="M14 0q-8 -12 0 -22t0 -20" />
    </g>
  );
}

function Sun({ x, y, r = 42 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 12} fill="#f9c46b" opacity="0.35" />
      <circle cx={x} cy={y} r={r} fill="#f9c46b" stroke={INK} strokeWidth="3" />
    </g>
  );
}

// ۱) باغ
export function Scene1() {
  const seeds = [[0, 0], [24, -10], [-24, -8], [10, 26], [-12, 28], [38, 18], [-38, 16], [0, -34], [26, -34], [-26, -34]];
  return (
    <svg viewBox="0 0 880 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="تصویر: دانه‌ی کوچکی کنار انار شکافته، رو به گنبدی دور">
      <rect width="880" height="400" fill="#f6dcb4" />
      <Sun x={760} y={92} />
      <Dome x={640} y={250} s={1.1} />
      <rect y="300" width="880" height="100" fill="#8c9a6a" />
      <path d="M0 300H880" stroke={INK} strokeWidth="3" />
      <g>
        <rect x="140" y="170" width="22" height="140" rx="8" fill="#6b4a32" stroke={INK} strokeWidth="3" />
        {[[150, 140, 76], [96, 190, 56], [208, 186, 58]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#6f7d5a" stroke={INK} strokeWidth="3" />)}
        {[[120, 120], [180, 150], [90, 196], [210, 200], [150, 100]].map(([cx, cy], i) => (<g key={i}><circle cx={cx} cy={cy} r="13" fill="#b3122b" stroke={INK} strokeWidth="3" /><path d={`M${cx - 4} ${cy - 12}l4 -6 4 6`} stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" /></g>))}
      </g>
      <g transform="translate(400 258)">
        <circle r="78" fill="#8a1a2d" stroke={INK} strokeWidth="4" />
        <circle r="66" fill="#f0dcbb" stroke={INK} strokeWidth="2.5" />
        {seeds.map(([x, y], i) => (<g key={i}><circle cx={x} cy={y} r="11" fill="#d1172f" stroke="#7a0f20" strokeWidth="2" /><circle cx={x - 3} cy={y - 3} r="3" fill="#ff9aa8" /></g>))}
      </g>
      <Anarak x={560} y={296} s={1.5} mood="wow" />
    </svg>
  );
}

// ۲) خیابان
export function Scene2() {
  return (
    <svg viewBox="0 0 440 330" preserveAspectRatio="xMidYMid slice" role="img" aria-label="تصویر: دانه‌ی انار در حال قل خوردن زیر درخت‌های چهارباغ">
      <rect width="440" height="330" fill="#f3e2c6" />
      <Dome x={330} y={190} s={0.8} />
      <path d="M30 60q40 -24 80 0t80 0" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.9" />
      <path d="M60 96q30 -16 60 0t60 0" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
      <rect y="236" width="440" height="94" fill="#cdb99b" />
      <path d="M0 236H440" stroke={INK} strokeWidth="3" />
      <path d="M0 290H440" stroke="#fff" strokeWidth="5" strokeDasharray="22 18" opacity="0.8" />
      <PlaneTree x={64} y={246} s={1} />
      <PlaneTree x={380} y={246} s={0.9} c="#7f8f5f" />
      <g stroke={INK} strokeWidth="4" strokeLinecap="round" opacity="0.7"><path d="M100 262h50M80 284h60M110 300h40" /></g>
      <Anarak x={230} y={262} s={1.2} mood="open" rot={-24} />
    </svg>
  );
}

// ۳) فنجانِ دانه‌ی قهوه
export function Scene3() {
  return (
    <svg viewBox="0 0 440 330" preserveAspectRatio="xMidYMid slice" role="img" aria-label="تصویر: دانه‌ی قهوه‌ی خواب‌آلود روی سنگ و انارک کنارش">
      <rect width="440" height="330" fill="#efd3b0" />
      <PlaneTree x={380} y={250} s={0.8} c="#7f8f5f" />
      <rect y="250" width="440" height="80" fill="#cdb99b" />
      <path d="M0 250H440" stroke={INK} strokeWidth="3" />
      <rect x="170" y="212" width="130" height="50" rx="16" fill="#b9a584" stroke={INK} strokeWidth="3" />
      <Steam x={238} y={150} />
      <Bean x={236} y={176} s={1.35} mood="sleepy" />
      <Anarak x={100} y={252} s={1.15} mood="open" />
    </svg>
  );
}

// ۴) کروسان خسته
export function Scene4() {
  return (
    <svg viewBox="0 0 440 330" preserveAspectRatio="xMidYMid slice" role="img" aria-label="تصویر: کروسان خسته با کیسه‌ی کوچک و انارک">
      <rect width="440" height="330" fill="#e9d3a8" />
      <g fill="#f6e8c8" stroke={INK} strokeWidth="3">
        <path d="M20 250V120a40 40 0 0 1 80 0V250Z" /><path d="M120 250V100a40 40 0 0 1 80 0V250Z" /><path d="M220 250V120a40 40 0 0 1 80 0V250Z" /><path d="M320 250V100a40 40 0 0 1 80 0V250Z" />
      </g>
      <g fill="#2f9a98" opacity="0.5"><path d="M34 250V122a26 26 0 0 1 52 0V250Z" /><path d="M234 250V122a26 26 0 0 1 52 0V250Z" /></g>
      <rect y="250" width="440" height="80" fill="#cdb99b" />
      <path d="M0 250H440" stroke={INK} strokeWidth="3" />
      <g transform="translate(330 236)"><rect x="-18" y="-22" width="36" height="34" rx="6" fill="#b3122b" stroke={INK} strokeWidth="3" /><path d="M-10 -22q10 -18 20 0" fill="none" stroke={INK} strokeWidth="3" /></g>
      <Croissant x={236} y={246} s={1.35} mood="sleepy" />
      <Anarak x={96} y={252} s={1.15} mood="smile" />
    </svg>
  );
}

// ۵) ساختن میز
export function Scene5() {
  return (
    <svg viewBox="0 0 440 330" preserveAspectRatio="xMidYMid slice" role="img" aria-label="تصویر: سه دوست زیر چراغ، کنار پنجره‌ای رو به گنبد، میزی می‌چینند">
      <rect width="440" height="330" fill="#f0d9b5" />
      <path d="M150 200V90a70 70 0 0 1 140 0V200Z" fill="#bfe3e0" stroke={INK} strokeWidth="3" />
      <Dome x={220} y={182} s={0.55} />
      <path d="M220 0V38" stroke={INK} strokeWidth="3" />
      <path d="M196 62a24 24 0 0 1 48 0Z" fill="#c98f55" stroke={INK} strokeWidth="3" />
      <circle cx="220" cy="68" r="5" fill="#ffd98a" />
      <rect y="262" width="440" height="68" fill="#b98b5e" />
      <path d="M0 262H440" stroke={INK} strokeWidth="3" />
      <g>
        <rect x="120" y="226" width="200" height="16" rx="5" fill="#7a4a2b" stroke={INK} strokeWidth="3" />
        <path d="M140 242V292M300 242V292" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M140 242V292M300 242V292" stroke="#7a4a2b" strokeWidth="4" strokeLinecap="round" />
      </g>
      <Bean x={78} y={248} s={1} mood="open" rot={14} />
      <Anarak x={220} y={184} s={0.95} mood="smile" />
      <Croissant x={364} y={250} s={0.95} mood="smile" />
    </svg>
  );
}

// ۶) شب، کافه
export function Scene6() {
  return (
    <svg viewBox="0 0 880 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="تصویر: شبِ کافه‌ی انار با پنجره‌ی روشن و صندلی خالی کنار پنجره">
      <rect width="880" height="400" fill="#2a0b12" />
      {[[80, 50], [180, 110], [300, 40], [620, 60], [740, 120], [820, 40], [520, 100]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" fill="#fff3d6" opacity="0.8" />)}
      <circle cx="760" cy="80" r="30" fill="#f9e7b0" stroke={INK} strokeWidth="3" />
      <g opacity="0.9"><Dome x={120} y={270} s={1} c="#1f6f6e" /></g>
      <PlaneTree x={60} y={310} s={1.1} c="#3d4a33" />
      <rect y="320" width="880" height="80" fill="#3a1018" />
      <path d="M0 320H880" stroke="#000" strokeWidth="3" />
      <g>
        <rect x="270" y="110" width="340" height="210" fill="#7a1d2e" stroke={INK} strokeWidth="4" />
        <rect x="300" y="170" width="200" height="120" rx="8" fill="#f6c86b" stroke={INK} strokeWidth="4" />
        <rect x="518" y="190" width="60" height="130" rx="6" fill="#4a1621" stroke={INK} strokeWidth="3" />
        <path d="M400 170V290M300 230H500" stroke={INK} strokeWidth="3" />
        <rect x="310" y="60" width="260" height="60" rx="12" fill="#f7efe2" stroke={INK} strokeWidth="4" />
        <text x="440" y="103" textAnchor="middle" fontSize="40" fontWeight="900" fill="#7a1d2e">انار</text>
        {[290, 330, 370, 410, 450, 490, 530, 570].map((x, i) => <circle key={i} cx={x} cy="132" r="5" fill="#ffd98a" />)}
        <g transform="translate(440 264)" opacity="0.85">
          <rect x="-18" y="-16" width="36" height="6" rx="3" fill="#7a4a2b" /><path d="M-14 -10V14M14 -10V14" stroke="#7a4a2b" strokeWidth="5" /><path d="M-14 -16V-46" stroke="#7a4a2b" strokeWidth="5" />
        </g>
      </g>
      <Anarak x={650} y={326} s={1.35} mood="smile" />
      <Bean x={728} y={328} s={1.2} mood="smile" />
      <Croissant x={806} y={322} s={0.78} mood="smile" />
    </svg>
  );
}
