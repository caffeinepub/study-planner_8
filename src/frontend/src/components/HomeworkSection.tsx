import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import SchoolHomeworkList from './SchoolHomeworkList';
import TuitionHomeworkList from './TuitionHomeworkList';

export default function HomeworkSection() {
  return (
    <div className="space-y-6">
      <Card className="shadow-soft border-2">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <img src="/assets/generated/icon-homework.dim_64x64.png" alt="Homework" className="w-8 h-8" />
            </div>
            <div>
              <CardTitle className="text-2xl">Homework Tracker</CardTitle>
              <CardDescription>Keep track of your assignments</CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <SchoolHomeworkList />
        <TuitionHomeworkList />
      </div>
    </div>
  );
}

