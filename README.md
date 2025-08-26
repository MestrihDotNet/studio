# Feinkost Mild - Work Hour Tracker

This is a Next.js web application designed to help a small business, "Feinkost Mild," track employee work hours, manage tasks, and oversee staff productivity. The application is built with a user-friendly interface and provides distinct experiences for two user roles: Admin and Employee. It is also a Progressive Web App (PWA), meaning it can be installed on a mobile device for a native-like experience.

## Core Technologies

- **Framework:** Next.js (with App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with ShadCN UI components
- **UI/UX:** Responsive design, custom charts for data visualization
- **PWA:** Enabled via `@ducanh2912/next-pwa` for installability and offline capabilities.

---

## Feature Breakdown

### 1. Authentication & Session Management

- **Unified Login:** A single login page for all users. Users enter a username and password.
- **Role-Based Routing:** After successful login, the application checks the user's role (`admin` or `employee`) and redirects them to the appropriate dashboard (`/admin/dashboard` or `/employee/dashboard`).
- **Persistent Sessions:** The app uses the browser's `localStorage` to "remember" logged-in users. This allows users to close the app and return later without needing to log in again.
- **Secure Logout:** A logout function clears the user's session data from `localStorage` and redirects them to the login page.

### 2. Admin Role Features

The admin has full oversight and management capabilities over the entire application.

#### a. Main Dashboard (`/admin/dashboard`)

- **Employee Overview:** Displays a list of all employees in a clean, table-based format.
- **Key Information:** The list includes each employee's avatar, full name, username, and their monthly required work hours.
- **Detailed View Navigation:** Each employee in the list has a "View" button that navigates the admin to a detailed statistics page for that specific employee.

#### b. Employee Detail View (`/admin/dashboard/[id]`)

- **Comprehensive Analytics:** Provides a detailed breakdown of an employee's work hours.
- **Visual Charts:**
  - **Daily View:** A bar chart showing hours worked for each day of the current week.
  - **Weekly View:** A bar chart showing total hours worked for each week of the current month.
  - **Monthly View:** A bar chart showing total hours worked for each month of the current year. This chart also visually indicates whether the employee is over or under their required hours for the month using color-coded bars (e.g., green for surplus, red for deficit).
- **Hour Balance:** A prominent badge shows the employee's total hour balance for the year.

#### c. Employee Management (`/admin/manage-employees`)

- **Create Employee:** A form to add new employees. The admin can set their full name, a unique username, a password, and their required monthly work hours.
- **Edit Employee:** Admins can modify an existing employee's details, including their name, required hours, and password, through a pop-up dialog.
- **Delete Employee:** Admins can permanently remove an employee from the system, with a confirmation dialog to prevent accidental deletion.

#### d. Shared To-Do List (`/admin/todos`)

- **Collaborative Tasks:** A shared task list visible to both admins and employees.
- **Task Management:** Admins can add new tasks, mark any task as complete, and delete tasks. Each task displays who created it and when.

### 3. Employee Role Features

The employee dashboard is focused on personal productivity and hour tracking.

#### a. Main Dashboard (`/employee/dashboard`)

- **Hour Logging:** A simple form allows employees to log their work hours for any given day by inputting the date, start time, and end time.
- **Monthly Progress Chart:** A bar chart visualizes the employee's logged hours for each month of the current year, comparing their worked hours against their required hours. The bars are color-coded to show if they have met their monthly target.
- **Current Month Balance:** A badge on the dashboard clearly displays the hour balance for the current month.

#### b. Shared To-Do List (`/employee/todos`)

- **View and Add Tasks:** Employees can view all tasks and add new tasks to the shared list.
- **Complete Tasks:** Employees can mark their own or others' tasks as complete.
- **Delete Tasks:** Employees can delete tasks they have created.

---

## Deployment & PWA

- **Firebase Ready:** The application is configured for easy deployment to Firebase App Hosting.
- **Build Process:** The `npm run build` command prepares the Next.js application for production.
- **PWA Functionality:**
  - **Installable:** A `manifest.webmanifest` file allows users to "Add to Home Screen" on their mobile devices.
  - **Mobile-Friendly:** The UI is fully responsive and designed to work seamlessly across all screen sizes.

---

This document outlines the complete functionality of the Feinkost Mild application as of the last update. It can be used as a blueprint for maintenance, future development, or migration to another platform.