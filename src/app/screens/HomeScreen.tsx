import { useState } from 'react';
import { useNavigate } from 'react-router';
import { HomeHeader } from '../components/home/HomeHeader';
import { WelcomeCarousel } from '../components/home/WelcomeCarousel';
import { MatchList } from '../components/home/MatchList';
import { VideoList } from '../components/home/VideoList';
import { PlayerList } from '../components/home/PlayerList';
import { TeamPitch } from '../components/home/TeamPitch';

// ─── Bottom Nav Tab Types ─────────────────────────────────────────────────────
type TabName = 'Home' | 'Matches' | 'AI' | 'Reels' | 'Stats';

const TAB_COLORS: Record<TabName, string> = {
  Home:    '#f59e0b',
  Matches: '#22c55e',
  AI:      '#a855f7',
  Reels:   '#ef4444',
  Stats:   '#ec4899',
};

// ─── Tab Icons ────────────────────────────────────────────────────────────────
function HomeIcon({ color }: { color: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}

function PitchIcon({ color }: { color: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke={color} strokeWidth="1.5"/>
      <line x1="12" y1="4" x2="12" y2="20" stroke={color} strokeWidth="1.5"/>
      <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.5"/>
      <rect x="2" y="7" width="4" height="10" stroke={color} strokeWidth="1.5"/>
      <rect x="18" y="7" width="4" height="10" stroke={color} strokeWidth="1.5"/>
    </svg>
  );
}

function AIIcon({ color }: { color: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      <circle cx="9" cy="10" r="1" fill={color} stroke="none"/>
      <circle cx="12" cy="10" r="1" fill={color} stroke="none"/>
      <circle cx="15" cy="10" r="1" fill={color} stroke="none"/>
    </svg>
  );
}

function VideoIcon({ color }: { color: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="23 7 16 12 23 17 23 7"/>
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
    </svg>
  );
}

function ChartIcon({ color }: { color: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  );
}

// ─── Nav Item ─────────────────────────────────────────────────────────────────
function NavItem({ name, icon, isActive, onClick }: { name: TabName; icon: React.ReactNode; isActive: boolean; onClick: () => void }) {
  const [pressed, setPressed] = useState(false);
  const color = TAB_COLORS[name];

  return (
    <button
      onClick={onClick}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'none', border: 'none', outline: 'none', cursor: 'pointer', position: 'relative' }}
    >
      {/* Glow */}
      {isActive && (
        <div style={{ position: 'absolute', width: 48, height: 48, borderRadius: 24, backgroundColor: color, opacity: 0.2, filter: `blur(14px)`, boxShadow: `0 0 24px 8px ${color}` }} />
      )}
      {/* Icon container */}
      <div style={{
        position: 'relative',
        width: 44, height: 44, borderRadius: 22,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transform: pressed ? 'scale(0.85)' : isActive ? 'scale(1.05)' : 'scale(1)',
        transition: 'transform 0.15s ease',
        backgroundColor: isActive ? 'rgba(0,0,0,0.3)' : 'transparent',
        border: isActive ? `1.5px solid ${color}` : '1.5px solid transparent',
      }}>
        {icon}
      </div>
    </button>
  );
}

// ─── Bottom Navigation ────────────────────────────────────────────────────────
function BottomNav({ activeTab, onTabChange }: { activeTab: TabName; onTabChange: (t: TabName) => void }) {
  const navigate = useNavigate();

  const tabs: { name: TabName; icon: (c: string) => React.ReactNode }[] = [
    { name: 'Home',    icon: (c) => <HomeIcon  color={c} /> },
    { name: 'Matches', icon: (c) => <PitchIcon color={c} /> },
    { name: 'AI',      icon: (c) => <AIIcon    color={c} /> },
    { name: 'Reels',   icon: (c) => <VideoIcon color={c} /> },
    { name: 'Stats',   icon: (c) => <ChartIcon color={c} /> },
  ];

  const handlePress = (tab: TabName) => {
    if (tab === 'AI') {
      navigate('/chat');
      return;
    }
    onTabChange(tab);
  };

  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 16px 16px', zIndex: 40 }}>
      <div style={{ position: 'relative', height: 56, borderRadius: 28, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
        {/* Blur bg */}
        <div style={{ position: 'absolute', inset: 0, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', backgroundColor: 'rgba(20,18,28,0.78)', borderRadius: 28, border: '0.5px solid rgba(255,255,255,0.1)' }} />
        {/* Items */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'row', alignItems: 'center', width: '100%', height: '100%', paddingLeft: 8, paddingRight: 8 }}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.name;
            const color = isActive ? TAB_COLORS[tab.name] : 'rgba(255,255,255,0.45)';
            return (
              <NavItem key={tab.name} name={tab.name} icon={tab.icon(color)} isActive={isActive} onClick={() => handlePress(tab.name)} />
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Home Screen ──────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<TabName>('Home');
  const [isGuest] = useState(false);

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', background: '#080608', overflow: 'hidden' }}>
      {/* Purple Glow Top */}
      <div style={{ position: 'absolute', top: -120, left: '50%', transform: 'translateX(-50%)', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(76,29,149,0.35), transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      {/* Purple Glow Right */}
      <div style={{ position: 'absolute', top: 250, right: -120, width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.25), transparent 70%)', filter: 'blur(70px)', pointerEvents: 'none' }} />
      {/* Purple Glow Bottom Left */}
      <div style={{ position: 'absolute', bottom: 150, left: -80, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(91,33,182,0.2), transparent 70%)', filter: 'blur(50px)', pointerEvents: 'none' }} />
      {/* Vignette */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)', pointerEvents: 'none' }} />
      {/* Shimmer */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.015) 50%, transparent 100%)', pointerEvents: 'none' }} />

      {/* Floating Header */}
      <HomeHeader notificationCount={1} coins={4280} />

      {/* Scrollable Content */}
      <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', overflowX: 'hidden', paddingTop: 88, paddingBottom: 90, scrollbarWidth: 'none' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <WelcomeCarousel isGuest={isGuest} />
          <MatchList />
          <VideoList />
          <PlayerList />
          <TeamPitch />
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* iPhone home indicator */}
      <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', width: 130, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.3)', pointerEvents: 'none', zIndex: 50 }} />
    </div>
  );
}
