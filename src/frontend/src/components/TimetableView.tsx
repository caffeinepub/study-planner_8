import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Clock } from 'lucide-react';
import { useTimetable } from '@/hooks/useTimetable';
import TimetableEntryForm from './TimetableEntryForm';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type { TimetableEntry } from '@/backend';
import { Badge } from '@/components/ui/badge';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function TimetableView() {
  const { data: timetable, isLoading, addEntry, deleteEntry } = useTimetable();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const groupedByDay = DAYS.map(day => ({
    day,
    entries: (timetable || []).filter(entry => entry.dayOfWeek === day)
      .sort((a, b) => a.period.startTime.localeCompare(b.period.startTime))
  }));

  const handleDelete = async (entry: TimetableEntry) => {
    if (confirm(`Delete ${entry.activity} on ${entry.dayOfWeek}?`)) {
      await deleteEntry.mutateAsync({ activity: entry.activity, dayOfWeek: entry.dayOfWeek });
    }
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-soft border-2">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <img src="/assets/generated/icon-timetable.dim_64x64.png" alt="Timetable" className="w-8 h-8" />
            </div>
            <div>
              <CardTitle className="text-2xl">Weekly Timetable</CardTitle>
              <CardDescription>Manage your class schedule</CardDescription>
            </div>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 shadow-sm">
                <Plus className="w-4 h-4" />
                Add Entry
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add Timetable Entry</DialogTitle>
              </DialogHeader>
              <TimetableEntryForm 
                onSuccess={() => setIsDialogOpen(false)}
                onSubmit={addEntry.mutateAsync}
              />
            </DialogContent>
          </Dialog>
        </CardHeader>
      </Card>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DAYS.map(day => (
            <Card key={day} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-muted rounded w-24" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-16 bg-muted rounded" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groupedByDay.map(({ day, entries }) => (
            <Card key={day} className="shadow-soft hover:shadow-warm transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center justify-between">
                  <span>{day}</span>
                  <Badge variant="secondary" className="text-xs">
                    {entries.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {entries.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">No classes scheduled</p>
                ) : (
                  <div className="space-y-2">
                    {entries.map((entry, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-muted/50 border border-border hover:bg-muted transition-colors group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{entry.activity}</p>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                              <Clock className="w-3 h-3" />
                              <span>{entry.period.startTime} - {entry.period.endTime}</span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => handleDelete(entry)}
                          >
                            <Trash2 className="w-3.5 h-3.5 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

