import React, { useState, useEffect } from 'react';
import { Bot } from 'lucide-react';
import { motion } from 'motion/react';
import { MicrocopyHelper, TypingDots } from './MicrocopyHelper';

const friendlyMessages = [
  'Manuel AI denkt na',
  'Een moment, ik zoek de beste oplossing',
  'Ik raadpleeg mijn technische kennis',
  'Even geduld, ik formuleer een helder antwoord',
  'Bezig met analyseren van je probleem'
];

export function TypingIndicator() {
  const [currentMessage, setCurrentMessage] = useState(friendlyMessages[0]);
  const [showMicrocopy, setShowMicrocopy] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage(friendlyMessages[Math.floor(Math.random() * friendlyMessages.length)]);
    }, 2000);

    // Microcopy na 3 seconden
    const microcopyTimer = setTimeout(() => {
      setShowMicrocopy(true);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(microcopyTimer);
    };
  }, []);

  return (
    <div className="space-y-2">
      <div className="flex gap-3">
        <motion.div 
          className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Bot className="w-4 h-4 text-secondary-foreground" />
        </motion.div>
        
        <motion.div 
          className="bg-card border rounded-lg px-4 py-3 max-w-[80%]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-3">
            <motion.span 
              className="text-sm text-muted-foreground"
              key={currentMessage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {currentMessage}
            </motion.span>
            <TypingDots />
          </div>
        </motion.div>
      </div>
      
      <MicrocopyHelper trigger="waiting" isVisible={showMicrocopy} />
    </div>
  );
}