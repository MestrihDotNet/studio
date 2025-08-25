
"use client";

import { User, WorkLog } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { calculateHours } from "@/lib/utils";
import {
  startOfWeek,
  startOfMonth,
  startOfYear,
  eachDayOfInterval,
  eachWeekOfInterval,
  eachMonthOfInterval,
  getWeek,
  isWithinInterval,
  parseISO,
  format,
} from "date-fns";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface AggregatedData {
  name: string;
  worked: number;
  required: number;
}

export default function EmployeeDetailsClient({
  employee,
  workLogs,
}: {
  employee: User;
  workLogs: WorkLog[];
}) {
  const now = new Date();

  const getDailyData = (): AggregatedData[] => {
    const weekStart = startOfWeek(now, { weekStartsOn: 1 });
    return eachDayOfInterval({ start: weekStart, end: now }).map(day => {
        const logsForDay = workLogs.filter(log => format(parseISO(log.date), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'));
        const worked = logsForDay.reduce((acc, log) => acc + calculateHours(log.startTime, log.endTime), 0);
        return {
            name: format(day, 'EEE'),
            worked: worked,
            required: employee.requiredHours / 5,
        }
    });
  }

  const getWeeklyData = (): AggregatedData[] => {
    const monthStart = startOfMonth(now);
    return eachWeekOfInterval({ start: monthStart, end: now }, { weekStartsOn: 1 }).map((week) => {
        const weekEnd = new Date(week.getTime() + 6 * 24 * 60 * 60 * 1000);
        const logsForWeek = workLogs.filter(log => isWithinInterval(parseISO(log.date), { start: week, end: weekEnd }));
        const worked = logsForWeek.reduce((acc, log) => acc + calculateHours(log.startTime, log.endTime), 0);
        return {
            name: `W${getWeek(week)}`,
            worked,
            required: employee.requiredHours
        }
    });
  }

  const getMonthlyData = (): AggregatedData[] => {
    const yearStart = startOfYear(now);
    return eachMonthOfInterval({ start: yearStart, end: now }).map(month => {
        const logsForMonth = workLogs.filter(log => format(parseISO(log.date), 'yyyy-MM') === format(month, 'yyyy-MM'));
        const worked = logsForMonth.reduce((acc, log) => acc + calculateHours(log.startTime, log.endTime), 0);
        return {
            name: format(month, 'MMM'),
            worked,
            required: employee.requiredHours * 4
        }
    });
  }

  const chartConfig = {
      worked: { label: "Worked", color: "hsl(var(--primary))" },
      required: { label: "Required", color: "hsl(var(--accent))" },
  }

  const renderChart = (data: AggregatedData[]) => (
    <ChartContainer config={chartConfig} className="h-80 w-full">
        <BarChart accessibilityLayer data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}h`} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="worked" fill="var(--color-worked)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="required" fill="var(--color-required)" radius={[4, 4, 0, 0]} />
        </BarChart>
    </ChartContainer>
  );
  
  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/admin/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
            </Link>
        </Button>
      <Card className="overflow-hidden shadow-lg">
        <CardHeader className="flex flex-col items-center justify-center space-y-4 bg-card p-6 text-center sm:flex-row sm:justify-start sm:space-y-0 sm:text-left">
          <Avatar className="h-24 w-24 border-4 border-background shadow-md">
            <AvatarImage src={employee.avatar} alt={employee.name} data-ai-hint="person portrait" />
            <AvatarFallback className="text-3xl">
              {employee.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="sm:ml-6">
            <CardTitle className="text-2xl">{employee.name}</CardTitle>
            <CardDescription>{employee.email}</CardDescription>
            <Badge className="mt-2" variant="outline">
              Required: {employee.requiredHours} hours/week
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs defaultValue="daily" className="w-full">
            <div className="border-b">
                <TabsList className="m-4">
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
                </TabsList>
            </div>
            <TabsContent value="daily" className="p-4 pt-2">{renderChart(getDailyData())}</TabsContent>
            <TabsContent value="weekly" className="p-4 pt-2">{renderChart(getWeeklyData())}</TabsContent>
            <TabsContent value="monthly" className="p-4 pt-2">{renderChart(getMonthlyData())}</TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
