export const product = {
  name: "Gurwix",
  label: "School Management System",
  tagline: "Smarter Institutions, Brighter Futures.",
  description:
    "Gurwix brings school administrators, teachers and parents together through one intelligent School Management System.",
} as const;

export const introPillars = [
  {
    title: "One operational backbone",
    body: "Administration, academics, and family communication share the same school data — so nothing lives in a silo.",
  },
  {
    title: "Role-perfect experiences",
    body: "Admin, Teacher, and Parent portals surface only what each role needs, without cluttering the workday.",
  },
  {
    title: "Verified product modules",
    body: "Every capability shown here maps to live portal navigation — not a wishlist of imagined features.",
  },
] as const;

export const portals = [
  {
    id: "admin" as const,
    name: "Admin Portal",
    eyebrow: "School leadership",
    heading: "Command the institution from one calm workspace.",
    summary:
      "Configure academics, manage people, run fees, and keep the school informed — all from the Admin Portal.",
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
    tone: "navy" as const,
  },
  {
    id: "teacher" as const,
    name: "Teachers Portal",
    eyebrow: "Classroom workflows",
    heading: "Give teachers a focused academic workspace.",
    summary:
      "Attendance, homework, exams, lessons, and communication stay organized so teachers can focus on teaching.",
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
    tone: "sky" as const,
  },
  {
    id: "parent" as const,
    name: "Parent Portal",
    eyebrow: "Family visibility",
    heading: "Keep every parent connected to school life.",
    summary:
      "Parents follow attendance, timetable, assignments, fees, and school updates for every linked child.",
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
    tone: "sand" as const,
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

export const workflowSteps = [
  {
    step: "01",
    title: "Administration sets the foundation",
    body: "School leaders configure academics, staff, fees, attendance rules, and communication from the Admin Portal.",
  },
  {
    step: "02",
    title: "Teachers run the academic day",
    body: "Teachers mark attendance, publish homework, manage exams, and stay on top of class responsibilities.",
  },
  {
    step: "03",
    title: "Parents stay informed",
    body: "Parents see progress signals, fees, timetable, and school updates for their children in real time.",
  },
] as const;

export const benefits = [
  {
    title: "Centralized school operations",
    body: "One platform for academic, administrative, and family-facing school work.",
  },
  {
    title: "Connected ecosystem",
    body: "Admin, Teacher, and Parent portals share the same school data model and workflows.",
  },
  {
    title: "Clear role-based access",
    body: "Each portal surfaces only what that role needs — without cluttering the experience.",
  },
  {
    title: "Organized academic workflows",
    body: "Attendance, homework, exams, and timetable stay structured across the school day.",
  },
  {
    title: "Better communication",
    body: "Announcements, messages, and leave requests keep stakeholders aligned.",
  },
  {
    title: "Responsive portal experience",
    body: "Built for desktop-first work with mobile-ready layouts for on-the-go access.",
  },
] as const;

export const faqs = [
  {
    q: "What is Gurwix School Management System?",
    a: "Gurwix is an integrated School Management System that connects administrators, teachers, and parents through dedicated portals on one platform.",
  },
  {
    q: "Which portals are available?",
    a: "Three connected experiences: Admin Portal for school operations, Teachers Portal for academic workflows, and Parent Portal for family visibility.",
  },
  {
    q: "What can administrators manage?",
    a: "Administrators can manage students, staff, academics, attendance, fees, exams, timetable, communication, managers/permissions, reports, and school settings.",
  },
  {
    q: "What can teachers access?",
    a: "Teachers can access their dashboard, classes, attendance, timetable, homework, exams, performance, curriculum/lesson planning, leave, communication, and notifications.",
  },
  {
    q: "What information can parents view?",
    a: "Parents can view attendance, timetable, assignments, fees, news and events, gallery, communication/leave, and linked student profiles.",
  },
  {
    q: "Is Gurwix responsive on mobile?",
    a: "Yes. The portals use responsive layouts so key workflows remain usable on phones and tablets, in addition to the desktop experience.",
  },
  {
    q: "Does Gurwix support academic and administrative workflows?",
    a: "Yes. Academic modules such as attendance, homework, exams, and timetable sit alongside administrative modules like fees, staff, admissions, and reporting.",
  },
] as const;
