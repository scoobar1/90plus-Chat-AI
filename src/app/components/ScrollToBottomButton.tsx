interface ScrollToBottomButtonProps {
  onClick: () => void;
  newMessagesCount?: number;
}

export function ScrollToBottomButton({ onClick, newMessagesCount = 0 }: ScrollToBottomButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-32 left-1/2 -translate-x-1/2 z-30 animate-bounce-in"
      style={{
        animation: 'bounce-in 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards',
      }}
    >
      <div
        className="relative w-12 h-12 rounded-full flex items-center justify-center transition-all active:scale-90 hover:scale-105"
        style={{
          background: 'linear-gradient(135deg, #7C3AED, #5B21B6)',
          boxShadow: '0 8px 24px rgba(124,58,237,0.5), 0 0 0 1px rgba(255,255,255,0.1)',
        }}
      >
        {/* New Messages Badge */}
        {newMessagesCount > 0 && (
          <div
            className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #EF4444, #DC2626)',
              boxShadow: '0 2px 8px rgba(239,68,68,0.6)',
            }}
          >
            <span className="text-white text-[10px] font-bold">
              {newMessagesCount > 9 ? '9+' : newMessagesCount}
            </span>
          </div>
        )}

        {/* Down Arrow */}
        <svg 
          className="w-6 h-6 text-white" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </button>
  );
}
