/**
 * Captures authenticated portal screenshots for the Gurwix landing site.
 * Credentials are read from environment variables — never written to disk.
 *
 * Usage (from gurwix-landing):
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... ADMIN_SCHOOL=... \
 *   TEACHER_EMAIL=... TEACHER_PASSWORD=... \
 *   PARENT_SCHOOL=... PARENT_MOBILE=... PARENT_PASSWORD=... \
 *   node scripts/capture-portal-screenshots.mjs
 */

import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "public", "screenshots");

const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

const cfg = {
  admin: {
    base: process.env.ADMIN_URL || "http://localhost:3001",
    email: process.env.ADMIN_EMAIL || "",
    password: process.env.ADMIN_PASSWORD || "",
    school: process.env.ADMIN_SCHOOL || "",
  },
  teacher: {
    base: process.env.TEACHER_URL || "http://localhost:3002",
    email: process.env.TEACHER_EMAIL || "",
    password: process.env.TEACHER_PASSWORD || "",
    school: process.env.TEACHER_SCHOOL || "",
  },
  parent: {
    base: process.env.PARENT_URL || "http://localhost:3000",
    school: process.env.PARENT_SCHOOL || "",
    mobile: process.env.PARENT_MOBILE || "",
    email: process.env.PARENT_EMAIL || "",
    password: process.env.PARENT_PASSWORD || "",
  },
};

const manifest = [];

async function ensureDirs() {
  for (const portal of ["admin", "teacher", "parent"]) {
    await fs.mkdir(path.join(OUT, portal), { recursive: true });
  }
}

async function settle(page, ms = 1200) {
  await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(ms);
}

async function maskSensitive(page) {
  await page.addStyleTag({
    content: `
      [data-sensitive], .student-name, .parent-phone, .user-email,
      td:has(a[href^="mailto:"]), a[href^="tel:"] {
        filter: blur(5px) !important;
      }
    `,
  }).catch(() => {});
}

async function shot(page, portal, filename, meta) {
  const filePath = path.join(OUT, portal, filename);
  await maskSensitive(page);
  await page.screenshot({ path: filePath, fullPage: false });
  manifest.push({
    filename: `${portal}/${filename}`,
    portal,
    module: meta.module,
    type: meta.type,
    route: meta.route,
    url: page.url(),
  });
  console.log(`✓ ${portal}/${filename}`);
}

async function fillFirst(page, selectors, value) {
  for (const sel of selectors) {
    const el = page.locator(sel).first();
    if (await el.count()) {
      await el.fill(value);
      return true;
    }
  }
  return false;
}

async function clickFirst(page, selectors) {
  for (const sel of selectors) {
    const el = page.locator(sel).first();
    if (await el.count()) {
      await el.click();
      return true;
    }
  }
  return false;
}

async function loginAdmin(page) {
  const { base, email, password, school } = cfg.admin;
  if (!email || !password) throw new Error("ADMIN_EMAIL/ADMIN_PASSWORD missing");
  await page.goto(`${base}/login`, { waitUntil: "domcontentloaded" });
  await settle(page, 800);
  if (school) {
    await fillFirst(page, ['input[name="schoolCode"]', "#schoolCode", 'input[placeholder*="School" i]'], school);
  }
  await fillFirst(page, ['input[name="email"]', 'input[type="email"]', "#email"], email);
  await fillFirst(page, ['input[name="password"]', 'input[type="password"]', "#password"], password);
  await clickFirst(page, ['button[type="submit"]', 'button:has-text("Sign in")', 'button:has-text("Log in")', 'button:has-text("Login")']);
  await page.waitForURL((url) => !url.pathname.includes("/login"), { timeout: 30000 });
  await settle(page, 1500);
}

async function loginTeacher(page) {
  const { base, email, password, school } = cfg.teacher;
  if (!email || !password) throw new Error("TEACHER_EMAIL/TEACHER_PASSWORD missing");
  await page.goto(`${base}/login`, { waitUntil: "domcontentloaded" });
  await settle(page, 800);
  if (school) {
    await fillFirst(page, ['input[name="schoolCode"]', "#schoolCode"], school);
  }
  await fillFirst(page, ['input[name="email"]', 'input[type="email"]'], email);
  await fillFirst(page, ['input[name="password"]', 'input[type="password"]'], password);
  await clickFirst(page, ['button[type="submit"]', 'button:has-text("Sign in")', 'button:has-text("Log in")', 'button:has-text("Login")']);
  await page.waitForURL((url) => !url.pathname.includes("/login"), { timeout: 30000 });
  await settle(page, 1500);
}

