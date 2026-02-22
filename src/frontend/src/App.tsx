import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, BookOpen, Notebook } from 'lucide-react';
import TimetableView from './components/TimetableView';
import HomeworkSection from './components/HomeworkSection';
import ActivityLog from './components/ActivityLog';
import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden mb-6 shadow-warm">
            <img 
              src="/assets/generated/hero-workspace.dim_1200x600.png" 
              alt="Study workspace"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-accent/60 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h1 className="text-3xl md:text-5xl font-bold mb-2">Study Planner</h1>
                <p className="text-lg md:text-xl opacity-95">Organize your schedule, track homework, and log your progress</p>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="timetable" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 h-auto p-1 bg-muted/50">
            <TabsTrigger 
              value="timetable" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Timetable</span>
            </TabsTrigger>
            <TabsTrigger 
              value="homework" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Homework</span>
            </TabsTrigger>
            <TabsTrigger 
              value="activity" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Notebook className="w-4 h-4" />
              <span className="hidden sm:inline">Activity Log</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="timetable" className="mt-0">
            <TimetableView />
          </TabsContent>

          <TabsContent value="homework" className="mt-0">
            <HomeworkSection />
          </TabsContent>

          <TabsContent value="activity" className="mt-0">
            <ActivityLog />
          </TabsContent>
        </Tabs>
      </main>

      <AppFooter />
    </div>
  );
}

export default App;

