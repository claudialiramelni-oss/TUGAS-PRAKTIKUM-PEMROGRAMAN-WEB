/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Todo } from './types';
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Footer from './components/Footer';

const STORAGE_KEY = 'apple-todo-list';

export type FilterType = 'all' | 'active' | 'completed';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse todos from local storage');
      }
    }
    return [];
  });
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const remainingCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.length - remainingCount;

  useEffect(() => {
    document.title = remainingCount > 0 
      ? `My Tasks (${remainingCount} Tersisa)` 
      : 'My Tasks';
  }, [remainingCount]);

  const handleAdd = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  const handleToggle = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDelete = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleEdit = (id: string, newText: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F5F5F7] via-[#E8E8ED] to-[#F5F5F7] p-4 sm:p-6 lg:p-8 font-sans overflow-hidden">
      {/* Decorative Background Blurs */}
      <div className="absolute top-20 left-40 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      <div className="absolute bottom-20 right-40 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

      <div className="w-full max-w-[640px] h-full max-h-[680px] bg-white/70 backdrop-blur-[20px] backdrop-saturate-[1.8] border border-white/40 shadow-[0_20px_40px_rgba(0,0,0,0.08)] rounded-[40px] flex flex-col p-6 sm:p-10 z-10 transition-all duration-300">
        <Header />
        
        <main className="flex-1 overflow-hidden flex flex-col">
          <TodoForm onAdd={handleAdd} />
          <TodoList 
            todos={filteredTodos} 
            onToggle={handleToggle} 
            onDelete={handleDelete} 
            onEdit={handleEdit} 
          />
        </main>

        <Footer 
          remainingCount={remainingCount} 
          completedCount={completedCount} 
          filter={filter}
          setFilter={setFilter}
        />
      </div>

      {/* System UI Indicators (Apple Style) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-[#1D1D1F]/20 rounded-full"></div>
    </div>
  );
}

