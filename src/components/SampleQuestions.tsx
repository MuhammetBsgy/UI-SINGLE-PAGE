import { AlertCircle, Cog, Cpu, Droplets, Wrench, Zap } from "lucide-react";
import { motion } from "motion/react";
import React from "react";
import { Button } from "./ui/button";

interface SampleQuestionsProps {
  onQuestionSelect: (question: string) => void;
}

export function SampleQuestions({ onQuestionSelect }: SampleQuestionsProps) {
  const sampleQuestions = [
    {
      icon: <Zap className="w-4 h-4" />,
      question:
        "Elektromotor maakt abnormale geluiden en trilt, wat moet ik controleren?",
      category: "Elektrotechniek",
      friendlyNote: "Komt veel voor! 🔧",
    },
    {
      icon: <Droplets className="w-4 h-4" />,
      question:
        "Hydraulisch systeem toont lage druk, hoe kan ik dit systematisch diagnosticeren?",
      category: "Hydrauliek",
      friendlyNote: "Samen oplossen 💪",
    },
    {
      icon: <AlertCircle className="w-4 h-4" />,
      question:
        "Welke veiligheidsmaatregelen moet ik nemen bij elektrische reparaties?",
      category: "Veiligheid",
      friendlyNote: "Veiligheid eerst! 🦺",
    },
    {
      icon: <Wrench className="w-4 h-4" />,
      question:
        "Lager vervangen: welke gereedschappen en procedures zijn nodig?",
      category: "Mechanisch",
      friendlyNote: "Stap voor stap 📋",
    },
    {
      icon: <Cpu className="w-4 h-4" />,
      question: "PLC toont foutcode, hoe kan ik programmeerfouten opsporen?",
      category: "Automatisering",
      friendlyNote: "We vinden het! 🎯",
    },
    {
      icon: <Cog className="w-4 h-4" />,
      question:
        "Compressor efficiency verbeteren: welke onderhoudsstappen zijn effectief?",
      category: "Optimalisatie",
      friendlyNote: "Smart werken ⚡",
    },
  ];

  return (
    <div className="w-full max-w-4xl">
      <div className="text-center mb-6">
        <h3 className="mb-2 text-muted-foreground">
          Begin met een van deze veelgestelde vragen:
        </h3>
        <p className="text-xs text-muted-foreground italic">
          💡 Tip: Klik op een vraag die het dichtst bij je probleem ligt
        </p>
      </div>

      <div className="grid gap-3">
        {sampleQuestions.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant="outline"
              className="h-auto p-4 text-left justify-start hover:bg-accent/50 transition-all duration-300 w-full group"
              onClick={() => onQuestionSelect(item.question)}
            >
              <div className="flex items-start gap-3 w-full min-h-0">
                <div className="flex-shrink-0 mt-1 text-primary group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium mb-1 leading-tight break-words hyphens-auto">
                    {item.question}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      {item.category}
                    </div>
                    <div className="text-xs text-primary/70 font-medium">
                      {item.friendlyNote}
                    </div>
                  </div>
                </div>
              </div>
            </Button>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="text-center mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <p className="text-sm text-muted-foreground mb-2">
          Of typ uw eigen technische vraag hieronder
        </p>
        <p className="text-xs text-muted-foreground italic">
          ☕ Manuel staat voor je klaar - beschrijf je probleem zo gedetailleerd
          mogelijk
        </p>
      </motion.div>
    </div>
  );
}
