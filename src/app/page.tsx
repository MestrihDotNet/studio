
"use client"

import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Utensils, LogIn } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { users } from "@/lib/data"

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();
    const { toast } = useToast();

    useEffect(() => {
        const loggedInUser = localStorage.getItem("loggedInUser");
        if (loggedInUser) {
            const user = JSON.parse(loggedInUser);
            if (user.role === 'admin') {
                router.push('/admin/dashboard');
            } else {
                router.push('/employee/dashboard');
            }
        }
    }, [router]);


    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            localStorage.setItem("loggedInUser", JSON.stringify({ id: user.id, role: user.role }));
            if (user.role === 'admin') {
                router.push('/admin/dashboard');
            } else {
                router.push('/employee/dashboard');
            }
        } else {
            toast({
                title: 'Invalid credentials',
                description: 'Please check your username and password.',
                variant: 'destructive',
            });
        }
    }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 md:p-6">
      <div className="w-full max-w-sm sm:max-w-md">
        <form onSubmit={handleLogin}>
            <Card className="shadow-2xl">
              <CardHeader className="text-center p-4 sm:p-6">
                <div className="mb-4 flex justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20">
                          <Utensils className="h-7 w-7 text-primary" />
                        </div>
                    </div>
                </div>
                <CardTitle className="text-2xl sm:text-3xl font-bold">Feinkost Mild</CardTitle>
                <CardDescription>
                  Welcome back! Please sign in.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-4 sm:p-6">
                  <div className="space-y-2">
                      <Label htmlFor="username">Username</Label>
                      <Input 
                        id="username" 
                        placeholder="Your username" 
                        required 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        />
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input 
                        id="password" 
                        type="password" 
                        placeholder="Your password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        />
                  </div>
              </CardContent>
              <CardFooter className="p-4 sm:p-6">
                <Button type="submit" className="w-full" size="lg">
                    <LogIn className="mr-2 h-5 w-5" />
                    Sign In
                </Button>
              </CardFooter>
            </Card>
        </form>
      </div>
    </div>
  )
}
