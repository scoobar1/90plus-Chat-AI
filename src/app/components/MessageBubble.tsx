import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Message } from '../hooks/useAIChat';
import { MessageContextMenu } from './MessageContextMenu';

interface MessageBubbleProps {
  message: Message;
  delay?: number;
  onResend?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onCopy?: () => void;
}

interface TableBlock {
  headers: string[];
  rows: string[][];
}

function isMarkdownTableLine(line: string) {
  return line.includes('|');
}

function isMarkdownSeparator(line: string) {
  const trimmed = line.trim().replace(/\|/g, '').trim();
  return /^:?-{3,}:?$/.test(trimmed) || /^:?-{3,}:?(\s+:?-{3,}:?)*$/.test(trimmed);
}

function parseTableLine(line: string) {
  const normalized = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return normalized.split('|').map(cell => cell.trim());
}

function extractTableBlock(lines: string[], startIndex: number): { block: TableBlock; endIndex: number } | null {
  if (startIndex + 1 >= lines.length) return null;
  const headerLine = lines[startIndex];
  const separatorLine = lines[startIndex + 1];
  if (!isMarkdownTableLine(headerLine) || !isMarkdownTableLine(separatorLine) || !isMarkdownSeparator(separatorLine)) {
    return null;
  }

  const headers = parseTableLine(headerLine);
  const rows: string[][] = [];
  let idx = startIndex + 2;

  while (idx < lines.length && isMarkdownTableLine(lines[idx])) {
    const row = parseTableLine(lines[idx]);
    if (row.length) rows.push(row);
    idx += 1;
  }

  return {
    block: { headers, rows },
    endIndex: idx - 1,
  };
}

