
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ListTodo,
  LayoutDashboard,
  LogOut,
  Utensils,
  Menu,
} from "lucide-react";
import { users } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useEffect, useState } from "react";
import { User } from "@/lib/types";

const navItems = [
    { href: "/employee/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/employee/todos", icon: ListTodo, label: "Daily To-Dos" },
];

export default function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [employee, setEmployee] = useState<User | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const loggedInUserStr = localStorage.getItem("loggedInUser");
    if (loggedInUserStr) {
        const loggedInUser = JSON.parse(loggedInUserStr);
        const currentUser = users.find(u => u.id === loggedInUser.id);
        if(currentUser && currentUser.role === 'employee') {
            setEmployee(currentUser);
        } else {
            router.push('/');
        }
    } else {
        router.push('/');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    router.push("/");
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          <Link
            href="/employee/dashboard"
            className="flex items-center gap-2 text-lg font-semibold md:text-base"
          >
            <Utensils className="h-6 w-6" />
            <span className="">Feinkost Mild</span>
          </Link>
          {navItems.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className={`transition-colors hover:text-foreground ${pathname === href ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
             <SheetHeader>
                <SheetTitle>
                  <Link
                    href="#"
                    className="flex items-center gap-2 text-lg font-semibold"
                    onClick={() => setOpen(false)}
                  >
                    <Utensils className="h-6 w-6" />
                    <span>Feinkost Mild</span>
                  </Link>
                </SheetTitle>
              </SheetHeader>
            <nav className="grid gap-6 text-lg font-medium mt-6">
              {navItems.map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`transition-colors hover:text-foreground ${pathname === href ? 'text-foreground' : 'text-muted-foreground'}`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
            <div className="ml-auto flex-1 sm:flex-initial">
                 <p className="font-semibold text-right">Welcome, {employee?.name || 'Employee'}!</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Logout</span>
            </Button>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {children}
      </main>
    </div>
  );
}
