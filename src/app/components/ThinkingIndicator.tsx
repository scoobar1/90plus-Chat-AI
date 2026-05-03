import React, { useState, useEffect } from 'react';
import * as CollapsiblePrimitive from '@radix-ui/react-collapsible';
import { BrainCircuit, ChevronDown } from 'lucide-react';

function generateThinkingSteps(message: string): string[] {
  if (!message) return ["جاري تحليل السؤال...", "تجهيز الرد..."];
  
  // Clean up punctuation
  const cleanMessage = message.replace(/[؟?.,!]/g, '');
  
  // Stop words to avoid picking them as keywords
  const stopWords = ['مين', 'مين اللي', 'كيف', 'متى', 'اين', 'ليه', 'ماذا', 'هل', 'فاز', 'بكاس', 'العالم', 'بطل', 'كام', 'إيه', 'ماهو', 'من'];
  
  const words = cleanMessage.split(' ').filter(w => w.trim().length > 1 && !stopWords.includes(w));
  const keyword = words.length > 0 ? words[Math.floor(Math.random() * words.length)] : cleanMessage.split(' ')[0] || 'البيانات';
  
  return [
    "تحليل سؤال المستخدم...",
    `البحث في المصادر عن "${keyword}"...`,
    "تجهيز الإجابة وصياغتها...",
  ];
}

export function ThinkingIndicator({ lastMessage }: { lastMessage?: string }) {
  const [isOpen, setIsOpen] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const steps = React.useMemo(() => generateThinkingSteps(lastMessage || ''), [lastMessage]);

  useEffect(() => {
    const timer = setInterval(() => {
      setDuration(d => d + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setCurrentStep(s => {
        if (s < steps.length - 1) return s + 1;
        return s;
      });
    }, 2000); // Change step every 2 seconds
    return () => clearInterval(stepTimer);
  }, [steps.length]);

  return (
    <div className="flex items-end justify-end gap-2.5 animate-fade-in my-2 mb-4">
      <CollapsiblePrimitive.Root
        open={isOpen}
        onOpenChange={setIsOpen}
        className="w-[85%] max-w-[280px]"
        dir="rtl"
      >
        <CollapsiblePrimitive.Trigger 
          className="flex w-full items-center justify-between gap-2 px-4 py-2.5 rounded-2xl transition-colors select-none"
          style={{
            background: 'linear-gradient(145deg, rgba(124,58,237,0.12) 0%, rgba(76,29,149,0.08) 100%)',
            border: '0.5px solid rgba(167,139,250,0.15)',
            borderBottomLeftRadius: isOpen ? '0' : '16px',
            borderBottomRightRadius: isOpen ? '0' : '16px',
          }}
        >
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-purple-400 animate-pulse" />
            <span className="text-white/70 text-[13px]">جاري التفكير ({duration}ث)</span>
          </div>
          <ChevronDown 
            className={`w-4 h-4 text-white/50 transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`}
          />
        </CollapsiblePrimitive.Trigger>
        
        <CollapsiblePrimitive.Content 
          className="overflow-hidden transition-all duration-300 data-[state=closed]:animate-out data-[state=open]:animate-in"
        >
          <div 
            className="px-4 py-3 rounded-b-2xl border border-t-0"
            style={{
              background: 'linear-gradient(145deg, rgba(124,58,237,0.05) 0%, rgba(76,29,149,0.02) 100%)',
              borderColor: 'rgba(167,139,250,0.15)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div className="space-y-2">
              {steps.map((step, idx) => {
                const isActive = idx === currentStep;
                const isPast = idx < currentStep;
                
                if (!isActive && !isPast) return null;
                
                return (
                  <div key={idx} className="flex items-center gap-2">
                    {isPast ? (
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500/40" />
                    ) : (
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                    )}
                    <span className={`text-[12px] ${isPast ? 'text-white/40' : 'text-white/80'}`}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </CollapsiblePrimitive.Content>
      </CollapsiblePrimitive.Root>
    </div>
  );
}
