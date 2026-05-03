import { useState, useEffect } from 'react';

interface LimitReachedMessageProps {
  resetTime: Date;
}

export function LimitReachedMessage({ resetTime }: LimitReachedMessageProps) {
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
    <div className="flex justify-center my-8 px-4 animate-fade-in">
      <div
        className="w-full max-w-md px-6 py-5 rounded-2xl"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '0.5px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="text-center">
          <p className="text-white/50 text-[13px] mb-3">انتهت رسائلك اليومية</p>
          <div
            className="text-4xl font-light tracking-wider mb-2"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.3))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {timeLeft}
          </div>
          <p className="text-white/30 text-[11px]">حتى إعادة التعيين</p>
        </div>
      </div>
    </div>
  );
}
