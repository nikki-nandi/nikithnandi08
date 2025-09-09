import { useState } from 'react';
import { Plus, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTodos } from '@/context/TodoContext';
import { useToast } from '@/hooks/use-toast';

export const AddTodoForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  
  const { addTodo } = useTodos();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast({
        title: "Error",
        description: "Task title is required",
        variant: "destructive",
      });
      return;
    }

    if (!date) {
      toast({
        title: "Error",
        description: "Task date is required",
        variant: "destructive",
      });
      return;
    }

    if (!time) {
      toast({
        title: "Error",
        description: "Task time is required",
        variant: "destructive",
      });
      return;
    }

    addTodo({
      title: title.trim(),
      description: description.trim(),
      date,
      time,
      priority,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setDate('');
    setTime('');
    setPriority('medium');
    setIsOpen(false);

    toast({
      title: "Success",
      description: "Task added successfully!",
    });
  };

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0];

  if (!isOpen) {
    return (
      <div className="mb-6">
        <Button
          onClick={() => setIsOpen(true)}
          className="w-full bg-gradient-to-r from-gradient-start to-gradient-end text-white border-0 shadow-glow hover:shadow-xl transition-slow"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Task
        </Button>
      </div>
    );
  }

  return (
    <Card className="glass-card mb-6 border-gradient-start/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Add New Task
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              Task Title *
            </label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title..."
              className="bg-background/50 border-border/50 focus:bg-background transition-base"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-2">
              Description (Optional)
            </label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description..."
              rows={3}
              className="bg-background/50 border-border/50 focus:bg-background transition-base resize-none"
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Date *
              </label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={today}
                className="bg-background/50 border-border/50 focus:bg-background transition-base"
              />
            </div>
            <div>
              <label htmlFor="time" className="block text-sm font-medium mb-2">
                <Clock className="h-4 w-4 inline mr-1" />
                Time *
              </label>
              <Input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="bg-background/50 border-border/50 focus:bg-background transition-base"
              />
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Priority
            </label>
            <Select value={priority} onValueChange={(value: 'low' | 'medium' | 'high') => setPriority(value)}>
              <SelectTrigger className="bg-background/50 border-border/50 focus:bg-background">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low Priority</SelectItem>
                <SelectItem value="medium">Medium Priority</SelectItem>
                <SelectItem value="high">High Priority</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-gradient-start to-gradient-end text-white border-0 shadow-glow hover:shadow-xl transition-slow"
            >
              Add Task
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="glass-card hover:bg-card-hover"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};