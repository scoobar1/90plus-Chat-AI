import { motion } from 'motion/react';
import { SectionHeader } from './SectionHeader';

// ─── 4-3-3 | Attack → Right ───────────────────────────────────────────────
// inset: '7% 3%' → container height = 86%, container width = 94%
//
// المرجع في SVG viewBox="0 0 160 100":
//   • خط المرمى:  x=2   → container x ≈ 0
//   • خط الـ 18:  x=24  → container x ≈ 14
//   • دائرة الوسط: x=80 → container x ≈ 50
//   • اللمسة الجانبية: y=2..98 → container y ≈ 0..100
const pitchPlayers = [
  // GK — على خط المرمى في المنتصف
  { name: 'Ederson',          short: 'EDR', rating: 87, position: 'GK', x: -1,  y: 45 },

  // DEF (4)
  // TAA/DAV (full-backs) — على خط الـ 18 وأقرب للأطراف
  // DIA/GAB (CB)         — على خط الـ 18 بالظبط (x=14)
  { name: 'Alexander-Arnold', short: 'TAA', rating: 86, position: 'RB', x: 22, y: 1  },
  { name: 'Ruben Dias',       short: 'DIA', rating: 88, position: 'CB', x: 12, y: 28 },
  { name: 'Gabriel',          short: 'GAB', rating: 86, position: 'CB', x: 12, y: 56 },
  { name: 'Alphonso Davies',  short: 'DAV', rating: 85, position: 'LB', x: 22, y: 82 },

  // MID (3)
  // ROD — على الدائرة (x≈50)
  // KDB/PED — قدامه بخطوة (x=62)، فوق وتحت
  { name: 'Rodri',            short: 'ROD', rating: 91, position: 'DM', x: 40, y: 46 },
  { name: 'De Bruyne',        short: 'KDB', rating: 91, position: 'CM', x: 54, y: 23 },
  { name: 'Pedri',            short: 'PED', rating: 88, position: 'CM', x: 54, y: 64 },

  // FWD (3)
  { name: 'Saka',             short: 'SAK', rating: 87, position: 'RW', x: 82, y: 10 },
  { name: 'Haaland',          short: 'HAL', rating: 93, position: 'ST', x: 88, y: 45 },
  { name: 'Vinicius',         short: 'VIN', rating: 92, position: 'LW', x: 82, y: 80 },
];

function PitchSVG() {
  return (
    <svg viewBox="0 0 160 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
      <defs>
        <filter id="lineShadow">
          <feDropShadow dx="0" dy="0.5" stdDeviation="0.5" floodColor="rgba(0,0,0,0.5)" />
        </filter>
      </defs>
      <rect x="2" y="3" width="156" height="96" stroke="rgba(255,255,255,0.5)" strokeWidth="0.6" fill="none" rx="0.5" filter="url(#lineShadow)" />
      <line x1="80" y1="2" x2="80" y2="98" stroke="rgba(255,255,255,0.45)" strokeWidth="0.5" filter="url(#lineShadow)" />
      <circle cx="80" cy="50" r="12" stroke="rgba(255,255,255,0.45)" strokeWidth="0.5" fill="none" filter="url(#lineShadow)" />
      <circle cx="80" cy="50" r="0.8" fill="rgba(255,255,255,0.6)" filter="url(#lineShadow)" />
      <rect x="2" y="22" width="22" height="56" stroke="rgba(255,255,255,0.45)" strokeWidth="0.5" fill="none" filter="url(#lineShadow)" />
      <rect x="2" y="35" width="10" height="30" stroke="rgba(255,255,255,0.45)" strokeWidth="0.5" fill="none" filter="url(#lineShadow)" />
      <rect x="0.5" y="41" width="3" height="18" stroke="rgba(255,255,255,0.6)" strokeWidth="0.5" fill="rgba(255,255,255,0.08)" />
      <circle cx="14" cy="50" r="0.8" fill="rgba(255,255,255,0.6)" filter="url(#lineShadow)" />
      <path d="M 24 36 A 13 13 0 0 0 24 64" stroke="rgba(255,255,255,0.42)" strokeWidth="0.5" fill="none" filter="url(#lineShadow)" />
      <rect x="136" y="22" width="22" height="56" stroke="rgba(255,255,255,0.45)" strokeWidth="0.5" fill="none" filter="url(#lineShadow)" />
      <rect x="148" y="35" width="10" height="30" stroke="rgba(255,255,255,0.45)" strokeWidth="0.5" fill="none" filter="url(#lineShadow)" />
      <rect x="156.5" y="41" width="3" height="18" stroke="rgba(255,255,255,0.6)" strokeWidth="0.5" fill="rgba(255,255,255,0.08)" />
      <circle cx="146" cy="50" r="0.8" fill="rgba(255,255,255,0.6)" filter="url(#lineShadow)" />
      <path d="M 136 36 A 13 13 0 0 1 136 64" stroke="rgba(255,255,255,0.42)" strokeWidth="0.5" fill="none" filter="url(#lineShadow)" />
      <path d="M 2 6 A 4 4 0 0 1 6 2"       stroke="rgba(255,255,255,0.35)" strokeWidth="0.45" fill="none" />
      <path d="M 154 2 A 4 4 0 0 1 158 6"   stroke="rgba(255,255,255,0.35)" strokeWidth="0.45" fill="none" />
      <path d="M 2 94 A 4 4 0 0 0 6 98"     stroke="rgba(255,255,255,0.35)" strokeWidth="0.45" fill="none" />
      <path d="M 158 94 A 4 4 0 0 0 154 98" stroke="rgba(255,255,255,0.35)" strokeWidth="0.45" fill="none" />
    </svg>
  );
}

