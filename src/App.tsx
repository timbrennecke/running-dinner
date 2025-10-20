import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { ParticipantManager } from './components/ParticipantManager';
import { GroupAssignment } from './components/GroupAssignment';
import { RouteOverview } from './components/RouteOverview';
import { Dashboard } from './components/Dashboard';
import { UtensilsCrossed } from 'lucide-react';

export interface Participant {
  id: string;
  name: string;
  address: string;
  dietaryRestrictions: string;
  canHost: boolean;
  phoneNumber: string;
  isPair: boolean;
  partnerName?: string;
}

export interface Group {
  id: string;
  course: 'starter' | 'main' | 'dessert';
  hostId: string;
  participantIds: string[];
}

export default function App() {
  const [participants, setParticipants] = useState<Participant[]>([
    {
      id: '1',
      name: 'Anna Schmidt',
      address: 'Hauptstraße 12, 10115 Berlin',
      dietaryRestrictions: 'Vegetarisch',
      canHost: true,
      phoneNumber: '+49 170 1234567',
      isPair: false,
    },
    {
      id: '2',
      name: 'Max Müller',
      partnerName: 'Lisa Müller',
      address: 'Lindenweg 5, 10115 Berlin',
      dietaryRestrictions: 'Keine',
      canHost: true,
      phoneNumber: '+49 170 2345678',
      isPair: true,
    },
    {
      id: '3',
      name: 'Sarah Weber',
      address: 'Gartenstraße 8, 10115 Berlin',
      dietaryRestrictions: 'Vegan',
      canHost: false,
      phoneNumber: '+49 170 3456789',
      isPair: false,
    },
    {
      id: '4',
      name: 'Tom Fischer',
      address: 'Parkweg 15, 10115 Berlin',
      dietaryRestrictions: 'Keine',
      canHost: true,
      phoneNumber: '+49 170 4567890',
      isPair: false,
    },
  ]);

  const [groups, setGroups] = useState<Group[]>([]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50">
      <div className="container mx-auto p-6 max-w-7xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-orange-500 p-3 rounded-lg">
              <UtensilsCrossed className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-orange-900">Running Dinner Manager</h1>
          </div>
          <p className="text-gray-600">
            Verwalte Teilnehmer, erstelle Gruppen und plane die perfekte Route für dein Running Dinner
          </p>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="dashboard">Übersicht</TabsTrigger>
            <TabsTrigger value="participants">Teilnehmer</TabsTrigger>
            <TabsTrigger value="groups">Gruppenzuteilung</TabsTrigger>
            <TabsTrigger value="routes">Routen</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard participants={participants} groups={groups} />
          </TabsContent>

          <TabsContent value="participants">
            <ParticipantManager
              participants={participants}
              setParticipants={setParticipants}
            />
          </TabsContent>

          <TabsContent value="groups">
            <GroupAssignment
              participants={participants}
              groups={groups}
              setGroups={setGroups}
            />
          </TabsContent>

          <TabsContent value="routes">
            <RouteOverview participants={participants} groups={groups} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
