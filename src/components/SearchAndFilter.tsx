import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useTodos } from '@/context/TodoContext';

export const SearchAndFilter = () => {
  const { searchQuery, setSearchQuery, filterStatus, setFilterStatus } = useTodos();

  return (
    <div className="glass-card p-6 mb-6 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-background/50 border-border/50 focus:bg-background transition-base"
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={filterStatus === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilterStatus('all')}
          className={filterStatus === 'all' 
            ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-white border-0 shadow-glow' 
            : 'glass-card hover:bg-card-hover'
          }
        >
          All Tasks
        </Button>
        <Button
          variant={filterStatus === 'pending' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilterStatus('pending')}
          className={filterStatus === 'pending' 
            ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-white border-0 shadow-glow' 
            : 'glass-card hover:bg-card-hover'
          }
        >
          Pending
        </Button>
        <Button
          variant={filterStatus === 'completed' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilterStatus('completed')}
          className={filterStatus === 'completed' 
            ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-white border-0 shadow-glow' 
            : 'glass-card hover:bg-card-hover'
          }
        >
          Completed
        </Button>
      </div>
    </div>
  );
};