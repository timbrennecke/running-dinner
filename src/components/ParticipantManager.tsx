import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Badge } from './ui/badge';
import { Participant } from '../App';
import { Plus, Trash2, Edit, Home, Phone, Users2 } from 'lucide-react';

interface ParticipantManagerProps {
  participants: Participant[];
  setParticipants: (participants: Participant[]) => void;
}

export function ParticipantManager({
  participants,
  setParticipants,
}: ParticipantManagerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    dietaryRestrictions: '',
    canHost: false,
    phoneNumber: '',
    isPair: false,
    partnerName: '',
  });

  const resetForm = () => {
    setFormData({
      name: '',
      address: '',
      dietaryRestrictions: '',
      canHost: false,
      phoneNumber: '',
      isPair: false,
      partnerName: '',
    });
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      setParticipants(
        participants.map((p) =>
          p.id === editingId ? { ...formData, id: editingId } : p
        )
      );
    } else {
      const newParticipant: Participant = {
        ...formData,
        id: Date.now().toString(),
      };
      setParticipants([...participants, newParticipant]);
    }
    
    setIsDialogOpen(false);
    resetForm();
  };

  const handleEdit = (participant: Participant) => {
    setFormData({
      name: participant.name,
      address: participant.address,
      dietaryRestrictions: participant.dietaryRestrictions,
      canHost: participant.canHost,
      phoneNumber: participant.phoneNumber,
      isPair: participant.isPair,
      partnerName: participant.partnerName || '',
    });
    setEditingId(participant.id);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setParticipants(participants.filter((p) => p.id !== id));
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Teilnehmer verwalten</CardTitle>
            <CardDescription>
              Füge Teilnehmer hinzu und verwalte ihre Informationen
            </CardDescription>
          </div>
          <Dialog
            open={isDialogOpen}
            onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) resetForm();
            }}
          >
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Teilnehmer hinzufügen
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingId ? 'Teilnehmer bearbeiten' : 'Neuer Teilnehmer'}
                </DialogTitle>
                <DialogDescription>
                  Gib die Informationen des Teilnehmers ein
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="address">Adresse</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Telefonnummer</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, phoneNumber: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="dietary">Ernährungseinschränkungen</Label>
                  <Input
                    id="dietary"
                    value={formData.dietaryRestrictions}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        dietaryRestrictions: e.target.value,
                      })
                    }
                    placeholder="z.B. Vegetarisch, Vegan, Keine"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isPair"
                    checked={formData.isPair}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, isPair: checked as boolean })
                    }
                  />
                  <Label htmlFor="isPair" className="cursor-pointer">
                    Als Paar anmelden
                  </Label>
                </div>
                {formData.isPair && (
                  <div>
                    <Label htmlFor="partnerName">Name des Partners</Label>
                    <Input
                      id="partnerName"
                      value={formData.partnerName}
                      onChange={(e) =>
                        setFormData({ ...formData, partnerName: e.target.value })
                      }
                      placeholder="Name des Partners"
                      required={formData.isPair}
                    />
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="canHost"
                    checked={formData.canHost}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, canHost: checked as boolean })
                    }
                  />
                  <Label htmlFor="canHost" className="cursor-pointer">
                    Kann als Gastgeber fungieren
                  </Label>
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    {editingId ? 'Speichern' : 'Hinzufügen'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsDialogOpen(false);
                      resetForm();
                    }}
                  >
                    Abbrechen
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {participants.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>Noch keine Teilnehmer vorhanden</p>
            <p className="text-sm">Füge deinen ersten Teilnehmer hinzu</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Adresse</TableHead>
                <TableHead>Kontakt</TableHead>
                <TableHead>Ernährung</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aktionen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {participants.map((participant) => (
                <TableRow key={participant.id}>
                  <TableCell>
                    <div>
                      {participant.name}
                      {participant.isPair && participant.partnerName && (
                        <div className="text-sm text-gray-500">
                          & {participant.partnerName}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{participant.address}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Phone className="h-3 w-3" />
                      {participant.phoneNumber}
                    </div>
                  </TableCell>
                  <TableCell>
                    {participant.dietaryRestrictions || 'Keine'}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      {participant.isPair && (
                        <Badge variant="outline" className="gap-1 w-fit">
                          <Users2 className="h-3 w-3" />
                          Paar
                        </Badge>
                      )}
                      {participant.canHost && (
                        <Badge variant="secondary" className="gap-1 w-fit">
                          <Home className="h-3 w-3" />
                          Gastgeber
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(participant)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(participant.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
