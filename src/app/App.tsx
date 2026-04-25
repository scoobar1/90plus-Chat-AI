import React from 'react';

export default function App() {
  const [isPanelOpen, setIsPanelOpen] = React.useState(false);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#080608]" dir="rtl">
      {/* Phantom Black Background with purple glow */}
      <div className="absolute inset-0"
           style={{ background: 'radial-gradient(circle at center top, rgba(76,29,149,0.35) 0%, transparent 50%)' }}></div>

      {/* Diagonal shimmer/sheen layer */}
      <div className="absolute inset-0 opacity-100"
           style={{ background: 'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.015) 50%, transparent 100%)' }}></div>

      {/* Corner vignette */}
      <div className="absolute inset-0"
           style={{ background: 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.7) 100%)' }}></div>

      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.03]"
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

      {/* History Side Panel */}
      <HistoryPanel isOpen={isPanelOpen} onClose={() => setIsPanelOpen(false)} />

      {/* Content Container */}
      <div className="relative h-full flex flex-col px-5">
        {/* iOS Status Bar */}
        <div className="flex justify-between items-center pt-3 pb-2 text-white text-[15px]">
          <span className="font-semibold">9:41</span>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-3" viewBox="0 0 16 12" fill="white">
              <path d="M0 4h3v4H0V4zm5 0h3v5H5V4zm5 0h3v6h-3V4z" opacity="0.4"/>
              <path d="M0 4h3v4H0V4zm5 0h3v5H5V4zm5 0h3v6h-3V4zm5-1h3v8h-3V3z"/>
            </svg>
            <svg className="w-4 h-3" viewBox="0 0 16 12" fill="white">
              <path d="M8 0C5.8 0 3.7 0.9 2.3 2.3l1.4 1.4C4.9 2.5 6.4 2 8 2s3.1 0.5 4.2 1.6l1.4-1.4C12.3 0.9 10.2 0 8 0zM8 4C6.7 4 5.5 4.5 4.6 5.4l1.4 1.4c0.6-0.6 1.3-0.9 2.1-0.9s1.5 0.3 2.1 0.9l1.4-1.4C10.5 4.5 9.3 4 8 4z"/>
              <circle cx="8" cy="9" r="2"/>
            </svg>
            <svg className="w-6 h-3" viewBox="0 0 24 12" fill="white">
              <rect x="0" y="0" width="18" height="10.5" rx="2.5" fill="none" stroke="white" strokeWidth="1" opacity="0.4"/>
              <rect x="2" y="2" width="14" height="6.5" rx="1" fill="white"/>
              <rect x="19" y="3.5" width="2" height="3.5" rx="0.5" fill="white" opacity="0.4"/>
            </svg>
          </div>
        </div>

        {/* Top Navigation Buttons */}
        <div className="absolute top-14 left-0 right-0 px-4 flex justify-between items-center z-10">
          {/* History Button - Left */}
          <button
            onClick={() => setIsPanelOpen(true)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-[0.91]"
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '0.5px solid rgba(255,255,255,0.15)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: 'inset 0 1px 0 0 rgba(255,255,255,0.1)'
            }}
          >
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18"/>
            </svg>
          </button>

          {/* Back Button - Right */}
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-[0.91]"
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '0.5px solid rgba(255,255,255,0.15)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: 'inset 0 1px 0 0 rgba(255,255,255,0.1)'
            }}
          >
            <span className="text-white text-[20px] font-light">›</span>
          </button>
        </div>

        {/* Hero Greeting Section */}
        <div className="flex-none pt-20 pb-6 text-center">
          <h1 className="text-[28px] font-bold text-white leading-tight mb-1">أهلاً يا محمود!</h1>
          <h2 className="text-[28px] font-bold text-white leading-tight mb-3">كيف أقدر أساعدك؟</h2>
          <p className="text-[13px] text-white/45">90Plus AI</p>
        </div>

        {/* Quick Action Chips */}
        <div className="flex-none flex flex-col items-center gap-2 mt-6 mb-10">
          <div className="flex gap-2">
            <ChipButton icon="⚽" text="معلومات كرة القدم" />
            <ChipButton icon="🌙" text="إحصائيات الدوريات" />
          </div>
          <div className="flex gap-2">
            <ChipButton icon="✏️" text="خطة تمرين" />
            <ChipButton icon="📅" text="نظام غذائي" />
          </div>
          <div className="flex gap-2">
            <ChipButton icon="🎵" text="نصائح الاستشفاء" />
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Bottom Input Bar */}
        <div className="flex-none pb-8 pt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Ask 90Plus AI ..."
              className="w-full h-[52px] bg-white/8 border border-white/12 rounded-full pl-6 pr-16 text-white text-[14px] placeholder:text-white/35 text-right focus:outline-none focus:border-white/20"
            />
            <button
              className="absolute right-1.5 top-1.5 w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-[0.91]"
              style={{
                background: 'linear-gradient(135deg, #7C3AED, #5B21B6)',
                boxShadow: '0 0 16px rgba(124,58,237,0.55)'
              }}
            >
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
              </svg>
            </button>
          </div>

          {/* Powered By Text */}
          <div className="flex justify-center mt-1.5">
            <p className="text-[9px] text-white/20" style={{ letterSpacing: '1.5px' }}>powered by mr.dev ai</p>
          </div>

          {/* iOS Home Indicator */}
          <div className="flex justify-center mt-3">
            <div className="w-32 h-1 bg-white/20 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChipButton({ icon, text }: { icon: string; text: string }) {
  return (
    <button className="flex items-center gap-2 bg-white/7 border border-white/15 rounded-full px-3.5 py-2 h-[34px] hover:bg-white/10 transition-colors">
      <span className="text-[16px] opacity-70">{icon}</span>
      <span className="text-[12px] text-white/85">{text}</span>
    </button>
  );
}

function HistoryPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const messagesRemaining = 5;
  const totalMessages = 5;
  const progressPercent = (messagesRemaining / totalMessages) * 100;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-80 z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          background: 'rgba(13,10,20,0.95)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          borderRight: '0.5px solid rgba(255,255,255,0.1)'
        }}
      >
        <div className="h-full flex flex-col p-6" dir="rtl">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">المحادثات</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '0.5px solid rgba(255,255,255,0.15)'
              }}
            >
              <span className="text-white text-lg">×</span>
            </button>
          </div>

          {/* User Profile Card */}
          <div
            className="mb-6 p-4 rounded-2xl"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '0.5px solid rgba(255,255,255,0.1)'
            }}
          >
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg">
                م
                {/* Active indicator dot */}
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#0D0A14]"></div>
              </div>
              <div>
                <p className="text-white font-semibold">محمود</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <p className="text-emerald-400 text-xs font-medium">نشط الآن</p>
                </div>
              </div>
            </div>
          </div>

          {/* Daily Messages Counter Section */}
          <div className="mb-6">
            <p className="text-[11px] text-white/40 mb-3 flex items-center gap-2">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              رسائل اليوم
            </p>
            <div
              className="relative p-6 rounded-3xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(91,33,182,0.1))',
                border: '1px solid rgba(124,58,237,0.3)',
                boxShadow: '0 8px 32px rgba(124,58,237,0.25), inset 0 1px 0 rgba(255,255,255,0.1)'
              }}
            >
              {/* Glowing orb background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-violet-500/20 rounded-full blur-2xl"></div>

              <div className="relative text-center">
                <div className="mb-4">
                  <div
                    className="text-6xl font-bold mb-2 bg-gradient-to-br from-white via-purple-100 to-purple-300 bg-clip-text text-transparent"
                    style={{
                      filter: 'drop-shadow(0 0 20px rgba(168,85,247,0.4))'
                    }}
                  >
                    {messagesRemaining}
                  </div>
                  <div className="text-sm text-purple-200/70 font-medium">من {totalMessages} رسائل متبقية</div>
                </div>

                {/* Enhanced Progress Bar */}
                <div className="relative w-full h-2 rounded-full bg-white/10 overflow-hidden backdrop-blur-sm">
                  <div
                    className="absolute inset-0 h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${progressPercent}%`,
                      background: 'linear-gradient(90deg, #A78BFA, #7C3AED)',
                      boxShadow: '0 0 12px rgba(124,58,237,0.6)'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chat History Section */}
          <div className="flex-1 overflow-y-auto">
            <p className="text-[11px] text-white/40 mb-3 flex items-center gap-2">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              المحادثات السابقة
            </p>
            <div className="space-y-2.5">
              <HistoryItem
                title="تمارين لتحسين السرعة"
                date="أمس"
                isActive={true}
              />
              <HistoryItem
                title="نظام غذائي للاعبين"
                date="منذ يومين"
              />
              <HistoryItem
                title="إحصائيات الدوري الإنجليزي"
                date="منذ 3 أيام"
              />
              <HistoryItem
                title="خطة تدريب أسبوعية"
                date="منذ أسبوع"
              />
            </div>
          </div>

          {/* New Chat Button */}
          <button
            className="w-full py-3.5 rounded-2xl font-bold text-white text-sm mt-6 transition-all active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, #7C3AED, #5B21B6)',
              boxShadow: '0 4px 16px rgba(124,58,237,0.4)'
            }}
          >
            + محادثة جديدة
          </button>
        </div>
      </div>
    </>
  );
}

function HistoryItem({ title, date, isActive = false }: { title: string; date: string; isActive?: boolean }) {
  return (
    <div
      className="group relative p-3.5 rounded-2xl cursor-pointer transition-all duration-200 hover:scale-[1.02]"
      style={{
        background: isActive
          ? 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(91,33,182,0.15))'
          : 'rgba(255,255,255,0.04)',
        border: isActive ? '1px solid rgba(124,58,237,0.5)' : '0.5px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
        boxShadow: isActive ? '0 4px 16px rgba(124,58,237,0.2)' : 'none'
      }}
    >
      {/* Active indicator line */}
      {isActive && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-purple-400 to-violet-600 rounded-l-full"></div>
      )}

      <div className="flex items-start gap-2.5">
        <div
          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
          style={{
            background: isActive ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.06)',
            border: '0.5px solid rgba(255,255,255,0.1)'
          }}
        >
          <svg className="w-4 h-4 text-white/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-[13px] leading-snug mb-1 ${isActive ? 'text-white font-medium' : 'text-white/85'}`}>
            {title}
          </p>
          <p className="text-[10px] text-white/40 flex items-center gap-1">
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            {date}
          </p>
        </div>
      </div>
    </div>
  );
}