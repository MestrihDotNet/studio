
"use client";

import { useState, useMemo } from "react";
import { WorkLog } from "@/lib/types";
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
import { format, startOfWeek, parseISO, isWithinInterval, eachDayOfInterval, startOfMonth, eachWeekOfInterval, getWeek, startOfYear, eachMonthOfInterval } from 'date-fns';
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface AggregatedData {
  name: string;
  worked: number;
}

export default function EmployeeDashboard() {
  const [workLogs, setWorkLogs] = useState<WorkLog[]>(initialWorkLogs);
  const employee = initialUsers.find(u => u.id === '2'); // Hardcoded user for demo
  const { toast } = useToast();
  
  const [newLog, setNewLog] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    startTime: '09:00',
    endTime: '17:00'
  });

  if (!employee) return <div>Employee not found</div>;
  
  const employeeWorkLogs = workLogs.filter(log => log.userId === employee.id);

  const handleLogHours = (e: React.FormEvent) => {
    e.preventDefault();
    const newWorkLog: WorkLog = {
      id: `log-${Date.now()}`,
      userId: employee.id,
      ...newLog,
    };
    setWorkLogs([newWorkLog, ...workLogs]);
    toast({ title: "Success", description: "Your hours have been logged."});
  };

  const now = new Date();
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  const logsThisWeek = employeeWorkLogs.filter(log => isWithinInterval(parseISO(log.date), { start: weekStart, end: now }));
  const hoursThisWeek = logsThisWeek.reduce((acc, log) => acc + calculateHours(log.startTime, log.endTime), 0);
  const weeklyProgress = (hoursThisWeek / employee.requiredHours) * 100;
  const weeklyBalance = hoursThisWeek - employee.requiredHours;

  const getWeeklyData = (): AggregatedData[] => {
    const monthStart = startOfMonth(now);
    return eachWeekOfInterval({ start: monthStart, end: now }, { weekStartsOn: 1 }).map((week) => {
        const weekEnd = new Date(week.getTime() + 6 * 24 * 60 * 60 * 1000);
        const logsForWeek = employeeWorkLogs.filter(log => isWithinInterval(parseISO(log.date), { start: week, end: weekEnd }));
        const worked = logsForWeek.reduce((acc, log) => acc + calculateHours(log.startTime, log.endTime), 0);
        return {
            name: `W${getWeek(week)}`,
            worked,
        }
    });
  }

  const getMonthlyData = (): AggregatedData[] => {
    const yearStart = startOfYear(now);
    return eachMonthOfInterval({ start: yearStart, end: now }).map(month => {
        const logsForMonth = employeeWorkLogs.filter(log => format(parseISO(log.date), 'yyyy-MM') === format(month, 'yyyy-MM'));
        const worked = logsForMonth.reduce((acc, log) => acc + calculateHours(log.startTime, log.endTime), 0);
        return {
            name: format(month, 'MMM'),
            worked,
        }
    });
  }

  const chartConfig = {
    worked: { label: "Worked", color: weeklyBalance >= 0 ? "hsl(var(--accent))" : "hsl(var(--destructive))" },
  }

  const renderChart = (data: AggregatedData[]) => (
    <ChartContainer config={chartConfig} className="h-64 w-full">
      <BarChart accessibilityLayer data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}h`} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="worked" fill="var(--color-worked)" name="Hours Worked" radius={[4, 4, 0, 0]} />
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
          <CardTitle>Weekly Progress</CardTitle>
          <CardDescription>Your work hours for the current week.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <div className="flex justify-between font-medium text-sm">
                    <span>{hoursThisWeek.toFixed(1)} / {employee.requiredHours} hours</span>
                    <Badge variant={weeklyBalance >= 0 ? "default" : "destructive"} className={weeklyBalance >= 0 ? "bg-accent text-accent-foreground" : ""}>
                       Weekly Balance: {weeklyBalance.toFixed(2)}h
                    </Badge>
                </div>
                <Progress value={weeklyProgress} className={cn("h-3", weeklyBalance >= 0 ? "[&>div]:bg-accent" : "[&>div]:bg-destructive" )} />
            </div>
             <Tabs defaultValue="weekly" className="w-full">
                <TabsList>
                    <TabsTrigger value="weekly">Weekly</TabsTrigger>
                    <TabsTrigger value="monthly">Monthly</TabsTrigger>
                </TabsList>
                <TabsContent value="weekly" className="pt-2">
                    {renderChart(getWeeklyData())}
                </TabsContent>
                <TabsContent value="monthly" className="pt-2">
                    {renderChart(getMonthlyData())}
                </TabsContent>
            </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
