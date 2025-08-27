import React from 'react';
import { Bot, HelpCircle } from 'lucide-react';
import { Button } from './ui/button';
import { PersonalizationPanel, UserProfile } from './PersonalizationPanel';

interface HeaderProps {
  profile: UserProfile;
  onPersonalizationUpdate: (profile: UserProfile) => void;
}

export function Header({ profile, onPersonalizationUpdate }: HeaderProps) {
  return (
    <header className="border-b bg-card px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <Bot className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">Manuel AI</h1>
            <p className="text-sm text-muted-foreground">
              {profile.name ? `Hallo ${profile.name}` : 'Technische Assistent'}
              {profile.expertise && ` • ${profile.expertise}`}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <HelpCircle className="w-4 h-4" />
          </Button>
          <PersonalizationPanel 
            profile={profile}
            onProfileUpdate={onPersonalizationUpdate}
          />
        </div>
      </div>
    </header>
  );
}