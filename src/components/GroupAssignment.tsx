import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Participant, Group } from '../App';
import { Shuffle, Users, Home, AlertCircle, Users2 } from 'lucide-react';

interface GroupAssignmentProps {
  participants: Participant[];
  groups: Group[];
  setGroups: (groups: Group[]) => void;
}

export function GroupAssignment({
  participants,
  groups,
  setGroups,
}: GroupAssignmentProps) {
  const [error, setError] = useState<string | null>(null);

  const generateGroups = () => {
    setError(null);

    // Berechne die Gesamtzahl der Personen (Paare zählen als 2)
    const totalPersons = participants.reduce((sum, p) => sum + (p.isPair ? 2 : 1), 0);

    // Validierungen
    if (totalPersons < 6) {
      setError('Mindestens 6 Personen werden benötigt.');
      return;
    }

    const hosts = participants.filter((p) => p.canHost);
    if (hosts.length < 3) {
      setError('Mindestens 3 Gastgeber (Einzel oder Paare) werden benötigt.');
      return;
    }

    // Teilnehmer mischen
    const shuffled = [...participants].sort(() => Math.random() - 0.5);

    const newGroups: Group[] = [];
    const courses: ('starter' | 'main' | 'dessert')[] = ['starter', 'main', 'dessert'];

    // Erstelle Gruppen für jeden Gang
    for (let courseIndex = 0; courseIndex < 3; courseIndex++) {
      const course = courses[courseIndex];
      const availableParticipants = [...shuffled];
      const courseGroups: Group[] = [];

      while (availableParticipants.length > 0) {
        const group: Participant[] = [];
        let groupPersonCount = 0;

        // Füge Teilnehmer hinzu, bis die Gruppe 3-4 Personen hat
        while (availableParticipants.length > 0 && groupPersonCount < 3) {
          const participant = availableParticipants[0];
          const personCount = participant.isPair ? 2 : 1;

          // Wenn das Hinzufügen die Gruppe zu groß machen würde, überprüfe ob es passt
          if (groupPersonCount + personCount <= 4) {
            group.push(participant);
            groupPersonCount += personCount;
            availableParticipants.shift();
          } else {
            break;
          }
        }

        // Wenn die Gruppe zu klein ist, füge einen weiteren Teilnehmer hinzu
        if (groupPersonCount < 3 && availableParticipants.length > 0) {
          const participant = availableParticipants.shift()!;
          group.push(participant);
          groupPersonCount += participant.isPair ? 2 : 1;
        }

        // Versuche einen Gastgeber zu finden
        let host = group.find((p) => p.canHost);
        if (!host) {
          host = hosts[Math.floor(Math.random() * hosts.length)];
        }

        courseGroups.push({
          id: `${course}-${courseGroups.length}`,
          course,
          hostId: host.id,
          participantIds: group.map((p) => p.id),
        });
      }

      newGroups.push(...courseGroups);

      // Rotiere die Teilnehmer für den nächsten Gang
      if (courseIndex < 2) {
        const rotateAmount = 1;
        shuffled.push(...shuffled.splice(0, rotateAmount));
      }
    }

    setGroups(newGroups);
  };

  const getCourseName = (course: string) => {
    const names = {
      starter: 'Vorspeise',
      main: 'Hauptgang',
      dessert: 'Dessert',
    };
    return names[course as keyof typeof names];
  };

  const getCourseColor = (course: string) => {
    const colors = {
      starter: 'bg-green-100 text-green-800 border-green-200',
      main: 'bg-orange-100 text-orange-800 border-orange-200',
      dessert: 'bg-pink-100 text-pink-800 border-pink-200',
    };
    return colors[course as keyof typeof colors];
  };

  const groupedByCourse = groups.reduce((acc, group) => {
    if (!acc[group.course]) {
      acc[group.course] = [];
    }
    acc[group.course].push(group);
    return acc;
  }, {} as Record<string, Group[]>);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Automatische Gruppenzuteilung</CardTitle>
              <CardDescription>
                Generiere zufällige Gruppen für alle drei Gänge
              </CardDescription>
            </div>
            <Button onClick={generateGroups} className="gap-2">
              <Shuffle className="h-4 w-4" />
              Gruppen generieren
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="text-sm text-gray-600">
            <p>Voraussetzungen:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                Mindestens 6 Personen (
                {participants.reduce((sum, p) => sum + (p.isPair ? 2 : 1), 0)}{' '}
                vorhanden - {participants.filter((p) => p.isPair).length} Paar(e) +{' '}
                {participants.filter((p) => !p.isPair).length} Einzelperson(en))
              </li>
              <li>
                Mindestens 3 Gastgeber (
                {participants.filter((p) => p.canHost).length} vorhanden)
              </li>
            </ul>
            <p className="mt-2 text-xs text-gray-500">
              Hinweis: Paare bleiben immer zusammen und zählen als 2 Personen.
              Gruppen haben 3-4 Personen.
            </p>
          </div>
        </CardContent>
      </Card>

      {groups.length > 0 && (
        <div className="space-y-4">
          {(['starter', 'main', 'dessert'] as const).map((course) => (
            <Card key={course}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge className={getCourseColor(course)}>
                    {getCourseName(course)}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {groupedByCourse[course]?.map((group) => {
                    const host = participants.find((p) => p.id === group.hostId);
                    const members = group.participantIds.map((id) =>
                      participants.find((p) => p.id === id)
                    );
                    const totalGroupPersons = members.reduce(
                      (sum, m) => sum + (m?.isPair ? 2 : 1),
                      0
                    );

                    return (
                      <Card key={group.id} className="border-2">
                        <CardHeader className="pb-3">
                          <div className="flex items-center gap-2">
                            <Home className="h-4 w-4 text-orange-500" />
                            <div>
                              <CardTitle className="text-base">
                                {host?.name}
                                {host?.isPair && host?.partnerName && (
                                  <span> & {host.partnerName}</span>
                                )}
                              </CardTitle>
                            </div>
                          </div>
                          <CardDescription className="text-xs">
                            {host?.address}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Users className="h-4 w-4" />
                              <span>
                                Teilnehmer ({totalGroupPersons} Personen):
                              </span>
                            </div>
                            <ul className="text-sm space-y-1 ml-6">
                              {members.map((member) => (
                                <li key={member?.id} className="flex items-start gap-2">
                                  <span>•</span>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      <span>
                                        {member?.name}
                                        {member?.isPair && member?.partnerName && (
                                          <span> & {member.partnerName}</span>
                                        )}
                                      </span>
                                      {member?.isPair && (
                                        <Users2 className="h-3 w-3 text-gray-400" />
                                      )}
                                    </div>
                                    {member?.dietaryRestrictions &&
                                      member.dietaryRestrictions !== 'Keine' && (
                                        <div className="text-xs text-gray-500">
                                          {member.dietaryRestrictions}
                                        </div>
                                      )}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
