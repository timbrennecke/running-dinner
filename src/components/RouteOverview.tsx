import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Participant, Group } from '../App';
import { MapPin, Clock, Navigation, Info } from 'lucide-react';

interface RouteOverviewProps {
  participants: Participant[];
  groups: Group[];
}

export function RouteOverview({ participants, groups }: RouteOverviewProps) {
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

  const getTimeSlot = (course: string) => {
    const times = {
      starter: '18:00 - 19:30',
      main: '20:00 - 21:30',
      dessert: '22:00 - 23:30',
    };
    return times[course as keyof typeof times];
  };

  // Erstelle individuelle Routen für jeden Teilnehmer
  const participantRoutes = participants.map((participant) => {
    const route = (['starter', 'main', 'dessert'] as const).map((course) => {
      const group = groups.find(
        (g) => g.course === course && g.participantIds.includes(participant.id)
      );
      if (!group) return null;

      const host = participants.find((p) => p.id === group.hostId);
      return {
        course,
        host,
        isHost: group.hostId === participant.id,
        group,
      };
    });

    return {
      participant,
      route: route.filter((r) => r !== null),
    };
  });

  if (groups.length === 0) {
    return (
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Generiere zuerst Gruppen unter "Gruppenzuteilung", um die individuellen Routen
          zu sehen.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Individuelle Routen</CardTitle>
          <CardDescription>
            Übersicht über die Route jedes Teilnehmers für den Abend
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {participantRoutes.map(({ participant, route }) => (
              <Card key={participant.id} className="overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-pink-50">
                  <CardTitle className="text-base">
                    {participant.name}
                    {participant.isPair && participant.partnerName && (
                      <span> & {participant.partnerName}</span>
                    )}
                  </CardTitle>
                  <CardDescription className="flex items-start gap-1">
                    <MapPin className="h-3 w-3 mt-0.5 flex-shrink-0" />
                    <span className="text-xs">{participant.address}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-4">
                    {route.map((stop, index) => {
                      if (!stop) return null;
                      const { course, host, isHost, group } = stop;
                      const otherMembers = group.participantIds
                        .filter((id) => id !== participant.id)
                        .map((id) => participants.find((p) => p.id === id));

                      return (
                        <div key={course} className="relative">
                          {index > 0 && (
                            <div className="absolute left-3 -top-4 w-0.5 h-4 bg-gray-300" />
                          )}
                          <div className="flex gap-3">
                            <div className="flex-shrink-0">
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                                  isHost
                                    ? 'bg-orange-500 text-white'
                                    : 'bg-gray-200 text-gray-600'
                                }`}
                              >
                                {index + 1}
                              </div>
                            </div>
                            <div className="flex-1 pb-4 border-b last:border-0">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge className={getCourseColor(course)}>
                                  {getCourseName(course)}
                                </Badge>
                                {isHost && (
                                  <Badge variant="secondary" className="text-xs">
                                    Du bist Gastgeber
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                                <Clock className="h-3 w-3" />
                                {getTimeSlot(course)}
                              </div>
                              <div className="text-sm">
                                <div className="flex items-start gap-1 mb-1">
                                  <Navigation className="h-3 w-3 mt-0.5 text-orange-500" />
                                  <div>
                                    <div>
                                      {host?.name}
                                      {host?.isPair && host?.partnerName && (
                                        <span> & {host.partnerName}</span>
                                      )}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                      {host?.address}
                                    </div>
                                  </div>
                                </div>
                                <div className="mt-2 text-xs text-gray-600">
                                  <div>Mit dabei:</div>
                                  <div className="ml-2">
                                    {otherMembers.map((m) => 
                                      m?.isPair && m?.partnerName 
                                        ? `${m.name} & ${m.partnerName}`
                                        : m?.name
                                    ).join(', ')}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
