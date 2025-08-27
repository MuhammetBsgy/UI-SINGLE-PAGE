import { Save, Settings, User } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

export interface UserProfile {
  name: string;
  expertise: string;
  industry: string;
  experience: string;
  preferredLanguage: string;
}

interface PersonalizationPanelProps {
  profile: UserProfile;
  onProfileUpdate: (profile: UserProfile) => void;
}

export function PersonalizationPanel({
  profile,
  onProfileUpdate,
}: PersonalizationPanelProps) {
  const [tempProfile, setTempProfile] = useState<UserProfile>(profile);

  const handleSave = () => {
    onProfileUpdate(tempProfile);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm">
          <Settings className="w-4 h-4" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Personalisatie Instellingen
          </SheetTitle>
        </SheetHeader>

        <div className="py-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Profiel Informatie</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Naam</Label>
                <Input
                  id="name"
                  value={tempProfile.name}
                  onChange={(e) =>
                    setTempProfile({ ...tempProfile, name: e.target.value })
                  }
                  placeholder="Uw naam"
                />
              </div>

              <div>
                <Label htmlFor="expertise">Expertise</Label>
                <Select
                  value={tempProfile.expertise}
                  onValueChange={(value) =>
                    setTempProfile({ ...tempProfile, expertise: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecteer uw expertise" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electrical">Elektrotechniek</SelectItem>
                    <SelectItem value="mechanical">
                      Werktuigbouwkunde
                    </SelectItem>
                    <SelectItem value="hydraulic">Hydrauliek</SelectItem>
                    <SelectItem value="pneumatic">Pneumatiek</SelectItem>
                    <SelectItem value="plc">PLC/Automatisering</SelectItem>
                    <SelectItem value="hvac">HVAC</SelectItem>
                    <SelectItem value="general">Algemeen Onderhoud</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="industry">Industrie</Label>
                <Select
                  value={tempProfile.industry}
                  onValueChange={(value) =>
                    setTempProfile({ ...tempProfile, industry: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecteer uw industrie" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manufacturing">Productie</SelectItem>
                    <SelectItem value="automotive">Automotive</SelectItem>
                    <SelectItem value="food">Voedingsmiddelen</SelectItem>
                    <SelectItem value="chemical">Chemie</SelectItem>
                    <SelectItem value="energy">Energie</SelectItem>
                    <SelectItem value="pharmaceutical">
                      Farmaceutisch
                    </SelectItem>
                    <SelectItem value="other">Anders</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="experience">Ervaring</Label>
                <Select
                  value={tempProfile.experience}
                  onValueChange={(value) =>
                    setTempProfile({ ...tempProfile, experience: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecteer uw ervaring" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="junior">Junior (0-2 jaar)</SelectItem>
                    <SelectItem value="medior">Medior (3-7 jaar)</SelectItem>
                    <SelectItem value="senior">Senior (8+ jaar)</SelectItem>
                    <SelectItem value="expert">Expert (15+ jaar)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center w-20">
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Instellingen Opslaan
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
