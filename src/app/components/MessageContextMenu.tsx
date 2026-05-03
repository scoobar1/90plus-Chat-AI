import { useEffect, useRef, useState } from 'react';

interface MessageContextMenuProps {
  x: number;
  y: number;
  messageText: string;
  onResend: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onCopy: () => void;
  onClose: () => void;
}

export function MessageContextMenu({ x, y, messageText, onResend, onEdit, onDelete, onCopy, onClose }: MessageContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x, y });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Adjust position to keep menu in viewport
    if (menuRef.current) {
      const menuRect = menuRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      let adjustedX = x;
      let adjustedY = y;

      // For mobile, center the menu
      if (isMobile) {
        adjustedX = (viewportWidth - menuRect.width) / 2;
        adjustedY = (viewportHeight - menuRect.height) / 2;
      } else {
        // Adjust horizontal position
        if (x + menuRect.width > viewportWidth - 20) {
          adjustedX = viewportWidth - menuRect.width - 20;
        }
        if (adjustedX < 20) {
          adjustedX = 20;
        }

        // Adjust vertical position
        if (y + menuRect.height > viewportHeight - 20) {
          adjustedY = viewportHeight - menuRect.height - 20;
        }
        if (adjustedY < 20) {
          adjustedY = 20;
        }
      }

      setPosition({ x: adjustedX, y: adjustedY });
    }

    return () => window.removeEventListener('resize', checkMobile);
  }, [x, y, isMobile]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return (
    <>
      {/* Blurred Backdrop */}
      <div
        className="fixed inset-0 z-40 animate-fade-in"
        onClick={onClose}
        style={{
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
      />

      {/* Menu */}
      <div
        ref={menuRef}
        className={`fixed z-50 rounded-3xl overflow-hidden animate-scale-in ${
          isMobile ? 'w-[280px]' : 'min-w-[200px]'
        }`}
        style={{
          top: `${position.y}px`,
          left: `${position.x}px`,
          background: 'rgba(15,10,25,0.98)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.1)',
        }}
      >
        <div className="py-2">
          <MenuItem
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
            }
            text="نسخ"
            onClick={() => {
              onCopy();
              onClose();
            }}
          />
          <div className="h-px bg-white/10 my-2 mx-3" />
          <MenuItem
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="1 4 1 10 7 10"/>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
              </svg>
            }
            text="إعادة إرسال"
            onClick={() => {
              onResend();
              onClose();
            }}
          />
          <MenuItem
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            }
            text="تعديل"
            onClick={() => {
              onEdit();
              onClose();
            }}
          />
          <div className="h-px bg-white/10 my-2 mx-3" />
          <MenuItem
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            }
            text="حذف"
            onClick={() => {
              onDelete();
              onClose();
            }}
            danger
          />
        </div>
      </div>
    </>
  );
}

function MenuItem({ icon, text, onClick, danger = false }: { 
  icon: React.ReactNode; 
  text: string; 
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full px-4 py-3 flex items-center gap-3 transition-all hover:bg-white/10 active:bg-white/15"
    >
      <div className={danger ? 'text-red-400' : 'text-white/80'}>
        {icon}
      </div>
      <span className={`text-[15px] font-medium ${danger ? 'text-red-400' : 'text-white/95'}`}>
        {text}
      </span>
    </button>
  );
}
