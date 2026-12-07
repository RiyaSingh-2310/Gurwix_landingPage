export const product = {
  name: "Gurwix",
  label: "School Management System",
  tagline: "Smarter School Management System.",
  description:
    "Gurwix brings school administrators, teachers and parents together through one intelligent School Management System.",
} as const;

export const introBenefits = [
  {
    title: "Centralized school operations",
    body: "Run day-to-day administration from one school workspace with shared academic context.",
  },
  {
    title: "Academic management",
    body: "Organize classes, sections, subjects, timetable, exams and results in connected workflows.",
  },
  {
    title: "Stakeholder communication",
    body: "Keep administrators, teachers and parents aligned through announcements, messages and updates.",
  },
  {
    title: "Student information",
    body: "Maintain student records, profiles and linked parent relationships in one place.",
  },
  {
    title: "Attendance tracking",
    body: "Mark and review student attendance across admin and teacher workflows, with parent visibility.",
  },
  {
    title: "Fees and reporting",
    body: "Manage fee setup and collections while giving parents clear dues and payment visibility.",
  },
] as const;

export const portals = [
  {
    id: "admin" as const,
    name: "Admin Portal",
    eyebrow: "Central administration",
    heading: "Run the school from one command center.",
    summary:
      "The Admin Portal is the operational hub for school leadership — from academics and staff to fees, attendance and communication.",
    capabilities: [
      "Dashboard and school overview",
      "Student and staff management",
      "Classes, sections and academic setup",
      "Attendance administration",
      "Fee setup and collections",
      "Examinations and results",
      "Managers, users and permissions",
      "Announcements and communication",
      "Timetable and reporting",
      "School configuration",
    ],
    accent: "navy",
  },
  {
    id: "teacher" as const,
    name: "Teachers Portal",
    eyebrow: "Teaching workspace",
    heading: "Empower teachers to focus on what matters most.",
    summary:
      "Teachers get a focused workspace for classes, attendance, homework, exams, leave and day-to-day academic responsibilities.",
    capabilities: [
      "Teacher dashboard",
      "Assigned classes and students",
      "Student attendance",
      "Timetable and scheduling",
      "Homework and assignments",
      "Exams, marks and performance",
      "Lesson planning and syllabus",
      "Communication and messages",
      "Leave management",
      "Teacher attendance and notifications",
    ],
    accent: "sky",
  },
  {
    id: "parent" as const,
    name: "Parent Portal",
    eyebrow: "Family connection",
    heading: "Keep parents connected to their child’s education.",
    summary:
      "Parents stay informed about attendance, timetable, assignments, fees, events and school communication — for every linked child.",
    capabilities: [
      "Parent dashboard",
      "Student profiles and child switching",
      "Attendance overview",
      "Weekly timetable",
      "Homework and assignments",
      "Fee details and payment status",
      "News, events and gallery",
      "Communication and leave requests",
      "Account profile and settings",
    ],
    accent: "sand",
  },
] as const;

export const moduleCategories = [
  {
    title: "Academic Management",
    items: [
      "Classes and Sections",
      "Subjects and Syllabus",
      "Timetable",
      "Examinations",
      "Marks and Results",
      "Homework and Assignments",
      "Lesson Planning",
    ],
  },
  {
    title: "Student Management",
    items: [
      "Student Records",
      "Student Profiles",
      "Attendance",
      "Admissions & Applications",
      "Parent Linkage",
    ],
  },
  {
    title: "Staff Management",
    items: [
      "Teacher and Staff Records",
      "Teacher Dashboard",
      "Teacher Attendance",
      "Leave Management",
      "Staff Assignments",
    ],
  },
  {
    title: "Finance Management",
    items: [
      "Fee Structure",
      "Fee Collection",
      "Payment Tracking",
      "Financial Reports",
    ],
  },
  {
    title: "Communication",
    items: [
      "Announcements",
      "Notifications",
      "Parent–Teacher Communication",
      "News, Events and Gallery",
    ],
  },
  {
    title: "Administration",
    items: [
      "Managers and Users",
      "Roles and Permissions",
      "School Configuration",
      "Reports and Analytics",
      "Login Activity",
    ],
  },
] as const;
