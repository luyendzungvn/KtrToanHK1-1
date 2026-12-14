// Crisp custom SVG illustrations matching the Grade 1 math exam
const SVG_ART = (() => {
  const fishIcon = (x, y, color, stripe) => `
    <g transform="translate(${x},${y})">
      <polygon points="-14,0 -22,-7 -22,7" fill="${stripe}" stroke="#334155" stroke-width="1.4"/>
      <ellipse cx="0" cy="0" rx="14" ry="9" fill="${color}" stroke="#334155" stroke-width="1.5"/>
      <path d="M-4,-8 Q0,0 -4,8" fill="none" stroke="${stripe}" stroke-width="2.5"/>
      <circle cx="7" cy="-2" r="2" fill="#1e293b"/>
    </g>
  `;

  const fishBowls = () => `
    <svg viewBox="0 0 380 155" width="380" height="155" role="img" aria-label="Hai bể cá: bể trái có 2 con cá, bể phải có 4 con cá">
      <polygon points="10,145 45,105 335,105 370,145" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
      <!-- Left bowl -->
      <g transform="translate(110,75)">
        <circle cx="0" cy="0" r="52" fill="#e0f2fe" stroke="#334155" stroke-width="2.2"/>
        <ellipse cx="0" cy="-46" rx="28" ry="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <path d="M-46,-14 Q0,-6 46,-14" fill="none" stroke="#38bdf8" stroke-width="2"/>
        ${fishIcon(-14, -6, '#fde047', '#0284c7')}
        ${fishIcon(16, 16, '#fde047', '#0284c7')}
      </g>
      <!-- Right bowl -->
      <g transform="translate(270,75)">
        <circle cx="0" cy="0" r="52" fill="#e0f2fe" stroke="#334155" stroke-width="2.2"/>
        <ellipse cx="0" cy="-46" rx="28" ry="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <path d="M-46,-14 Q0,-6 46,-14" fill="none" stroke="#38bdf8" stroke-width="2"/>
        ${fishIcon(-16, -10, '#f472b6', '#db2777')}
        ${fishIcon(18, -12, '#f472b6', '#db2777')}
        ${fishIcon(-14, 18, '#f472b6', '#db2777')}
        ${fishIcon(18, 18, '#f472b6', '#db2777')}
      </g>
    </svg>
  `;

  const candyJars = () => `
    <svg viewBox="0 0 420 140" width="420" height="140" role="img" aria-label="Ba hộp kẹo A, B, C">
      <!-- Jar A (Full) -->
      <g transform="translate(70,75)">
        <ellipse cx="0" cy="10" rx="46" ry="44" fill="#f0f9ff" stroke="#475569" stroke-width="2.2"/>
        <g>
          <circle cx="-18" cy="12" r="8" fill="#ef4444"/><circle cx="0" cy="18" r="8" fill="#22c55e"/>
          <circle cx="18" cy="14" r="8" fill="#eab308"/><circle cx="-12" cy="30" r="8" fill="#3b82f6"/>
          <circle cx="8" cy="32" r="8" fill="#ec4899"/><circle cx="24" cy="28" r="7" fill="#a855f7"/>
          <circle cx="-24" cy="26" r="7" fill="#f97316"/><circle cx="-8" cy="-2" r="8" fill="#14b8a6"/>
          <circle cx="12" cy="0" r="8" fill="#f43f5e"/><circle cx="26" cy="4" r="7" fill="#eab308"/>
          <circle cx="-26" cy="4" r="7" fill="#8b5cf6"/>
        </g>
        <rect x="-26" y="-45" width="52" height="16" rx="6" fill="#facc15" stroke="#475569" stroke-width="2"/>
        <text x="0" y="-32" text-anchor="middle" font-weight="900" font-size="15" fill="#1e293b">A</text>
      </g>
      <!-- Jar B (Empty) -->
      <g transform="translate(210,75)">
        <rect x="-40" y="-34" width="80" height="86" rx="18" fill="#e0f2fe" fill-opacity="0.7" stroke="#475569" stroke-width="2.2"/>
        <rect x="-26" y="-46" width="52" height="16" rx="6" fill="#c084fc" stroke="#475569" stroke-width="2"/>
        <text x="0" y="-33" text-anchor="middle" font-weight="900" font-size="15" fill="#1e293b">B</text>
      </g>
      <!-- Jar C (Some) -->
      <g transform="translate(350,75)">
        <ellipse cx="0" cy="10" rx="46" ry="44" fill="#f0f9ff" stroke="#475569" stroke-width="2.2"/>
        <g>
          <rect x="-22" y="14" width="16" height="10" rx="3" fill="#facc15" stroke="#713f12" stroke-width="1.2"/>
          <rect x="-2" y="22" width="16" height="10" rx="3" fill="#fb7185" stroke="#881337" stroke-width="1.2"/>
          <rect x="14" y="10" width="14" height="10" rx="3" fill="#4ade80" stroke="#14532d" stroke-width="1.2"/>
          <rect x="-12" y="29" width="16" height="10" rx="3" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1.2"/>
        </g>
        <rect x="-26" y="-45" width="52" height="16" rx="6" fill="#84cc16" stroke="#475569" stroke-width="2"/>
        <text x="0" y="-32" text-anchor="middle" font-weight="900" font-size="15" fill="#1e293b">C</text>
      </g>
    </svg>
  `;

  const ballIcon = (size = 54) => `
    <svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-label="Quả bóng rổ">
      <circle cx="40" cy="40" r="34" fill="#ea580c" stroke="#7c2d12" stroke-width="2.5"/>
      <path d="M6,40 H74 M40,6 V74 M16,16 Q40,40 16,64 M64,16 Q40,40 64,64" fill="none" stroke="#7c2d12" stroke-width="2"/>
    </svg>
  `;

  const dieCubeIcon = (size = 54) => `
    <svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-label="Xúc xắc">
      <polygon points="14,24 46,24 46,66 14,66" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
      <polygon points="14,24 30,12 62,12 46,24" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
      <polygon points="46,24 62,12 62,54 46,66" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
      <circle cx="30" cy="45" r="6" fill="#dc2626"/>
      <circle cx="38" cy="18" r="2.5" fill="#dc2626"/>
      <circle cx="28" cy="18" r="2.5" fill="#dc2626"/>
      <circle cx="48" cy="18" r="2.5" fill="#dc2626"/>
      <circle cx="54" cy="34" r="2.5" fill="#dc2626"/>
      <circle cx="54" cy="46" r="2.5" fill="#dc2626"/>
    </svg>
  `;

  const rubikIcon = (size = 54) => `
    <svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-label="Khối Rubik">
      <polygon points="14,26 46,26 46,66 14,66" fill="#3b82f6" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="14,26 30,12 62,12 46,26" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="46,26 62,12 62,52 46,66" fill="#facc15" stroke="#1e293b" stroke-width="1.8"/>
      <path d="M25,26 V66 M35,26 V66 M14,39 H46 M14,52 H46" stroke="#ffffff" stroke-width="1.4"/>
      <path d="M25,26 L41,12 M35,26 L51,12 M46,39 L62,25 M46,52 L62,38" stroke="#ffffff" stroke-width="1.4"/>
    </svg>
  `;

  const cakeCubeIcon = (size = 54) => `
    <svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-label="Miếng bánh hình lập phương">
      <polygon points="14,30 46,30 46,66 14,66" fill="#78350f" stroke="#451a03" stroke-width="1.8"/>
      <polygon points="46,30 62,18 62,54 46,66" fill="#92400e" stroke="#451a03" stroke-width="1.8"/>
      <path d="M14,30 H46 L62,18 L30,18 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="1.5"/>
      <path d="M14,30 V42 Q22,48 30,40 Q38,48 46,42 V30 Z" fill="#f472b6"/>
      <circle cx="38" cy="21" r="5" fill="#dc2626"/>
    </svg>
  `;

  const cubeQuestionGallery = () => `
    <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:center;">
      ${ballIcon(64)} ${dieCubeIcon(64)} ${cakeCubeIcon(64)} ${rubikIcon(64)}
    </div>
  `;

  const frogIcon = (x, y) => `
    <g transform="translate(${x},${y})">
      <ellipse cx="0" cy="8" rx="18" ry="6" fill="#bef264" stroke="#4d7c0f" stroke-width="1.5"/>
      <ellipse cx="0" cy="-2" rx="9" ry="8" fill="#65a30d" stroke="#365314" stroke-width="1.4"/>
      <circle cx="-4" cy="-9" r="3" fill="#ffffff" stroke="#365314" stroke-width="1.2"/>
      <circle cx="4" cy="-9" r="3" fill="#ffffff" stroke="#365314" stroke-width="1.2"/>
      <circle cx="-4" cy="-9" r="1.2" fill="#0f172a"/>
      <circle cx="4" cy="-9" r="1.2" fill="#0f172a"/>
    </g>
  `;

  const frogPonds = () => `
    <svg viewBox="0 0 460 135" width="460" height="135" role="img" aria-label="Ba hồ ếch A có 3 con, B có 5 con, C có 6 con">
      <!-- Pond A (3 frogs) -->
      <g transform="translate(75,65)">
        <ellipse cx="0" cy="12" rx="64" ry="30" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
        ${frogIcon(-24, 0)} ${frogIcon(22, -4)} ${frogIcon(0, 18)}
        <text x="0" y="60" text-anchor="middle" font-weight="900" font-size="16" fill="#1e293b">A</text>
      </g>
      <!-- Pond B (5 frogs) -->
      <g transform="translate(225,65)">
        <ellipse cx="0" cy="12" rx="70" ry="32" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
        ${frogIcon(-32, -4)} ${frogIcon(0, -10)} ${frogIcon(32, -4)}
        ${frogIcon(-16, 18)} ${frogIcon(18, 18)}
        <text x="0" y="60" text-anchor="middle" font-weight="900" font-size="16" fill="#1e293b">B</text>
      </g>
      <!-- Pond C (6 frogs) -->
      <g transform="translate(380,65)">
        <ellipse cx="0" cy="12" rx="74" ry="32" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
        ${frogIcon(-38, -6)} ${frogIcon(-6, -12)} ${frogIcon(28, -8)}
        ${frogIcon(-26, 18)} ${frogIcon(6, 18)} ${frogIcon(40, 14)}
        <text x="0" y="60" text-anchor="middle" font-weight="900" font-size="16" fill="#1e293b">C</text>
      </g>
    </svg>
  `;

  const trainFiveCars = () => `
    <svg viewBox="0 0 460 110" width="460" height="110" role="img" aria-label="Đoàn tàu có các toa ghi số 6, ô trống, 8, ô trống, 10">
      <!-- Engine -->
      <g transform="translate(10,20)">
        <rect x="20" y="25" width="52" height="38" rx="6" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
        <rect x="44" y="10" width="28" height="26" rx="4" fill="#38bdf8" stroke="#1e293b" stroke-width="2"/>
        <rect x="24" y="8" width="12" height="18" fill="#1d4ed8" stroke="#1e293b" stroke-width="2"/>
        <circle cx="32" cy="68" r="8" fill="#475569" stroke="#0f172a" stroke-width="2"/>
        <circle cx="58" cy="68" r="8" fill="#475569" stroke="#0f172a" stroke-width="2"/>
      </g>
      ${[
        { val: '6', color: '#fbbf24' },
        { val: '?', color: '#fde047' },
        { val: '8', color: '#a3e635' },
        { val: '?', color: '#60a5fa' },
        { val: '10', color: '#f9a8d4' },
      ]
        .map((c, i) => {
          const x = 92 + i * 72;
          return `
            <line x1="${x - 8}" y1="68" x2="${x}" y2="68" stroke="#334155" stroke-width="3"/>
            <rect x="${x}" y="32" width="64" height="46" rx="6" fill="${c.color}" stroke="#1e293b" stroke-width="2"/>
            <rect x="${x + 14}" y="40" width="36" height="30" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
            <text x="${x + 32}" y="61" text-anchor="middle" font-weight="900" font-size="18" fill="#1e293b">${c.val}</text>
            <circle cx="${x + 16}" cy="86" r="8" fill="#475569" stroke="#0f172a" stroke-width="2"/>
            <circle cx="${x + 48}" cy="86" r="8" fill="#475569" stroke="#0f172a" stroke-width="2"/>
          `;
        })
        .join('')}
    </svg>
  `;

  const trainThreeCars = (a, b, c) => `
    <svg viewBox="0 0 340 96" width="320" height="90" role="img" aria-label="Đoàn tàu 3 toa ghi số ${a}, ${b}, ${c}">
      <g transform="translate(8,12)">
        <rect x="14" y="24" width="44" height="34" rx="6" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
        <rect x="36" y="10" width="22" height="22" rx="4" fill="#38bdf8" stroke="#1e293b" stroke-width="2"/>
        <rect x="18" y="8" width="10" height="16" fill="#facc15" stroke="#1e293b" stroke-width="2"/>
        <circle cx="24" cy="64" r="7" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
        <circle cx="48" cy="64" r="7" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
      </g>
      ${[
        { val: a, color: '#f9a8d4' },
        { val: b, color: '#38bdf8' },
        { val: c, color: '#fcd34d' },
      ]
        .map((car, i) => {
          const x = 80 + i * 82;
          return `
            <line x1="${x - 10}" y1="62" x2="${x}" y2="62" stroke="#334155" stroke-width="3"/>
            <rect x="${x}" y="12" width="38" height="28" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
            <text x="${x + 19}" y="32" text-anchor="middle" font-weight="900" font-size="18" fill="#1e3a8a">${car.val}</text>
            <rect x="${x - 6}" y="44" width="66" height="24" rx="5" fill="${car.color}" stroke="#1e293b" stroke-width="2"/>
            <circle cx="${x + 10}" cy="74" r="7" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
            <circle cx="${x + 44}" cy="74" r="7" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
          `;
        })
        .join('')}
    </svg>
  `;

  const veggiesGroup = (type) => {
    if (type === 'eggplant') {
      return `<svg viewBox="0 0 180 95" width="170" height="90" aria-label="5 quả cà tím">
        ${[
          [32, 30, -35],
          [72, 24, 0],
          [116, 36, 20],
          [50, 68, -45],
          [104, 72, 75],
        ]
          .map(
            ([x, y, r]) => `
          <g transform="translate(${x},${y}) rotate(${r})">
            <ellipse cx="0" cy="4" rx="11" ry="18" fill="#7e22ce" stroke="#4c1d95" stroke-width="1.6"/>
            <path d="M-7,-10 Q0,-20 7,-10 L0,-13 Z" fill="#65a30d" stroke="#365314" stroke-width="1.2"/>
          </g>`
          )
          .join('')}
      </svg>`;
    }
    if (type === 'cucumber') {
      return `<svg viewBox="0 0 180 95" width="170" height="90" aria-label="4 quả dưa chuột">
        ${[
          [42, 34, 42],
          [88, 28, 30],
          [124, 46, 36],
          [78, 70, -68],
        ]
          .map(
            ([x, y, r]) => `
          <g transform="translate(${x},${y}) rotate(${r})">
            <rect x="-8" y="-22" width="16" height="44" rx="8" fill="#65a30d" stroke="#365314" stroke-width="1.6"/>
            <line x1="-2" y1="-15" x2="-2" y2="15" stroke="#bef264" stroke-width="1.5"/>
          </g>`
          )
          .join('')}
      </svg>`;
    }
    return `<svg viewBox="0 0 200 95" width="190" height="90" aria-label="6 củ cà rốt">
      ${[
        [26, 48, -28],
        [56, 42, -20],
        [86, 36, 6],
        [116, 40, 14],
        [144, 46, 24],
        [170, 54, 30],
      ]
        .map(
          ([x, y, r]) => `
        <g transform="translate(${x},${y}) rotate(${r})">
          <polygon points="-7,-14 7,-14 0,24" fill="#f97316" stroke="#c2410c" stroke-width="1.4"/>
          <path d="M-3,-14 L-6,-26 M0,-14 L0,-28 M3,-14 L6,-26" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round"/>
        </g>`
        )
        .join('')}
    </svg>`;
  };

  const dotCard = (count, size = 58) => {
    const coords = {
      1: [[30, 30]],
      2: [[30, 18], [30, 42]],
      3: [[16, 16], [30, 30], [44, 44]],
      4: [[18, 18], [42, 18], [18, 42], [42, 42]],
      5: [[16, 16], [44, 16], [30, 30], [16, 44], [44, 44]],
      6: [[18, 15], [42, 15], [18, 30], [42, 30], [18, 45], [42, 45]],
      7: [[14, 15], [14, 30], [14, 45], [30, 30], [46, 15], [46, 30], [46, 45]],
      8: [[14, 15], [14, 30], [14, 45], [30, 21], [30, 39], [46, 15], [46, 30], [46, 45]],
      9: [[15, 15], [30, 15], [45, 15], [15, 30], [30, 30], [45, 30], [15, 45], [30, 45], [45, 45]],
    };
    const pts = coords[count] || [];
    return `<svg viewBox="0 0 60 60" width="${size}" height="${size}" aria-label="${count} chấm tròn">
      <rect x="2" y="2" width="56" height="56" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
      ${pts.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="5.2" fill="#dc2626"/>`).join('')}
    </svg>`;
  };

  const yellowDie = (count) => {
    const coords = {
      1: [[25, 25]],
      2: [[14, 36], [36, 14]],
      3: [[14, 36], [25, 25], [36, 14]],
      4: [[15, 15], [35, 15], [15, 35], [35, 35]],
      5: [[14, 14], [36, 14], [25, 25], [14, 36], [36, 36]],
      6: [[16, 13], [34, 13], [16, 25], [34, 25], [16, 37], [34, 37]],
    };
    return `<svg viewBox="0 0 50 50" width="46" height="46" aria-label="Mặt xúc xắc ${count} chấm">
      <rect x="2" y="2" width="46" height="46" rx="9" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
      ${(coords[count] || []).map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4.2" fill="#dc2626"/>`).join('')}
    </svg>`;
  };

  const animalGroup = (kind) => {
    if (kind === 'cats5') {
      return `<svg viewBox="0 0 140 70" width="130" height="65" aria-label="5 chú mèo">
        ${[[30, 18], [95, 18], [62, 36], [30, 54], [95, 54]]
          .map(
            ([x, y]) => `
          <g transform="translate(${x},${y})">
            <ellipse cx="0" cy="4" rx="14" ry="9" fill="#fdba74" stroke="#9a3412" stroke-width="1.3"/>
            <circle cx="8" cy="0" r="8" fill="#fed7aa" stroke="#9a3412" stroke-width="1.3"/>
            <polygon points="2,-6 5,-13 9,-7" fill="#fb923c"/><polygon points="9,-7 13,-13 15,-5" fill="#fb923c"/>
            <circle cx="6" cy="0" r="1.2" fill="#1e293b"/><circle cx="11" cy="0" r="1.2" fill="#1e293b"/>
          </g>`
          )
          .join('')}
      </svg>`;
    }
    if (kind === 'birds4') {
      return `<svg viewBox="0 0 130 70" width="125" height="65" aria-label="4 chú chim xanh">
        ${[[36, 20], [92, 20], [36, 52], [92, 52]]
          .map(
            ([x, y]) => `
          <g transform="translate(${x},${y})">
            <circle cx="0" cy="0" r="11" fill="#60a5fa" stroke="#1e40af" stroke-width="1.4"/>
            <polygon points="10,-3 18,0 10,3" fill="#f59e0b"/>
            <circle cx="4" cy="-3" r="1.8" fill="#0f172a"/>
          </g>`
          )
          .join('')}
      </svg>`;
    }
    if (kind === 'corn6') {
      return `<svg viewBox="0 0 140 70" width="130" height="65" aria-label="6 bắp ngô">
        ${[[26, 20], [70, 20], [114, 20], [26, 52], [70, 52], [114, 52]]
          .map(
            ([x, y]) => `
          <g transform="translate(${x},${y})">
            <ellipse cx="0" cy="0" rx="8" ry="13" fill="#facc15" stroke="#a16207" stroke-width="1.3"/>
            <path d="M-8,2 Q-4,14 0,13 Q4,14 8,2" fill="#22c55e" stroke="#15803d" stroke-width="1.2"/>
          </g>`
          )
          .join('')}
      </svg>`;
    }
    if (kind === 'worms4') {
      return `<svg viewBox="0 0 130 70" width="125" height="65" aria-label="4 chú sâu xanh">
        ${[[36, 20], [92, 20], [36, 52], [92, 52]]
          .map(
            ([x, y]) => `
          <g transform="translate(${x},${y})">
            <circle cx="-12" cy="2" r="6" fill="#84cc16" stroke="#3f6212" stroke-width="1.2"/>
            <circle cx="-4" cy="4" r="6" fill="#a3e635" stroke="#3f6212" stroke-width="1.2"/>
            <circle cx="6" cy="0" r="8" fill="#84cc16" stroke="#3f6212" stroke-width="1.3"/>
            <circle cx="9" cy="-2" r="1.4" fill="#0f172a"/>
          </g>`
          )
          .join('')}
      </svg>`;
    }
    if (kind === 'mice6') {
      return `<svg viewBox="0 0 140 70" width="130" height="65" aria-label="6 chú chuột xám">
        ${[[28, 20], [70, 20], [112, 20], [28, 52], [70, 52], [112, 52]]
          .map(
            ([x, y]) => `
          <g transform="translate(${x},${y})">
            <circle cx="-6" cy="-7" r="5" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
            <circle cx="6" cy="-7" r="5" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
            <ellipse cx="0" cy="4" rx="8" ry="10" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
            <circle cx="-3" cy="0" r="1.2" fill="#0f172a"/><circle cx="3" cy="0" r="1.2" fill="#0f172a"/>
          </g>`
          )
          .join('')}
      </svg>`;
    }
    // fish5
    return `<svg viewBox="0 0 140 70" width="130" height="65" aria-label="5 chú cá vàng">
      ${[[44, 18], [96, 18], [24, 50], [70, 50], [116, 50]]
        .map(([x, y]) => fishIcon(x, y, '#fb923c', '#facc15'))
        .join('')}
    </svg>`;
  };

  const countMatchArt = (kind) => {
    if (kind === 'balls2') {
      return `<svg viewBox="0 0 120 55" width="110" height="50" aria-label="2 quả bóng đá">
        ${[34, 86]
          .map(
            (cx) => `
          <circle cx="${cx}" cy="27" r="20" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <polygon points="${cx},18 ${cx + 7},24 ${cx + 4},33 ${cx - 4},33 ${cx - 7},24" fill="#0f172a"/>
        `
          )
          .join('')}
      </svg>`;
    }
    if (kind === 'empty0') {
      return `<svg viewBox="0 0 120 55" width="110" height="50" aria-label="Cái đĩa trống (0)">
        <ellipse cx="60" cy="30" rx="44" ry="16" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
        <ellipse cx="60" cy="30" rx="28" ry="9" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
      </svg>`;
    }
    if (kind === 'apples5') {
      return `<svg viewBox="0 0 140 55" width="130" height="50" aria-label="5 quả táo">
        ${[16, 43, 70, 97, 124]
          .map(
            (cx) => `
          <g transform="translate(${cx},30)">
            <circle cx="0" cy="2" r="10" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
            <path d="M0,-8 Q4,-16 9,-12 Q4,-7 0,-8" fill="#22c55e"/>
          </g>`
          )
          .join('')}
      </svg>`;
    }
    return `<svg viewBox="0 0 150 55" width="140" height="50" aria-label="6 củ cà rốt">
      ${[15, 39, 63, 87, 111, 135]
        .map(
          (cx) => `
        <g transform="translate(${cx},28)">
          <polygon points="-6,-10 6,-10 0,18" fill="#f97316" stroke="#c2410c" stroke-width="1.3"/>
          <path d="M-2,-10 L-4,-19 M2,-10 L4,-19" stroke="#16a34a" stroke-width="2"/>
        </g>`
        )
        .join('')}
    </svg>`;
  };

  const rabbitHeader = (expr) => `
    <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
      <svg viewBox="0 0 80 62" width="68" height="52" aria-hidden="true">
        <ellipse cx="26" cy="20" rx="7" ry="18" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <ellipse cx="54" cy="20" rx="7" ry="18" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <ellipse cx="26" cy="21" rx="3.5" ry="12" fill="#fbcfe8"/>
        <ellipse cx="54" cy="21" rx="3.5" ry="12" fill="#fbcfe8"/>
        <ellipse cx="40" cy="42" rx="22" ry="17" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <circle cx="32" cy="39" r="2.2" fill="#0f172a"/><circle cx="48" cy="39" r="2.2" fill="#0f172a"/>
        <ellipse cx="40" cy="45" rx="3" ry="2" fill="#fb7185"/>
      </svg>
      <span style="background:#fef3c7;border:2px solid #f59e0b;border-radius:12px;padding:3px 12px;font-weight:900;">${expr}</span>
    </div>
  `;

  // Geometry Section
  const shapeOptionSvg = (kind, label) => {
    const shapes = {
      circle: `<circle cx="35" cy="35" r="24" fill="#22c55e" stroke="#0f172a" stroke-width="2.5"/>`,
      oval: `<ellipse cx="35" cy="35" rx="28" ry="16" fill="#60a5fa" stroke="#0f172a" stroke-width="2.5"/>`,
      square: `<rect x="13" y="13" width="44" height="44" fill="#fbbf24" stroke="#0f172a" stroke-width="2.5"/>`,
      rect: `<rect x="8" y="18" width="54" height="34" fill="#38bdf8" stroke="#0f172a" stroke-width="2.5"/>`,
      triangle: `<polygon points="35,10 60,56 10,56" fill="#fb7185" stroke="#0f172a" stroke-width="2.5"/>`,
      triangle2: `<polygon points="12,14 58,28 24,58" fill="#a78bfa" stroke="#0f172a" stroke-width="2.5"/>`,
      diamond: `<polygon points="35,9 58,35 35,61 12,35" fill="#f97316" stroke="#0f172a" stroke-width="2.5"/>`,
    };
    return `<svg viewBox="0 0 70 70" width="54" height="54" aria-label="Hình ${label}">${shapes[kind] || ''}</svg>`;
  };

  const solids3D = () => `
    <svg viewBox="0 0 380 135" width="380" height="135" role="img" aria-label="Ba hình khối A, B, C">
      <!-- A: Rectangular prism -->
      <g transform="translate(20,14)">
        <polygon points="10,22 58,22 58,92 10,92" fill="#fb923c" stroke="#1e293b" stroke-width="1.8"/>
        <polygon points="10,22 28,8 76,8 58,22" fill="#fdba74" stroke="#1e293b" stroke-width="1.8"/>
        <polygon points="58,22 76,8 76,78 58,92" fill="#ea580c" stroke="#1e293b" stroke-width="1.8"/>
        <text x="42" y="115" text-anchor="middle" font-weight="900" font-size="16" fill="#1e293b">A</text>
      </g>
      <!-- B: Cube -->
      <g transform="translate(145,20)">
        <polygon points="10,24 68,24 68,82 10,82" fill="#fef08a" stroke="#1e293b" stroke-width="1.8"/>
        <polygon points="10,24 28,8 86,8 68,24" fill="#fef9c3" stroke="#1e293b" stroke-width="1.8"/>
        <polygon points="68,24 86,8 86,66 68,82" fill="#eab308" stroke="#1e293b" stroke-width="1.8"/>
        <text x="48" y="109" text-anchor="middle" font-weight="900" font-size="16" fill="#1e293b">B</text>
      </g>
      <!-- C: Cylinder -->
      <g transform="translate(280,14)">
        <rect x="14" y="22" width="52" height="68" fill="#ec4899" stroke="#1e293b" stroke-width="1.8"/>
        <ellipse cx="40" cy="90" rx="26" ry="9" fill="#db2777" stroke="#1e293b" stroke-width="1.8"/>
        <ellipse cx="40" cy="22" rx="26" ry="9" fill="#f9a8d4" stroke="#1e293b" stroke-width="1.8"/>
        <text x="40" y="115" text-anchor="middle" font-weight="900" font-size="16" fill="#1e293b">C</text>
      </g>
    </svg>
  `;

  const realObjectSvg = (kind) => {
    if (kind === 'clock') {
      return `<svg viewBox="0 0 80 80" width="66" height="66" aria-label="Đồng hồ treo tường">
        <circle cx="40" cy="40" r="34" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
        <text x="40" y="18" text-anchor="middle" font-size="9" font-weight="800">12</text>
        <text x="66" y="43" text-anchor="middle" font-size="9" font-weight="800">3</text>
        <text x="40" y="69" text-anchor="middle" font-size="9" font-weight="800">6</text>
        <text x="14" y="43" text-anchor="middle" font-size="9" font-weight="800">9</text>
        <line x1="40" y1="40" x2="26" y2="30" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
        <line x1="40" y1="40" x2="54" y2="24" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
        <circle cx="40" cy="40" r="3" fill="#dc2626"/>
      </svg>`;
    }
    if (kind === 'tile') {
      return `<svg viewBox="0 0 80 80" width="66" height="66" aria-label="Viên gạch hoa hình vuông">
        <rect x="8" y="8" width="64" height="64" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>
        <rect x="14" y="14" width="52" height="52" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="40" cy="40" r="14" fill="none" stroke="#475569" stroke-width="1.8"/>
        <polygon points="40,28 52,40 40,52 28,40" fill="none" stroke="#475569" stroke-width="1.8"/>
      </svg>`;
    }
    if (kind === 'sign') {
      return `<svg viewBox="0 0 80 80" width="66" height="66" aria-label="Biển báo giao thông hình tam giác">
        <polygon points="40,8 74,68 6,68" fill="#fef08a" stroke="#dc2626" stroke-width="5" stroke-linejoin="round"/>
        <path d="M33,56 V36 M33,56 L29,51 M33,56 L37,51" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
        <path d="M47,36 V56 M47,36 L43,41 M47,36 L51,41" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 110 70" width="90" height="58" aria-label="Khung ảnh hình chữ nhật">
      <rect x="8" y="10" width="94" height="50" fill="#ffffff" stroke="#0284c7" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="22" cy="48" r="6" fill="#93c5fd"/><circle cx="88" cy="22" r="6" fill="#93c5fd"/>
    </svg>`;
  };

  const geoCountFig4 = () => `
    <svg viewBox="0 0 180 140" width="180" height="140" role="img" aria-label="Hình gồm 2 hình vuông và 3 hình tam giác">
      <!-- Big square divided on diagonal + roof triangle + side square -->
      <rect x="24" y="54" width="66" height="66" fill="#fef08a" stroke="#1e293b" stroke-width="2.5"/>
      <line x1="24" y1="54" x2="90" y2="120" stroke="#1e293b" stroke-width="2.5"/>
      <polygon points="24,54 57,16 90,54" fill="#fca5a5" stroke="#1e293b" stroke-width="2.5"/>
      <rect x="90" y="76" width="44" height="44" fill="#bae6fd" stroke="#1e293b" stroke-width="2.5"/>
    </svg>
  `;

  const geoCountFig5 = () => `
    <svg viewBox="0 0 180 130" width="180" height="130" role="img" aria-label="Hình ghép 1 hình vuông và 4 hình tam giác">
      <rect x="65" y="40" width="50" height="50" fill="#fde68a" stroke="#1e293b" stroke-width="2.4"/>
      <polygon points="65,40 90,12 115,40" fill="#a7f3d0" stroke="#1e293b" stroke-width="2.4"/>
      <polygon points="65,40 30,65 65,90" fill="#bfdbfe" stroke="#1e293b" stroke-width="2.4"/>
      <polygon points="115,40 150,65 115,90" fill="#bfdbfe" stroke="#1e293b" stroke-width="2.4"/>
      <polygon points="65,90 90,118 115,90" fill="#fecaca" stroke="#1e293b" stroke-width="2.4"/>
    </svg>
  `;

  const geoCountFig6 = () => `
    <svg viewBox="0 0 190 130" width="190" height="130" role="img" aria-label="Hình gồm 2 hình chữ nhật và 2 hình tam giác">
      <rect x="35" y="45" width="90" height="60" fill="#bae6fd" stroke="#1e293b" stroke-width="2.4"/>
      <rect x="125" y="60" width="40" height="45" fill="#fde047" stroke="#1e293b" stroke-width="2.4"/>
      <polygon points="35,45 80,15 125,45" fill="#fca5a5" stroke="#1e293b" stroke-width="2.4"/>
      <polygon points="125,60 145,32 165,60" fill="#86efac" stroke="#1e293b" stroke-width="2.4"/>
    </svg>
  `;

  const flowerShape = () => `
    <svg viewBox="0 0 190 250" width="180" height="235" role="img" aria-label="Bông hoa gồm 6 hình tròn, 2 hình tam giác, 1 hình chữ nhật">
      <rect x="86" y="106" width="18" height="132" fill="#854d0e" stroke="#1e293b" stroke-width="2"/>
      <polygon points="14,194 46,162 82,210" fill="#16a34a" stroke="#1e293b" stroke-width="2"/>
      <polygon points="176,194 144,162 108,210" fill="#16a34a" stroke="#1e293b" stroke-width="2"/>
      <circle cx="95" cy="40" r="30" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
      <circle cx="44" cy="76" r="30" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
      <circle cx="146" cy="76" r="30" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
      <circle cx="64" cy="130" r="30" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
      <circle cx="126" cy="130" r="30" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
      <circle cx="95" cy="86" r="22" fill="#facc15" stroke="#1e293b" stroke-width="2"/>
    </svg>
  `;

  const mixedShapesFigure8 = () => `
    <svg viewBox="0 0 280 175" width="280" height="175" role="img" aria-label="Hình tổng hợp các hình phẳng và hình khối">
      <!-- 1 square, 2 triangles, 2 rectangles, 3 circles, 1 rect prism, 1 cube -->
      <!-- Left: little house/rocket: 1 rect + 1 triangle + 1 circle window -->
      <polygon points="22,60 56,22 90,60" fill="#f87171" stroke="#1e293b" stroke-width="2"/>
      <rect x="26" y="60" width="60" height="85" fill="#93c5fd" stroke="#1e293b" stroke-width="2"/>
      <circle cx="56" cy="92" r="14" fill="#fef08a" stroke="#1e293b" stroke-width="2"/>
      <!-- Middle: 1 square + 1 triangle roof + 2 circle wheels -->
      <rect x="108" y="80" width="50" height="50" fill="#a7f3d0" stroke="#1e293b" stroke-width="2"/>
      <polygon points="108,80 133,48 158,80" fill="#fdba74" stroke="#1e293b" stroke-width="2"/>
      <circle cx="120" cy="144" r="12" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
      <circle cx="146" cy="144" r="12" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
      <!-- Right: 1 rectangular prism + 1 cube -->
      <g transform="translate(184,30)">
        <polygon points="0,18 32,18 32,74 0,74" fill="#fb923c" stroke="#1e293b" stroke-width="1.8"/>
        <polygon points="0,18 14,6 46,6 32,18" fill="#fdba74" stroke="#1e293b" stroke-width="1.8"/>
        <polygon points="32,18 46,6 46,62 32,74" fill="#ea580c" stroke="#1e293b" stroke-width="1.8"/>
      </g>
      <g transform="translate(228,96)">
        <polygon points="0,14 34,14 34,48 0,48" fill="#fef08a" stroke="#1e293b" stroke-width="1.8"/>
        <polygon points="0,14 12,2 46,2 34,14" fill="#fef9c3" stroke="#1e293b" stroke-width="1.8"/>
        <polygon points="34,14 46,2 46,36 34,48" fill="#eab308" stroke="#1e293b" stroke-width="1.8"/>
      </g>
    </svg>
  `;

  // Word Problems Pictures
  const picBird = (x, y, body = '#fbbf24', wing = '#38bdf8', flying = false) => `
    <g transform="translate(${x},${y})">
      <ellipse cx="0" cy="0" rx="12" ry="9" fill="${body}" stroke="#78350f" stroke-width="1.4"/>
      <circle cx="10" cy="-5" r="7" fill="${body}" stroke="#78350f" stroke-width="1.4"/>
      <polygon points="16,-6 22,-4 16,-2" fill="#f97316"/>
      <circle cx="12" cy="-6" r="1.5" fill="#0f172a"/>
      ${
        flying
          ? `<path d="M-4,-4 Q-12,-20 4,-14 Z" fill="${wing}" stroke="#0369a1" stroke-width="1.2"/>`
          : `<ellipse cx="-3" cy="2" rx="7" ry="4" fill="${wing}" stroke="#0369a1" stroke-width="1.2"/>`
      }
      <polygon points="-11,0 -20,-4 -19,4" fill="${wing}"/>
    </g>
  `;

  const pictureProblemSvg = (id, n1, n2) => {
    // Nếu n1, n2 không có, dùng mặc định của đề gốc
    const c1 = n1 !== undefined ? n1 : 0;
    const c2 = n2 !== undefined ? n2 : 0;

    if (id === 'pic1') {
      // Chim đậu + Chim bay tới (Phép cộng)
      const count1 = n1 ?? 3;
      const count2 = n2 ?? 2;
      const birds1 = [
        [40, 56, '#fde047', '#38bdf8'], [75, 86, '#fb923c', '#38bdf8'], [125, 98, '#fde047', '#38bdf8'],
        [100, 65, '#fb923c', '#38bdf8'], [160, 85, '#fde047', '#38bdf8'], [60, 105, '#fb923c', '#38bdf8']
      ].slice(0, count1);
      const birds2 = [
        [178, 36], [228, 52], [245, 25], [195, 15]
      ].slice(0, count2);

      return `<svg viewBox="0 0 280 145" width="280" height="145" aria-label="Chim đậu và bay tới">
        <path d="M15,72 Q90,112 185,115" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
        ${birds1.map(b => picBird(b[0], b[1], b[2], b[3], false)).join('')}
        ${birds2.map(b => `
          <g>
            <path d="M${b[0]+50},${b[1]-15} Q${b[0]+25},${b[1]-5} ${b[0]+15},${b[1]+5}" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
            ${picBird(b[0], b[1], '#fbbf24', '#22d3ee', true)}
          </g>`).join('')}
      </svg>`;
    }
    if (id === 'pic2') {
      // Chim trên cành bay đi (Phép trừ)
      const countStay = n1 ?? 4;
      const countAway = n2 ?? 2;
      const stayPos = [[80, 62], [145, 76], [56, 108], [132, 102], [180, 115], [30, 90]].slice(0, countStay);
      const awayPos = [[155, 22], [220, 20], [110, 15], [40, 25]].slice(0, countAway);

      return `<svg viewBox="0 0 280 145" width="280" height="145" aria-label="Chim bay đi">
        <path d="M18,125 Q130,96 255,130" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
        <path d="M40,60 L210,122" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>
        ${stayPos.map(p => picBird(p[0], p[1], '#ffffff', '#e2e8f0', false)).join('')}
        ${awayPos.map(p => `
          <g>
            <path d="M${p[0]+12},${p[0]+38} Q${p[0]+32},${p[1]+20} ${p[0]+42},${p[1]+4}" fill="none" stroke="#0284c7" stroke-width="1.8"/>
            ${picBird(p[0], p[1], '#ffffff', '#cbd5e1', true)}
          </g>`).join('')}
      </svg>`;
    }
    if (id === 'pic3') {
      // Các bạn nhỏ (Phép cộng)
      const count1 = n1 ?? 4;
      const count2 = n2 ?? 2;
      const kid = (x, y, shirt, shorts) => `
        <g transform="translate(${x},${y})">
          <circle cx="0" cy="-18" r="9" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.3"/>
          <path d="M-8,-22 Q0,-30 8,-22" fill="#1e293b"/>
          <rect x="-7" y="-9" width="14" height="18" rx="4" fill="${shirt}"/>
          <rect x="-6" y="9" width="12" height="10" fill="${shorts}"/>
          <line x1="-3" y1="19" x2="-4" y2="30" stroke="#7c2d12" stroke-width="2.5"/>
          <line x1="3" y1="19" x2="5" y2="30" stroke="#7c2d12" stroke-width="2.5"/>
        </g>`;
      const kids1 = [
        [28, 86, '#ef4444', '#60a5fa'], [68, 72, '#ffffff', '#38bdf8'],
        [108, 74, '#f472b6', '#db2777'], [146, 86, '#84cc16', '#ca8a04'],
        [110, 110, '#facc15', '#f97316']
      ].slice(0, count1);
      const kids2 = [
        [218, 56, '#38bdf8', '#22c55e'], [262, 46, '#facc15', '#f97316'], [230, 95, '#ef4444', '#60a5fa']
      ].slice(0, count2);

      return `<svg viewBox="0 0 290 140" width="290" height="140" aria-label="Các bạn đang chơi">
        <rect x="4" y="34" width="282" height="100" rx="14" fill="#ecfccb"/>
        ${kids1.map(k => kid(k[0], k[1], k[2], k[3])).join('')}
        ${kids2.map(k => kid(k[0], k[1], k[2], k[3])).join('')}
      </svg>`;
    }
    if (id === 'pic4') {
      // Ếch nhảy đi (Phép trừ)
      const countStay = n1 ?? 2;
      const countAway = n2 ?? 1;
      const frogsStay = [[98, 92], [142, 96], [60, 100], [180, 105]].slice(0, countStay);
      const frogsAway = [[214, 42], [240, 70], [40, 40]].slice(0, countAway);

      return `<svg viewBox="0 0 280 145" width="280" height="145" aria-label="Ếch nhảy đi">
        <rect x="0" y="0" width="280" height="145" rx="12" fill="#fcd34d"/>
        <circle cx="140" cy="72" r="64" fill="#ffffff"/>
        <ellipse cx="122" cy="116" rx="74" ry="24" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>
        ${frogsStay.map(f => frogIcon(f[0], f[1])).join('')}
        ${frogsAway.map(f => `
          <g transform="translate(${f[0]},${f[1]}) rotate(-25)">
            <ellipse cx="0" cy="0" rx="12" ry="9" fill="#06b6d4" stroke="#164e63" stroke-width="1.4"/>
            <circle cx="-4" cy="-9" r="3" fill="#ffffff"/><circle cx="4" cy="-9" r="3" fill="#ffffff"/>
            <path d="M-8,6 L-18,16 M-4,8 L-12,18" stroke="#06b6d4" stroke-width="3" stroke-linecap="round"/>
          </g>`).join('')}
      </svg>`;
    }
    if (id === 'pic5') {
      // Lợn trái + Lợn phải (Phép cộng)
      const count1 = n1 ?? 5;
      const count2 = n2 ?? 2;
      const pig = (x, y) => `
        <g transform="translate(${x},${y})">
          <ellipse cx="0" cy="4" rx="16" ry="12" fill="#fbcfe8" stroke="#be185d" stroke-width="1.4"/>
          <circle cx="10" cy="-4" r="10" fill="#fce7f3" stroke="#be185d" stroke-width="1.4"/>
          <ellipse cx="16" cy="-2" rx="4.5" ry="3.2" fill="#f472b6" stroke="#be185d" stroke-width="1"/>
          <circle cx="11" cy="-6" r="1.4" fill="#0f172a"/>
        </g>`;
      const pos1 = [[52, 36], [110, 36], [36, 94], [86, 94], [138, 94], [30, 40]].slice(0, count1);
      const pos2 = [[208, 46], [236, 92], [245, 30], [200, 110]].slice(0, count2);
      return `<svg viewBox="0 0 280 140" width="280" height="140" aria-label="Đàn lợn">
        ${pos1.map(p => pig(p[0], p[1])).join('')}
        ${pos2.map(p => pig(p[0], p[1])).join('')}
      </svg>`;
    }
    // pic6: Chim đậu và bay đi (Phép trừ)
    const countStay = n1 ?? 3;
    const countAway = n2 ?? 5;
    const sPos = [[156, 106, '#fde047', '#f59e0b'], [198, 106, '#fbcfe8', '#f472b6'], [238, 106, '#a5f3fc', '#38bdf8'], [120, 106, '#ffffff', '#cbd5e1']].slice(0, countStay);
    const aPos = [[26, 48, '#fda4af', '#fb7185'], [66, 30, '#bae6fd', '#0284c7'], [116, 26, '#e9d5ff', '#a855f7'], [118, 62, '#bef264', '#65a30d'], [66, 86, '#fdba74', '#ea580c'], [30, 20, '#ffffff', '#000000']].slice(0, countAway);

    return `<svg viewBox="0 0 280 145" width="280" height="145" aria-label="Chim bay đi">
      <line x1="18" y1="122" x2="265" y2="122" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
      ${sPos.map(p => picBird(p[0], p[1], p[2], p[3], false)).join('')}
      ${aPos.map(p => picBird(p[0], p[1], p[2], p[3], true)).join('')}
    </svg>`;
  };

  return {
    fishBowls,
    candyJars,
    ballIcon,
    dieCubeIcon,
    rubikIcon,
    cakeCubeIcon,
    cubeQuestionGallery,
    frogPonds,
    trainFiveCars,
    trainThreeCars,
    veggiesGroup,
    dotCard,
    yellowDie,
    animalGroup,
    countMatchArt,
    rabbitHeader,
    shapeOptionSvg,
    solids3D,
    realObjectSvg,
    geoCountFig4,
    geoCountFig5,
    geoCountFig6,
    flowerShape,
    mixedShapesFigure8,
    pictureProblemSvg,
  };
})();
