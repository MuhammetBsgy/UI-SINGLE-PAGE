import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Send, Paperclip, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';
import { MicrocopyHelper } from './MicrocopyHelper';

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

const helpfulPlaceholders = [
  'Beschrijf uw technische probleem gedetailleerd...',
  'Wat voor geluiden hoort u? Wanneer begon het probleem?',
  'Welke machine of systeem betreft het? Zijn er foutcodes?',
  'Vertel over temperatuur, trillingen, of andere signalen...',
  'Hoe lang doet het probleem zich al voor?'
];

export function MessageInput({ onSendMessage, disabled }: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [placeholder, setPlaceholder] = useState(helpfulPlaceholders[0]);
  const [isTyping, setIsTyping] = useState(false);
  const [showHelpTip, setShowHelpTip] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
      setIsTyping(false);
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    setIsTyping(e.target.value.length > 0);
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [message]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholder(helpfulPlaceholders[Math.floor(Math.random() * helpfulPlaceholders.length)]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isTyping && message.length > 5) {
      const timer = setTimeout(() => setShowHelpTip(true), 2000);
      return () => clearTimeout(timer);
    } else {
      setShowHelpTip(false);
    }
  }, [isTyping, message]);

  return (
    <div className="space-y-2">
      <form onSubmit={handleSubmit} className="flex gap-2 items-end">
        <div className="flex-1 relative">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            disabled={disabled}
            className="min-h-[44px] max-h-[120px] resize-none pr-12 bg-input-background border-input transition-all duration-300 focus:ring-2 focus:ring-primary/20"
            rows={1}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-2 bottom-2 h-8 w-8 p-0 hover:bg-accent"
            disabled={disabled}
          >
            <Paperclip className="w-4 h-4" />
          </Button>
          
          {message.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute right-12 bottom-2 flex items-center gap-1 text-xs text-muted-foreground"
            >
              <Lightbulb className="w-3 h-3" />
              <span>Details helpen!</span>
            </motion.div>
          )}
        </div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button 
            type="submit" 
            disabled={!message.trim() || disabled}
            className="h-11 px-4 transition-all duration-300"
          >
            <Send className="w-4 h-4" />
          </Button>
        </motion.div>
      </form>
      
      <MicrocopyHelper trigger="typing" isVisible={showHelpTip} />
      
      {message.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-muted-foreground text-center"
        >
          💬 Hoe meer details, hoe beter ik kan helpen! {message.length < 20 && "Vertel gerust meer..."}
        </motion.div>
      )}
    </div>
  );
}