export function ProjectVisual({ type }) {
  if (type === 'genusjob') {
    return (
      <div className="relative h-40 w-full overflow-hidden border-b border-slate-200/80 bg-slate-100/80">
        <svg
          viewBox="0 0 400 160"
          className="h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="gj-dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.9" fill="#cbd5e1" />
            </pattern>
            <radialGradient id="gj-glow" cx="82%" cy="18%" r="55%">
              <stop offset="0%" stopColor="#99f6e4" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f1f5f9" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="400" height="160" fill="url(#gj-dots)" opacity="0.6" />
          <rect width="400" height="160" fill="url(#gj-glow)" />

          {/* Subtle grounded shadow */}
          <rect x="28" y="17" width="344" height="132" rx="9" fill="#0f172a" opacity="0.06" />

          {/* App window frame */}
          <rect
            x="28"
            y="14"
            width="344"
            height="132"
            rx="9"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="1.1"
          />

          {/* Browser / header bar */}
          <path
            d="M28 23 Q28 14 37 14 H363 Q372 14 372 23 V37 H28 Z"
            fill="#f8fafc"
          />
          <line x1="28" y1="37" x2="372" y2="37" stroke="#e2e8f0" strokeWidth="1" />
          <circle cx="41" cy="25.5" r="2.4" fill="#cbd5e1" />
          <circle cx="49.5" cy="25.5" r="2.4" fill="#cbd5e1" />
          <circle cx="58" cy="25.5" r="2.4" fill="#94a3b8" />

          {/* URL pill */}
          <rect x="112" y="18.5" width="176" height="14" rx="7" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.9" />
          <circle cx="155" cy="25.5" r="2" fill="#0f766e" opacity="0.85" />
          <text
            x="202"
            y="28"
            textAnchor="middle"
            fill="#475569"
            fontSize="7.4"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="500"
          >
            genusjob.com
          </text>

          {/* Live badge */}
          <rect x="323" y="18.5" width="37" height="14" rx="7" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="0.9" />
          <circle cx="331.5" cy="25.5" r="2" fill="#0f766e" />
          <text
            x="345"
            y="28"
            textAnchor="middle"
            fill="#0f766e"
            fontSize="6.4"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="500"
          >
            LIVE
          </text>

          {/* Focused search & workflow row */}
          <rect x="42" y="47" width="194" height="22" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
          <circle cx="53.5" cy="57" r="3" fill="none" stroke="#64748b" strokeWidth="1.1" />
          <line x1="55.8" y1="59.3" x2="58" y2="61.5" stroke="#64748b" strokeWidth="1.1" strokeLinecap="round" />
          <text
            x="64"
            y="60.5"
            fill="#64748b"
            fontSize="7.4"
            fontFamily="Inter, sans-serif"
          >
            Search verified job listings...
          </text>

          <rect x="242" y="47" width="46" height="22" rx="5" fill="#0f766e" />
          <text
            x="265"
            y="60.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="7.2"
            fontFamily="Inter, sans-serif"
            fontWeight="600"
          >
            Search
          </text>

          <rect x="294" y="47" width="64" height="22" rx="5" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="0.9" />
          <text
            x="326"
            y="60.5"
            textAnchor="middle"
            fill="#0f766e"
            fontSize="7"
            fontFamily="Inter, sans-serif"
            fontWeight="600"
          >
            + Free CV
          </text>

          {/* Left: Structured verified job listing rows */}
          <rect x="42" y="78" width="184" height="26" rx="5" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="0.9" />
          <rect x="49" y="84" width="14" height="14" rx="3.5" fill="#0f766e" />
          <rect x="53" y="89" width="6" height="4.5" rx="0.8" fill="none" stroke="#ffffff" strokeWidth="1" />
          <path d="M54.5 89 V87.5 H57.5 V89" fill="none" stroke="#ffffff" strokeWidth="0.9" />
          <text x="69" y="89.5" fill="#0f172a" fontSize="7.4" fontFamily="Inter, sans-serif" fontWeight="600">
            Product Role · Verified
          </text>
          <text x="69" y="98.5" fill="#64748b" fontSize="6.1" fontFamily="Inter, sans-serif">
            Remote · Full-time
          </text>
          <rect x="178" y="84" width="41" height="14" rx="7" fill="#ffffff" stroke="#5eead4" strokeWidth="0.9" />
          <path d="M184.5 91 L186.2 92.7 L189.3 89.3" fill="none" stroke="#0f766e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="203.5" y="93.2" textAnchor="middle" fill="#0f766e" fontSize="5.8" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            OPEN
          </text>

          <rect x="42" y="110" width="184" height="26" rx="5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.9" />
          <rect x="49" y="116" width="14" height="14" rx="3.5" fill="#e2e8f0" />
          <circle cx="56" cy="123" r="2.6" fill="#64748b" />
          <text x="69" y="121.5" fill="#334155" fontSize="7.4" fontFamily="Inter, sans-serif" fontWeight="600">
            GIS &amp; Survey Analyst
          </text>
          <text x="69" y="130.5" fill="#64748b" fontSize="6.1" fontFamily="Inter, sans-serif">
            Hybrid · Curated Listing
          </text>
          <rect x="178" y="116" width="41" height="14" rx="7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
          <text x="198.5" y="125.2" textAnchor="middle" fill="#475569" fontSize="5.8" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            NEW
          </text>

          {/* Right: Structured Resume Builder preview */}
          <rect x="236" y="78" width="122" height="58" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
          <text x="244" y="89" fill="#475569" fontSize="6" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            RESUME BUILDER
          </text>
          <rect x="325" y="82" width="25" height="10" rx="5" fill="#ccfbf1" />
          <text x="337.5" y="89.2" textAnchor="middle" fill="#0f766e" fontSize="5.6" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            FREE
          </text>

          {/* Mini resume sheet */}
          <rect x="244" y="96" width="106" height="33" rx="3" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.9" />
          <rect x="244" y="96" width="3" height="33" rx="1.5" fill="#0f766e" />
          <rect x="253" y="102" width="38" height="4" rx="2" fill="#334155" opacity="0.85" />
          <rect x="253" y="109" width="60" height="2.8" rx="1.4" fill="#94a3b8" opacity="0.7" />
          <rect x="253" y="115" width="52" height="2.8" rx="1.4" fill="#cbd5e1" />
          <rect x="253" y="121" width="44" height="2.8" rx="1.4" fill="#cbd5e1" />
          <rect x="320" y="115" width="23" height="9" rx="2.5" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="0.8" />
          <text x="331.5" y="121.4" textAnchor="middle" fill="#0f766e" fontSize="5.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            PDF
          </text>
        </svg>
      </div>
    )
  }

  if (type === 'gnss') {
    return (
      <div className="relative h-40 w-full overflow-hidden border-b border-slate-200/80 bg-slate-100/70">
        <svg
          viewBox="0 0 400 160"
          className="h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="gnss-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="400" height="160" fill="url(#gnss-grid)" />
          {/* GNSS baseline network */}
          <line x1="110" y1="84" x2="215" y2="52" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
          <line x1="110" y1="84" x2="232" y2="112" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
          <line x1="215" y1="52" x2="232" y2="112" stroke="#94a3b8" strokeWidth="1" opacity="0.6" />
          <line x1="232" y1="112" x2="310" y2="78" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 4" />
          {/* Base station */}
          <circle cx="110" cy="84" r="18" fill="#ccfbf1" opacity="0.55" />
          <circle cx="110" cy="84" r="7" fill="#0f766e" />
          <text x="110" y="118" textAnchor="middle" fill="#0f766e" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            BASE
          </text>
          {/* Rover 1 */}
          <circle cx="215" cy="52" r="11" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
          <circle cx="215" cy="52" r="3.5" fill="#334155" />
          <text x="215" y="34" textAnchor="middle" fill="#334155" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ROVER
          </text>
          {/* Rover 2 */}
          <circle cx="232" cy="112" r="11" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
          <circle cx="232" cy="112" r="3.5" fill="#334155" />
          <text x="232" y="138" textAnchor="middle" fill="#334155" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ROVER
          </text>
          {/* Leave out */}
          <circle cx="310" cy="78" r="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="2 2" />
          <line x1="306" y1="74" x2="314" y2="82" stroke="#64748b" strokeWidth="1.2" />
          <line x1="314" y1="74" x2="306" y2="82" stroke="#64748b" strokeWidth="1.2" />
          <text x="310" y="104" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            LEAVE OUT
          </text>
        </svg>
      </div>
    )
  }

  if (type === 'surveying') {
    return (
      <div className="relative h-40 w-full overflow-hidden border-b border-slate-200/80 bg-slate-100/70">
        <svg
          viewBox="0 0 400 160"
          className="h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Subtle topographic contour lines */}
          <path d="M-20 120 Q 80 65, 190 95 T 420 65" fill="none" stroke="#cbd5e1" strokeWidth="1.2" />
          <path d="M-20 135 Q 90 82, 200 112 T 420 82" fill="none" stroke="#94a3b8" strokeWidth="1" opacity="0.65" />
          <path d="M-20 100 Q 75 42, 185 74 T 420 42" fill="none" stroke="#cbd5e1" strokeWidth="1.2" />
          <path d="M-20 75 Q 70 18, 175 50 T 420 20" fill="none" stroke="#e2e8f0" strokeWidth="1" />
          {/* Survey traverse points */}
          <polyline
            points="72,116 154,68 258,86 328,48"
            fill="none"
            stroke="#0f766e"
            strokeWidth="1.6"
            opacity="0.85"
          />
          {[
            { x: 72, y: 116, label: 'BM-01' },
            { x: 154, y: 68, label: 'STN-A' },
            { x: 258, y: 86, label: 'STN-B' },
            { x: 328, y: 48, label: 'CP-04' },
          ].map((pt) => (
            <g key={pt.label}>
              <polygon
                points={`${pt.x},${pt.y - 6} ${pt.x - 5.5},${pt.y + 4} ${pt.x + 5.5},${pt.y + 4}`}
                fill="#ffffff"
                stroke="#0f766e"
                strokeWidth="1.5"
              />
              <circle cx={pt.x} cy={pt.y + 0.5} r="1.3" fill="#0f766e" />
              <text
                x={pt.x}
                y={pt.y + 18}
                textAnchor="middle"
                fill="#475569"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    )
  }

  return (
    <div className="relative h-40 w-full overflow-hidden border-b border-slate-200/80 bg-slate-100/70">
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Minimalist QA checklist matrix */}
        <rect x="66" y="24" width="268" height="114" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <line x1="66" y1="48" x2="334" y2="48" stroke="#e2e8f0" strokeWidth="1" />
        <text x="84" y="40" fill="#475569" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="500">
          QA VERIFICATION MATRIX
        </text>
        <text x="316" y="40" textAnchor="end" fill="#0f766e" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          TEST.IO
        </text>
        {[
          { y: 69, label: 'Functional flow', status: 'PASS', accent: true },
          { y: 94, label: 'UI & responsiveness', status: 'PASS', accent: true },
          { y: 119, label: 'Edge-case boundary', status: 'FLAG', accent: false },
        ].map((row) => (
          <g key={row.label}>
            <rect
              x="84"
              y={row.y - 7}
              width="12"
              height="12"
              rx="3"
              fill={row.accent ? '#f0fdfa' : '#f8fafc'}
              stroke={row.accent ? '#0f766e' : '#94a3b8'}
              strokeWidth="1.2"
            />
            {row.accent ? (
              <path
                d={`M 87 ${row.y - 1} L 89.2 ${row.y + 1.5} L 93 ${row.y - 3.2}`}
                fill="none"
                stroke="#0f766e"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <line x1="90" y1={row.y - 4} x2="90" y2={row.y + 2} stroke="#475569" strokeWidth="1.4" strokeLinecap="round" />
            )}
            <text x="106" y={row.y + 2} fill="#334155" fontSize="10" fontFamily="Inter, sans-serif">
              {row.label}
            </text>
            <rect
              x="272"
              y={row.y - 8}
              width="44"
              height="15"
              rx="7.5"
              fill={row.accent ? '#f0fdfa' : '#f1f5f9'}
              stroke={row.accent ? '#99f6e4' : '#cbd5e1'}
              strokeWidth="0.8"
            />
            <text
              x="294"
              y={row.y + 2.5}
              textAnchor="middle"
              fill={row.accent ? '#0f766e' : '#475569'}
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="500"
            >
              {row.status}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
