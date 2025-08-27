import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Lightbulb, X, Coffee, Clock, Shield, Wrench } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Tip {
  id: string;
  icon: React.ReactNode;
  title: string;
  content: string;
  type: 'safety' | 'efficiency' | 'friendly' | 'technical';
}

const tips: Tip[] = [
  {
    id: '1',
    icon: <Shield className="w-4 h-4" />,
    title: 'Veiligheidstip van Manuel',
    content: 'Begin altijd met veiligheid! Ik herinner je er graag aan om persoonlijke beschermingsmiddelen te dragen. Je veiligheid is belangrijker dan welke reparatie ook. 🦺',
    type: 'safety'
  },
  {
    id: '2',
    icon: <Coffee className="w-4 h-4" />,
    title: 'Pauze reminder',
    content: 'Even een momentje... Technisch werk vraagt concentratie. Neem gerust een korte pauze als je moe wordt - ik ben hier als je terug bent! ☕',
    type: 'friendly'
  },
  {
    id: '3',
    icon: <Wrench className="w-4 h-4" />,
    title: 'Efficiëntie boost',
    content: 'Pro tip: Beschrijf je probleem zo specifiek mogelijk. Hoe meer details je geeft, hoe beter ik kan helpen. Denk aan: geluiden, trillingen, temperatuur, tijdstippen.',
    type: 'efficiency'
  },
  {
    id: '4',
    icon: <Clock className="w-4 h-4" />,
    title: 'Tijdbesparing',
    content: 'Voorkom herhaling van problemen: Noteer de oplossing die werkt! Dit helpt niet alleen jou, maar ook je collega\'s bij soortgelijke situaties.',
    type: 'technical'
  },
  {
    id: '5',
    icon: <Lightbulb className="w-4 h-4" />,
    title: 'Manuel\'s ervaring',
    content: 'Kleine problemen kunnen grote gevolgen hebben. Aarzel niet om te vragen als iets onduidelijk is - ik leg het graag stap voor stap uit!',
    type: 'friendly'
  }
];

export function HelpfulTips() {
  const [currentTip, setCurrentTip] = useState<Tip | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showRandomTip = () => {
      if (Math.random() < 0.3) { // 30% kans om tip te tonen
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        setCurrentTip(randomTip);
        setIsVisible(true);
        
        // Auto-hide na 8 seconden
        setTimeout(() => {
          setIsVisible(false);
        }, 8000);
      }
    };

    const interval = setInterval(showRandomTip, 15000); // Check elke 15 seconden
    return () => clearInterval(interval);
  }, []);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'safety': return 'border-red-200 bg-red-50/50';
      case 'efficiency': return 'border-blue-200 bg-blue-50/50';
      case 'friendly': return 'border-green-200 bg-green-50/50';
      case 'technical': return 'border-orange-200 bg-orange-50/50';
      default: return 'border-gray-200 bg-gray-50/50';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'safety': return 'Veiligheid';
      case 'efficiency': return 'Efficiëntie';
      case 'friendly': return 'Vriendelijk';
      case 'technical': return 'Technisch';
      default: return 'Tip';
    }
  };

  if (!currentTip || !isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed bottom-20 right-4 z-50 max-w-sm"
      >
        <Card className={`shadow-lg ${getTypeColor(currentTip.type)} border-2`}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="text-primary">
                  {currentTip.icon}
                </div>
                <Badge variant="outline" className="text-xs">
                  {getTypeLabel(currentTip.type)}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 -mt-1 -mr-1"
                onClick={() => setIsVisible(false)}
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
            
            <h4 className="text-sm font-medium mb-2 text-foreground">
              {currentTip.title}
            </h4>
            
            <p className="text-xs text-muted-foreground leading-relaxed">
              {currentTip.content}
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}