function renderStructuredContent(text: string) {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const table = extractTableBlock(lines, i);
    if (table) {
      elements.push(
        <div key={`table-${i}`} className="my-2 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[320px] border-collapse text-[12.5px]">
            <thead className="bg-white/10">
              <tr>
                {table.block.headers.map((header, hIdx) => (
                  <th key={`h-${hIdx}`} className="border border-white/10 px-3 py-2 text-right font-semibold text-white/95">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.block.rows.map((row, rIdx) => (
                <tr key={`r-${rIdx}`} className="even:bg-white/[0.03]">
                  {row.map((cell, cIdx) => (
                    <td key={`c-${rIdx}-${cIdx}`} className="border border-white/10 px-3 py-2 text-white/85 align-top">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      i = table.endIndex;
      continue;
    }

    if (line.startsWith('**') && line.endsWith('**')) {
      elements.push(
        <p key={`title-${i}`} className="font-bold text-white text-[13px] mt-2 mb-0.5">
          {line.slice(2, -2)}
        </p>
      );
      continue;
    }

    if (line.startsWith('• ') || line.startsWith('- ')) {
      elements.push(
        <div key={`bullet-${i}`} className="flex items-start gap-2 text-white/80">
          <span className="text-purple-400 mt-0.5 flex-shrink-0">•</span>
          <span>{line.slice(2)}</span>
        </div>
      );
      continue;
    }

    elements.push(line ? <p key={`p-${i}`}>{line}</p> : <div key={`s-${i}`} className="h-1" />);
  }

  return elements;
}

export function AIMessageBubble({ message, delay = 0 }: MessageBubbleProps) {
  // Track the initial text when the message was first rendered.
  // If the message starts empty (streaming), we skip the local typing animation
  // and just display whatever text arrives from the stream directly.
  const initialTextRef = useRef<string | null>(null);
  const [visibleText, setVisibleText] = useState('');
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    let mounted = true;

    const fullText = message.text ?? '';

    // First time we see this message id — decide mode
    if (initialTextRef.current === null) {
      initialTextRef.current = fullText;
    }

    // If the message started empty (streaming mode), skip local animation.
    // The text is already arriving token-by-token from the backend.
    if (initialTextRef.current === '') {
      setVisibleText(fullText);
      setTypingDone(true);
      return () => { mounted = false; };
    }

    // History message (loaded with full text) — run local typing animation once.
    setVisibleText('');
    setTypingDone(false);

    if (!fullText) {
      setTypingDone(true);
      return () => { mounted = false; };
    }

    let index = 0;
    const textLength = fullText.length;
    const step = textLength > 1000 ? 6 : textLength > 500 ? 4 : 2;
    const intervalMs = textLength > 1000 ? 8 : 14;

    const timer = setInterval(() => {
      if (!mounted) return;
      index = Math.min(textLength, index + step);
      setVisibleText(fullText.slice(0, index));
      if (index >= textLength) {
        clearInterval(timer);
        setTypingDone(true);
      }
    }, intervalMs);

    return () => {
      mounted = false;
      clearInterval(timer);
    };
  // Only re-run when message id changes (new message), NOT on every text update
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message.id]);

  // While streaming: visibleText is kept in sync with message.text above.
  // After streaming done: show full message.text directly.
  const displayText = typingDone ? message.text : visibleText;
  const isStreaming = initialTextRef.current === '' && message.text !== '' && !typingDone;

  const renderedContent = useMemo(() => renderStructuredContent(displayText), [displayText]);

  return (
    <div
      className="flex items-end justify-end gap-2.5 animate-slide-in-right"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="max-w-[85%]">
        <div
          className="px-4 py-3 rounded-3xl rounded-br-lg select-none"
          style={{
            background: 'linear-gradient(145deg, rgba(124,58,237,0.18) 0%, rgba(76,29,149,0.12) 100%)',
            border: '0.5px solid rgba(167,139,250,0.2)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: '0 4px 24px rgba(124,58,237,0.12), inset 0 1px 0 rgba(255,255,255,0.06)',
            WebkitTouchCallout: 'none',
            WebkitUserSelect: 'none',
          }}
        >
          <div className="text-[13.5px] text-white/90 leading-relaxed space-y-1">
            {renderedContent}
            {(isStreaming || (!typingDone && initialTextRef.current !== '')) && (
              <span className="inline-block w-1.5 h-4 mr-1 bg-purple-300/80 animate-pulse rounded-sm align-middle" />
            )}
          </div>
        </div>
        <p className="text-[10px] text-white/25 mt-1 ml-1 text-left">{message.time}</p>
      </div>
    </div>
  );
}

export function UserMessageBubble({ message, delay = 0, onResend, onEdit, onDelete, onCopy }: MessageBubbleProps) {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const handleContextMenu = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    
    // Get touch or mouse position
    let clientX: number;
    let clientY: number;
    
    if ('touches' in e) {
      // Touch event
      clientX = e.touches[0]?.clientX || (e as any).changedTouches[0]?.clientX;
      clientY = e.touches[0]?.clientY || (e as any).changedTouches[0]?.clientY;
    } else {
      // Mouse event
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    setContextMenu({ x: clientX, y: clientY });
  };

  const handleLongPress = (e: React.TouchEvent) => {
    e.preventDefault();
    handleContextMenu(e);
  };

  return (
    <>
      <div
        className="flex items-end justify-start gap-2.5 animate-slide-in-left"
        style={{ animationDelay: `${delay}s` }}
      >
        <div className="max-w-[65%]">
          <div
            onContextMenu={handleContextMenu}
            onClick={handleContextMenu}
            onTouchStart={(e) => {
              const timer = setTimeout(() => handleLongPress(e), 500);
              (e.currentTarget as any).longPressTimer = timer;
            }}
            onTouchEnd={(e) => {
              const timer = (e.currentTarget as any).longPressTimer;
              if (timer) clearTimeout(timer);
            }}
            onTouchMove={(e) => {
              const timer = (e.currentTarget as any).longPressTimer;
              if (timer) clearTimeout(timer);
            }}
            className="px-4 py-3 rounded-3xl rounded-bl-lg cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99] select-none"
            style={{
              background: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
              boxShadow: '0 4px 20px rgba(124,58,237,0.4), 0 1px 0 rgba(255,255,255,0.1) inset',
              WebkitTouchCallout: 'none',
              WebkitUserSelect: 'none',
            }}
          >
            <p className="text-[13.5px] text-white leading-relaxed">{message.text}</p>
          </div>
          <p className="text-[10px] text-white/25 mt-1 mr-1 text-right">{message.time}</p>
        </div>
      </div>

      {contextMenu && onResend && onEdit && onDelete && onCopy && (
        <MessageContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          messageText={message.text}
          onResend={onResend}
          onEdit={onEdit}
          onDelete={onDelete}
          onCopy={onCopy}
          onClose={() => setContextMenu(null)}
        />
      )}
    </>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex items-end justify-end gap-2.5 animate-fade-in">
      <div
        className="px-5 py-4 rounded-3xl rounded-br-lg flex items-center gap-2"
        style={{
          background: 'linear-gradient(145deg, rgba(124,58,237,0.18) 0%, rgba(76,29,149,0.12) 100%)',
          border: '0.5px solid rgba(167,139,250,0.2)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-wave" style={{ animationDelay: '0ms' }} />
        <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-wave" style={{ animationDelay: '150ms' }} />
        <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-wave" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}
