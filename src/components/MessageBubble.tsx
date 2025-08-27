import React from 'react';
import { Bot, User, Shield, AlertTriangle, CheckCircle, ThumbsUp } from 'lucide-react';
import { Badge } from './ui/badge';
import { Message } from './ChatInterface';
import { motion } from 'motion/react';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.sender === 'user';
  
  const getAccuracyIcon = (accuracy: number) => {
    if (accuracy >= 95) return <ThumbsUp className="w-3 h-3 text-green-600" />;
    if (accuracy >= 90) return <CheckCircle className="w-3 h-3 text-green-600" />;
    if (accuracy >= 80) return <Shield className="w-3 h-3 text-yellow-600" />;
    return <AlertTriangle className="w-3 h-3 text-red-600" />;
  };

  const getAccuracyText = (accuracy: number) => {
    if (accuracy >= 95) return "Uitstekend";
    if (accuracy >= 90) return "Zeer Betrouwbaar";
    if (accuracy >= 80) return "Betrouwbaar";
    return "Minder Betrouwbaar";
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 95) return "bg-emerald-100 text-emerald-800 border-emerald-200";
    if (accuracy >= 90) return "bg-green-100 text-green-800 border-green-200";
    if (accuracy >= 80) return "bg-yellow-100 text-yellow-800 border-yellow-200";
    return "bg-red-100 text-red-800 border-red-200";
  };

  const getFriendlyNote = (accuracy: number) => {
    if (accuracy >= 95) return "Manuel's beste advies! 🌟";
    if (accuracy >= 90) return "Vertrouw hierop! ✅";
    if (accuracy >= 80) return "Goede oplossing 👍";
    return "Voorzichtig mee omgaan ⚠️";
  };

  return (
    <motion.div 
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <motion.div 
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser ? 'bg-primary' : 'bg-secondary'
        }`}
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.2 }}
      >
        {isUser ? (
          <User className="w-4 h-4 text-primary-foreground" />
        ) : (
          <Bot className="w-4 h-4 text-secondary-foreground" />
        )}
      </motion.div>
      
      <div className={`flex flex-col max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
        <motion.div 
          className={`rounded-lg px-4 py-3 ${
            isUser 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-card border text-card-foreground shadow-sm'
          }`}
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2, delay: 0.1 }}
        >
          <p className="whitespace-pre-wrap leading-relaxed break-words">{message.content}</p>
        </motion.div>
        
        <motion.div 
          className={`flex items-center gap-2 mt-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-xs text-muted-foreground">
            {message.timestamp.toLocaleTimeString('nl-NL', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </span>
          
          {!isUser && message.accuracy && (
            <motion.div
              initial={{ opacity: 0, x: isUser ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Badge 
                variant="outline" 
                className={`text-xs ${getAccuracyColor(message.accuracy)} hover:scale-105 transition-transform cursor-help`}
                title={getFriendlyNote(message.accuracy)}
              >
                <span className="flex items-center gap-1">
                  {getAccuracyIcon(message.accuracy)}
                  {getAccuracyText(message.accuracy)} ({message.accuracy}%)
                </span>
              </Badge>
            </motion.div>
          )}
        </motion.div>
        
        {!isUser && message.accuracy && message.accuracy >= 90 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-xs text-muted-foreground italic mt-1"
          >
            {getFriendlyNote(message.accuracy)}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}