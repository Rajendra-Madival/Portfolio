import { useCallback, useEffect, useMemo, useState } from "react";

type Platform = "github" | "leetcode";
type YearOption = "last" | "2026" | "2025";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubData {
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

interface LeetCodeData {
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

const YEAR_OPTIONS: ReadonlyArray<{ id: YearOption; label: string }> = [
  { id: "last", label: "Last 12 Months" },
  { id: "2026", label: "2026" },
  { id: "2025", label: "2025" },
];

const GITHUB_USERNAME = "Rajendra-Madival";
const LEETCODE_USERNAME = "Rajendra-Madival";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDateLabel(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const utcDate = new Date(Date.UTC(y, m - 1, d));
  return utcDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatDayTooltip(day: ContributionDay, platform: Platform): string {
  const singular = platform === "leetcode" ? "submission" : "contribution";
  const plural = platform === "leetcode" ? "submissions" : "contributions";
  const noun = day.count === 1 ? singular : plural;
  const amount = day.count === 0 ? "No" : String(day.count);
  return `${amount} ${noun} on ${formatDateLabel(day.date)}`;
}

function computeClientStats(days: ContributionDay[]): {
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

function toLeetCodeLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 7) return 3;
  return 4;
}

function buildLeetCodeCalendarDays(
  calendarMap: Record<string, number>,
  year: YearOption,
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

async function fetchDirectFromGitHub(year: YearOption): Promise<GitHubData> {
  const [userRes, contribRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: { Accept: "application/vnd.github+json" },
    }),
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=${encodeURIComponent(year)}`,
    ),
  ]);

  if (!contribRes.ok) {
    throw new Error("Unable to fetch GitHub contributions.");
  }

  let publicRepos = 23;
  let followers = 4;
  if (userRes.ok) {
    const userJson = (await userRes.json()) as { public_repos?: number; followers?: number };
    if (typeof userJson.public_repos === "number") publicRepos = userJson.public_repos;
    if (typeof userJson.followers === "number") followers = userJson.followers;
  }

  const contribJson = (await contribRes.json()) as {
    total?: Record<string, number>;
    contributions?: Array<{ date: string; count: number; level: number }>;
  };

  const contributions: ContributionDay[] = (contribJson.contributions ?? []).map((item) => ({
    date: item.date,
    count: item.count,
    level: Math.max(0, Math.min(4, item.level)) as 0 | 1 | 2 | 3 | 4,
  }));

  const totalKey = year === "last" ? "lastYear" : year;
  const totalContributions =
    contribJson.total?.[totalKey] ?? contributions.reduce((sum, d) => sum + d.count, 0);
  const stats = computeClientStats(contributions);

  return {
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
}

async function fetchDirectFromLeetCode(year: YearOption): Promise<LeetCodeData> {
  const res = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${LEETCODE_USERNAME}`);
  if (!res.ok) {
    throw new Error("Unable to fetch LeetCode activity.");
  }

  const json = (await res.json()) as {
    totalSolved?: number;
    easySolved?: number;
    mediumSolved?: number;
    hardSolved?: number;
    ranking?: number;
    submissionCalendar?: Record<string, number>;
  };

  const contributions = buildLeetCodeCalendarDays(json.submissionCalendar ?? {}, year);
  const stats = computeClientStats(contributions);
  const totalSubmissions = contributions.reduce((sum, d) => sum + d.count, 0);

  return {
    username: LEETCODE_USERNAME,
    year,
    totalSubmissions,
    totalSolved: json.totalSolved ?? 0,
    easySolved: json.easySolved ?? 0,
    mediumSolved: json.mediumSolved ?? 0,
    hardSolved: json.hardSolved ?? 0,
    ranking: typeof json.ranking === "number" ? json.ranking : null,
    activeDays: stats.activeDays,
    longestStreak: stats.longestStreak,
    currentStreak: stats.currentStreak,
    bestDay: stats.bestDay,
    contributions,
  };
}

export function CodingActivityHeatmap() {
  const [platform, setPlatform] = useState<Platform>("github");
  const [selectedYear, setSelectedYear] = useState<YearOption>("last");
  const [githubData, setGithubData] = useState<GitHubData | null>(null);
  const [leetcodeData, setLeetcodeData] = useState<LeetCodeData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);

  const loadData = useCallback(async (targetPlatform: Platform, year: YearOption) => {
    setLoading(true);
    setError(null);
    setActiveDay(null);

    const endpoint =
      targetPlatform === "github"
        ? `/api/github-contributions?year=${encodeURIComponent(year)}`
        : `/api/leetcode-contributions?year=${encodeURIComponent(year)}`;

    try {
      const apiRes = await fetch(endpoint);
      const contentType = apiRes.headers.get("content-type") ?? "";

      if (contentType.includes("application/json")) {
        if (targetPlatform === "github") {
          const json = (await apiRes.json()) as { ok?: boolean; error?: string } & GitHubData;
          if (!apiRes.ok || !json.ok) {
            throw new Error(json.error || "Unable to fetch GitHub contributions.");
          }
          setGithubData(json);
          return;
        }
        const json = (await apiRes.json()) as { ok?: boolean; error?: string } & LeetCodeData;
        if (!apiRes.ok || !json.ok) {
          throw new Error(json.error || "Unable to fetch LeetCode activity.");
        }
        setLeetcodeData(json);
        return;
      }

      if (targetPlatform === "github") {
        setGithubData(await fetchDirectFromGitHub(year));
      } else {
        setLeetcodeData(await fetchDirectFromLeetCode(year));
      }
    } catch (err) {
      try {
        if (targetPlatform === "github") {
          setGithubData(await fetchDirectFromGitHub(year));
        } else {
          setLeetcodeData(await fetchDirectFromLeetCode(year));
        }
      } catch {
        setError(err instanceof Error ? err.message : "Could not load coding activity.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData(platform, selectedYear);
  }, [platform, selectedYear, loadData]);

  const currentContributions = useMemo(() => {
    if (platform === "github") return githubData?.contributions ?? [];
    return leetcodeData?.contributions ?? [];
  }, [platform, githubData, leetcodeData]);

  const bestDay = platform === "github" ? githubData?.bestDay : leetcodeData?.bestDay;

  const { weeks, monthMarkers } = useMemo(() => {
    const days = currentContributions;
    if (days.length === 0) {
      return {
        weeks: [] as Array<Array<ContributionDay | null>>,
        monthMarkers: [] as Array<{ label: string; colIndex: number }>,
      };
    }

    const firstDateParts = days[0].date.split("-").map(Number);
    const firstWeekday = new Date(
      Date.UTC(firstDateParts[0], firstDateParts[1] - 1, firstDateParts[2]),
    ).getUTCDay();

    const padded: Array<ContributionDay | null> = [
      ...Array.from({ length: firstWeekday }, () => null),
      ...days,
    ];
    while (padded.length % 7 !== 0) {
      padded.push(null);
    }

    const weekCols: Array<Array<ContributionDay | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      weekCols.push(padded.slice(i, i + 7));
    }

    const markers: Array<{ label: string; colIndex: number }> = [];
    let lastMonth = -1;
    let lastCol = -4;

    weekCols.forEach((col, colIndex) => {
      const firstReal = col.find((cell): cell is ContributionDay => cell !== null);
      if (!firstReal) return;
      const monthIdx = Number(firstReal.date.split("-")[1]) - 1;
      if (monthIdx !== lastMonth) {
        if (colIndex - lastCol >= 3) {
          markers.push({ label: MONTH_NAMES[monthIdx], colIndex });
          lastCol = colIndex;
        }
        lastMonth = monthIdx;
      }
    });

    return { weeks: weekCols, monthMarkers: markers };
  }, [currentContributions]);

  const hasCurrentData =
    platform === "github"
      ? githubData !== null && githubData.year === selectedYear
      : leetcodeData !== null && leetcodeData.year === selectedYear;

  const activeProfileUrl =
    platform === "github"
      ? `https://github.com/${GITHUB_USERNAME}`
      : `https://leetcode.com/u/${LEETCODE_USERNAME}/`;

  const subtitleText = (() => {
    if (loading && !hasCurrentData) {
      return `Fetching live activity from ${platform === "github" ? "GitHub" : "LeetCode"}...`;
    }
    const windowLabel = selectedYear === "last" ? "in the last 12 months" : `in ${selectedYear}`;
    if (platform === "github" && githubData) {
      return `${githubData.totalContributions.toLocaleString()} contributions ${windowLabel}`;
    }
    if (platform === "leetcode" && leetcodeData) {
      return `${leetcodeData.totalSubmissions.toLocaleString()} submissions ${windowLabel}`;
    }
    return "Contribution activity";
  })();

  return (
    <div
      className="github-contrib-card"
      data-platform={platform}
      aria-label="Coding consistency calendar"
    >
      <div className="contrib-header">
        <div className="contrib-title-group">
          <div className="contrib-title-row">
            <span className="contrib-gh-badge" aria-hidden="true">
              <i className={platform === "github" ? "fa-brands fa-github" : "fa-solid fa-code"} />
            </span>
            <div>
              <h3 className="contrib-heading">
                {platform === "github"
                  ? "GitHub Coding Consistency"
                  : "LeetCode Problem-Solving Consistency"}
              </h3>
              <p className="contrib-subtitle tabular-nums">
                {subtitleText}
                {" · "}
                <a
                  href={activeProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contrib-profile-link"
                >
                  @{platform === "github" ? GITHUB_USERNAME : LEETCODE_USERNAME}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="contrib-controls">
          <div className="contrib-platform-tabs" role="tablist" aria-label="Select coding platform">
            <button
              type="button"
              role="tab"
              aria-selected={platform === "github"}
              className={`contrib-platform-btn${platform === "github" ? " is-active" : ""}`}
              onClick={() => setPlatform("github")}
            >
              <i className="fa-brands fa-github" aria-hidden="true" />
              <span>GitHub</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={platform === "leetcode"}
              className={`contrib-platform-btn${platform === "leetcode" ? " is-active" : ""}`}
              onClick={() => setPlatform("leetcode")}
            >
              <i className="fa-solid fa-code" aria-hidden="true" />
              <span>LeetCode</span>
            </button>
          </div>

          <div className="contrib-year-tabs" role="tablist" aria-label="Select contribution timeframe">
            {YEAR_OPTIONS.map((opt) => {
              const active = selectedYear === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`contrib-year-btn${active ? " is-active" : ""}`}
                  onClick={() => setSelectedYear(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {platform === "github" && githubData && (
        <div className="contrib-stats tabular-nums">
          <div className="contrib-stat-item">
            <span className="contrib-stat-label">Total Commits &amp; Activity</span>
            <strong className="contrib-stat-value">{githubData.totalContributions}</strong>
          </div>
          <div className="contrib-stat-item">
            <span className="contrib-stat-label">Active Coding Days</span>
            <strong className="contrib-stat-value">{githubData.activeDays}</strong>
          </div>
          <div className="contrib-stat-item">
            <span className="contrib-stat-label">Longest Streak</span>
            <strong className="contrib-stat-value">
              {githubData.longestStreak} {githubData.longestStreak === 1 ? "day" : "days"}
            </strong>
          </div>
          <div className="contrib-stat-item">
            <span className="contrib-stat-label">Public Repositories</span>
            <strong className="contrib-stat-value">{githubData.publicRepos}</strong>
          </div>
        </div>
      )}

      {platform === "leetcode" && leetcodeData && (
        <div className="contrib-stats tabular-nums">
          <div className="contrib-stat-item">
            <span className="contrib-stat-label">Problems Solved</span>
            <strong className="contrib-stat-value">
              {leetcodeData.totalSolved}{" "}
              <span className="contrib-stat-sub">
                ({leetcodeData.easySolved}E · {leetcodeData.mediumSolved}M · {leetcodeData.hardSolved}H)
              </span>
            </strong>
          </div>
          <div className="contrib-stat-item">
            <span className="contrib-stat-label">Submissions ({selectedYear === "last" ? "12M" : selectedYear})</span>
            <strong className="contrib-stat-value">{leetcodeData.totalSubmissions}</strong>
          </div>
          <div className="contrib-stat-item">
            <span className="contrib-stat-label">Active Days</span>
            <strong className="contrib-stat-value">{leetcodeData.activeDays}</strong>
          </div>
          <div className="contrib-stat-item">
            <span className="contrib-stat-label">Max Streak</span>
            <strong className="contrib-stat-value">
              {leetcodeData.longestStreak} {leetcodeData.longestStreak === 1 ? "day" : "days"}
            </strong>
          </div>
        </div>
      )}

      <div className="contrib-panel">
        {loading && !hasCurrentData ? (
          <div className="contrib-loading" role="status" aria-live="polite">
            <span className="contrib-spinner" aria-hidden="true" />
            <span>
              Loading {platform === "github" ? "GitHub contribution" : "LeetCode submission"} calendar...
            </span>
          </div>
        ) : error && currentContributions.length === 0 ? (
          <div className="contrib-error" role="alert">
            <p>{error}</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => void loadData(platform, selectedYear)}
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="contrib-graph-scroll">
              <div
                className="contrib-graph-inner"
                style={{ ["--week-count" as string]: weeks.length }}
              >
                <div className="contrib-months" aria-hidden="true">
                  {monthMarkers.map((marker) => (
                    <span
                      key={`${marker.label}-${marker.colIndex}`}
                      className="contrib-month-label"
                      style={{ gridColumnStart: marker.colIndex + 1 }}
                    >
                      {marker.label}
                    </span>
                  ))}
                </div>

                <div className="contrib-body">
                  <div className="contrib-weekdays" aria-hidden="true">
                    <span>Mon</span>
                    <span>Wed</span>
                    <span>Fri</span>
                  </div>

                  <div
                    className="contrib-weeks"
                    role="grid"
                    aria-label={
                      platform === "github"
                        ? "GitHub contribution heatmap"
                        : "LeetCode submission heatmap"
                    }
                  >
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="contrib-week-col" role="row">
                        {week.map((day, dIdx) =>
                          day ? (
                            <button
                              key={day.date}
                              type="button"
                              className="contrib-cell"
                              data-level={day.level}
                              aria-label={formatDayTooltip(day, platform)}
                              title={formatDayTooltip(day, platform)}
                              onMouseEnter={() => setActiveDay(day)}
                              onFocus={() => setActiveDay(day)}
                              onClick={() => setActiveDay(day)}
                            />
                          ) : (
                            <span
                              key={`empty-${wIdx}-${dIdx}`}
                              className="contrib-cell is-empty"
                              aria-hidden="true"
                            />
                          ),
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="contrib-footer">
              <p className="contrib-readout tabular-nums" aria-live="polite">
                {activeDay
                  ? formatDayTooltip(activeDay, platform)
                  : bestDay
                    ? `Peak day: ${bestDay.count} ${platform === "leetcode" ? "submissions" : "contributions"} on ${formatDateLabel(bestDay.date)} — hover any square to inspect`
                    : "Hover or tap any square to inspect daily activity"}
              </p>

              <div className="contrib-legend" aria-label="Contribution intensity legend">
                <span>Less</span>
                <span className="contrib-cell" data-level="0" aria-hidden="true" />
                <span className="contrib-cell" data-level="1" aria-hidden="true" />
                <span className="contrib-cell" data-level="2" aria-hidden="true" />
                <span className="contrib-cell" data-level="3" aria-hidden="true" />
                <span className="contrib-cell" data-level="4" aria-hidden="true" />
                <span>More</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
