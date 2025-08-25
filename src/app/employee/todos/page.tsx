
"use client";

import { useState } from "react";
import { Todo } from "@/lib/types";
import { todos as initialTodos, users } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { format, parseISO } from "date-fns";
import { Plus, Trash2 } from "lucide-react";

export default function TodosPage() {
  const employee = users.find(u => u.id === '2'); // Hardcoded user for demo
  const [todos, setTodos] = useState<Todo[]>(initialTodos.filter(t => t.userId === employee?.id));
  const [newTask, setNewTask] = useState("");
  const { toast } = useToast();

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim() || !employee) return;

    const newTodo: Todo = {
      id: `todo-${Date.now()}`,
      userId: employee.id,
      date: format(new Date(), "yyyy-MM-dd"),
      task: newTask,
      isCompleted: false,
    };
    setTodos([newTodo, ...todos]);
    setNewTask("");
    toast({ title: "Success", description: "New to-do item added." });
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };
  
  const handleDelete = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
    toast({ title: "To-do removed.", variant: "destructive" });
  }

  const todayStr = format(new Date(), "yyyy-MM-dd");
  const todaysTodos = todos.filter(t => t.date === todayStr);
  const pastTodos = todos.filter(t => t.date !== todayStr);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily To-Do List</CardTitle>
        <CardDescription>
          Organize your tasks for the next workday. What do you need to get done?
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleAddTask} className="flex gap-2">
          <Input
            placeholder="e.g., Finalize project proposal"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <Button type="submit" size="icon">
            <Plus className="h-4 w-4" />
            <span className="sr-only">Add Task</span>
          </Button>
        </form>
        
        <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Today's Tasks</h3>
            {todaysTodos.length > 0 ? (
                <ul className="space-y-2">
                    {todaysTodos.map((todo) => (
                        <li key={todo.id} className="flex items-center gap-3 rounded-md border bg-background p-3 transition-colors hover:bg-muted/50">
                            <Checkbox
                                id={`todo-${todo.id}`}
                                checked={todo.isCompleted}
                                onCheckedChange={() => toggleTodo(todo.id)}
                            />
                            <label htmlFor={`todo-${todo.id}`} className={`flex-1 cursor-pointer text-sm ${todo.isCompleted ? 'text-muted-foreground line-through' : ''}`}>
                                {todo.task}
                            </label>
                             <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(todo.id)}>
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete Task</span>
                            </Button>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="text-center py-8">
                    <p className="text-sm text-muted-foreground">No tasks for today. Add one above!</p>
                </div>
            )}
        </div>
        
        {pastTodos.length > 0 && (
            <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Past Tasks</h3>
                <ul className="space-y-2">
                    {pastTodos.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((todo) => (
                        <li key={todo.id} className="flex items-center gap-3 rounded-md border p-3 bg-muted/50">
                            <Checkbox
                                id={`todo-${todo.id}`}
                                checked={todo.isCompleted}
                                onCheckedChange={() => toggleTodo(todo.id)}
                            />
                            <label htmlFor={`todo-${todo.id}`} className={`flex-1 cursor-pointer text-sm ${todo.isCompleted ? 'text-muted-foreground line-through' : 'text-muted-foreground'}`}>
                                {todo.task}
                                <span className="ml-2 text-xs">({format(parseISO(todo.date), "MMM d")})</span>
                            </label>
                             <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(todo.id)}>
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete Task</span>
                            </Button>
                        </li>
                    ))}
                </ul>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
