import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, Star, ThumbsUp, Zap } from 'lucide-react';

interface MicrocopyMessage {
  id: string;
  message: string;
  icon: React.ReactNode;
  trigger: 'typing' | 'waiting' | 'error' | 'success';
}

const microcopyMessages: MicrocopyMessage[] = [
  {
    id: '1',
    message: 'Ik luister aandachtig naar je probleem...',
    icon: <Heart className="w-3 h-3 text-red-500" />,
    trigger: 'typing'
  },
  {
    id: '2',
    message: 'Take your time, ik heb alle tijd voor je!',
    icon: <Star className="w-3 h-3 text-yellow-500" />,
    trigger: 'waiting'
  },
  {
    id: '3',
    message: 'Samen vinden we een oplossing! 💪',
    icon: <ThumbsUp className="w-3 h-3 text-green-500" />,
    trigger: 'typing'
  },
  {
    id: '4',
    message: 'Even mijn technische kennis doornemen...',
    icon: <Zap className="w-3 h-3 text-blue-500" />,
    trigger: 'waiting'
  },
  {
    id: '5',
    message: 'Ik ben er voor je, precies zoals een goede collega!',
    icon: <Heart className="w-3 h-3 text-purple-500" />,
    trigger: 'typing'
  }
];

interface MicrocopyHelperProps {
  trigger: 'typing' | 'waiting' | 'error' | 'success';
  isVisible: boolean;
}

export function MicrocopyHelper({ trigger, isVisible }: MicrocopyHelperProps) {
  const [currentMessage, setCurrentMessage] = useState<MicrocopyMessage | null>(null);

  useEffect(() => {
    if (isVisible) {
      const relevantMessages = microcopyMessages.filter(msg => msg.trigger === trigger);
      if (relevantMessages.length > 0) {
        const randomMessage = relevantMessages[Math.floor(Math.random() * relevantMessages.length)];
        setCurrentMessage(randomMessage);
      }
    } else {
      setCurrentMessage(null);
    }
  }, [trigger, isVisible]);

  if (!currentMessage || !isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="flex items-center justify-center gap-2 text-xs text-muted-foreground py-2"
    >
      <motion.div
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
      >
        {currentMessage.icon}
      </motion.div>
      <span className="italic">{currentMessage.message}</span>
    </motion.div>
  );
}

// Kompakt animasyonlu loading dots bileşeni
export function TypingDots() {
  return (
    <div className="flex items-center gap-1">
      <motion.div
        className="w-1 h-1 bg-muted-foreground rounded-full"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0 }}
      />
      <motion.div
        className="w-1 h-1 bg-muted-foreground rounded-full"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
      />
      <motion.div
        className="w-1 h-1 bg-muted-foreground rounded-full"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
      />
    </div>
  );
}