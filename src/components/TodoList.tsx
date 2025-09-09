import { CheckCircle, Clock } from 'lucide-react';
import { TodoCard } from './TodoCard';
import { useTodos } from '@/context/TodoContext';

export const TodoList = () => {
  const { filteredTodos, filterStatus } = useTodos();

  if (filteredTodos.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <div className="flex justify-center mb-4">
          {filterStatus === 'completed' ? (
            <CheckCircle className="h-16 w-16 text-muted-foreground" />
          ) : (
            <Clock className="h-16 w-16 text-muted-foreground" />
          )}
        </div>
        <h3 className="text-xl font-semibold mb-2 text-muted-foreground">
          {filterStatus === 'all' && 'No tasks yet'}
          {filterStatus === 'pending' && 'No pending tasks'}
          {filterStatus === 'completed' && 'No completed tasks'}
        </h3>
        <p className="text-muted-foreground">
          {filterStatus === 'all' && 'Add your first task to get started!'}
          {filterStatus === 'pending' && 'All tasks are completed! Great job!'}
          {filterStatus === 'completed' && 'Complete some tasks to see them here.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {filteredTodos.map((todo) => (
        <TodoCard key={todo.id} todo={todo} />
      ))}
    </div>
  );
};