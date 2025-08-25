
import { users, workLogs } from "@/lib/data";
import { notFound } from "next/navigation";
import EmployeeDetailsClient from "./client-page";

export default function EmployeeDetailsPage({ params }: { params: { id: string } }) {
  const employee = users.find((user) => user.id === params.id && user.role === 'employee');
  if (!employee) {
    notFound();
  }

  const employeeWorkLogs = workLogs.filter((log) => log.userId === params.id);

  return <EmployeeDetailsClient employee={employee} workLogs={employeeWorkLogs} />;
}
