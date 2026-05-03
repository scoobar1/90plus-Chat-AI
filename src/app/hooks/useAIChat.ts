import { useState, useRef, useEffect } from 'react';

export interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  time: string;
  isTyping?: boolean;
  usedModel?: string;
}

export interface Conversation {
  id: string;
  title: string;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  lastMessage: string | null;
}

// ─── Backend Config ───────────────────────────────────────────────────────────
const BACKEND_URL = 'http://localhost:3001';
const USER_ID_STORAGE_KEY = 'ai-chat-user-id';

function getPersistentUserId() {
  const existing = localStorage.getItem(USER_ID_STORAGE_KEY);
  if (existing) return existing;
  const created = 'guest-' + Math.random().toString(36).slice(2, 8);
  localStorage.setItem(USER_ID_STORAGE_KEY, created);
  return created;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    role: 'ai',
    text: 'أهلاً يا محمود! 👋 أنا 90Plus AI مساعدك الذكي لكل ما يخص كرة القدم والرياضة. كيف أقدر أساعدك اليوم؟',
    time: '9:41',
  },
];

function now() {
  return new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
}

function toHistoryFormat(messages: Message[]) {
  return messages
    .filter(m => !m.isTyping)
    .map(m => ({
      role: m.role === 'ai' ? 'assistant' : 'user',
      content: m.text,
    }));
}

function formatTime(dateLike: string | number | Date) {
  return new Date(dateLike).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
}

