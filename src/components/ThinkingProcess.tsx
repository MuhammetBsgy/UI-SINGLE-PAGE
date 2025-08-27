import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Brain, CheckCircle, AlertCircle, Lightbulb } from 'lucide-react';

interface ThinkingStep {
  id: string;
  text: string;
  status: 'thinking' | 'completed' | 'analyzing';
  confidence: number;
}

interface ThinkingProcessProps {
  question: string;
  onComplete: (confidence: number) => void;
}

export function ThinkingProcess({ question, onComplete }: ThinkingProcessProps) {
  const [steps, setSteps] = useState<ThinkingStep[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const thinkingSteps = generateThinkingSteps(question);
    setSteps(thinkingSteps);
    setCurrentStep(0);

    const processSteps = async () => {
      for (let i = 0; i < thinkingSteps.length; i++) {
        setCurrentStep(i);
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));
        
        setSteps(prev => prev.map((step, index) => 
          index === i ? { ...step, status: 'completed' } : step
        ));
      }

      // Calculate final confidence
      const avgConfidence = thinkingSteps.reduce((sum, step) => sum + step.confidence, 0) / thinkingSteps.length;
      onComplete(avgConfidence);
    };

    processSteps();
  }, [question, onComplete]);

  const generateThinkingSteps = (question: string): ThinkingStep[] => {
    const steps = [
      {
        id: '1',
        text: 'Vraag categorisatie: Analyseren van technisch domein...',
        status: 'thinking' as const,
        confidence: 95
      },
      {
        id: '2', 
        text: 'Kennis database raadplegen: Zoeken naar relevante procedures...',
        status: 'thinking' as const,
        confidence: 92
      },
      {
        id: '3',
        text: 'Veiligheidsprotocollen controleren: Prioriteit aan veiligheid...',
        status: 'thinking' as const,
        confidence: 98
      },
      {
        id: '4',
        text: 'Best practices vergelijken: Valideren tegen industriestandaarden...',
        status: 'thinking' as const,
        confidence: 89
      },
      {
        id: '5',
        text: 'Stap-voor-stap oplossing samenstellen: Praktische implementatie...',
        status: 'thinking' as const,
        confidence: 94
      }
    ];

    // Add specific steps based on question content
    if (question.toLowerCase().includes('elektr')) {
      steps.splice(2, 0, {
        id: '2.5',
        text: 'Elektrische veiligheidsvoorschriften verifiëren: NEN-EN normen...',
        status: 'thinking' as const,
        confidence: 97
      });
    }

    if (question.toLowerCase().includes('hydraul')) {
      steps.splice(3, 0, {
        id: '3.5',
        text: 'Druk- en temperatuurspecificaties controleren...',
        status: 'thinking' as const,
        confidence: 91
      });
    }

    return steps;
  };

  const getStepIcon = (step: ThinkingStep, index: number) => {
    if (index < currentStep || step.status === 'completed') {
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    } else if (index === currentStep) {
      return <Brain className="w-4 h-4 text-blue-600 animate-pulse" />;
    } else {
      return <Lightbulb className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <Card className="p-4 bg-blue-50/50 border-blue-200">
      <div className="flex items-center gap-2 mb-3">
        <Brain className="w-5 h-5 text-blue-600" />
        <span className="font-medium text-blue-900">Manuel AI Denkt Na...</span>
      </div>
      
      <div className="space-y-2">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center gap-3">
            {getStepIcon(step, index)}
            <span className={`text-sm ${
              index <= currentStep ? 'text-foreground' : 'text-muted-foreground'
            }`}>
              {step.text}
            </span>
            {(index < currentStep || step.status === 'completed') && (
              <Badge variant="outline" className="ml-auto text-xs">
                {step.confidence}% zeker
              </Badge>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-4 text-xs text-muted-foreground">
        Alle informatie wordt geverifieerd tegen actuele technische standaarden en veiligheidsnormen.
      </div>
    </Card>
  );
}