function PlayerNode({ player, index }: { player: typeof pitchPlayers[0]; index: number }) {
  const ratingColor =
    player.rating >= 90 ? '#FFD700' :
    player.rating >= 85 ? '#32CD32' : '#11998E';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.1 + index * 0.07,
        type: 'spring',
        stiffness: 180,
        damping: 12,
      }}
      style={{
        position: 'absolute',
        left: `${player.x}%`,
        top: `${player.y}%`,
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 3,
        filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.4))',
        zIndex: 10,
      }}
    >
      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: 36, height: 36, borderRadius: 18,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
            border: '2px solid rgba(255,255,255,0.85)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.6), 0 0 10px rgba(255,255,255,0.12), inset 0 1px 3px rgba(255,255,255,0.2)',
            overflow: 'hidden', backdropFilter: 'blur(8px)', position: 'relative',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), transparent 60%)' }} />
          <span style={{ color: '#fff', fontSize: 9.5, fontWeight: 900, position: 'relative', zIndex: 1, textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
            {player.short}
          </span>
        </div>
        <div
          style={{
            position: 'absolute', bottom: -3, right: -5,
            width: 18, height: 18, borderRadius: 9,
            background: `linear-gradient(135deg, ${ratingColor} 0%, ${ratingColor}CC 100%)`,
            border: '1.5px solid rgba(0,0,0,0.9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 2px 6px ${ratingColor}70`,
          }}
        >
          <span style={{ color: '#000', fontSize: 7, fontWeight: 900 }}>{player.rating}</span>
        </div>
      </div>

      <div
        style={{
          background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
          borderRadius: 5, paddingLeft: 5, paddingRight: 5, paddingTop: 2, paddingBottom: 2,
          maxWidth: 64, border: '0.5px solid rgba(255,255,255,0.1)',
        }}
      >
        <span
          style={{
            color: 'rgba(255,255,255,0.95)', fontSize: 7.5, fontWeight: 800,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            display: 'block', textAlign: 'center', letterSpacing: '0.2px',
          }}
        >
          {player.name.split(' ').slice(-1)[0]}
        </span>
      </div>
    </motion.div>
  );
}

export function TeamPitch() {
  return (
    <div className="px-4">
      <SectionHeader icon="🏆" title="Team of the Month" badge="4-3-3" />

      <div
        style={{
          width: '100%',
          aspectRatio: '1.6 / 1',
          borderRadius: 20,
          overflow: 'hidden',
          position: 'relative',
          border: '2px solid rgba(255,255,255,0.15)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.7), inset 0 1px 2px rgba(255,255,255,0.1)',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #165a2f 0%, #1a6634 20%, #1e7239 40%, #1e7239 60%, #1a6634 80%, #165a2f 100%)' }} />

        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} style={{ position: 'absolute', top: 0, bottom: 0, left: `${i * 6.25}%`, width: '6.25%', background: i % 2 === 0 ? 'linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.04) 100%)' : 'linear-gradient(90deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.02) 50%, rgba(0,0,0,0.04) 100%)' }} />
        ))}

        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: '70%', height: '85%', borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,255,255,0.08) 0%, rgba(120,255,120,0.05) 30%, transparent 70%)', filter: 'blur(25px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.15) 100%)', pointerEvents: 'none' }} />

        <PitchSVG />

        {/* ── Players container ──────────────────────────────────────────────
            inset 7% 3%:
            • top/bottom 7% بيضمن إن الـ label ميتقطعش عند y=10% أو y=90%
            • left/right 3% بيضمن EDR وHAL ميطلعوش برة الملعب
            ────────────────────────────────────────────────────────────────── */}
        <div style={{ position: 'absolute', inset: '7% 3%' }}>
          {pitchPlayers.map((p, i) => (
            <PlayerNode key={p.short} player={p} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}