async function loginParent(page) {
  const { base, school, mobile, email, password } = cfg.parent;
  await page.goto(`${base}/login`, { waitUntil: "domcontentloaded" });
  await settle(page, 800);

  if (mobile) {
    await clickFirst(page, [
      'button[role="tab"]:has-text("Mobile")',
      '[role="tab"]:has-text("Mobile")',
      'button:has-text("Mobile / First-Time")',
    ]);
    await settle(page, 500);
    if (school) await fillFirst(page, ['input[name="schoolCode"]', "#schoolCode"], school);
    if (email) await fillFirst(page, ['input[name="email"]', 'input[type="email"]'], email);
    await fillFirst(page, ['input[name="mobile"]', 'input[type="tel"]', 'input[placeholder*="Mobile" i]'], mobile);
    if (password) {
      await fillFirst(page, ['input[name="password"]', 'input[type="password"]'], password);
    }
  } else {
    if (school) await fillFirst(page, ['input[name="schoolCode"]', "#schoolCode"], school);
    if (!email) throw new Error("PARENT_EMAIL or PARENT_MOBILE required");
    await fillFirst(page, ['input[name="email"]', 'input[type="email"]'], email);
    await fillFirst(page, ['input[name="password"]', 'input[type="password"]'], password || "");
  }

  await clickFirst(page, ['button[type="submit"]', 'button:has-text("Sign in")', 'button:has-text("Continue")', 'button:has-text("Log in")']);
  // OTP flow for first-time mobile
  const otp = page.locator('input[name="otp"], input[autocomplete="one-time-code"], input[placeholder*="OTP" i], input[placeholder*="code" i]').first();
  await page.waitForTimeout(1200);
  if (await otp.count()) {
    const code = process.env.PARENT_OTP || "123456";
    await otp.fill(code);
    await clickFirst(page, ['button[type="submit"]', 'button:has-text("Verify")', 'button:has-text("Continue")']);
  }
  await page.waitForURL((url) => !url.pathname.includes("/login"), { timeout: 45000 });
  await settle(page, 1500);
}

async function captureRoutes(page, portal, routes, type) {
  for (const route of routes) {
    const url = `${cfg[portal].base}${route.path}`;
    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
      await settle(page, 1400);
      if (page.url().includes("/login")) {
        console.warn(`✗ skipped ${portal} ${route.path} (redirected to login)`);
        continue;
      }
      // Skip obvious error/empty shells
      const bodyText = await page.locator("body").innerText().catch(() => "");
      if (/Something went wrong|Application error|404|Not Found/i.test(bodyText.slice(0, 400))) {
        console.warn(`✗ skipped ${portal} ${route.path} (error page)`);
        continue;
      }
      await shot(page, portal, route.file, {
        module: route.module,
        type,
        route: route.path,
      });
    } catch (err) {
      console.warn(`✗ failed ${portal} ${route.path}: ${err.message}`);
    }
  }
}

const adminRoutes = [
  { path: "/dashboard", module: "Dashboard", file: "dashboard-desktop.png" },
  { path: "/students", module: "Student Management", file: "students-desktop.png" },
  { path: "/staff", module: "Teacher / Staff Management", file: "staff-desktop.png" },
  { path: "/academics", module: "Classes & Academic Setup", file: "academics-desktop.png" },
  { path: "/attendance", module: "Attendance Management", file: "attendance-desktop.png" },
  { path: "/fees", module: "Fee Setup", file: "fees-desktop.png" },
  { path: "/fees/records", module: "Fee Records", file: "fee-records-desktop.png" },
  { path: "/performance", module: "Examinations & Results", file: "exams-desktop.png" },
  { path: "/communication", module: "Communication", file: "communication-desktop.png" },
  { path: "/timetable", module: "Timetable", file: "timetable-desktop.png" },
  { path: "/reports", module: "Reports & Analytics", file: "reports-desktop.png" },
  { path: "/managers", module: "User & Role Management", file: "managers-desktop.png" },
];

