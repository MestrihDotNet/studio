
"use client";

import { useState, useEffect } from "react";
import { WorkLog, User } from "@/lib/types";
import { users as initialUsers, workLogs as initialWorkLogs } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { calculateHours, cn } from "@/lib/utils";
import { format, startOfYear, eachMonthOfInterval, parseISO, getDaysInMonth } from 'date-fns';
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell } from "recharts";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";


interface MonthlyAggregatedData {
  name: string;
  worked: number;
  balance: number;
  required: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-lg border bg-background p-2 shadow-sm">
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col space-y-1">
              <span className="text-[0.70rem] uppercase text-muted-foreground">
                {label}
              </span>
              <span className="font-bold text-muted-foreground">
                {data.worked.toFixed(2)}h / {data.required.toFixed(2)}h
              </span>
            </div>
            <div className="flex flex-col space-y-1">
              <span className="text-[0.70rem] uppercase text-muted-foreground">
                Balance
              </span>
               <span className={`font-bold ${data.balance >= 0 ? 'text-accent-foreground' : 'text-destructive'}`}>
                {data.balance.toFixed(2)}h
              </span>
            </div>
          </div>
        </div>
      );
    }
  
    return null;
  };


export default function EmployeeDashboard() {
  const [workLogs, setWorkLogs] = useState<WorkLog[]>(initialWorkLogs);
  const [employee, setEmployee] = useState<User | null>(null);
  const { toast } = useToast();
  const router = useRouter();
  
  const [newLog, setNewLog] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    startTime: '09:00',
    endTime: '17:00'
  });
  
  useEffect(() => {
    const loggedInUserStr = localStorage.getItem("loggedInUser");
    if (loggedInUserStr) {
      const loggedInUser = JSON.parse(loggedInUserStr);
      const currentUser = initialUsers.find(u => u.id === loggedInUser.id);
      if (currentUser && currentUser.role === 'employee') {
        setEmployee(currentUser);
      } else {
        router.push('/');
      }
    } else {
      router.push('/');
    }
  }, [router]);

  if (!employee) {
    return (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
            <Card className="lg:col-span-1">
                <CardHeader>
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-64" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
                <CardFooter>
                    <Skeleton className="h-10 w-full" />
                </CardFooter>
            </Card>
            <Card className="lg:col-span-2">
                <CardHeader>
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-64" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-80 w-full" />
                </CardContent>
            </Card>
        </div>
    );
  }
  
  const employeeWorkLogs = workLogs.filter(log => log.userId === employee.id);

  const handleLogHours = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employee) return;
    const newWorkLog: WorkLog = {
      id: `log-${Date.now()}`,
      userId: employee.id,
      ...newLog,
    };
    setWorkLogs([newWorkLog, ...workLogs]);
    toast({ title: "Success", description: "Your hours have been logged."});
  };

  const now = new Date();

  const getMonthlyData = (): MonthlyAggregatedData[] => {
    const yearStart = startOfYear(now);
    return eachMonthOfInterval({ start: yearStart, end: now }).map(month => {
        const logsForMonth = employeeWorkLogs.filter(log => format(parseISO(log.date), 'yyyy-MM') === format(month, 'yyyy-MM'));
        const worked = logsForMonth.reduce((acc, log) => acc + calculateHours(log.startTime, log.endTime), 0);
        
        const daysInMonth = getDaysInMonth(month);
        const workingDays = Array.from({length: daysInMonth}, (_, i) => i + 1)
            .map(day => new Date(month.getFullYear(), month.getMonth(), day))
            .filter(date => date.getDay() !== 0 && date.getDay() !== 6).length;
        
        // This logic assumes requiredHours is monthly. Let's adjust if it's weekly.
        // The data model says requiredHours is a number. Let's assume it's monthly.
        const requiredMonthlyHours = employee.requiredHours;
        const balance = worked - requiredMonthlyHours;

        return {
            name: format(month, 'MMM'),
            worked,
            balance,
            required: requiredMonthlyHours,
        }
    });
  }

  const monthlyData = getMonthlyData();
  const currentMonthData = monthlyData.find(d => d.name === format(now, 'MMM'));

  const chartConfig = {
      worked: { label: "Worked" },
  }

  const renderMonthlyChart = (data: MonthlyAggregatedData[]) => (
    <ChartContainer config={chartConfig} className="h-80 w-full">
        <BarChart accessibilityLayer data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}h`} />
            <ChartTooltip content={<CustomTooltip />} cursor={{fill: 'hsl(var(--muted))'}} />
            <Bar dataKey="worked" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.balance >= 0 ? 'hsl(var(--accent))' : 'hsl(var(--destructive))'} />
                ))}
            </Bar>
        </BarChart>
    </ChartContainer>
    );

  return (
    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Log Your Hours</CardTitle>
          <CardDescription>Enter your start and end time for a workday.</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogHours}>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" type="date" value={newLog.date} onChange={e => setNewLog({...newLog, date: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="start-time">Start Time</Label>
                        <Input id="start-time" type="time" value={newLog.startTime} onChange={e => setNewLog({...newLog, startTime: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="end-time">End Time</Label>
                        <Input id="end-time" type="time" value={newLog.endTime} onChange={e => setNewLog({...newLog, endTime: e.target.value})} />
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button type="submit" className="w-full">Submit Hours</Button>
            </CardFooter>
        </form>
      </Card>
      
      <Card className="lg:col-span-2">
        <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle>Monthly Progress</CardTitle>
                    <CardDescription>Your work hours for the year. Required: {employee.requiredHours}h/month.</CardDescription>
                </div>
                {currentMonthData && (
                     <Badge variant={currentMonthData.balance >= 0 ? "default" : "destructive"} className={cn("text-sm", currentMonthData.balance >= 0 ? "bg-accent text-accent-foreground" : "")}>
                       {format(new Date(), 'MMMM')} Balance: {currentMonthData.balance.toFixed(2)}h
                    </Badge>
                )}
            </div>
        </CardHeader>
        <CardContent className="space-y-4">
            {renderMonthlyChart(monthlyData)}
        </CardContent>
      </Card>
    </div>
  );
}