export function useAIChat() {
  const userIdRef = useRef<string>(getPersistentUserId());
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [messagesRemaining, setMessagesRemaining] = useState(5);
  const [resetTime, setResetTime] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // ─── Scroll to bottom ──────────────────────────────────────────────────────
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // ─── جيب الـ limit عند الـ mount ──────────────────────────────────────────
  useEffect(() => {
    fetchLimit();
    bootstrapConversation();
  }, []);

  const fetchLimit = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/chat/limit`, {
        headers: { 'x-user-id': userIdRef.current },
      });
      if (res.ok) {
        const data = await res.json();
        setMessagesRemaining(data.remaining);
        if (data.remaining === 0) {
          setResetTime(new Date(data.resetAt));
        }
      }
    } catch {
      // لو الـ backend مش شغال، نفضل على الـ default (5)
      console.warn('Backend not reachable, using local limit');
    }
  };

  const fetchConversations = async () => {
    const res = await fetch(`${BACKEND_URL}/api/conversations`, {
      headers: { 'x-user-id': userIdRef.current },
    });
    if (!res.ok) throw new Error('Failed to fetch conversations');
    const data = await res.json();
    setConversations(data.conversations ?? []);
    return data.conversations as Conversation[];
  };

  const createConversation = async () => {
    const res = await fetch(`${BACKEND_URL}/api/conversations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': userIdRef.current,
      },
      body: JSON.stringify({ title: 'محادثة جديدة' }),
    });
    if (!res.ok) throw new Error('Failed to create conversation');
    const data = await res.json();
    return data.conversation as Conversation;
  };

  const loadConversationMessages = async (conversationId: string) => {
    const res = await fetch(`${BACKEND_URL}/api/conversations/${conversationId}/messages`, {
      headers: { 'x-user-id': userIdRef.current },
    });
    if (!res.ok) throw new Error('Failed to load messages');
    const data = await res.json();
    const loaded: Message[] = [
      INITIAL_MESSAGES[0],
      ...(data.messages ?? []).map((m: any) => ({
        id: m.id,
        role: m.role,
        text: m.text,
        time: formatTime(m.createdAt),
      })),
    ];
    setMessages(loaded);
  };

  const bootstrapConversation = async () => {
    try {
      const existing = await fetchConversations();
      if (existing.length > 0) {
        const first = existing[0];
        setCurrentConversationId(first.id);
        await loadConversationMessages(first.id);
        return;
      }
      const created = await createConversation();
      setCurrentConversationId(created.id);
      setConversations([created]);
      setMessages(INITIAL_MESSAGES);
    } catch {
      console.warn('Could not bootstrap conversations');
    }
  };

  // ─── Send Message ──────────────────────────────────────────────────────────
  const sendMessage = async (text?: string) => {
    const messageText = text || inputValue;
    const trimmed = messageText.trim();

    if (!trimmed || isLoading || messagesRemaining <= 0) return;

    setError(null);

    // أضف رسالة الـ user فوراً
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: trimmed,
      time: now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);
    setIsThinking(true);

    // نزّل الـ counter مؤقتاً (optimistic)
    setMessagesRemaining(prev => Math.max(0, prev - 1));

    // AbortController للـ cancel
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      // جيب تاريخ المحادثة الحالية (بدون الـ initial message)
      if (!currentConversationId) {
        throw new Error('No active conversation');
      }

      const history = toHistoryFormat(messages.slice(1));

      const res = await fetch(`${BACKEND_URL}/api/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': userIdRef.current,
        },
        body: JSON.stringify({ conversationId: currentConversationId, message: trimmed, history }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));

        // Limit reached
        if (res.status === 429) {
          setMessagesRemaining(0);
          if (errData.resetAt) setResetTime(new Date(errData.resetAt));
          setError('انتهت رسائلك اليومية.');
          setIsLoading(false);
          return;
        }

        throw new Error(errData.error ?? `Server error ${res.status}`);
      }

      // Initialize an empty AI message in state immediately
      const aiMessageId = (Date.now() + 1).toString();
      const newAiMsg: Message = {
        id: aiMessageId,
        role: 'ai',
        text: '',
        time: now(),
      };
      setMessages(prev => [...prev, newAiMsg]);

      // Read SSE Stream
      const reader = res.body?.getReader();
      const decoder = new TextDecoder('utf-8');
      let done = false;

      if (!reader) throw new Error('No response body');

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        if (readerDone) {
          done = true;
          break;
        }
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6);
            if (!dataStr.trim()) continue;
            
            try {
              const data = JSON.parse(dataStr);
              
              if (data.token) {
                // أول token وصل — وقف الـ thinking indicator
                setIsThinking(false);
                setMessages(prev => prev.map(m => {
                  if (m.id === aiMessageId) {
                    return { ...m, text: m.text + data.token };
                  }
                  return m;
                }));
              }
              
              if (data.done) {
                done = true;
                // Save the model name when stream completes
                if (data.usedModel) {
                  setMessages(prev => prev.map(m =>
                    m.id === aiMessageId ? { ...m, usedModel: data.usedModel } : m
                  ));
                }
              }
            } catch (e) {
              console.error('Failed to parse SSE line', line, e);
            }
          }
        }
      }

      // Re-fetch conversation list to get updated titles/state
      await fetchConversations();
      // Re-fetch limit
      await fetchLimit();
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        // المستخدم ضغط stop — ارجع الـ count
        setMessagesRemaining(prev => prev + 1);
      } else {
        console.error('Chat error:', err);
        setError('حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.');
        // ارجع الـ count عند الخطأ
        setMessagesRemaining(prev => prev + 1);
      }
    } finally {
      setIsLoading(false);
      setIsThinking(false);
    }
  };

  // ─── Stop Generation ───────────────────────────────────────────────────────
  const stopGeneration = () => {
    abortControllerRef.current?.abort();
    setIsLoading(false);
  };

  // ─── Retry ─────────────────────────────────────────────────────────────────
  const retryLastMessage = () => {
    const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
    if (lastUserMessage) {
      setError(null);
      sendMessage(lastUserMessage.text);
    }
  };

  // ─── Edit Message ──────────────────────────────────────────────────────────
  const editMessage = (messageId: string, newText: string) => {
    const messageIndex = messages.findIndex(m => m.id === messageId);
    if (messageIndex === -1) return;

    const newMessages = messages.slice(0, messageIndex);
    setMessages(newMessages);
    sendMessage(newText);
  };

  // ─── Delete Message ────────────────────────────────────────────────────────
  const deleteMessage = (messageId: string) => {
    setMessages(prev => prev.filter(m => m.id !== messageId));
  };

  // ─── Clear Chat ────────────────────────────────────────────────────────────
  const clearChat = () => {
    setMessages(INITIAL_MESSAGES);
    setInputValue('');
    setIsLoading(false);
    setError(null);
    abortControllerRef.current?.abort();
    fetchLimit();
  };

  const selectConversation = async (conversationId: string) => {
    setCurrentConversationId(conversationId);
    await loadConversationMessages(conversationId);
  };

  const startNewConversation = async () => {
    const created = await createConversation();
    await fetchConversations();
    setCurrentConversationId(created.id);
    setMessages(INITIAL_MESSAGES);
  };

  const togglePinConversation = async (conversationId: string, isPinned: boolean) => {
    await fetch(`${BACKEND_URL}/api/conversations/${conversationId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': userIdRef.current,
      },
      body: JSON.stringify({ isPinned: !isPinned }),
    });
    await fetchConversations();
  };

  const renameConversation = async (conversationId: string, title: string) => {
    await fetch(`${BACKEND_URL}/api/conversations/${conversationId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': userIdRef.current,
      },
      body: JSON.stringify({ title }),
    });
    await fetchConversations();
  };

  const deleteConversation = async (conversationId: string) => {
    await fetch(`${BACKEND_URL}/api/conversations/${conversationId}`, {
      method: 'DELETE',
      headers: { 'x-user-id': userIdRef.current },
    });
    const after = await fetchConversations();
    if (currentConversationId === conversationId) {
      if (after.length > 0) {
        const next = after[0];
        setCurrentConversationId(next.id);
        await loadConversationMessages(next.id);
      } else {
        const created = await createConversation();
        setConversations([created]);
        setCurrentConversationId(created.id);
        setMessages(INITIAL_MESSAGES);
      }
    }
  };

  const dismissError = () => setError(null);

  return {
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
  };
}
