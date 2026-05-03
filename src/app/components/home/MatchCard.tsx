import { useState } from 'react';

interface MatchCardProps {
  homeTeam: { name: string; shortName: string; logo: string; score: number };
  awayTeam: { name: string; shortName: string; logo: string; score: number };
  status: 'LIVE' | '1ST' | '2ND' | 'HT' | 'FT' | 'UPCOMING';
  minute?: string;
  league: string;
  leagueLogo?: string;
  kickoff?: string;
}

function TeamLogo({ src, name }: { src: string; name: string }) {
  const [error, setError] = useState(false);

  if (error) {
    // Fallback: colored circle with initials
    return (
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(76,29,149,0.2))',
          border: '1.5px solid rgba(167,139,250,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ color: '#A78BFA', fontSize: 13, fontWeight: 800 }}>
          {name.slice(0, 2).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setError(true)}
      style={{
        width: 48,
        height: 48,
        objectFit: 'contain',
        filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))',
      }}
    />
  );
}

export default function MatchCard({
  homeTeam,
  awayTeam,
  status,
  minute,
  league,
  leagueLogo,
  kickoff,
}: MatchCardProps) {
  const [starred, setStarred] = useState(false);
  const isLive = status === 'LIVE' || status === '1ST' || status === '2ND' || status === 'HT';
  const isUpcoming = status === 'UPCOMING';

  return (
    <div
      style={{
        borderRadius: 16,
        background: 'linear-gradient(145deg, rgba(22,16,36,0.98) 0%, rgba(14,10,22,0.98) 100%)',
        border: '0.5px solid rgba(255,255,255,0.08)',
        borderLeft: `3px solid ${isLive ? '#7C3AED' : isUpcoming ? 'rgba(124,58,237,0.4)' : 'rgba(255,255,255,0.12)'}`,
        overflow: 'hidden',
        boxShadow: isLive
          ? '0 4px 24px rgba(124,58,237,0.15), 0 1px 0 rgba(255,255,255,0.04) inset'
          : '0 4px 16px rgba(0,0,0,0.4)',
      }}
    >
      {/* Top Row — League + Status */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 14px 8px',
          borderBottom: '0.5px solid rgba(255,255,255,0.05)',
        }}
      >
        {/* League */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {leagueLogo && (
            <img
              src={leagueLogo}
              alt={league}
              style={{ width: 16, height: 16, objectFit: 'contain', opacity: 0.8 }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          )}
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: 600, letterSpacing: 0.3 }}>
            {league}
          </span>
        </div>

        {/* Status indicator */}
        {isLive ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ color: '#A78BFA', fontSize: 11, fontWeight: 700 }}>{minute}</span>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: 4,
                background: '#ef4444',
                boxShadow: '0 0 8px rgba(239,68,68,0.9)',
                animation: 'pulse 1.5s infinite',
              }}
            />
          </div>
        ) : status === 'FT' ? (
          <span
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '0.5px solid rgba(255,255,255,0.12)',
              borderRadius: 6,
              padding: '2px 8px',
              color: 'rgba(255,255,255,0.4)',
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            FT
          </span>
        ) : (
          <span style={{ color: '#A78BFA', fontSize: 11, fontWeight: 600 }}>{kickoff}</span>
        )}
      </div>

      {/* Main Row — Teams + Score */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '14px 16px',
          gap: 8,
        }}
      >
        {/* Home Team */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <TeamLogo src={homeTeam.logo} name={homeTeam.shortName} />
          <span
            style={{
              color: 'rgba(255,255,255,0.85)',
              fontSize: 11.5,
              fontWeight: 600,
              textAlign: 'center',
              maxWidth: 80,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {homeTeam.shortName}
          </span>
        </div>

        {/* Score / Time */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            minWidth: 120,
            justifyContent: 'center',
          }}
        >
          {isUpcoming ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 22, fontWeight: 700, letterSpacing: 2 }}>
                VS
              </span>
              <span style={{ color: '#A78BFA', fontSize: 13, fontWeight: 600 }}>{kickoff}</span>
            </div>
          ) : (
            <>
              <span
                style={{
                  color: '#fff',
                  fontSize: 34,
                  fontWeight: 900,
                  letterSpacing: -1,
                  lineHeight: 1,
                  textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                }}
              >
                {homeTeam.score}
              </span>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                <span
                  style={{
                    color: isLive ? '#A78BFA' : 'rgba(255,255,255,0.2)',
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: 0.5,
                  }}
                >
                  {isLive ? minute : '–'}
                </span>
                {isLive && (
                  <div
                    style={{
                      width: 28,
                      height: 2,
                      borderRadius: 1,
                      background: 'linear-gradient(90deg, #7C3AED, #A78BFA)',
                      boxShadow: '0 0 6px rgba(124,58,237,0.6)',
                    }}
                  />
                )}
              </div>

              <span
                style={{
                  color: '#fff',
                  fontSize: 34,
                  fontWeight: 900,
                  letterSpacing: -1,
                  lineHeight: 1,
                  textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                }}
              >
                {awayTeam.score}
              </span>
            </>
          )}
        </div>

        {/* Away Team */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <TeamLogo src={awayTeam.logo} name={awayTeam.shortName} />
          <span
            style={{
              color: 'rgba(255,255,255,0.85)',
              fontSize: 11.5,
              fontWeight: 600,
              textAlign: 'center',
              maxWidth: 80,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {awayTeam.shortName}
          </span>
        </div>
      </div>

      {/* Bottom Row — League repeat + Star */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 14px 10px',
          borderTop: '0.5px solid rgba(255,255,255,0.05)',
        }}
      >
        <span style={{ color: 'rgba(255,255,255,0.22)', fontSize: 11, fontWeight: 500 }}>
          {league}
        </span>
        <button
          onClick={() => setStarred(s => !s)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 2,
            lineHeight: 1,
            transition: 'transform 0.15s ease',
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.85)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={starred ? '#FFD700' : 'none'}
            stroke={starred ? '#FFD700' : 'rgba(255,255,255,0.3)'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
