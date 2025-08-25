
"use client"

import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Utensils } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 md:p-6">
      <div className="w-full max-w-sm sm:max-w-md">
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
              Restaurant & Cafe Staff Hours
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6">
            <div className="space-y-4 text-center">
              <p className="text-xs sm:text-sm text-muted-foreground">
                Please select a role to continue.
              </p>
              <div className="flex flex-col space-y-2">
                <Button asChild className="flex-1" size="lg">
                  <Link href="/admin/dashboard">Login as Admin</Link>
                </Button>
                <Button asChild className="flex-1" variant="secondary" size="lg">
                  <Link href="/employee/dashboard">Login as Employee</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
