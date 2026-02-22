import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

interface TimetableEntryFormProps {
  onSuccess: () => void;
  onSubmit: (data: { activity: string; dayOfWeek: string; startTime: string; endTime: string }) => Promise<void>;
}

export default function TimetableEntryForm({ onSuccess, onSubmit }: TimetableEntryFormProps) {
  const [activity, setActivity] = useState('');
  const [dayOfWeek, setDayOfWeek] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activity || !dayOfWeek || !startTime || !endTime) return;

    setIsSubmitting(true);
    try {
      await onSubmit({ activity, dayOfWeek, startTime, endTime });
      setActivity('');
      setDayOfWeek('');
      setStartTime('');
      setEndTime('');
      onSuccess();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="activity">Subject/Activity</Label>
        <Input
          id="activity"
          placeholder="e.g., Mathematics, Physics Lab"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="day">Day of Week</Label>
        <Select value={dayOfWeek} onValueChange={setDayOfWeek} required>
          <SelectTrigger id="day">
            <SelectValue placeholder="Select a day" />
          </SelectTrigger>
          <SelectContent>
            {DAYS.map(day => (
              <SelectItem key={day} value={day}>{day}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="startTime">Start Time</Label>
          <Input
            id="startTime"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="endTime">End Time</Label>
          <Input
            id="endTime"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Adding...' : 'Add Entry'}
      </Button>
    </form>
  );
}

