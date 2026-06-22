import type { Experience, Project, SkillGroup } from "@/types";

type MonthAbbreviation =
  | "Jan"
  | "Feb"
  | "Mar"
  | "Apr"
  | "May"
  | "Jun"
  | "Jul"
  | "Aug"
  | "Sep"
  | "Oct"
  | "Nov"
  | "Dec";

const monthIndexes: Record<MonthAbbreviation, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function isMonthAbbreviation(value: string): value is MonthAbbreviation {
  return value in monthIndexes;
}

function parseMonthYear(value: string, currentDate: Date): Date | null {
  if (value === "Present") {
    return currentDate;
  }

  const [monthToken, yearToken] = value.split(" ");

  if (!monthToken || !yearToken || !isMonthAbbreviation(monthToken)) {
    return null;
  }

  const year = Number.parseInt(yearToken, 10);

  if (Number.isNaN(year)) {
    return null;
  }

  return new Date(year, monthIndexes[monthToken], 1);
}

function getMonthDifference(startDate: Date, endDate: Date): number {
  return Math.max(
    0,
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      endDate.getMonth() -
      startDate.getMonth()
  );
}

export function getExperienceYearCount(
  items: Experience[],
  currentDate = new Date()
): number {
  const totalMonths = items.reduce((total, item) => {
    const startDate = parseMonthYear(item.startDate, currentDate);
    const endDate = item.endDate
      ? parseMonthYear(item.endDate, currentDate)
      : currentDate;

    if (!startDate || !endDate) {
      return total;
    }

    return total + getMonthDifference(startDate, endDate);
  }, 0);

  if (totalMonths === 0) {
    return 0;
  }

  return Math.max(1, Math.floor(totalMonths / 12));
}

export function getProjectsShippedCount(items: Project[]): number {
  return items.length;
}

export function getTechnologyCount(groups: SkillGroup[]): number {
  const technologies = new Set<string>();

  groups.forEach((group) => {
    group.skills.forEach((skill) => {
      technologies.add(skill.name);
    });
  });

  return technologies.size;
}
