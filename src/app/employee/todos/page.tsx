
"use client";

import { useState, useEffect } from "react";
import { Todo, User } from "@/lib/types";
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
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function TodosPage() {
  const [employee, setEmployee] = useState<User | null>(null);
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [newTask, setNewTask] = useState("");
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const loggedInUserStr = localStorage.getItem("loggedInUser");
    if (loggedInUserStr) {
      const loggedInUser = JSON.parse(loggedInUserStr);
      const currentUser = users.find(u => u.id === loggedInUser.id);
      if (currentUser) {
        setEmployee(currentUser);
      } else {
        router.push('/');
      }
    } else {
      router.push('/');
    }
  }, [router]);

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

  const getAuthor = (userId: string): User | undefined => {
    return users.find(u => u.id === userId);
  }

  const sortedTodos = todos.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  if (!employee) {
      return (
          <Card>
              <CardHeader>
                  <Skeleton className="h-8 w-48" />
                  <Skeleton className="h-4 w-64" />
              </CardHeader>
              <CardContent className="space-y-6">
                <Skeleton className="h-10 w-full" />
                <div className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                </div>
              </CardContent>
          </Card>
      )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily To-Do List</CardTitle>
        <CardDescription>
          A shared to-do list for the team.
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
            {sortedTodos.length > 0 ? (
                <ul className="space-y-3">
                    {sortedTodos.map((todo) => {
                        const author = getAuthor(todo.userId);
                        return (
                        <li key={todo.id} className="flex items-start gap-4 rounded-md border bg-background p-4 transition-colors hover:bg-muted/50">
                            <Checkbox
                                id={`todo-${todo.id}`}
                                checked={todo.isCompleted}
                                onCheckedChange={() => toggleTodo(todo.id)}
                                className="mt-1"
                            />
                            <div className="flex-1">
                                <label htmlFor={`todo-${todo.id}`} className={`cursor-pointer text-sm ${todo.isCompleted ? 'text-muted-foreground line-through' : ''}`}>
                                    {todo.task}
                                </label>
                                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                                    {author && (
                                        <div className="flex items-center gap-1.5">
                                            <Avatar className="h-4 w-4">
                                                <AvatarImage src={author.avatar} alt={author.name} />
                                                <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span>{author.name}</span>
                                        </div>
                                    )}
                                    <span>&middot;</span>
                                    <span>{format(parseISO(todo.date), "MMM d, yyyy")}</span>
                                </div>
                            </div>
                             <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(todo.id)}>
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete Task</span>
                            </Button>
                        </li>
                    )})}
                </ul>
            ) : (
                <div className="text-center py-8">
                    <p className="text-sm text-muted-foreground">No tasks yet. Add one above!</p>
                </div>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
