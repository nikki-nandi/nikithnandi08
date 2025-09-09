import { Calendar } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export const Header = () => {
  return (
    <header className="glass-card p-6 mb-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end">
          <Calendar className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold gradient-text">
          Event To-Do List
        </h1>
      </div>
      <ThemeToggle />
    </header>
  );
};