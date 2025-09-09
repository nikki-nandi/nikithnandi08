import { TodoProvider } from '@/context/TodoContext';
import { Header } from '@/components/Header';
import { SearchAndFilter } from '@/components/SearchAndFilter';
import { AddTodoForm } from '@/components/AddTodoForm';
import { TodoList } from '@/components/TodoList';

const Index = () => {
  return (
    <TodoProvider>
      <div className="min-h-screen gradient-bg">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Header />
          <SearchAndFilter />
          <AddTodoForm />
          <TodoList />
        </div>
      </div>
    </TodoProvider>
  );
};

export default Index;
