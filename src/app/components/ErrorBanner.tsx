interface ErrorBannerProps {
  message: string;
  onRetry: () => void;
  onDismiss: () => void;
}

export function ErrorBanner({ message, onRetry, onDismiss }: ErrorBannerProps) {
  return (
    <div
      className="mx-4 mb-3 px-4 py-3 rounded-2xl flex items-center justify-between gap-3 animate-fade-in"
      style={{
        background: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(220,38,38,0.1))',
        border: '1px solid rgba(239,68,68,0.3)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 4px 16px rgba(239,68,68,0.2)',
      }}
    >
      <div className="flex items-center gap-2.5 flex-1">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
          <svg className="w-4 h-4 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <p className="text-[12px] text-red-200/90 leading-snug">{message}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onRetry}
          className="px-3 py-1.5 rounded-lg text-[11px] font-medium text-white transition-all active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #EF4444, #DC2626)',
            boxShadow: '0 2px 8px rgba(239,68,68,0.3)',
          }}
        >
          إعادة المحاولة
        </button>
        <button
          onClick={onDismiss}
          className="w-7 h-7 rounded-lg flex items-center justify-center transition-all active:scale-95"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '0.5px solid rgba(255,255,255,0.15)',
          }}
        >
          <svg className="w-3.5 h-3.5 text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
