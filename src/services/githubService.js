import axios from 'axios';

const REST_BASE_URL = 'https://api.github.com';

const CONTRIBUTIONS_API = 'https://github-contributions-api.jogruber.de/v4';

export const getUserProfile = async (username) => {
  const url = `${REST_BASE_URL}/users/${username}`;
  const { data } = await axios.get(url, {
    headers: {
      Accept: 'application/vnd.github+json',
    },
  });
  return data;
};

export const getRepositories = async (username) => {
  const url = `${REST_BASE_URL}/users/${username}/repos`;
  const { data } = await axios.get(url, {
    headers: {
      Accept: 'application/vnd.github+json',
    },
  });
  return data;
};

export const getUserContributions = async (username, year= new Date().getFullYear()) => {
  const url = `${CONTRIBUTIONS_API}/${username}?format=nested&y=${year}`;
  const { data } = await axios.get(url);
  let formatted_data = formatContributions(data, year)
  return formatted_data;
};

function formatContributions(rawData, year) {
  const yearData = rawData?.contributions?.[year];
  const totalCount = rawData?.total?.[year];
  if (!yearData) return null;

  const days = [];
  let maxCount = 0;

  Object.values(yearData).forEach(month => {
    Object.values(month).forEach(day => {
      const dateObj = new Date(day.date);
      const weekdayIndex = dateObj.getDay(); // 0 (Sun) → 6 (Sat)

      days.push({
        date: day.date,
        count: day.count,
        weekdayIndex,
      });

      maxCount = Math.max(maxCount, day.count);
    });
  });

  // Sort by date
  days.sort((a, b) => new Date(a.date) - new Date(b.date));

  // Find first Sunday (GitHub-style)
  const firstDate = new Date(days[0].date);
  const firstSunday = new Date(firstDate);
  firstSunday.setDate(firstDate.getDate() - firstDate.getDay());
  days.forEach(d => {
    const diff =
      (new Date(d.date) - firstSunday) / (1000 * 60 * 60 * 24);
    d.weekIndex = Math.floor(diff / 7);
  });

  const totalWeeks = Math.max(...days.map(d => d.weekIndex)) + 1;

  // Build 7 x weeks matrix
  const matrix = Array.from({ length: 7 }, () =>
    Array(totalWeeks).fill(0)
  );

  days.forEach(d => {
    matrix[d.weekdayIndex][d.weekIndex] = d.count;
  });

  // Month labels (for top axis)
  const monthLabelsMap = new Map();

  days.forEach(d => {
    const date = new Date(d.date);
    const month = date.toLocaleString('default', { month: 'short' });
    if (!monthLabelsMap.has(month)) {
      monthLabelsMap.set(month, d.weekIndex);
    }
  });

  const monthLabels = Array.from(monthLabelsMap.entries()).map(
    ([label, index]) => ({ label, index })
  );

  return {
    matrix,
    maxCount,
    monthLabels,
    totalCount
  };
}



