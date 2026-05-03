interface MessageCounterProps {
  messagesRemaining: number;
  total?: number;
}

export function MessageCounter({ messagesRemaining, total = 5 }: MessageCounterProps) {
  // Determine color based on remaining messages
  const getColors = () => {
    if (messagesRemaining === 5) {
      return {
        bg: 'linear-gradient(135deg, rgba(16,185,129,0.25), rgba(5,150,105,0.2))',
        border: '1px solid rgba(16,185,129,0.5)',
        shadow: '0 0 20px rgba(16,185,129,0.6), 0 4px 12px rgba(16,185,129,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
        textFrom: 'from-emerald-200',
        textTo: 'to-emerald-400',
        glow: 'rgba(16,185,129,0.7)',
        blurBg: 'bg-emerald-400/30',
      };
    } else if (messagesRemaining >= 3) {
      return {
        bg: 'linear-gradient(135deg, rgba(234,179,8,0.25), rgba(202,138,4,0.2))',
        border: '1px solid rgba(234,179,8,0.5)',
        shadow: '0 0 20px rgba(234,179,8,0.6), 0 4px 12px rgba(234,179,8,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
        textFrom: 'from-yellow-200',
        textTo: 'to-yellow-400',
        glow: 'rgba(234,179,8,0.7)',
        blurBg: 'bg-yellow-400/30',
      };
    } else {
      return {
        bg: 'linear-gradient(135deg, rgba(239,68,68,0.25), rgba(220,38,38,0.2))',
        border: '1px solid rgba(239,68,68,0.5)',
        shadow: '0 0 20px rgba(239,68,68,0.6), 0 4px 12px rgba(239,68,68,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
        textFrom: 'from-red-200',
        textTo: 'to-red-400',
        glow: 'rgba(239,68,68,0.7)',
        blurBg: 'bg-red-400/30',
      };
    }
  };

  const colors = getColors();

  return (
    <div
      className="relative px-4 py-2 rounded-full overflow-hidden"
      style={{
        background: colors.bg,
        border: colors.border,
        boxShadow: colors.shadow,
      }}
    >
      <div className={`absolute top-0 left-0 w-16 h-16 ${colors.blurBg} rounded-full blur-xl`}></div>
      <div className="relative">
        <p
          className={`text-lg font-bold bg-gradient-to-br ${colors.textFrom} ${colors.textTo} bg-clip-text text-transparent`}
          style={{ filter: `drop-shadow(0 0 10px ${colors.glow})` }}
        >
          {messagesRemaining}/{total}
        </p>
      </div>
    </div>
  );
}
