import { useState } from 'react';
import { Calendar, Clock, Edit2, Trash2, Check, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTodos, Todo } from '@/context/TodoContext';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface TodoCardProps {
  todo: Todo;
}

export const TodoCard = ({ todo }: TodoCardProps) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [editDate, setEditDate] = useState(todo.date);
  const [editTime, setEditTime] = useState(todo.time);
  const [editPriority, setEditPriority] = useState(todo.priority);

  const { updateTodo, deleteTodo, toggleComplete } = useTodos();
  const { toast } = useToast();

  const handleEdit = () => {
    if (!editTitle.trim()) {
      toast({
        title: "Error",
        description: "Task title is required",
        variant: "destructive",
      });
      return;
    }

    updateTodo(todo.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      date: editDate,
      time: editTime,
      priority: editPriority,
    });

    setIsEditOpen(false);
    toast({
      title: "Success",
      description: "Task updated successfully!",
    });
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
    toast({
      title: "Success",
      description: "Task deleted successfully!",
    });
  };

  const handleToggleComplete = () => {
    toggleComplete(todo.id);
    toast({
      title: "Success",
      description: todo.completed ? "Task marked as pending" : "Task completed!",
    });
  };

  // Check if task is overdue
  const taskDateTime = new Date(`${todo.date} ${todo.time}`);
  const now = new Date();
  const isOverdue = !todo.completed && taskDateTime < now;

  const priorityColors = {
    low: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
    high: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
  };

  return (
    <Card className={cn(
      "glass-card transition-base hover:shadow-lg",
      todo.completed && "opacity-75",
      isOverdue && "border-destructive/50 bg-destructive/5"
    )}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-2">
            {/* Title and Priority */}
            <div className="flex items-start gap-2 flex-wrap">
              <h3 className={cn(
                "font-semibold text-lg flex-1",
                todo.completed && "line-through text-muted-foreground"
              )}>
                {todo.title}
              </h3>
              <Badge variant="secondary" className={priorityColors[todo.priority]}>
                {todo.priority}
              </Badge>
            </div>

            {/* Description */}
            {todo.description && (
              <p className={cn(
                "text-muted-foreground text-sm",
                todo.completed && "line-through"
              )}>
                {todo.description}
              </p>
            )}

            {/* Date, Time, and Status */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{new Date(todo.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{todo.time}</span>
              </div>
              {isOverdue && (
                <div className="flex items-center gap-1 text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <span className="font-medium">Overdue</span>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={handleToggleComplete}
              className={cn(
                "h-8 w-8 hover:bg-success/10",
                todo.completed && "text-success"
              )}
            >
              <Check className="h-4 w-4" />
            </Button>

            <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
              <DialogTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 hover:bg-primary/10"
                  onClick={() => {
                    setEditTitle(todo.title);
                    setEditDescription(todo.description || '');
                    setEditDate(todo.date);
                    setEditTime(todo.time);
                    setEditPriority(todo.priority);
                  }}
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card">
                <DialogHeader>
                  <DialogTitle>Edit Task</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Title *</label>
                    <Input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="bg-background/50 border-border/50 focus:bg-background"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <Textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      rows={3}
                      className="bg-background/50 border-border/50 focus:bg-background resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Date *</label>
                      <Input
                        type="date"
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="bg-background/50 border-border/50 focus:bg-background"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Time *</label>
                      <Input
                        type="time"
                        value={editTime}
                        onChange={(e) => setEditTime(e.target.value)}
                        className="bg-background/50 border-border/50 focus:bg-background"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Priority</label>
                    <Select value={editPriority} onValueChange={(value: 'low' | 'medium' | 'high') => setEditPriority(value)}>
                      <SelectTrigger className="bg-background/50 border-border/50 focus:bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low Priority</SelectItem>
                        <SelectItem value="medium">Medium Priority</SelectItem>
                        <SelectItem value="high">High Priority</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button
                      onClick={handleEdit}
                      className="flex-1 bg-gradient-to-r from-gradient-start to-gradient-end text-white"
                    >
                      Save Changes
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsEditOpen(false)}
                      className="glass-card"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Button
              size="icon"
              variant="ghost"
              onClick={handleDelete}
              className="h-8 w-8 hover:bg-destructive/10 text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};