const teacherRoutes = [
  { path: "/app", module: "Teacher Dashboard", file: "dashboard-desktop.png" },
  { path: "/app/attendance", module: "Student Attendance", file: "attendance-desktop.png" },
  { path: "/app/classes", module: "Classes & Subjects", file: "classes-desktop.png" },
  { path: "/app/timetable", module: "Timetable", file: "timetable-desktop.png" },
  { path: "/app/homework", module: "Homework & Assignments", file: "homework-desktop.png" },
  { path: "/app/exams", module: "Exams & Marks", file: "exams-desktop.png" },
  { path: "/app/performance", module: "Student Performance", file: "performance-desktop.png" },
  { path: "/app/curriculum/lessons", module: "Lesson Planning", file: "lessons-desktop.png" },
  { path: "/app/curriculum", module: "Study Materials / Syllabus", file: "curriculum-desktop.png" },
  { path: "/app/communication", module: "Communication", file: "communication-desktop.png" },
  { path: "/app/leave", module: "Leave Management", file: "leave-desktop.png" },
  { path: "/app/my-attendance", module: "Teacher Attendance", file: "my-attendance-desktop.png" },
];

const parentRoutes = [
  { path: "/app", module: "Parent Dashboard", file: "dashboard-desktop.png" },
  { path: "/app/children", module: "Student Profile", file: "children-desktop.png" },
  { path: "/app/attendance", module: "Attendance", file: "attendance-desktop.png" },
  { path: "/app/timetable", module: "Timetable", file: "timetable-desktop.png" },
  { path: "/app/assignments", module: "Homework & Assignments", file: "assignments-desktop.png" },
  { path: "/app/fees", module: "Fees & Payments", file: "fees-desktop.png" },
  { path: "/app/events", module: "Announcements / Events", file: "events-desktop.png" },
  { path: "/app/communication", module: "Communication", file: "communication-desktop.png" },
  { path: "/app/gallery", module: "Gallery", file: "gallery-desktop.png" },
  { path: "/app/profile", module: "Parent Profile", file: "profile-desktop.png" },
];

async function runPortal(name, loginFn, routes) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: DESKTOP,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  console.log(`\n== ${name} login ==`);
  try {
    await loginFn(page);
  } catch (err) {
    console.error(`LOGIN FAILED for ${name}: ${err.message}`);
    await browser.close();
    return { ok: false, error: err.message };
  }

  await captureRoutes(page, name, routes, "desktop");

  // Mobile captures for key screens
  await page.setViewportSize(MOBILE);
  const mobileRoutes = routes.slice(0, 3).map((r) => ({
    ...r,
    file: r.file.replace("-desktop.png", "-mobile.png"),
  }));
  await captureRoutes(page, name, mobileRoutes, "mobile");

  await browser.close();
  return { ok: true };
}

async function main() {
  await ensureDirs();
  const skipAdmin = process.env.SKIP_ADMIN === "1";
  const skipTeacher = process.env.SKIP_TEACHER === "1";
  const skipParent = process.env.SKIP_PARENT === "1";

  // Clear only portals being re-captured
  for (const portal of ["admin", "teacher", "parent"]) {
    if (portal === "admin" && skipAdmin) continue;
    if (portal === "teacher" && skipTeacher) continue;
    if (portal === "parent" && skipParent) continue;
    const dir = path.join(OUT, portal);
    const files = await fs.readdir(dir).catch(() => []);
    for (const f of files) {
      if (f.endsWith(".png")) await fs.unlink(path.join(dir, f)).catch(() => {});
    }
  }
  await fs.rm(path.join(OUT, "mobile"), { recursive: true, force: true });

  // Preserve prior manifest entries for skipped portals
  let prior = [];
  try {
    const existing = JSON.parse(await fs.readFile(path.join(OUT, "manifest.json"), "utf8"));
    prior = (existing.screenshots || []).filter((s) => {
      if (s.portal === "admin" && skipAdmin) return true;
      if (s.portal === "teacher" && skipTeacher) return true;
      if (s.portal === "parent" && skipParent) return true;
      return false;
    });
  } catch {
    prior = [];
  }

  const results = {
    admin: skipAdmin
      ? { ok: true, skipped: true }
      : await runPortal("admin", loginAdmin, adminRoutes),
    teacher: skipTeacher
      ? { ok: true, skipped: true }
      : await runPortal("teacher", loginTeacher, teacherRoutes),
    parent: skipParent
      ? { ok: true, skipped: true }
      : await runPortal("parent", loginParent, parentRoutes),
  };

  manifest.unshift(...prior);

  const manifestPath = path.join(OUT, "manifest.json");
  await fs.writeFile(
    manifestPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        results,
        screenshots: manifest,
      },
      null,
      2,
    ),
  );
  console.log(`\nManifest: ${manifestPath}`);
  console.log(`Captured: ${manifest.length} screenshots`);
  console.log(JSON.stringify(results, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
