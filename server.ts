import express from "express";
import type { Request, Response } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === "production";
const DATA_FILE = path.join(__dirname, "data", "contact-submissions.json");

const submissions: ContactSubmission[] = [];

async function persistSubmission(entry: ContactSubmission): Promise<void> {
  submissions.push(entry);
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    let existing: ContactSubmission[] = [];
    try {
      const raw = await fs.readFile(DATA_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
    existing.push(entry);
    await fs.writeFile(DATA_FILE, JSON.stringify(existing, null, 2), "utf-8");
  } catch {
    // Ephemeral / read-only container fallback keeps entry in memory
  }
}

const GITHUB_USERNAME = "Rajendra-Madival";
const CONTRIB_CACHE_TTL_MS = 15 * 60 * 1000;

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubContributionsPayload {
  username: string;
  year: string;
  totalContributions: number;
  publicRepos: number;
  followers: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  bestDay: { date: string; count: number } | null;
  contributions: ContributionDay[];
}

const contribCache = new Map<string, { expiresAt: number; payload: GitHubContributionsPayload }>();

function computeContributionStats(days: ContributionDay[]): {
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  bestDay: { date: string; count: number } | null;
} {
  let activeDays = 0;
  let longestStreak = 0;
  let running = 0;
  let bestDay: { date: string; count: number } | null = null;

  for (const day of days) {
    if (day.count > 0) {
      activeDays += 1;
      running += 1;
      if (running > longestStreak) longestStreak = running;
      if (!bestDay || day.count > bestDay.count) {
        bestDay = { date: day.date, count: day.count };
      }
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  if (days.length > 0) {
    let idx = days.length - 1;
    if (days[idx].count === 0 && idx > 0 && days[idx - 1].count > 0) {
      idx -= 1;
    }
    while (idx >= 0 && days[idx].count > 0) {
      currentStreak += 1;
      idx -= 1;
    }
  }

  return { activeDays, longestStreak, currentStreak, bestDay };
}

function parseGitHubContributionsHtml(html: string): {
  totalContributions: number;
  contributions: ContributionDay[];
} {
  const tooltips = new Map<string, number>();
  const tipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
  for (const match of html.matchAll(tipRegex)) {
    const id = match[1];
    const text = match[2].replace(/\s+/g, " ").trim();
    const countMatch = text.match(/^(\d+)\s+contribution/i);
    tooltips.set(id, countMatch ? Number.parseInt(countMatch[1], 10) : 0);
  }

  const days: ContributionDay[] = [];
  const cellRegex = /<td[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
  for (const match of html.matchAll(cellRegex)) {
    const tag = match[0];
    const date = match[1];
    const idMatch = tag.match(/\bid="([^"]+)"/);
    const levelMatch = tag.match(/\bdata-level="([0-4])"/);
    const level = (levelMatch ? Number.parseInt(levelMatch[1], 10) : 0) as 0 | 1 | 2 | 3 | 4;
    const countFromTip = idMatch ? tooltips.get(idMatch[1]) : undefined;
    const fallbackCount = level === 0 ? 0 : level;
    days.push({
      date,
      count: countFromTip ?? fallbackCount,
      level,
    });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));

  const headingMatch = html.match(/<h2[^>]*>\s*([\d,]+)\s+contributions?\s+/i);
  const parsedHeading = headingMatch ? Number.parseInt(headingMatch[1].replace(/,/g, ""), 10) : 0;
  const summed = days.reduce((sum, day) => sum + day.count, 0);

  return {
    totalContributions: parsedHeading || summed,
    contributions: days,
  };
}

async function fetchGitHubContributions(year: string): Promise<GitHubContributionsPayload> {
  const cached = contribCache.get(year);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.payload;
  }

  const contribUrl =
    year === "last"
      ? `https://github.com/users/${GITHUB_USERNAME}/contributions`
      : `https://github.com/users/${GITHUB_USERNAME}/contributions?from=${year}-01-01&to=${year}-12-31`;

  const [userRes, contribRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-server" },
    }),
    fetch(contribUrl, {
      headers: { "User-Agent": "portfolio-server", "X-Requested-With": "XMLHttpRequest" },
    }),
  ]);

  let publicRepos = 23;
  let followers = 4;
  if (userRes.ok) {
    const userJson = (await userRes.json()) as { public_repos?: number; followers?: number };
    if (typeof userJson.public_repos === "number") publicRepos = userJson.public_repos;
    if (typeof userJson.followers === "number") followers = userJson.followers;
  }

  let totalContributions = 0;
  let contributions: ContributionDay[] = [];

  if (contribRes.ok) {
    const html = await contribRes.text();
    const parsed = parseGitHubContributionsHtml(html);
    totalContributions = parsed.totalContributions;
    contributions = parsed.contributions;
  }

  if (contributions.length === 0) {
    const fallbackRes = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=${encodeURIComponent(year)}`,
    );
    if (!fallbackRes.ok) {
      throw new Error("Unable to load GitHub contribution activity right now.");
    }
    const fallbackJson = (await fallbackRes.json()) as {
      total?: Record<string, number>;
      contributions?: Array<{ date: string; count: number; level: number }>;
    };
    contributions = (fallbackJson.contributions ?? []).map((item) => ({
      date: item.date,
      count: item.count,
      level: Math.max(0, Math.min(4, item.level)) as 0 | 1 | 2 | 3 | 4,
    }));
    const totalKey = year === "last" ? "lastYear" : year;
    totalContributions =
      fallbackJson.total?.[totalKey] ?? contributions.reduce((sum, d) => sum + d.count, 0);
  }

  const stats = computeContributionStats(contributions);
  const payload: GitHubContributionsPayload = {
    username: GITHUB_USERNAME,
    year,
    totalContributions,
    publicRepos,
    followers,
    activeDays: stats.activeDays,
    longestStreak: stats.longestStreak,
    currentStreak: stats.currentStreak,
    bestDay: stats.bestDay,
    contributions,
  };

  contribCache.set(year, {
    expiresAt: Date.now() + CONTRIB_CACHE_TTL_MS,
    payload,
  });

  return payload;
}

const LEETCODE_USERNAME = "Rajendra-Madival";

interface LeetCodeContributionsPayload {
  username: string;
  year: string;
  totalSubmissions: number;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number | null;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  bestDay: { date: string; count: number } | null;
  contributions: ContributionDay[];
}

const leetcodeCache = new Map<string, { expiresAt: number; payload: LeetCodeContributionsPayload }>();

function toLeetCodeLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 7) return 3;
  return 4;
}

function buildLeetCodeCalendarDays(
  calendarMap: Record<string, number>,
  year: string,
): ContributionDay[] {
  const countsByIso = new Map<string, number>();
  for (const [tsRaw, count] of Object.entries(calendarMap)) {
    const tsSec = Number(tsRaw);
    if (!Number.isFinite(tsSec) || typeof count !== "number") continue;
    const iso = new Date(tsSec * 1000).toISOString().slice(0, 10);
    countsByIso.set(iso, (countsByIso.get(iso) ?? 0) + count);
  }

  let startUtc: Date;
  let endUtc: Date;

  if (year === "last") {
    const now = new Date();
    endUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    startUtc = new Date(endUtc);
    startUtc.setUTCDate(startUtc.getUTCDate() - 364);
  } else {
    const y = Number.parseInt(year, 10);
    startUtc = new Date(Date.UTC(y, 0, 1));
    const now = new Date();
    const dec31 = new Date(Date.UTC(y, 11, 31));
    const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    endUtc = y === now.getUTCFullYear() && todayUtc < dec31 ? todayUtc : dec31;
  }

  const days: ContributionDay[] = [];
  const cursor = new Date(startUtc);
  while (cursor <= endUtc) {
    const iso = cursor.toISOString().slice(0, 10);
    const count = countsByIso.get(iso) ?? 0;
    days.push({
      date: iso,
      count,
      level: toLeetCodeLevel(count),
    });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return days;
}

async function fetchLeetCodeContributions(year: string): Promise<LeetCodeContributionsPayload> {
  const cached = leetcodeCache.get(year);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.payload;
  }

  const query = `query($username: String!, $year: Int) {
    matchedUser(username: $username) {
      username
      profile { ranking }
      submitStats: submitStatsGlobal {
        acSubmissionNum { difficulty count }
      }
      userCalendar(year: $year) {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
  }`;

  const yearArg = year === "last" ? null : Number.parseInt(year, 10);
  const res = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: "https://leetcode.com",
      "User-Agent": "Mozilla/5.0",
    },
    body: JSON.stringify({
      query,
      variables: { username: LEETCODE_USERNAME, year: yearArg },
    }),
  });

  if (!res.ok) {
    throw new Error("Unable to reach LeetCode GraphQL API.");
  }

  const json = (await res.json()) as {
    data?: {
      matchedUser?: {
        username?: string;
        profile?: { ranking?: number };
        submitStats?: { acSubmissionNum?: Array<{ difficulty: string; count: number }> };
        userCalendar?: {
          streak?: number;
          totalActiveDays?: number;
          submissionCalendar?: string;
        };
      };
    };
  };

  const user = json.data?.matchedUser;
  if (!user) {
    throw new Error("LeetCode profile not found.");
  }

  let calendarMap: Record<string, number> = {};
  try {
    calendarMap = JSON.parse(user.userCalendar?.submissionCalendar || "{}") as Record<string, number>;
  } catch {
    calendarMap = {};
  }

  const contributions = buildLeetCodeCalendarDays(calendarMap, year);
  const stats = computeContributionStats(contributions);
  const totalSubmissions = contributions.reduce((sum, d) => sum + d.count, 0);

  const acList = user.submitStats?.acSubmissionNum ?? [];
  const getAc = (diff: string): number => acList.find((x) => x.difficulty === diff)?.count ?? 0;

  const payload: LeetCodeContributionsPayload = {
    username: user.username || LEETCODE_USERNAME,
    year,
    totalSubmissions,
    totalSolved: getAc("All"),
    easySolved: getAc("Easy"),
    mediumSolved: getAc("Medium"),
    hardSolved: getAc("Hard"),
    ranking: typeof user.profile?.ranking === "number" ? user.profile.ranking : null,
    activeDays: user.userCalendar?.totalActiveDays ?? stats.activeDays,
    longestStreak: Math.max(user.userCalendar?.streak ?? 0, stats.longestStreak),
    currentStreak: stats.currentStreak,
    bestDay: stats.bestDay,
    contributions,
  };

  leetcodeCache.set(year, {
    expiresAt: Date.now() + CONTRIB_CACHE_TTL_MS,
    payload,
  });

  return payload;
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get("/api/github-contributions", async (req: Request, res: Response) => {
    const rawYear = typeof req.query.year === "string" ? req.query.year.trim() : "last";
    const year = /^(last|20\d{2})$/.test(rawYear) ? rawYear : "last";

    try {
      const payload = await fetchGitHubContributions(year);
      res.setHeader("Cache-Control", "public, max-age=300");
      res.json({ ok: true, ...payload });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : "Failed to load GitHub contributions.",
      });
    }
  });

  app.get("/api/leetcode-contributions", async (req: Request, res: Response) => {
    const rawYear = typeof req.query.year === "string" ? req.query.year.trim() : "last";
    const year = /^(last|20\d{2})$/.test(rawYear) ? rawYear : "last";

    try {
      const payload = await fetchLeetCodeContributions(year);
      res.setHeader("Cache-Control", "public, max-age=300");
      res.json({ ok: true, ...payload });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : "Failed to load LeetCode activity.",
      });
    }
  });

  app.post("/api/contact", async (req: Request, res: Response) => {
    const body = req.body ?? {};
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !subject || !message) {
      res.status(400).json({ ok: false, error: "All fields are required." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ ok: false, error: "Please provide a valid email address." });
      return;
    }

    if (name.length > 120 || subject.length > 200 || message.length > 4000) {
      res.status(400).json({ ok: false, error: "Input exceeds maximum allowed length." });
      return;
    }

    const entry: ContactSubmission = {
      id: crypto.randomUUID().slice(0, 8),
      name,
      email,
      subject,
      message,
      submittedAt: new Date().toISOString(),
    };

    await persistSubmission(entry);

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      }).catch(() => {});
    }

    let delivered = false;
    let needsActivation = false;
    try {
      const origin = typeof req.headers.origin === "string"
        ? req.headers.origin
        : `https://${req.headers.host || "localhost"}`;
      const fsRes = await fetch("https://formsubmit.co/ajax/rajendramadival7@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: origin,
        },
        body: JSON.stringify({
          name,
          email,
          _subject: `[Portfolio] ${subject}`,
          message,
          _replyto: email,
          _template: "table",
        }),
      });
      const fsJson = (await fsRes.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
      if (fsRes.ok && (fsJson?.success === true || fsJson?.success === "true")) {
        delivered = true;
      } else if (typeof fsJson?.message === "string" && fsJson.message.toLowerCase().includes("activat")) {
        needsActivation = true;
      }
    } catch {
      // Network error forwarding to FormSubmit; local submission is still persisted
    }

    const responseMessage = delivered
      ? `Message sent successfully! Thanks ${name} (Ref #${entry.id}).`
      : needsActivation
        ? `Message saved (Ref #${entry.id}). One-time setup: check rajendramadival7@gmail.com and click "Activate Form" from FormSubmit to receive future emails.`
        : `Thanks ${name}! Your message has been recorded (Ref #${entry.id}).`;

    res.status(201).json({
      ok: true,
      id: entry.id,
      submittedAt: entry.submittedAt,
      delivered,
      needsActivation,
      message: responseMessage,
    });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  return app;
}

createApp()
  .then((app) => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
