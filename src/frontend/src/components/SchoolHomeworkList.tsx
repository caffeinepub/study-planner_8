import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, GraduationCap } from 'lucide-react';
import { useSchoolHomework } from '@/hooks/useSchoolHomework';
import { Badge } from '@/components/ui/badge';

export default function SchoolHomeworkList() {
  const { data: homework, isLoading, addHomework, markAsDone } = useSchoolHomework();
  const [newHomework, setNewHomework] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHomework.trim()) return;

    setIsAdding(true);
    try {
      await addHomework.mutateAsync(newHomework);
      setNewHomework('');
    } finally {
      setIsAdding(false);
    }
  };

  const pendingCount = homework?.filter(hw => !hw.isDone).length || 0;
  const completedCount = homework?.filter(hw => hw.isDone).length || 0;

  return (
    <Card className="shadow-soft hover:shadow-warm transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg">School Homework</CardTitle>
          </div>
          <div className="flex gap-2">
            <Badge variant="secondary" className="text-xs">
              {pendingCount} pending
            </Badge>
            <Badge variant="outline" className="text-xs">
              {completedCount} done
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleAdd} className="flex gap-2">
          <Input
            placeholder="Add school homework..."
            value={newHomework}
            onChange={(e) => setNewHomework(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" size="icon" disabled={isAdding || !newHomework.trim()}>
            <Plus className="w-4 h-4" />
          </Button>
        </form>

        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-12 bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        ) : homework && homework.length > 0 ? (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {homework.map((hw) => (
              <div
                key={hw.id.toString()}
                className={`flex items-start gap-3 p-3 rounded-lg border transition-all ${
                  hw.isDone 
                    ? 'bg-muted/30 border-border/50' 
                    : 'bg-card border-border hover:bg-muted/50'
                }`}
              >
                <Checkbox
                  checked={hw.isDone}
                  onCheckedChange={() => markAsDone.mutate(hw.id)}
                  className="mt-0.5"
                />
                <p className={`flex-1 text-sm ${hw.isDone ? 'line-through text-muted-foreground' : ''}`}>
                  {hw.description}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-8">No homework added yet</p>
        )}
      </CardContent>
    </Card>
  );
}

