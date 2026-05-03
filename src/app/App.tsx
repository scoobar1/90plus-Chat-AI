import React from 'react';
import { useNavigate } from 'react-router';
import { Conversation, useAIChat } from './hooks/useAIChat';
import { AIMessageBubble, UserMessageBubble } from './components/MessageBubble';
import { ThinkingIndicator } from './components/ThinkingIndicator';
import { MessageCounter } from './components/MessageCounter';
import { LimitReachedCountdown } from './components/LimitReachedCountdown';
import { ErrorBanner } from './components/ErrorBanner';
import { Toast } from './components/Toast';
import { ScrollToBottomButton } from './components/ScrollToBottomButton';
import { ConversationContextMenu } from './components/ConversationContextMenu';
import { ConversationSkeleton, UserProfileSkeleton } from './components/SkeletonLoader';

const QUICK_CHIPS = [
  { icon: '⚽', text: 'معلومات كرة القدم' },
  { icon: '🌙', text: 'إحصائيات الدوريات' },
  { icon: '✏️', text: 'خطة تمرين' },
  { icon: '📅', text: 'نظام غذائي' },
  { icon: '🎵', text: 'نصائح الاستشفاء' },
];

export default function App() {
  const navigate = useNavigate();
  const [isPanelOpen, setIsPanelOpen] = React.useState(false);
  const [editingMessage, setEditingMessage] = React.useState<{ id: string; text: string } | null>(null);
  const [toast, setToast] = React.useState<string | null>(null);
  const [showScrollButton, setShowScrollButton] = React.useState(false);
  const [newMessagesCount, setNewMessagesCount] = React.useState(0);
  const messagesContainerRef = React.useRef<HTMLDivElement>(null);
  
  const {
    messages,
    conversations,
    currentConversationId,
    inputValue,
    setInputValue,
    isLoading,
    isThinking,
    messagesRemaining,
    resetTime,
    error,
    sendMessage,
    stopGeneration,
    retryLastMessage,
    editMessage,
    deleteMessage,
    clearChat,
    dismissError,
    selectConversation,
    startNewConversation,
    togglePinConversation,
    renameConversation,
    deleteConversation,
    chatEndRef,
  } = useAIChat();

  const showChat = messages.length > 1; // Show chat if there are messages beyond the initial AI greeting

  // Handle scroll to detect if user scrolled up
  React.useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
      setShowScrollButton(!isNearBottom && showChat);
      
      if (isNearBottom) {
        setNewMessagesCount(0);
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [showChat]);

  // Track new messages when user is scrolled up
  React.useEffect(() => {
    if (showScrollButton && messages.length > 1) {
      setNewMessagesCount(prev => prev + 1);
    }
  }, [messages.length, showScrollButton]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    setNewMessagesCount(0);
  };

  const handleCopyMessage = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToast('تم النسخ بنجاح! ✓');
    }).catch(() => {
      setToast('فشل النسخ ✗');
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (editingMessage) {
        handleEditSubmit();
      } else {
        sendMessage();
      }
    }
    if (e.key === 'Escape' && editingMessage) {
      setEditingMessage(null);
      setInputValue('');
    }
  };

  const handleChipClick = (text: string) => {
    sendMessage(text);
  };

  const handleEditSubmit = () => {
    if (editingMessage && inputValue.trim()) {
      editMessage(editingMessage.id, inputValue.trim());
      setEditingMessage(null);
      setInputValue('');
    }
  };

  const handleStartEdit = (messageId: string, text: string) => {
    setEditingMessage({ id: messageId, text });
    setInputValue(text);
  };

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
      <HistoryPanel 
        isOpen={isPanelOpen} 
        onClose={() => setIsPanelOpen(false)} 
        messagesRemaining={messagesRemaining}
        resetTime={resetTime}
        conversations={conversations}
        activeConversationId={currentConversationId}
        onSelectConversation={async (conversationId) => {
          await selectConversation(conversationId);
          setIsPanelOpen(false);
        }}
        onTogglePin={togglePinConversation}
        onRenameConversation={renameConversation}
        onDeleteConversation={deleteConversation}
        onNewChat={async () => {
          clearChat();
          await startNewConversation();
          setIsPanelOpen(false);
        }}
      />

      {/* Content Container */}
      <div className="relative h-full flex flex-col px-5">
        {/* Toast Notification */}
        {toast && (
          <Toast
            message={toast}
            onClose={() => setToast(null)}
          />
        )}

        {/* Top Navigation Buttons */}
        <div className="flex justify-between items-center pt-4 pb-2 z-10">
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

          {/* Center Title - Only show in chat */}
          {showChat && (
            <div className="absolute left-1/2 -translate-x-1/2">
              <p className="text-white/60 font-medium text-[13px] tracking-wide">90Plus Captin AI</p>
            </div>
          )}

          {/* Back Button - Right */}
          <button
            onClick={() => navigate('/')}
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

        {showChat ? (
          // Chat View
          <>
            {/* Error Banner */}
            {error && (
              <div className="flex-none pt-2">
                <ErrorBanner
                  message={error}
                  onRetry={retryLastMessage}
                  onDismiss={dismissError}
                />
              </div>
            )}

            {/* Messages Area */}
            <div 
              ref={messagesContainerRef}
              className="flex-1 pt-16 overflow-y-auto px-1 pb-2 chat-scroll"
            >
              <div className="space-y-4">
                {messages.slice(1).map((msg, i) =>
                  msg.role === 'ai' ? (
                    <AIMessageBubble 
                      key={msg.id} 
                      message={msg} 
                      delay={i * 0.04}
                    />
                  ) : (
                    <UserMessageBubble 
                      key={msg.id} 
                      message={msg} 
                      delay={i * 0.04}
                      onResend={() => sendMessage(msg.text)}
                      onEdit={() => handleStartEdit(msg.id, msg.text)}
                      onDelete={() => deleteMessage(msg.id)}
                      onCopy={() => handleCopyMessage(msg.text)}
                    />
                  )
                )}
                
                {isThinking && (
                  <ThinkingIndicator 
                    lastMessage={messages[messages.length - 1]?.text ?? ''} 
                  />
                )}
                
                <div ref={chatEndRef} />
              </div>
            </div>

            {/* Scroll to Bottom Button */}
            {showScrollButton && (
              <ScrollToBottomButton
                onClick={scrollToBottom}
                newMessagesCount={newMessagesCount}
              />
            )}

            {/* Quick Action Chips */}
            {!isLoading && messages.length <= 4 && (
              <div className="flex-none px-1 py-2">
                <div className="flex gap-2 overflow-x-auto pb-1 justify-end" style={{ scrollbarWidth: 'none' }}>
                  {QUICK_CHIPS.map(chip => (
                    <button
                      key={chip.text}
                      onClick={() => handleChipClick(chip.text)}
                      className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] text-white/80 whitespace-nowrap transition-all hover:bg-white/10 active:scale-95"
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '0.5px solid rgba(255,255,255,0.14)',
                      }}
                    >
                      <span className="text-[13px]">{chip.icon}</span>
                      {chip.text}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          // Welcome View
          <>
            {/* Hero Greeting Section */}
            <div className="flex-none pt-16 pb-6 text-center">
              <h1 className="text-[28px] font-bold text-white leading-tight mb-1">أهلاً يا محمود!</h1>
              <h2 className="text-[28px] font-bold text-white leading-tight mb-3">كيف أقدر أساعدك؟</h2>
              <p className="text-[13px] text-white/45">90Plus AI</p>
            </div>

            {/* Quick Action Chips */}
            <div className="flex-none flex flex-col items-center gap-2 mt-6 mb-10">
              <div className="flex gap-2">
                <ChipButton icon="⚽" text="معلومات كرة القدم" onClick={() => handleChipClick('معلومات كرة القدم')} />
                <ChipButton icon="🌙" text="إحصائيات الدوريات" onClick={() => handleChipClick('إحصائيات الدوريات')} />
              </div>
              <div className="flex gap-2">
                <ChipButton icon="✏️" text="خطة تمرين" onClick={() => handleChipClick('خطة تمرين')} />
                <ChipButton icon="📅" text="نظام غذائي" onClick={() => handleChipClick('نظام غذائي')} />
              </div>
              <div className="flex gap-2">
                <ChipButton icon="🎵" text="نصائح الاستشفاء" onClick={() => handleChipClick('نصائح الاستشفاء')} />
              </div>
            </div>

            {/* Spacer */}
            <div className="flex-1"></div>
          </>
        )}

        {/* Bottom Input Bar */}
        <div className="flex-none pb-8 pt-4">
          {messagesRemaining === 0 && resetTime ? (
            // Limit Reached - Merged with input style
            <div className="px-4">
              <div
                className="w-full px-6 py-3 rounded-3xl flex items-center justify-between"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '0.5px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                <p className="text-white/35 text-[11px]">انتهت رسائلك اليومية</p>
                <div
                  className="text-2xl font-light tracking-wider"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.5), rgba(255,255,255,0.25))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  <LimitReachedCountdown resetTime={resetTime} />
                </div>
              </div>
            </div>
          ) : (
            // Normal Input
            <div className="relative">
              {editingMessage && (
                <div className="mb-2 px-4 py-2 rounded-2xl flex items-center justify-between"
                  style={{
                    background: 'rgba(124,58,237,0.15)',
                    border: '0.5px solid rgba(124,58,237,0.3)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                    <span className="text-[11px] text-white/70">تعديل الرسالة</span>
                  </div>
                  <button
                    onClick={() => {
                      setEditingMessage(null);
                      setInputValue('');
                    }}
                    className="text-white/50 hover:text-white/80"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
              )}
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading && !editingMessage}
                placeholder={editingMessage ? "عدّل رسالتك..." : "Ask 90Plus AI ..."}
                className="w-full h-[52px] bg-white/8 border border-white/12 rounded-full pl-6 pr-16 text-white text-[14px] placeholder:text-white/35 text-right focus:outline-none focus:border-white/20"
              />
              {isLoading && !editingMessage ? (
                // Stop Button with Modern Spinner
                <button
                  onClick={stopGeneration}
                  className="absolute right-1.5 top-1.5 w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-[0.91] group"
                  style={{
                    background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                    boxShadow: '0 0 20px rgba(239,68,68,0.6), 0 0 40px rgba(239,68,68,0.3)',
                  }}
                >
                  {/* Animated Spinner Ring */}
                  <div className="relative w-6 h-6">
                    <div 
                      className="absolute inset-0 rounded-full border-2 border-white/30 border-t-white animate-spin"
                      style={{ animationDuration: '0.8s' }}
                    ></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-sm group-hover:scale-110 transition-transform"></div>
                    </div>
                  </div>
                </button>
              ) : (
                // Send Button
                <button
                  onClick={() => editingMessage ? handleEditSubmit() : sendMessage()}
                  disabled={!inputValue.trim() || (isLoading && !editingMessage)}
                  className="absolute right-1.5 top-1.5 w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-[0.91]"
                  style={{
                    background: inputValue.trim() && !(isLoading && !editingMessage)
                      ? 'linear-gradient(135deg, #7C3AED, #5B21B6)'
                      : 'rgba(255,255,255,0.08)',
                    boxShadow: inputValue.trim() && !(isLoading && !editingMessage)
                      ? '0 0 16px rgba(124,58,237,0.55)'
                      : 'none',
                  }}
                >
                  {isLoading && !editingMessage ? (
                    // Loading Spinner
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : editingMessage ? (
                    // Check icon for edit
                    <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  ) : (
                    // Send icon
                    <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                    </svg>
                  )}
                </button>
              )}
            </div>
          )}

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

function ChipButton({ icon, text, onClick }: { icon: string; text: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 bg-white/7 border border-white/15 rounded-full px-3.5 py-2 h-[34px] hover:bg-white/10 transition-all active:scale-95"
    >
      <span className="text-[16px] opacity-70">{icon}</span>
      <span className="text-[12px] text-white/85">{text}</span>
    </button>
  );
}

function formatConversationDate(updatedAt: string): string {
  const now = Date.now();
  const target = new Date(updatedAt).getTime();
  const diffHours = Math.floor((now - target) / (1000 * 60 * 60));

  if (diffHours < 24) return 'اليوم';
  if (diffHours < 48) return 'أمس';
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays <= 7) return `منذ ${diffDays} أيام`;
  return 'منذ فترة';
}

function HistoryPanel({ isOpen, onClose, messagesRemaining, resetTime, onNewChat, conversations, activeConversationId, onSelectConversation, onTogglePin, onRenameConversation, onDeleteConversation }: { 
  isOpen: boolean; 
  onClose: () => void; 
  messagesRemaining: number;
  resetTime: Date | null;
  onNewChat: () => void;
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (conversationId: string) => Promise<void>;
  onTogglePin: (conversationId: string, isPinned: boolean) => Promise<void>;
  onRenameConversation: (conversationId: string, title: string) => Promise<void>;
  onDeleteConversation: (conversationId: string) => Promise<void>;
}) {
  const [isLoading, setIsLoading] = React.useState(true);
  const [isOnline, setIsOnline] = React.useState(navigator.onLine);
  const [contextMenu, setContextMenu] = React.useState<{ x: number; y: number; conversation: Conversation } | null>(null);
  const [toast, setToast] = React.useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Real loading: panel shows skeleton until conversations prop is populated
  React.useEffect(() => {
    if (isOpen) {
      // Only show loading briefly on first open if no conversations loaded yet
      if (conversations.length === 0) {
        setIsLoading(true);
      } else {
        setIsLoading(false);
      }
    }
  }, [isOpen, conversations.length]);

  // Monitor online/offline status
  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleConversationContextMenu = (e: React.MouseEvent, conversation: Conversation) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, conversation });
  };
  const handlePin = async (conversation: Conversation) => {
    await onTogglePin(conversation.id, conversation.isPinned);
    setToast({ message: conversation.isPinned ? 'تم إلغاء التثبيت ✓' : 'تم التثبيت في الأعلى ✓', type: 'success' });
  };

  const handleRename = async (conversation: Conversation) => {
    const newName = prompt('أدخل الاسم الجديد للمحادثة:', conversation.title);
    if (newName && newName.trim()) {
      await onRenameConversation(conversation.id, newName.trim());
      setToast({ message: 'تم تغيير الاسم بنجاح ✓', type: 'success' });
    }
  };

  const handleShare = () => {
    setToast({ message: 'سيتم إضافة هذه الميزة قريباً', type: 'info' });
  };

  const handleDelete = async (conversation: Conversation) => {
    const confirmDelete = window.confirm(`هل أنت متأكد من حذف "${conversation.title}"؟`);
    if (confirmDelete) {
      await onDeleteConversation(conversation.id);
      setToast({ message: 'تم الحذف بنجاح ✓', type: 'success' });
    }
  };

  const handleCopy = () => {
    setToast({ message: 'تم نسخ المحادثة ✓', type: 'success' });
  };
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-80 z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          background: 'rgba(13,10,20,0.95)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          borderLeft: '0.5px solid rgba(255,255,255,0.1)'
        }}
      >
        <div className="h-full flex flex-col p-6" dir="rtl">
          {/* Toast for panel */}
          {toast && (
            <Toast 
              message={toast.message} 
              type={toast.type}
              onClose={() => setToast(null)} 
              duration={2000} 
            />
          )}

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

          {isLoading ? (
            <>
              <UserProfileSkeleton />
              <ConversationSkeleton />
            </>
          ) : (
            <>
              <div
                className="mb-6 p-4 rounded-2xl"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '0.5px solid rgba(255,255,255,0.1)'
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg">
                      م
                      <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[#0D0A14] ${
                        isOnline ? 'bg-emerald-500' : 'bg-gray-500'
                      }`}></div>
                    </div>
                    <div>
                      <p className="text-white font-semibold">محمود</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <div className={`w-2 h-2 rounded-full ${
                          isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-gray-500'
                        }`}></div>
                        <p className={`text-xs font-medium ${
                          isOnline ? 'text-emerald-400' : 'text-gray-400'
                        }`}>
                          {isOnline ? 'نشط الآن' : 'غير متصل'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Messages Counter Box */}
                  <MessageCounter messagesRemaining={messagesRemaining} />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {/* Pinned Conversations */}
                {conversations.filter(conv => conv.isPinned).length > 0 && (
                  <>
                    <p className="text-[11px] text-white/40 mb-3 flex items-center gap-2">
                      <svg className="w-3.5 h-3.5 text-purple-400" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 12V4H17V2H7V4H8V12L6 14V16H11.2V22H12.8V16H18V14L16 12Z"/>
                      </svg>
                      المحادثات المثبتة
                    </p>
                    <div className="space-y-2.5 mb-4">
                      {conversations.filter(conv => conv.isPinned).map((conv) => (
                        <HistoryItem
                          key={conv.id}
                          id={conv.id}
                          title={conv.title}
                          date={formatConversationDate(conv.updatedAt)}
                          isActive={conv.id === activeConversationId}
                          isPinned={conv.isPinned}
                          onContextMenu={(e) => handleConversationContextMenu(e, conv)}
                          onClick={() => onSelectConversation(conv.id)}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* All Conversations */}
                <p className="text-[11px] text-white/40 mb-3 flex items-center gap-2">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  المحادثات السابقة
                </p>
                <div className="space-y-2.5">
                  {conversations.filter(conv => !conv.isPinned).map((conv) => (
                    <HistoryItem
                      key={conv.id}
                      id={conv.id}
                      title={conv.title}
                      date={formatConversationDate(conv.updatedAt)}
                      isActive={conv.id === activeConversationId}
                      isPinned={conv.isPinned}
                      onContextMenu={(e) => handleConversationContextMenu(e, conv)}
                      onClick={() => onSelectConversation(conv.id)}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={onNewChat}
                className="w-full py-3.5 rounded-2xl font-bold text-white text-sm mt-6 transition-all active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #7C3AED, #5B21B6)',
                  boxShadow: '0 4px 16px rgba(124,58,237,0.4)'
                }}
              >
                + محادثة جديدة
              </button>
            </>
          )}
        </div>
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <ConversationContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          conversationTitle={contextMenu.conversation.title}
          isPinned={contextMenu.conversation.isPinned}
          onPin={() => {
            handlePin(contextMenu.conversation);
            setContextMenu(null);
          }}
          onRename={() => {
            handleRename(contextMenu.conversation);
            setContextMenu(null);
          }}
          onShare={() => {
            handleShare();
            setContextMenu(null);
          }}
          onDelete={() => {
            handleDelete(contextMenu.conversation);
            setContextMenu(null);
          }}
          onCopy={() => {
            handleCopy();
            setContextMenu(null);
          }}
          onClose={() => setContextMenu(null)}
        />
      )}
    </>
  );
}

function HistoryItem({ id, title, date, isActive = false, isPinned = false, onContextMenu, onClick }: { 
  id: string;
  title: string; 
  date: string; 
  isActive?: boolean;
  isPinned?: boolean;
  onContextMenu?: (e: React.MouseEvent, conversation: { id: string; title: string; date: string }) => void;
  onClick?: () => void;
}) {
  const conversation = { id, title, date };

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (onContextMenu) {
      onContextMenu(e, conversation);
    }
  };

  return (
    <div
      onClick={onClick}
      onDoubleClick={handleDoubleClick}
      className="group relative p-3.5 rounded-2xl cursor-pointer transition-all duration-200 hover:scale-[1.02]"
      style={{
        background: isActive
          ? 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(91,33,182,0.15))'
          : isPinned
          ? 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(91,33,182,0.1))'
          : 'rgba(255,255,255,0.04)',
        border: isActive ? '1px solid rgba(124,58,237,0.5)' : isPinned ? '1px solid rgba(124,58,237,0.3)' : '0.5px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
        boxShadow: isActive ? '0 4px 16px rgba(124,58,237,0.2)' : isPinned ? '0 2px 8px rgba(124,58,237,0.15)' : 'none'
      }}
    >
      {isActive && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-purple-400 to-violet-600 rounded-l-full"></div>
      )}

      {/* Pin indicator */}
      {isPinned && (
        <div className="absolute top-2 left-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center"
            style={{
              background: 'rgba(124,58,237,0.4)',
              border: '1px solid rgba(124,58,237,0.6)',
              boxShadow: '0 2px 8px rgba(124,58,237,0.3)',
            }}
          >
            <svg className="w-3.5 h-3.5 text-purple-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 12V4H17V2H7V4H8V12L6 14V16H11.2V22H12.8V16H18V14L16 12Z"/>
            </svg>
          </div>
        </div>
      )}

      <div className="flex items-start gap-2.5">
        <div
          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
          style={{
            background: isActive ? 'rgba(124,58,237,0.3)' : isPinned ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.06)',
            border: '0.5px solid rgba(255,255,255,0.1)'
          }}
        >
          <svg className="w-4 h-4 text-white/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-[13px] leading-snug mb-1 ${isActive ? 'text-white font-medium' : isPinned ? 'text-white font-medium' : 'text-white/85'}`}>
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
