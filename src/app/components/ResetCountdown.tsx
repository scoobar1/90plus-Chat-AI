import { useState, useEffect } from 'react';

interface ResetCountdownProps {
  resetTime: Date;
}

export function ResetCountdown({ resetTime }: ResetCountdownProps) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const diff = resetTime.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft('00:00:00');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [resetTime]);

  return (
    <div className="flex flex-col items-center justify-center py-8 px-4">
      <div
        className="relative p-6 rounded-3xl overflow-hidden mb-4"
        style={{
          background: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(220,38,38,0.1))',
          border: '1px solid rgba(239,68,68,0.3)',
          boxShadow: '0 8px 32px rgba(239,68,68,0.25), inset 0 1px 0 rgba(255,255,255,0.1)',
        }}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-red-500/20 rounded-full blur-2xl"></div>

        <div className="relative text-center">
          <p className="text-white/60 text-[13px] mb-2">⏰ انتهت رسائلك اليومية</p>
          <div
            className="text-5xl font-bold mb-2 bg-gradient-to-br from-red-200 via-red-100 to-red-300 bg-clip-text text-transparent"
            style={{ filter: 'drop-shadow(0 0 20px rgba(239,68,68,0.4))' }}
          >
            {timeLeft}
          </div>
          <p className="text-red-200/70 text-[12px]">حتى إعادة التعيين</p>
        </div>
      </div>

      <p className="text-white/40 text-[12px] text-center">
        سيتم إعادة تعيين رسائلك غداً في نفس الوقت
      </p>
    </div>
  );
}
