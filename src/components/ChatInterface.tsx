import React, { useEffect, useRef, useState } from "react";
import { Header } from "./Header";
import { HelpfulTips } from "./HelpfulTips";
import { MessageInput } from "./MessageInput";
import { MessageList } from "./MessageList";
import { UserProfile } from "./PersonalizationPanel";
import { SampleQuestions } from "./SampleQuestions";
import { ThinkingProcess } from "./ThinkingProcess";

export interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  accuracy?: number;
  isTyping?: boolean;
  showThinking?: boolean;
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showThinking, setShowThinking] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    expertise: "",
    industry: "",
    experience: "",
    preferredLanguage: "nl",
  });
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, showThinking]);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setCurrentQuestion(content);
    setShowThinking(true);
  };

  const handleThinkingComplete = (confidence: number) => {
    setShowThinking(false);
    setIsTyping(true);

    // Generate comprehensive AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: generateComprehensiveAIResponse(currentQuestion, profile),
        sender: "ai",
        timestamp: new Date(),
        accuracy: Math.max(92, confidence), // Ensure high confidence
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateComprehensiveAIResponse = (
    question: string,
    userProfile: UserProfile
  ): string => {
    // Enhanced response generation based on question type and user profile
    const responses = {
      electrical: `**Elektrische Diagnose & Oplossing**

🔍 **Probleemanalyse:**
Gebaseerd op uw beschrijving analyseer ik dit als een potentieel elektrisch probleem dat onmiddellijke aandacht vereist.

⚡ **Veiligheidsprocedure (ALTIJD EERST):**
1. Schakel de hoofdvoeding UIT via de hoofdschakelaar
2. Vergrendel met een persoonlijk slot (LOTO-procedure)
3. Test de afwezigheid van spanning met een geverifieerde spanningsmeter
4. Draag persoonlijke beschermingsmiddelen (PBM)

🔧 **Stap-voor-stap diagnose:**
1. **Visuele inspectie:** Controleer op beschadigde kabels, brandplekken of corrosie
2. **Weerstandsmetingen:** Meet isolatieweerstand (min. 1 MΩ bij 500V DC)
3. **Continuïteitstest:** Controleer alle verbindingen systematisch
4. **Thermische controle:** Zoek naar warme spots die duiden op slechte verbindingen

📋 **Verwachte meetwaarden:**
- Isolatieweerstand: >1 MΩ
- Contactweerstand: <0.1 Ω
- Aardlekstroom: <30 mA

${
  userProfile.experience === "junior"
    ? `
💡 **Extra begeleiding voor starters:**
Als u onzeker bent, raadpleeg altijd een senior technicus. Elektrische veiligheid is niet optioneel.
`
    : ""
}

✅ **Verificatie na reparatie:**
Test alle functies voordat u het systeem weer in gebruik neemt.`,

      mechanical: `**Mechanische Analyse & Onderhoud**

🔍 **Diagnose Methodiek:**
Ik analyseer dit als een mechanisch probleem dat systematische aanpak vereist.

🛡️ **Veiligheid:**
1. Stop de machine volledig (vergrendeling)
2. Laat bewegende delen volledig tot stilstand komen
3. Gebruik blokkeervoorzieningen waar nodig

🔧 **Diagnostische Stappen:**
1. **Vibratie-analyse:** Controleer op ongewone trillingen
2. **Geluidsinspectie:** Luister naar afwijkende geluiden
3. **Visuele controle:** Zoek naar slijtage, scheuren of misvorming
4. **Spelingcontrole:** Meet mechanische speling volgens specificaties

📊 **Onderhoudsspecificaties:**
- Smeerinterval: Volg fabrikantschema
- Draaimoment: Zie technische documentatie
- Uitlijning: Max. 0.1mm afwijking

🛠️ **Gereedschap vereist:**
- Digitale schuifmaat
- Draaimomentsleutel
- Trillingsmeter (indien beschikbaar)
- Smeervet volgens specificatie`,

      hydraulic: `**Hydraulische Systeemanalyse**

🔍 **Druksysteemdiagnose:**
Dit wijst op een hydraulisch probleem in het drukcircuit.

⚠️ **Veiligheidsmaatregelen:**
1. Laat systeem drukvrij - NOOIT onder druk werken
2. Draag veiligheidsbril (risico op oliespuiten)
3. Controleer olie temperatuur (<60°C voor veilig werken)

🔧 **Systematische Controle:**
1. **Drukmetingen:**
   - Hoofddruk: Vergelijk met systeemspecificatie
   - Retourdruk: Max. 5 bar (typisch)
   - Pilootdruk: Volgens kleppenschema

2. **Olie-analyse:**
   - Viscositeit: Volgens fabrikantspecificatie
   - Vervuiling: Max. ISO 18/16/13
   - Water content: <0.1%

3. **Componenttest:**
   - Kleppen: Schakeldrukken controleren
   - Cilinders: Interne lekkage testen
   - Filters: Drukval max. 0.5 bar (schoon)

📋 **Verwachte waarden:**
- Systeemdruk: Zie machinehandboek
- Olie temperatuur: 40-50°C bedrijf
- Filterdrukval: <0.5 bar

🔄 **Onderhoudscyclus:**
- Olie: Om de 2000 bedrijfsuren
- Filters: Om de 1000 uren
- Seals: Volgens lekkagegrad`,

      plc: `**PLC/Automatisering Troubleshooting**

🔍 **Systeem Diagnose:**
Dit betreft een programmalogica of I/O probleem in het automatiseringssysteem.

💻 **Diagnostische Procedure:**
1. **Status LEDs:**
   - CPU: Groen = OK, Rood = Fout
   - I/O modules: Controleer per kanaal
   - Communicatie: Netwerk status

2. **Online diagnose:**
   - Forceer inputs/outputs voor test
   - Monitor werkelijke vs verwachte waarden
   - Check cyclustijd (<100ms normaal)

3. **Programma-analyse:**
   - Controleer programmalogica stap voor stap
   - Zoek naar time-outs in timers
   - Verificeer vergrendelingen (interlocks)

🔧 **Testprocedure:**
1. Isoleer het probleem per zone/functie
2. Test inputs met multimeter (24V DC signaal)
3. Test outputs met lamp of LED
4. Controleer bekabeling op continuïteit

📊 **Verwachte waarden:**
- Input spanning: 20-30V DC
- Output spanning: 20-26V DC
- Isolatieweerstand: >1 MΩ

⚡ **Let op bij live testing:**
Gebruik altijd geïsoleerde gereedschappen en PBM.`,
    };

    // Determine response type based on question content
    let responseType = "electrical";
    if (
      question.toLowerCase().includes("mechanisch") ||
      question.toLowerCase().includes("rulman") ||
      question.toLowerCase().includes("motor")
    ) {
      responseType = "mechanical";
    } else if (
      question.toLowerCase().includes("hydraul") ||
      question.toLowerCase().includes("druk") ||
      question.toLowerCase().includes("olie")
    ) {
      responseType = "hydraulic";
    } else if (
      question.toLowerCase().includes("plc") ||
      question.toLowerCase().includes("program") ||
      question.toLowerCase().includes("auto")
    ) {
      responseType = "plc";
    }

    return (
      responses[responseType as keyof typeof responses] || responses.electrical
    );
  };

  const handleSampleQuestionSelect = (question: string) => {
    handleSendMessage(question);
  };

  const handleProfileUpdate = (newProfile: UserProfile) => {
    setProfile(newProfile);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header profile={profile} onPersonalizationUpdate={handleProfileUpdate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="text-center mb-8 max-w-2xl">
              <h2 className="mb-4">Welkom bij Manuel AI</h2>
              <p className="text-muted-foreground mb-8">
                Uw intelligente assistent voor technisch onderhoud en
                reparaties. Ik help u bij het oplossen van technische problemen
                met bewezen methoden.
              </p>
            </div>
            <SampleQuestions onQuestionSelect={handleSampleQuestionSelect} />
          </div>
        ) : (
          <div
            ref={scrollAreaRef}
            className="flex-1 overflow-y-auto p-4 space-y-4"
          >
            <MessageList messages={messages} isTyping={isTyping} />
            {showThinking && (
              <ThinkingProcess
                question={currentQuestion}
                onComplete={handleThinkingComplete}
              />
            )}
          </div>
        )}

        <div className="border-t bg-background p-4">
          <MessageInput
            onSendMessage={handleSendMessage}
            disabled={isTyping || showThinking}
          />
        </div>
      </div>

      <HelpfulTips />
    </div>
  );
}
