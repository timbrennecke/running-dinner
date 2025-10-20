import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Users, Home, Calendar, CheckCircle2 } from 'lucide-react';
import { Participant, Group } from '../App';

interface DashboardProps {
  participants: Participant[];
  groups: Group[];
}

export function Dashboard({ participants, groups }: DashboardProps) {
  const hostsCount = participants.filter((p) => p.canHost).length;
  const groupsCreated = groups.length > 0;
  const coursesPerGroup = groups.length / 3 || 0;
  const totalPersons = participants.reduce((sum, p) => sum + (p.isPair ? 2 : 1), 0);
  const pairCount = participants.filter((p) => p.isPair).length;

  const stats = [
    {
      title: 'Personen',
      value: totalPersons,
      subtitle: `${participants.length} Anmeldung(en)`,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Gastgeber',
      value: hostsCount,
      icon: Home,
      color: 'bg-green-500',
    },
    {
      title: 'Gruppen erstellt',
      value: groups.length,
      icon: Calendar,
      color: 'bg-orange-500',
    },
    {
      title: 'Status',
      value: groupsCreated ? 'Bereit' : 'In Planung',
      icon: CheckCircle2,
      color: groupsCreated ? 'bg-green-500' : 'bg-gray-400',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">{stat.title}</CardTitle>
                <div className={`${stat.color} p-2 rounded-lg`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl">{stat.value}</div>
                {'subtitle' in stat && stat.subtitle && (
                  <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Nächste Schritte</CardTitle>
            <CardDescription>Was noch zu tun ist</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div
                className={`h-2 w-2 rounded-full mt-2 ${
                  totalPersons >= 6 ? 'bg-green-500' : 'bg-orange-500'
                }`}
              />
              <div className="flex-1">
                <p className="text-sm">
                  Mindestens 6 Personen ({totalPersons}/6)
                  {pairCount > 0 && (
                    <span className="text-xs text-gray-500">
                      {' '}
                      - {pairCount} Paar(e)
                    </span>
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div
                className={`h-2 w-2 rounded-full mt-2 ${
                  hostsCount >= 3 ? 'bg-green-500' : 'bg-orange-500'
                }`}
              />
              <div className="flex-1">
                <p className="text-sm">
                  Mindestens 3 Gastgeber benötigt ({hostsCount}/3)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div
                className={`h-2 w-2 rounded-full mt-2 ${
                  groups.length > 0 ? 'bg-green-500' : 'bg-gray-400'
                }`}
              />
              <div className="flex-1">
                <p className="text-sm">Gruppenzuteilung durchführen</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ernährungseinschr��nkungen</CardTitle>
            <CardDescription>Übersicht der Anforderungen</CardDescription>
          </CardHeader>
          <CardContent>
            {participants.length === 0 ? (
              <p className="text-sm text-gray-500">Noch keine Teilnehmer</p>
            ) : (
              <div className="space-y-2">
                {Array.from(
                  new Set(
                    participants
                      .map((p) => p.dietaryRestrictions)
                      .filter((d) => d && d !== 'Keine')
                  )
                ).map((restriction) => (
                  <div key={restriction} className="flex justify-between text-sm">
                    <span>{restriction}</span>
                    <span className="text-gray-500">
                      {
                        participants.filter((p) => p.dietaryRestrictions === restriction)
                          .length
                      }{' '}
                      Person(en)
                    </span>
                  </div>
                ))}
                {participants.every(
                  (p) => !p.dietaryRestrictions || p.dietaryRestrictions === 'Keine'
                ) && (
                  <p className="text-sm text-gray-500">Keine Einschränkungen vorhanden</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
