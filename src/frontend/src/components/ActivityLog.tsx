import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import { useActivityLog } from '@/hooks/useActivityLog';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

export default function ActivityLog() {
  const { data: activities, isLoading, addActivity } = useActivityLog();
  const [newActivity, setNewActivity] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivity.trim()) return;

    setIsAdding(true);
    try {
      await addActivity.mutateAsync(newActivity);
      setNewActivity('');
    } finally {
      setIsAdding(false);
    }
  };

  const groupedActivities = activities?.reduce((acc, activity) => {
    const date = format(new Date(Number(activity.timestamp) / 1000000), 'yyyy-MM-dd');
    if (!acc[date]) acc[date] = [];
    acc[date].push(activity);
    return acc;
  }, {} as Record<string, typeof activities>);

  const sortedDates = groupedActivities ? Object.keys(groupedActivities).sort().reverse() : [];

  return (
    <div className="space-y-6">
      <Card className="shadow-soft border-2">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <img src="/assets/generated/icon-diary.dim_64x64.png" alt="Activity Log" className="w-8 h-8" />
            </div>
            <div>
              <CardTitle className="text-2xl">Daily Activity Log</CardTitle>
              <CardDescription>Record what you accomplished today</CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-lg">Add New Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-3">
            <Textarea
              placeholder="What did you do today? (e.g., Completed math assignment, Studied for history test...)"
              value={newActivity}
              onChange={(e) => setNewActivity(e.target.value)}
              rows={3}
              className="resize-none"
            />
            <Button type="submit" className="w-full gap-2" disabled={isAdding || !newActivity.trim()}>
              <Plus className="w-4 h-4" />
              {isAdding ? 'Adding...' : 'Add Activity'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2].map(i => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-muted rounded w-32" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-16 bg-muted rounded" />
                  <div className="h-16 bg-muted rounded" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : sortedDates.length > 0 ? (
        <div className="space-y-4">
          {sortedDates.map(date => (
            <Card key={date} className="shadow-soft hover:shadow-warm transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">
                    {format(new Date(date), 'EEEE, MMMM d, yyyy')}
                  </CardTitle>
                  <Badge variant="secondary">
                    {groupedActivities![date].length} {groupedActivities![date].length === 1 ? 'activity' : 'activities'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {groupedActivities![date]
                    .sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
                    .map((activity, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-lg bg-muted/50 border border-border hover:bg-muted transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm flex-1">{activity.description}</p>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {format(new Date(Number(activity.timestamp) / 1000000), 'h:mm a')}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="shadow-soft">
          <CardContent className="py-12">
            <p className="text-center text-muted-foreground">No activities logged yet. Start recording your day!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

